/* AliveSketch — Client-Side Photo to Pencil Sketch Guide (Zero Storage)
 * Runs 100% locally in browser memory. Images are never uploaded or saved.
 * Generates 4 progressive monochrome graphite stages:
 *   1. Soft 2H guide   (major silhouette & faint proportions)
 *   2. Main lines (HB) (clean structural contours)
 *   3. Crisp 4B lines  (classic Color Dodge pencil linework)
 *   4. Shade & tone    (4B lines + soft tone + diagonal graphite hatching)
 */
(function () {
  "use strict";

  const MAX_DIM = 640;
  const PAPER = [255, 253, 249]; // #fffdf9
  const GRAPHITE_2H = [152, 156, 160];
  const GRAPHITE_HB = [64, 70, 78];
  const GRAPHITE_4B = [31, 35, 40];

  // State lives purely in memory — cleared automatically on reload
  const state = {
    hasImage: false,
    fileName: "sketch",
    width: 0,
    height: 0,
    detail: 55, // 1..100
    baseGray: null,
    stages: [], // 4 offscreen <canvas> elements
    anim: {
      playing: false,
      progress: 0, // 0..1 across all 4 stages
      duration: 12.0, // seconds
      raf: null,
      lastTs: null
    }
  };

  // DOM refs initialized by initPhotoTab()
  let el = {};

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  // Fast separable 1D box blur (O(W*H) regardless of radius)
  function boxBlurH(src, dst, w, h, r) {
    const iarr = 1 / (r + r + 1);
    for (let y = 0; y < h; y++) {
      let ti = y * w;
      let li = ti;
      let ri = ti + r;
      const fv = src[ti];
      const lv = src[ti + w - 1];
      let val = (r + 1) * fv;
      for (let j = 0; j < r; j++) val += src[ti + Math.min(j, w - 1)];
      for (let j = 0; j <= r; j++) {
        val += src[Math.min(ri++, y * w + w - 1)] - fv;
        dst[ti++] = val * iarr;
      }
      for (let j = r + 1; j < w - r; j++) {
        val += src[ri++] - src[li++];
        dst[ti++] = val * iarr;
      }
      for (let j = w - r; j < w; j++) {
        val += lv - src[li++];
        dst[ti++] = val * iarr;
      }
    }
  }

  function boxBlurV(src, dst, w, h, r) {
    const iarr = 1 / (r + r + 1);
    for (let x = 0; x < w; x++) {
      let ti = x;
      let li = ti;
      let ri = ti + r * w;
      const fv = src[ti];
      const lv = src[ti + w * (h - 1)];
      let val = (r + 1) * fv;
      for (let j = 0; j < r; j++) val += src[ti + Math.min(j, h - 1) * w];
      for (let j = 0; j <= r; j++) {
        val += src[Math.min(ri, x + w * (h - 1))] - fv;
        dst[ti] = val * iarr;
        ri += w;
        ti += w;
      }
      for (let j = r + 1; j < h - r; j++) {
        val += src[ri] - src[li];
        dst[ti] = val * iarr;
        li += w;
        ri += w;
        ti += w;
      }
      for (let j = h - r; j < h; j++) {
        val += lv - src[li];
        dst[ti] = val * iarr;
        li += w;
        ti += w;
      }
    }
  }

  function gaussianBlur(src, w, h, radius) {
    const r = Math.max(1, Math.min(Math.floor(Math.min(w, h) / 4), Math.round(radius)));
    const a = new Float32Array(src);
    const b = new Float32Array(src.length);
    for (let pass = 0; pass < 3; pass++) {
      boxBlurH(a, b, w, h, r);
      boxBlurV(b, a, w, h, r);
    }
    return a;
  }

  // Sobel gradient magnitude normalized 0..255
  function sobelEdges(gray, w, h) {
    const out = new Float32Array(w * h);
    for (let y = 1; y < h - 1; y++) {
      const row = y * w;
      for (let x = 1; x < w - 1; x++) {
        const i = row + x;
        const tl = gray[i - w - 1], tc = gray[i - w], tr = gray[i - w + 1];
        const ml = gray[i - 1],                      mr = gray[i + 1];
        const bl = gray[i + w - 1], bc = gray[i + w], br = gray[i + w + 1];
        const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
        const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
        out[i] = Math.min(255, Math.sqrt(gx * gx + gy * gy) * 0.55);
      }
    }
    return out;
  }

  // Stretch contrast using 2nd and 98th percentile so dim photos still sketch crisply
  function autoContrast(gray) {
    const hist = new Uint32Array(256);
    const len = gray.length;
    for (let i = 0; i < len; i++) hist[clamp(Math.round(gray[i]), 0, 255)]++;
    const lowTarget = len * 0.02;
    const highTarget = len * 0.98;
    let sum = 0, lo = 0, hi = 255;
    for (let i = 0; i < 256; i++) {
      sum += hist[i];
      if (sum >= lowTarget) { lo = i; break; }
    }
    sum = 0;
    for (let i = 255; i >= 0; i--) {
      sum += hist[i];
      if (len - sum <= highTarget) { hi = i; break; }
    }
    const span = Math.max(24, hi - lo);
    const out = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      out[i] = clamp(((gray[i] - lo) / span) * 255, 0, 255);
    }
    return out;
  }

  function makeCanvasFromInk(inkAlpha, color, w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(w, h);
    const d = img.data;
    const [pr, pg, pb] = PAPER;
    const [gr, gg, gb] = color;
    for (let i = 0; i < inkAlpha.length; i++) {
      const a = clamp(inkAlpha[i], 0, 1);
      const o = i * 4;
      d[o] = Math.round(pr + (gr - pr) * a);
      d[o + 1] = Math.round(pg + (gg - pg) * a);
      d[o + 2] = Math.round(pb + (gb - pb) * a);
      d[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / Math.max(0.0001, edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // Build all 4 monochrome graphite step canvases from baseGray
  function buildStages() {
    if (!state.baseGray) return;
    const w = state.width;
    const h = state.height;
    const len = w * h;
    const gray = state.baseGray;

    // Detail slider (1..100) tunes edge sensitivity & delicate pencil sharpness
    const dNorm = state.detail / 100; // 0..1
    const edgeLo1 = 28 - dNorm * 10;
    const edgeHi1 = 76 - dNorm * 18;
    const edgeLo2 = 16 - dNorm * 7;
    const edgeHi2 = 52 - dNorm * 14;
    const dodgeRadius = Math.max(2, Math.round(2.5 + (1 - dNorm) * 4.5));
    const dodgeGamma = 1.85 + dNorm * 0.7;

    // Stage 1: Crisp faint 2H guide — major shapes & proportions, light enough to draw over
    const guideBlur = gaussianBlur(gray, w, h, 3);
    const guideEdges = sobelEdges(guideBlur, w, h);
    const ink1 = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      ink1[i] = smoothstep(edgeLo1, edgeHi1, guideEdges[i]) * 0.68;
    }

    // Stage 2: Clean medium HB structural contours
    const medBlur = gaussianBlur(gray, w, h, 1);
    const medEdges = sobelEdges(medBlur, w, h);
    const ink2 = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      const major = ink1[i] * 0.42;
      const contour = smoothstep(edgeLo2, edgeHi2, medEdges[i]) * 0.90;
      ink2[i] = Math.min(1, Math.max(major, contour));
    }

    // Stage 3: Tight Color Dodge + crisp contours for halo-free 4B graphite linework
    const inv = new Float32Array(len);
    for (let i = 0; i < len; i++) inv[i] = 255 - gray[i];
    const blurInv = gaussianBlur(inv, w, h, dodgeRadius);
    const ink3 = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      const denom = Math.max(1, 255 - blurInv[i]);
      const dodge = Math.min(255, (gray[i] * 255) / denom) / 255;
      const sketchDark = 1 - Math.pow(dodge, dodgeGamma);
      const fineLine = smoothstep(0.08, 0.78, sketchDark) * 0.88;
      ink3[i] = Math.min(1, Math.max(fineLine, ink2[i] * 0.82));
    }

    // Stage 4: Finished monochrome graphite sketch (crisp lines + airy tone + hand-drawn diagonal hatching)
    const ink4 = new Float32Array(len);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        const gNorm = gray[i] / 255; // 0 dark .. 1 light
        const darkness = 1 - gNorm;
        // Soft airy graphite base tone (never muddy solid black blocks)
        let tone = smoothstep(0.24, 0.96, darkness) * (0.20 + dNorm * 0.10);

        // Organic 45° diagonal pencil hatching in midtones & shadows
        if (darkness > 0.28) {
          const wobble = Math.sin(x * 0.08 - y * 0.06) * 0.7;
          const hatchWave = Math.sin((x + y) * 0.72 + wobble);
          if (hatchWave > 0.38) {
            tone += smoothstep(0.28, 0.78, darkness) * 0.26;
          }
        }
        // Subtle counter-hatching only in deepest shadows
        if (darkness > 0.62) {
          const crossWave = Math.sin((x - y) * 0.68);
          if (crossWave > 0.44) {
            tone += smoothstep(0.62, 0.94, darkness) * 0.22;
          }
        }

        // Delicate paper tooth
        const grain = Math.abs((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1) * 0.025;
        ink4[i] = clamp(Math.max(ink3[i], tone) + grain, 0, 0.92);
      }
    }

    state.stages = [
      makeCanvasFromInk(ink1, GRAPHITE_2H, w, h),
      makeCanvasFromInk(ink2, GRAPHITE_HB, w, h),
      makeCanvasFromInk(ink3, GRAPHITE_4B, w, h),
      makeCanvasFromInk(ink4, GRAPHITE_4B, w, h)
    ];

    renderPhotoPanel();
  }

  function loadImageFile(file) {
    if (!file || !file.type.startsWith("image/")) {
      return;
    }
    const baseName = (file.name || "sketch").replace(/\.[^.]+$/, "").replace(/[^a-z0-9-_]+/gi, "-").toLowerCase() || "sketch";
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const scale = Math.min(1, MAX_DIM / Math.max(img.width, img.height));
        const w = Math.max(64, Math.round(img.width * scale));
        const h = Math.max(64, Math.round(img.height * scale));
        const tmp = document.createElement("canvas");
        tmp.width = w;
        tmp.height = h;
        const tctx = tmp.getContext("2d");
        tctx.fillStyle = "#ffffff";
        tctx.fillRect(0, 0, w, h);
        tctx.drawImage(img, 0, 0, w, h);

        const data = tctx.getImageData(0, 0, w, h).data;
        const gray = new Float32Array(w * h);
        for (let i = 0; i < gray.length; i++) {
          const o = i * 4;
          gray[i] = 0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2];
        }

        state.width = w;
        state.height = h;
        state.fileName = baseName;
        state.baseGray = autoContrast(gray);
        state.coachNotes = analyzePhotoCoach(state.baseGray, w, h);
        state.hasImage = true;
        buildStages();
      } finally {
        // Release memory immediately — zero storage kept
        URL.revokeObjectURL(objUrl);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
    };
    img.src = objUrl;
  }

  function computePhotoMetrics(gray, w, h) {
    const ratio = w / h;
    let leftSum = 0, leftN = 0, rightSum = 0, rightN = 0, topSum = 0, topN = 0, botSum = 0, botN = 0, allSum = 0;
    const halfX = Math.floor(w / 2);
    const halfY = Math.floor(h / 2);
    for (let y = 0; y < h; y++) {
      const row = y * w;
      for (let x = 0; x < w; x++) {
        const v = gray[row + x];
        allSum += v;
        if (x < halfX) { leftSum += v; leftN++; } else { rightSum += v; rightN++; }
        if (y < halfY) { topSum += v; topN++; } else { botSum += v; botN++; }
      }
    }
    return {
      ratio,
      lAvg: leftSum / Math.max(1, leftN),
      rAvg: rightSum / Math.max(1, rightN),
      tAvg: topSum / Math.max(1, topN),
      bAvg: botSum / Math.max(1, botN),
      avg: allSum / Math.max(1, w * h)
    };
  }

  function analyzePhotoCoach(gray, w, h) {
    const m = computePhotoMetrics(gray, w, h);
    state.rawMetrics = m;
    return formatPhotoCoach(m);
  }

  function formatPhotoCoach(m) {
    if (!m) return null;
    if (window.ALIVE_LANG === "te" && window.ALIVE_I18N_TE) {
      return window.ALIVE_I18N_TE.analyzePhoto(m.ratio, m.lAvg, m.rAvg, m.tAvg, m.bAvg, m.avg);
    }
    const orientation = m.ratio > 1.15
      ? "Turn your paper SIDEWAYS (landscape)."
      : m.ratio < 0.87
      ? "Hold your paper UPRIGHT (portrait)."
      : "A square space in the middle works best.";

    let light = "Light is fairly EVEN — focus on soft outlines and shade only under overlapping parts.";
    if (m.lAvg - m.rAvg > 14) light = "Brighter on the LEFT — leave left edges airy and light, and shade softly on the RIGHT side!";
    else if (m.rAvg - m.lAvg > 14) light = "Brighter on the RIGHT — keep right edges light, and tuck gentle shadows on the LEFT side!";
    else if (m.tAvg - m.bAvg > 18) light = "Light shines from ABOVE (like the sun or ceiling!) — keep top edges bright and shade underneath!";

    const mood = m.avg > 175
      ? "Bright, airy photo — press very softly and leave lots of clean white paper untouched."
      : m.avg < 105
      ? "Moody, darker photo — build rich diagonal shading slowly in layers (don't press super hard all at once!)."
      : "Balanced light & dark — aim for 3 tones: bright white paper, soft gray shading, and bold 4B outlines.";

    return { orientation, light, mood };
  }

  function drawRuleGrid(ctx, x, y, w, h) {
    ctx.save();
    ctx.strokeStyle = "rgba(31, 35, 40, 0.24)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    for (let i = 1; i <= 2; i++) {
      const gx = x + (w * i) / 3;
      const gy = y + (h * i) / 3;
      ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
    }
    ctx.restore();
  }

  const STEP_META_EN = [
    {
      label: "Soft 2H guide",
      pressure: "Feather-light (2H)",
      tip: "Hold your pencil far back like a wand! Draw big simple shapes (circles, boxes, triangles) just to find WHERE things sit. If a line feels wrong, don't erase yet — just draw a better light line next to it!"
    },
    {
      label: "Main lines (HB)",
      pressure: "Normal pressure (HB)",
      tip: "Now connect your big shapes like a map! Check sizes using your finger or pencil ('Is this part wider or taller?'). Smooth out curves and keep the parts you like."
    },
    {
      label: "Crisp details (4B)",
      pressure: "Confident & dark (4B)",
      tip: "Slowly trace ONLY the final lines you love! Press firmer on shady bottom edges and lighter on sunny top edges — that tiny trick makes flat doodles pop into 3D!"
    },
    {
      label: "Shade & tone",
      pressure: "Side of pencil",
      tip: "Tilt your pencil flat sideways and rub softly like petting a cat! Shade ONLY the darker patches you see in Step 4 using one calm diagonal direction. Leave bright white paper glowing!"
    }
  ];

  function getStepMeta() {
    if (window.ALIVE_LANG === "te" && window.ALIVE_I18N_TE) return window.ALIVE_I18N_TE.photoSteps;
    return STEP_META_EN;
  }

  function renderPhotoPanel() {
    if (!state.hasImage) {
      el.dropzone.style.display = "flex";
      el.resultCard.style.display = "none";
      return;
    }
    el.dropzone.style.display = "none";
    el.resultCard.style.display = "block";
    el.photoTitle.textContent = state.fileName.replace(/-/g, " ");

    const stepsMeta = getStepMeta();
    const isTe = window.ALIVE_LANG === "te" && window.ALIVE_I18N_TE;
    state.coachNotes = formatPhotoCoach(state.rawMetrics);

    // Build tailored teacher coach summary banner
    if (el.photoCoach && state.coachNotes) {
      const tipHead = isTe ? window.ALIVE_I18N_TE.teacherTipLabel : "Teacher's tip for this photo:";
      el.photoCoach.innerHTML = `
        <div class="guide-banner">
          <strong>${tipHead}</strong>
          ${state.coachNotes.orientation} ${state.coachNotes.light} ${state.coachNotes.mood}
        </div>
        <ol class="guide-steps-list">
          ${stepsMeta.map((st, idx) => `
            <li>
              <span class="guide-num">${idx + 1}</span>
              <span class="guide-body">
                <strong>${st.label}</strong>
                <span class="pressure-tag">${st.pressure}</span>
                <span class="guide-desc">${st.tip}</span>
              </span>
            </li>
          `).join("")}
        </ol>
      `;
    }

    el.stepsRow.innerHTML = "";
    state.stages.forEach((stageCanvas, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "step-box";
      btn.title = isTe ? `దశ ${idx + 1} నుండి చూడండి` : `Watch from Step ${idx + 1}`;

      const frame = document.createElement("div");
      frame.className = "step-canvas photo-step-canvas";
      const display = document.createElement("canvas");
      display.width = stageCanvas.width;
      display.height = stageCanvas.height;
      const dctx = display.getContext("2d");
      dctx.drawImage(stageCanvas, 0, 0);
      if (state.showGrid) drawRuleGrid(dctx, 0, 0, display.width, display.height);
      frame.appendChild(display);

      const cap = document.createElement("div");
      cap.className = "step-caption";
      cap.innerHTML = `<span class="step-num">${idx + 1}.</span><span class="step-name">${stepsMeta[idx].label}</span>`;

      btn.appendChild(frame);
      btn.appendChild(cap);
      btn.onclick = () => openPhotoWatch(idx);
      el.stepsRow.appendChild(btn);
    });
  }

  // ── Download 4-step landscape sheet PNG with ELI5 teacher steps ──
  function wrapText(ctx, text, x, y, maxW, lineH) {
    const words = text.split(" ");
    let line = "";
    let cy = y;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + " ";
      if (ctx.measureText(test).width > maxW && i > 0) {
        ctx.fillText(line.trim(), x, cy);
        line = words[i] + " ";
        cy += lineH;
      } else {
        line = test;
      }
    }
    if (line.trim()) ctx.fillText(line.trim(), x, cy);
    return cy + lineH;
  }

  function downloadSheet() {
    if (!state.hasImage || state.stages.length !== 4) return;
    const isTe = window.ALIVE_LANG === "te" && window.ALIVE_I18N_TE;
    const stepsMeta = getStepMeta();
    const notes = formatPhotoCoach(state.rawMetrics);
    const fontFamily = isTe
      ? "'Noto Sans Telugu', 'Nirmala UI', -apple-system, sans-serif"
      : "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

    const sw = state.width;
    const sh = state.height;
    const pad = 28;
    const gap = 18;
    const headerH = 68;
    const labelH = 122;
    const footerH = 44;
    const thumbW = 420;
    const thumbH = Math.round((sh / sw) * thumbW);

    const W = pad * 2 + thumbW * 4 + gap * 3;
    const H = headerH + thumbH + labelH + footerH + pad;

    const out = document.createElement("canvas");
    out.width = W;
    out.height = H;
    const ctx = out.getContext("2d");

    ctx.fillStyle = "#f6f8fa";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#1f2328";
    ctx.font = `600 22px ${fontFamily}`;
    ctx.fillText(`AliveSketch · ${state.fileName.replace(/-/g, " ")}`, pad, 42);

    ctx.fillStyle = "#59636e";
    ctx.font = `500 14px ${fontFamily}`;
    ctx.textAlign = "right";
    ctx.fillText(isTe ? "4-దశల పెన్సిల్ టీచర్ గైడ్ · రంగులు లేవు" : "4-step pencil teacher guide · no color", W - pad, 41);
    ctx.textAlign = "left";

    state.stages.forEach((cv, i) => {
      const x = pad + i * (thumbW + gap);
      const y = headerH;

      ctx.fillStyle = "#fffdf9";
      ctx.strokeStyle = "#d0d7de";
      ctx.lineWidth = 2;
      ctx.fillRect(x, y, thumbW, thumbH);
      ctx.drawImage(cv, x, y, thumbW, thumbH);
      if (state.showGrid) drawRuleGrid(ctx, x, y, thumbW, thumbH);
      ctx.strokeRect(x, y, thumbW, thumbH);

      ctx.fillStyle = "#1f2328";
      ctx.font = `600 14.5px ${fontFamily}`;
      const cleanPressure = stepsMeta[i].pressure.replace(/\s*\([^)]*\)/g, "");
      ctx.fillText(`${i + 1}. ${stepsMeta[i].label} — ${cleanPressure}`, x + 2, y + thumbH + 24);

      ctx.fillStyle = "#59636e";
      ctx.font = `400 12.5px ${fontFamily}`;
      wrapText(ctx, stepsMeta[i].tip, x + 2, y + thumbH + 45, thumbW - 4, 18);
    });

    ctx.fillStyle = "#1f2328";
    ctx.font = `500 13px ${fontFamily}`;
    const coachSummary = notes
      ? `${isTe ? "టీచర్ సూచన:" : "Coach tip:"} ${notes.orientation} ${notes.light}`
      : (isTe ? "ముందు తేలికగా (2H), ఆపై గీతలు (HB/4B), చివర మెల్లగా షేడ్ చేయండి." : "Draw lightly first (2H), then outline (HB/4B), and finish with gentle diagonal shading.");
    ctx.fillText(coachSummary, pad, H - 18);

    triggerDownload(out, `alivesketch-${state.fileName}-4step-guide.png`);
  }

  function downloadFinalSketch() {
    if (!state.hasImage || !state.stages[3]) return;
    triggerDownload(state.stages[3], `alivesketch-${state.fileName}-sketch.png`);
  }

  function triggerDownload(canvas, filename) {
    const a = document.createElement("a");
    a.download = filename;
    a.href = canvas.toDataURL("image/png");
    a.click();
  }

  // ── Animated Progressive Watch Modal (diagonal pencil sweep across each step) ──
  function drawPencilSprite(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(31,35,40,0.18)";
    ctx.beginPath();
    ctx.ellipse(2, 4, 8, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(-0.68);
    // Sharpened wood cone
    ctx.fillStyle = "#e6d6bc";
    ctx.strokeStyle = "#2c2a26";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(18, -9);
    ctx.lineTo(18, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Graphite tip
    ctx.fillStyle = "#181816";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(7, -3.5);
    ctx.lineTo(7, 3.5);
    ctx.closePath();
    ctx.fill();

    // Matte hexagonal body
    ctx.fillStyle = "#52524d";
    ctx.fillRect(18, -9, 66, 18);
    ctx.strokeRect(18, -9, 66, 18);

    // Ferrule & eraser
    ctx.fillStyle = "#b8b6af";
    ctx.fillRect(84, -9, 10, 18);
    ctx.strokeRect(84, -9, 10, 18);
    ctx.fillStyle = "#d8d4ca";
    ctx.fillRect(94, -8, 11, 16);
    ctx.strokeRect(94, -8, 11, 16);
    ctx.restore();
  }

  function renderPhotoWatchFrame(prog) {
    if (!state.hasImage) return;
    const p = clamp(prog, 0, 1);
    state.anim.progress = p;

    const cv = el.watchCanvas;
    const ctx = cv.getContext("2d");
    const w = cv.width;
    const h = cv.height;

    const stepFloat = p * 4;
    const stepIdx = Math.min(3, Math.floor(stepFloat));
    const localP = p >= 1 ? 1 : stepFloat - stepIdx;

    // Base warm paper
    ctx.fillStyle = "#fffdf9";
    ctx.fillRect(0, 0, w, h);

    // Previous completed step behind the diagonal sweep
    if (stepIdx > 0) {
      ctx.drawImage(state.stages[stepIdx - 1], 0, 0, w, h);
    }

    // Soft progressive reveal of current step (left-to-right slightly angled sweep)
    ctx.save();
    ctx.beginPath();
    const sweepW = w + h * 0.25;
    const edgeX = localP * sweepW;
    ctx.moveTo(0, 0);
    ctx.lineTo(edgeX, 0);
    ctx.lineTo(edgeX - h * 0.25, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(state.stages[stepIdx], 0, 0, w, h);
    ctx.restore();

    // Animated pencil tip oscillating smoothly down & up along the active drawing edge
    if (state.showGrid) drawRuleGrid(ctx, 0, 0, w, h);
    if (state.anim.playing && p < 0.995) {
      const osc = (Math.sin(localP * Math.PI * 10) * 0.5 + 0.5);
      const py = 24 + osc * (h - 48);
      const px = clamp(edgeX - (py / h) * h * 0.25, 16, w - 16);
      drawPencilSprite(ctx, px, py);
    }

    const stepsMeta = getStepMeta();
    const isTe = window.ALIVE_LANG === "te" && window.ALIVE_I18N_TE;
    const t = isTe ? window.ALIVE_I18N_TE : null;
    el.watchScrub.value = String(Math.round(p * 1000));
    el.watchSub.textContent = t
      ? t.stepOf(stepIdx + 1, 4, stepsMeta[stepIdx].label, stepsMeta[stepIdx].pressure)
      : `Step ${stepIdx + 1} of 4 · ${stepsMeta[stepIdx].label} · ${stepsMeta[stepIdx].pressure}`;
    el.watchTip.textContent = stepsMeta[stepIdx].tip;
  }

  function stopAnim() {
    if (state.anim.raf != null) {
      cancelAnimationFrame(state.anim.raf);
      state.anim.raf = null;
    }
    state.anim.lastTs = null;
  }

  function setAnimPlaying(playing) {
    state.anim.playing = playing;
    const isTe = window.ALIVE_LANG === "te" && window.ALIVE_I18N_TE;
    const t = isTe ? window.ALIVE_I18N_TE : null;
    if (playing) {
      el.watchPlayBtn.textContent = t ? t.pause : "❚❚ Pause";
      state.anim.lastTs = performance.now();
      state.anim.raf = requestAnimationFrame(animTick);
    } else {
      stopAnim();
      el.watchPlayBtn.textContent = state.anim.progress >= 0.995
        ? (t ? t.replay : "↻ Replay")
        : (t ? t.play : "▶ Play");
      renderPhotoWatchFrame(state.anim.progress);
    }
  }

  function animTick(now) {
    if (!state.anim.playing) return;
    const dt = Math.min(0.08, (now - (state.anim.lastTs || now)) / 1000);
    state.anim.lastTs = now;
    const next = state.anim.progress + dt / state.anim.duration;
    if (next >= 1) {
      renderPhotoWatchFrame(1);
      setAnimPlaying(false);
      return;
    }
    renderPhotoWatchFrame(next);
    state.anim.raf = requestAnimationFrame(animTick);
  }

  function openPhotoWatch(startStepIdx) {
    if (!state.hasImage) return;
    const isTe = window.ALIVE_LANG === "te" && window.ALIVE_I18N_TE;
    const cleanName = state.fileName.replace(/-/g, " ");
    el.watchTitle.textContent = isTe ? `${cleanName} — పెన్సిల్ గైడ్` : `${cleanName} — pencil guide`;
    el.watchCanvas.width = state.width;
    el.watchCanvas.height = state.height;
    el.watchModal.classList.add("open");
    renderPhotoWatchFrame(startStepIdx / 4);
    setAnimPlaying(true);
  }

  function closePhotoWatch() {
    setAnimPlaying(false);
    el.watchModal.classList.remove("open");
  }

  function resetPhoto() {
    closePhotoWatch();
    state.hasImage = false;
    state.baseGray = null;
    state.stages = [];
    el.fileInput.value = "";
    renderPhotoPanel();
  }

  window.initPhotoSketch = function () {
    el = {
      dropzone: document.getElementById("photoDropzone"),
      fileInput: document.getElementById("photoInput"),
      chooseBtn: document.getElementById("choosePhotoBtn"),
      resultCard: document.getElementById("photoResultCard"),
      photoTitle: document.getElementById("photoTitle"),
      stepsRow: document.getElementById("photoStepsRow"),
      watchBtn: document.getElementById("photoWatchBtn"),
      resetBtn: document.getElementById("photoResetBtn"),
      detailSlider: document.getElementById("photoDetail"),
      gridToggle: document.getElementById("photoGridToggle"),
      photoCoach: document.getElementById("photoCoach"),
      dlSheetBtn: document.getElementById("dlSheetBtn"),
      dlSketchBtn: document.getElementById("dlSketchBtn"),
      watchModal: document.getElementById("photoWatchModal"),
      watchTitle: document.getElementById("photoWatchTitle"),
      watchSub: document.getElementById("photoWatchSub"),
      watchCanvas: document.getElementById("photoWatchCanvas"),
      watchPlayBtn: document.getElementById("photoWatchPlay"),
      watchScrub: document.getElementById("photoWatchScrub"),
      watchTip: document.getElementById("photoWatchTip"),
      closeWatch: document.getElementById("closePhotoWatch")
    };

    if (!el.dropzone) return;

    el.chooseBtn.onclick = () => el.fileInput.click();
    el.fileInput.onchange = (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) loadImageFile(f);
    };

    // Drag & drop support
    el.dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.dropzone.classList.add("dragover");
    });
    el.dropzone.addEventListener("dragleave", () => el.dropzone.classList.remove("dragover"));
    el.dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      el.dropzone.classList.remove("dragover");
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) loadImageFile(f);
    });

    el.watchBtn.onclick = () => openPhotoWatch(0);
    el.resetBtn.onclick = resetPhoto;
    el.dlSheetBtn.onclick = downloadSheet;
    el.dlSketchBtn.onclick = downloadFinalSketch;

    let rebuildTimer = null;
    el.detailSlider.addEventListener("input", (e) => {
      state.detail = parseInt(e.target.value, 10) || 55;
      clearTimeout(rebuildTimer);
      rebuildTimer = setTimeout(buildStages, 70);
    });

    if (el.gridToggle) {
      el.gridToggle.onchange = (e) => {
        state.showGrid = !!e.target.checked;
        renderPhotoPanel();
      };
    }

    // Modal controls
    el.closeWatch.onclick = closePhotoWatch;
    el.watchModal.addEventListener("click", (e) => {
      if (e.target === el.watchModal) closePhotoWatch();
    });
    const togglePlay = () => {
      if (state.anim.playing) setAnimPlaying(false);
      else {
        if (state.anim.progress >= 0.995) renderPhotoWatchFrame(0);
        setAnimPlaying(true);
      }
    };
    el.watchCanvas.onclick = togglePlay;
    el.watchPlayBtn.onclick = togglePlay;
    el.watchScrub.addEventListener("input", (e) => {
      const target = parseFloat(e.target.value) / 1000;
      setAnimPlaying(false);
      renderPhotoWatchFrame(target);
    });

    window.addEventListener("keydown", (e) => {
      if (!el.watchModal.classList.contains("open")) return;
      if (e.key === "Escape") closePhotoWatch();
      else if (e.key === " ") {
        e.preventDefault();
        togglePlay();
      }
    });
    window.refreshPhotoLang = function () {
      if (state.hasImage) {
        renderPhotoPanel();
        if (el.watchModal.classList.contains("open")) {
          const isTe = window.ALIVE_LANG === "te" && window.ALIVE_I18N_TE;
          const t = isTe ? window.ALIVE_I18N_TE : null;
          const cleanName = state.fileName.replace(/-/g, " ");
          el.watchTitle.textContent = isTe ? `${cleanName} — పెన్సిల్ గైడ్` : `${cleanName} — pencil guide`;
          el.watchPlayBtn.textContent = state.anim.playing
            ? (t ? t.pause : "❚❚ Pause")
            : state.anim.progress >= 0.995
              ? (t ? t.replay : "↻ Replay")
              : (t ? t.play : "▶ Play");
          renderPhotoWatchFrame(state.anim.progress);
        }
      }
    };
  };
})();
