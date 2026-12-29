/* AliveSketch Studio — Interactive Engine
 * - Sequential stroke-by-stroke SVG animation engine (getTotalLength + stroke-dashoffset)
 * - Vector-backed HiDPI tracing canvas normalized to SVG viewBox (300×220)
 * - Pressure-aware pointer drawing, pen/wash/eraser, undo/redo, PNG export
 * - Per-day sketch persistence, search/phase filters, light/dark studio theme
 */
(function () {
  "use strict";

  const VIEW_W = 300;
  const VIEW_H = 220;
  const STORE_DONE = "alivesketch_v2_done";
  const STORE_OLD_DONE = "alivesketch_done";
  const STORE_SKETCHES = "alivesketch_v2_sketches";
  const STORE_THEME = "alivesketch_v2_theme";

  const lessons = window.ALIVE_LESSONS || [];
  if (!lessons.length) return;

  // Migrate progress from original AliveSketch if present
  function loadCompleted() {
    try {
      const saved = localStorage.getItem(STORE_DONE);
      if (saved) return new Set(JSON.parse(saved));
      const legacy = localStorage.getItem(STORE_OLD_DONE);
      if (legacy) return new Set(JSON.parse(legacy));
    } catch (_) { /* ignore storage errors */ }
    return new Set();
  }

  function loadSketches() {
    try {
      const raw = localStorage.getItem(STORE_SKETCHES);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  // Application state
  const state = {
    activeIdx: 0,
    activeStep: 0,
    phaseFilter: "all",
    searchQuery: "",
    showGuide: true,
    highlightNew: true,
    showGrid: false,
    guideOpacity: 0.6,
    speed: 1,
    isPlaying: false,
    tool: "pen",
    color: "#1e2320",
    brushSize: 3.5,
    completed: loadCompleted(),
    sketches: loadSketches(), // { [day]: Stroke[] }
    redoStacks: {},           // { [day]: Stroke[] }
    drawing: false,
    currentStroke: null,
    activePointerId: null,
    animRunId: 0,
    stepTimer: null
  };

  // DOM references
  const $ = (id) => document.getElementById(id);
  const el = {
    workspace: $("workspace"),
    tabStudio: $("tabStudio"),
    tabLessons: $("tabLessons"),
    progressRing: $("progressRing"),
    progressText: $("progressText"),
    themeToggle: $("themeToggle"),
    themeIcon: $("themeIcon"),
    themeLabel: $("themeLabel"),
    lessonSearch: $("lessonSearch"),
    dayList: $("dayList"),
    lessonPhase: $("lessonPhase"),
    lessonPrinciple: $("lessonPrinciple"),
    lessonTitle: $("lessonTitle"),
    lessonGoal: $("lessonGoal"),
    lessonTip: $("lessonTip"),
    toggleDone: $("toggleDone"),
    stepRail: $("stepRail"),
    stageFrame: $("stageFrame"),
    stageGrid: $("stageGrid"),
    sketchSvg: $("sketchSvg"),
    drawCanvas: $("drawCanvas"),
    stepBadge: $("stepBadge"),
    modeBadge: $("modeBadge"),
    prevStep: $("prevStep"),
    nextStep: $("nextStep"),
    playAnim: $("playAnim"),
    replayStep: $("replayStep"),
    speedSelect: $("speedSelect"),
    toggleGuide: $("toggleGuide"),
    toggleHighlight: $("toggleHighlight"),
    toggleGrid: $("toggleGrid"),
    brushSize: $("brushSize"),
    guideOpacity: $("guideOpacity"),
    undoBtn: $("undoBtn"),
    redoBtn: $("redoBtn"),
    clearCanvas: $("clearCanvas"),
    exportPng: $("exportPng"),
    stepHeading: $("stepHeading"),
    stepInstruction: $("stepInstruction"),
    toast: $("toast")
  };

  const ctx = el.drawCanvas.getContext("2d");

  // ── Toast notifications ──
  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 1900);
  }

  // ── Persistence helpers ──
  function saveCompleted() {
    try {
      localStorage.setItem(STORE_DONE, JSON.stringify([...state.completed]));
    } catch (_) { /* ignore */ }
  }

  function saveSketches() {
    try {
      localStorage.setItem(STORE_SKETCHES, JSON.stringify(state.sketches));
    } catch (_) {
      showToast("Storage full — export PNG to keep your sketch");
    }
  }

  // ── Theme handling ──
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    el.themeIcon.textContent = isDark ? "☀" : "☾";
    el.themeLabel.textContent = isDark ? "Light" : "Dark";
    try {
      localStorage.setItem(STORE_THEME, isDark ? "dark" : "light");
    } catch (_) { /* ignore */ }
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(STORE_THEME); } catch (_) { /* ignore */ }
    if (saved) {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }
  }

  // ── Progress ring ──
  function renderProgress() {
    const count = state.completed.size;
    const total = lessons.length;
    const circ = 2 * Math.PI * 11;
    el.progressRing.style.strokeDashoffset = String(circ * (1 - count / total));
    el.progressText.textContent = `${count} / ${total} Days`;
  }

  // ── Sidebar Day List ──
  function renderDayList() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = lessons
      .map((lesson, idx) => ({ lesson, idx }))
      .filter(({ lesson }) => {
        if (state.phaseFilter !== "all" && String(lesson.phase) !== state.phaseFilter) {
          return false;
        }
        if (!q) return true;
        return (
          lesson.title.toLowerCase().includes(q) ||
          lesson.principle.toLowerCase().includes(q) ||
          `day ${lesson.day}`.includes(q)
        );
      });

    el.dayList.innerHTML = "";
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "empty-list";
      empty.textContent = "No matching lessons found.";
      el.dayList.appendChild(empty);
      return;
    }

    filtered.forEach(({ lesson, idx }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isDone = state.completed.has(lesson.day);
      const hasSketch = (state.sketches[lesson.day] || []).length > 0;
      btn.className =
        "day-btn" +
        (idx === state.activeIdx ? " active" : "") +
        (isDone ? " completed" : "");
      btn.innerHTML = `
        <span class="day-num">${isDone ? "✓" : lesson.day}</span>
        <span class="day-meta">
          <span class="day-title">${lesson.title}</span>
          <span class="day-sub">
            ${hasSketch ? '<span class="sketch-dot" title="Has saved sketch"></span>' : ""}
            <span>${lesson.principle}</span>
          </span>
        </span>
      `;
      btn.onclick = () => selectLesson(idx);
      el.dayList.appendChild(btn);
    });
  }

  // ── Sequential Stroke-by-Stroke SVG Animation ──
  function cancelAnimation() {
    state.animRunId += 1;
    if (state.stepTimer) {
      clearTimeout(state.stepTimer);
      state.stepTimer = null;
    }
  }

  function stopPlayback() {
    state.isPlaying = false;
    el.playAnim.textContent = "▶ Animate All";
    el.playAnim.classList.remove("secondary");
    el.playAnim.classList.add("accent");
    cancelAnimation();
  }

  function measureLength(node) {
    try {
      if (typeof node.getTotalLength === "function") {
        const len = node.getTotalLength();
        if (Number.isFinite(len) && len > 0) return len;
      }
    } catch (_) { /* ignore */ }
    return 0;
  }

  function buildLessonSvg(lesson, upToStep) {
    const svgNS = "http://www.w3.org/2000/svg";
    el.sketchSvg.innerHTML = "";
    const newNodes = [];

    for (let i = 0; i <= upToStep; i++) {
      const step = lesson.steps[i];
      const isCurrent = i === upToStep;
      const g = document.createElementNS(svgNS, "g");
      g.setAttribute("data-step", String(i));
      g.innerHTML = step.svg;

      const children = [...g.children];
      children.forEach((child) => {
        if (isCurrent) {
          child.classList.add("is-new");
        } else if (child.classList.contains("guide")) {
          // Gently recede earlier dashed guide lines once newer steps land
          const laterFades = lesson.steps
            .slice(i + 1, upToStep + 1)
            .some((s) => s.fadeGuides);
          if (laterFades) {
            child.classList.add("prev-guide");
          }
        }
        if (isCurrent) newNodes.push(child);
      });

      el.sketchSvg.appendChild(g);
    }

    el.sketchSvg.classList.toggle("highlight-new", state.highlightNew);
    el.sketchSvg.style.opacity = state.showGuide ? String(state.guideOpacity) : "0";
    return newNodes;
  }

  function animateNodes(nodes, runId, onDone) {
    if (!nodes.length) {
      if (onDone) onDone();
      return;
    }

    const speed = state.speed || 1;
    let index = 0;

    // Hide all new nodes initially so they sketch in one by one
    nodes.forEach((node) => {
      const isFill = node.classList.contains("ink-fill") || node.classList.contains("soft-fill");
      if (isFill) {
        node.style.opacity = "0";
        node.style.transition = "none";
      } else {
        const len = measureLength(node);
        if (len > 0) {
          node.dataset.origDash = node.getAttribute("stroke-dasharray") || "";
          node.style.strokeDasharray = `${len} ${len}`;
          node.style.strokeDashoffset = `${len}`;
          node.style.transition = "none";
        } else {
          node.style.opacity = "0";
          node.style.transition = "none";
        }
      }
    });

    function runNext() {
      if (runId !== state.animRunId) return;
      if (index >= nodes.length) {
        if (onDone) onDone();
        return;
      }

      const node = nodes[index++];
      const isFill = node.classList.contains("ink-fill") || node.classList.contains("soft-fill");
      const len = isFill ? 0 : measureLength(node);

      if (isFill || len === 0) {
        const dur = Math.max(90, 220 / speed);
        requestAnimationFrame(() => {
          if (runId !== state.animRunId) return;
          node.style.transition = `opacity ${dur}ms ease`;
          node.style.opacity = "";
          state.stepTimer = setTimeout(runNext, dur * 0.55);
        });
        return;
      }

      // Scale duration naturally with stroke length for human hand feel
      const rawDur = Math.min(720, Math.max(190, len * 3.1));
      const dur = rawDur / speed;
      const isGuide = node.classList.contains("guide");

      requestAnimationFrame(() => {
        if (runId !== state.animRunId) return;
        node.style.transition = `stroke-dashoffset ${dur}ms cubic-bezier(0.37, 0, 0.25, 1)`;
        node.style.strokeDashoffset = "0";

        state.stepTimer = setTimeout(() => {
          if (runId !== state.animRunId) return;
          // Restore clean CSS dashed style for construction guides after animation ends
          node.style.transition = "";
          if (isGuide) {
            node.style.strokeDasharray = "";
            node.style.strokeDashoffset = "";
          }
          runNext();
        }, dur + 35 / speed);
      });
    }

    runNext();
  }

  function renderLesson(animate = true, onAnimComplete = null) {
    const lesson = lessons[state.activeIdx];
    const step = lesson.steps[state.activeStep];
    const totalSteps = lesson.steps.length;

    el.lessonPhase.textContent = lesson.phaseLabel;
    el.lessonPrinciple.textContent = lesson.principle;
    el.lessonTitle.textContent = `Day ${lesson.day} — ${lesson.title}`;
    el.lessonGoal.textContent = lesson.goal;
    el.lessonTip.textContent = lesson.tip;
    el.stepBadge.textContent = `Step ${state.activeStep + 1} of ${totalSteps}`;
    el.stepHeading.textContent = `Step ${state.activeStep + 1} · ${step.label}`;
    el.stepInstruction.textContent = step.text;

    el.prevStep.disabled = state.activeStep === 0;
    el.nextStep.disabled = state.activeStep >= totalSteps - 1;

    const isDone = state.completed.has(lesson.day);
    el.toggleDone.textContent = isDone ? "✓ Day Completed" : "Mark Day Complete";
    el.toggleDone.className = isDone ? "btn done" : "btn secondary";

    // Render step rail pills
    el.stepRail.innerHTML = "";
    lesson.steps.forEach((st, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "step-pill" +
        (idx === state.activeStep ? " active" : "") +
        (idx < state.activeStep ? " reached" : "");
      btn.innerHTML = `
        <span class="step-pill-num">Step ${idx + 1}</span>
        <span class="step-pill-name">${st.label}</span>
      `;
      btn.onclick = () => {
        stopPlayback();
        state.activeStep = idx;
        renderLesson(true);
      };
      el.stepRail.appendChild(btn);
    });

    // Build and optionally animate SVG strokes
    cancelAnimation();
    const runId = state.animRunId;
    const newNodes = buildLessonSvg(lesson, state.activeStep);
    if (animate) {
      animateNodes(newNodes, runId, onAnimComplete);
    } else if (onAnimComplete) {
      onAnimComplete();
    }

    updateUndoRedoButtons();
    renderCanvas();
  }

  function selectLesson(idx) {
    stopPlayback();
    state.activeIdx = idx;
    state.activeStep = 0;
    renderDayList();
    renderLesson(true);
    // On mobile, switch straight to Studio canvas when picking a day
    if (window.innerWidth <= 900) {
      setMobileView("studio");
    }
  }

  function playAllSteps() {
    if (state.isPlaying) {
      stopPlayback();
      return;
    }
    const lesson = lessons[state.activeIdx];
    state.isPlaying = true;
    state.activeStep = 0;
    el.playAnim.textContent = "■ Stop";
    el.playAnim.classList.remove("accent");
    el.playAnim.classList.add("secondary");

    function playCurrentStep() {
      if (!state.isPlaying) return;
      renderLesson(true, () => {
        if (!state.isPlaying) return;
        const hold = Math.max(320, 750 / state.speed);
        state.stepTimer = setTimeout(() => {
          if (!state.isPlaying) return;
          if (state.activeStep < lesson.steps.length - 1) {
            state.activeStep++;
            playCurrentStep();
          } else {
            stopPlayback();
          }
        }, hold);
      });
    }

    playCurrentStep();
  }

  // ── Vector Tracing Canvas (normalized to 300×220 viewBox) ──
  function getActiveDay() {
    return lessons[state.activeIdx].day;
  }

  function getDayStrokes(day = getActiveDay()) {
    if (!state.sketches[day]) state.sketches[day] = [];
    return state.sketches[day];
  }

  function updateUndoRedoButtons() {
    const day = getActiveDay();
    el.undoBtn.disabled = getDayStrokes(day).length === 0;
    el.redoBtn.disabled = (state.redoStacks[day] || []).length === 0;
  }

  function resizeCanvas() {
    const rect = el.stageFrame.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (el.drawCanvas.width !== w || el.drawCanvas.height !== h) {
      el.drawCanvas.width = w;
      el.drawCanvas.height = h;
    }
    renderCanvas();
  }

  function drawStrokePath(targetCtx, stroke, scaleX, scaleY) {
    const pts = stroke.points;
    if (!pts || !pts.length) return;

    targetCtx.save();
    targetCtx.lineCap = "round";
    targetCtx.lineJoin = "round";

    if (stroke.tool === "eraser") {
      targetCtx.globalCompositeOperation = "destination-out";
      targetCtx.strokeStyle = "rgba(0,0,0,1)";
      targetCtx.fillStyle = "rgba(0,0,0,1)";
    } else if (stroke.tool === "marker") {
      targetCtx.globalCompositeOperation = "source-over";
      targetCtx.globalAlpha = 0.32;
      targetCtx.strokeStyle = stroke.color;
      targetCtx.fillStyle = stroke.color;
    } else {
      targetCtx.globalCompositeOperation = "source-over";
      targetCtx.globalAlpha = 1;
      targetCtx.strokeStyle = stroke.color;
      targetCtx.fillStyle = stroke.color;
    }

    const baseWidth = stroke.size * (stroke.tool === "marker" ? 2.4 : stroke.tool === "eraser" ? 3.2 : 1) * scaleX;

    if (pts.length === 1) {
      targetCtx.beginPath();
      targetCtx.arc(pts[0].x * scaleX, pts[0].y * scaleY, Math.max(0.8, baseWidth * 0.5), 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
      return;
    }

    // Smooth quadratic midpoint spline with subtle pressure variation
    targetCtx.beginPath();
    targetCtx.lineWidth = baseWidth * (0.75 + (pts[0].p || 0.5) * 0.5);
    targetCtx.moveTo(pts[0].x * scaleX, pts[0].y * scaleY);

    for (let i = 1; i < pts.length - 1; i++) {
      const mx = ((pts[i].x + pts[i + 1].x) * 0.5) * scaleX;
      const my = ((pts[i].y + pts[i + 1].y) * 0.5) * scaleY;
      targetCtx.quadraticCurveTo(pts[i].x * scaleX, pts[i].y * scaleY, mx, my);
    }

    const last = pts[pts.length - 1];
    targetCtx.lineTo(last.x * scaleX, last.y * scaleY);
    targetCtx.stroke();
    targetCtx.restore();
  }

  function renderCanvas() {
    const w = el.drawCanvas.width;
    const h = el.drawCanvas.height;
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);

    const scaleX = w / VIEW_W;
    const scaleY = h / VIEW_H;
    const strokes = getDayStrokes();
    for (let i = 0; i < strokes.length; i++) {
      drawStrokePath(ctx, strokes[i], scaleX, scaleY);
    }
    if (state.currentStroke) {
      drawStrokePath(ctx, state.currentStroke, scaleX, scaleY);
    }
  }

  function eventToViewBox(e) {
    const rect = el.drawCanvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * VIEW_W;
    const y = ((e.clientY - rect.top) / rect.height) * VIEW_H;
    const p = e.pointerType === "pen" && e.pressure > 0 ? Math.min(1, Math.max(0.15, e.pressure)) : 0.5;
    return {
      x: Math.round(x * 100) / 100,
      y: Math.round(y * 100) / 100,
      p: Math.round(p * 100) / 100
    };
  }

  function onPointerDown(e) {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    el.drawCanvas.setPointerCapture(e.pointerId);
    state.drawing = true;
    state.activePointerId = e.pointerId;
    state.currentStroke = {
      tool: state.tool,
      color: state.color,
      size: state.brushSize,
      points: [eventToViewBox(e)]
    };
    renderCanvas();
  }

  function onPointerMove(e) {
    if (!state.drawing || e.pointerId !== state.activePointerId || !state.currentStroke) return;
    e.preventDefault();
    const pt = eventToViewBox(e);
    const pts = state.currentStroke.points;
    const prev = pts[pts.length - 1];
    // Skip jittery sub-pixel points for lean storage
    const dx = pt.x - prev.x;
    const dy = pt.y - prev.y;
    if (dx * dx + dy * dy < 0.35) return;
    pts.push(pt);
    renderCanvas();
  }

  function onPointerUp(e) {
    if (!state.drawing || e.pointerId !== state.activePointerId) return;
    state.drawing = false;
    state.activePointerId = null;
    if (state.currentStroke && state.currentStroke.points.length) {
      const day = getActiveDay();
      getDayStrokes(day).push(state.currentStroke);
      state.redoStacks[day] = [];
      state.currentStroke = null;
      saveSketches();
      updateUndoRedoButtons();
      renderDayList();
      renderCanvas();
    }
  }

  el.drawCanvas.addEventListener("pointerdown", onPointerDown);
  el.drawCanvas.addEventListener("pointermove", onPointerMove);
  el.drawCanvas.addEventListener("pointerup", onPointerUp);
  el.drawCanvas.addEventListener("pointercancel", onPointerUp);

  function undoStroke() {
    const day = getActiveDay();
    const strokes = getDayStrokes(day);
    if (!strokes.length) return;
    if (!state.redoStacks[day]) state.redoStacks[day] = [];
    state.redoStacks[day].push(strokes.pop());
    saveSketches();
    updateUndoRedoButtons();
    renderDayList();
    renderCanvas();
  }

  function redoStroke() {
    const day = getActiveDay();
    const redo = state.redoStacks[day] || [];
    if (!redo.length) return;
    getDayStrokes(day).push(redo.pop());
    saveSketches();
    updateUndoRedoButtons();
    renderDayList();
    renderCanvas();
  }

  function clearDayCanvas() {
    const day = getActiveDay();
    const strokes = getDayStrokes(day);
    if (!strokes.length) return;
    state.sketches[day] = [];
    state.redoStacks[day] = [];
    saveSketches();
    updateUndoRedoButtons();
    renderDayList();
    renderCanvas();
    showToast("Canvas cleared");
  }

  // ── Export high-res PNG (paper + optional guide + vector sketch) ──
  function exportPng() {
    const outW = 1200;
    const outH = 880;
    const out = document.createElement("canvas");
    out.width = outW;
    out.height = outH;
    const octx = out.getContext("2d");

    // Warm paper backdrop matching current theme
    const cs = getComputedStyle(document.documentElement);
    octx.fillStyle = cs.getPropertyValue("--paper").trim() || "#fffdf8";
    octx.fillRect(0, 0, outW, outH);

    const drawUserStrokesAndSave = () => {
      // Composite transparent user strokes layer so eraser works cleanly
      const layer = document.createElement("canvas");
      layer.width = outW;
      layer.height = outH;
      const lctx = layer.getContext("2d");
      const strokes = getDayStrokes();
      for (let i = 0; i < strokes.length; i++) {
        drawStrokePath(lctx, strokes[i], outW / VIEW_W, outH / VIEW_H);
      }
      octx.drawImage(layer, 0, 0);

      const lesson = lessons[state.activeIdx];
      const link = document.createElement("a");
      link.download = `alivesketch-day-${String(lesson.day).padStart(2, "0")}.png`;
      link.href = out.toDataURL("image/png");
      link.click();
      showToast(`Exported Day ${lesson.day} PNG`);
    };

    if (!state.showGuide) {
      drawUserStrokesAndSave();
      return;
    }

    // Serialize current visible SVG guide cleanly with computed colors
    const clone = el.sketchSvg.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", String(outW));
    clone.setAttribute("height", String(outH));
    clone.style.opacity = String(state.guideOpacity);

    const strokeCol = cs.getPropertyValue("--stroke-color").trim() || "#1e2320";
    const softCol = cs.getPropertyValue("--ink-soft").trim() || "#4e5651";
    const guideCol = cs.getPropertyValue("--guide-color").trim() || "#cc5232";
    const washCol = cs.getPropertyValue("--wash").trim() || "rgba(204,82,50,0.1)";

    clone.querySelectorAll("*").forEach((n) => {
      if (n.classList.contains("stroke")) {
        n.setAttribute("fill", "none");
        n.setAttribute("stroke", state.highlightNew && n.classList.contains("is-new") ? guideCol : strokeCol);
        n.setAttribute("stroke-width", "3.1");
        n.setAttribute("stroke-linecap", "round");
        n.setAttribute("stroke-linejoin", "round");
      } else if (n.classList.contains("thin")) {
        n.setAttribute("fill", "none");
        n.setAttribute("stroke", state.highlightNew && n.classList.contains("is-new") ? guideCol : softCol);
        n.setAttribute("stroke-width", "1.8");
        n.setAttribute("stroke-linecap", "round");
        n.setAttribute("stroke-linejoin", "round");
      } else if (n.classList.contains("guide")) {
        n.setAttribute("fill", "none");
        n.setAttribute("stroke", guideCol);
        n.setAttribute("stroke-width", "2.3");
        n.setAttribute("stroke-dasharray", "5 6");
        n.setAttribute("stroke-linecap", "round");
      } else if (n.classList.contains("ink-fill")) {
        n.setAttribute("fill", strokeCol);
        n.setAttribute("stroke", "none");
      } else if (n.classList.contains("soft-fill")) {
        n.setAttribute("fill", washCol);
        n.setAttribute("stroke", "none");
      }
      if (n.classList.contains("prev-guide")) {
        n.setAttribute("opacity", "0.24");
      }
      n.style.strokeDasharray = "";
      n.style.strokeDashoffset = "";
      n.style.opacity = "";
    });

    const xml = new XMLSerializer().serializeToString(clone);
    const img = new Image();
    const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      octx.save();
      octx.globalAlpha = state.guideOpacity;
      octx.drawImage(img, 0, 0, outW, outH);
      octx.restore();
      URL.revokeObjectURL(url);
      drawUserStrokesAndSave();
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      drawUserStrokesAndSave();
    };
    img.src = url;
  }

  // ── UI Mode Badge ──
  function updateModeBadge() {
    const label = state.tool === "pen" ? "Pen" : state.tool === "marker" ? "Wash" : "Eraser";
    el.modeBadge.textContent = `${label} · ${state.brushSize}px`;
  }

  // ── Mobile View Switch ──
  function setMobileView(view) {
    el.workspace.setAttribute("data-view", view);
    const isStudio = view === "studio";
    el.tabStudio.classList.toggle("active", isStudio);
    el.tabLessons.classList.toggle("active", !isStudio);
    el.tabStudio.setAttribute("aria-selected", String(isStudio));
    el.tabLessons.setAttribute("aria-selected", String(!isStudio));
    if (isStudio) requestAnimationFrame(resizeCanvas);
  }

  // ── Wire Controls ──
  el.tabStudio.onclick = () => setMobileView("studio");
  el.tabLessons.onclick = () => setMobileView("lessons");

  el.themeToggle.onclick = () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  };

  el.lessonSearch.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderDayList();
  });

  document.querySelectorAll(".phase-tab").forEach((tab) => {
    tab.onclick = () => {
      document.querySelectorAll(".phase-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.phaseFilter = tab.dataset.phase;
      renderDayList();
    };
  });

  el.prevStep.onclick = () => {
    stopPlayback();
    if (state.activeStep > 0) {
      state.activeStep--;
      renderLesson(true);
    }
  };

  el.nextStep.onclick = () => {
    stopPlayback();
    const total = lessons[state.activeIdx].steps.length;
    if (state.activeStep < total - 1) {
      state.activeStep++;
      renderLesson(true);
    }
  };

  el.playAnim.onclick = playAllSteps;
  el.replayStep.onclick = () => {
    stopPlayback();
    renderLesson(true);
  };

  el.speedSelect.onchange = (e) => {
    state.speed = parseFloat(e.target.value) || 1;
  };

  el.toggleGuide.onclick = () => {
    state.showGuide = !state.showGuide;
    el.toggleGuide.classList.toggle("active", state.showGuide);
    el.sketchSvg.style.opacity = state.showGuide ? String(state.guideOpacity) : "0";
  };

  el.toggleHighlight.onclick = () => {
    state.highlightNew = !state.highlightNew;
    el.toggleHighlight.classList.toggle("active", state.highlightNew);
    el.sketchSvg.classList.toggle("highlight-new", state.highlightNew);
  };

  el.toggleGrid.onclick = () => {
    state.showGrid = !state.showGrid;
    el.toggleGrid.classList.toggle("active", state.showGrid);
    el.stageGrid.classList.toggle("visible", state.showGrid);
  };

  el.toggleDone.onclick = () => {
    const day = getActiveDay();
    if (state.completed.has(day)) {
      state.completed.delete(day);
      showToast(`Day ${day} unmarked`);
    } else {
      state.completed.add(day);
      showToast(`Day ${day} complete!`);
    }
    saveCompleted();
    renderProgress();
    renderDayList();
    renderLesson(false);
  };

  document.querySelectorAll("[data-tool]").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll("[data-tool]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.tool = btn.dataset.tool;
      el.drawCanvas.style.cursor = state.tool === "eraser" ? "cell" : "crosshair";
      updateModeBadge();
    };
  });

  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.onclick = () => {
      document.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
      sw.classList.add("active");
      state.color = sw.dataset.color;
      if (state.tool === "eraser") {
        document.querySelector('[data-tool="pen"]').click();
      }
    };
  });

  el.brushSize.addEventListener("input", (e) => {
    state.brushSize = parseFloat(e.target.value) || 3.5;
    updateModeBadge();
  });

  el.guideOpacity.addEventListener("input", (e) => {
    state.guideOpacity = parseFloat(e.target.value) || 0.6;
    if (state.showGuide) el.sketchSvg.style.opacity = String(state.guideOpacity);
  });

  el.undoBtn.onclick = undoStroke;
  el.redoBtn.onclick = redoStroke;
  el.clearCanvas.onclick = clearDayCanvas;
  el.exportPng.onclick = exportPng;

  // Keyboard shortcuts (ignored while typing in search box)
  window.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) redoStroke();
      else undoStroke();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
      e.preventDefault();
      redoStroke();
      return;
    }

    if (e.key === "ArrowRight") {
      e.preventDefault();
      el.nextStep.click();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      el.prevStep.click();
    } else if (e.key === " ") {
      e.preventDefault();
      el.playAnim.click();
    } else if (e.key.toLowerCase() === "g") {
      el.toggleGuide.click();
    } else if (e.key.toLowerCase() === "d") {
      el.toggleDone.click();
    }
  });

  // Keep canvas crisp on resize
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => resizeCanvas()).observe(el.stageFrame);
  } else {
    window.addEventListener("resize", resizeCanvas);
  }

  // ── Initial Boot ──
  initTheme();
  renderProgress();
  renderDayList();
  updateModeBadge();
  resizeCanvas();
  renderLesson(true);
})();
