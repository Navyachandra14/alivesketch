/* AliveSketch — Simple 90-Day 3-Panel Pencil Board Engine
 * Every day renders 3 separate panels: Tree, House, and Animal/Person.
 * Each panel displays all 4 steps side-by-side + an optional minimal animated pencil player.
 */
(function () {
  "use strict";

  const TOTAL_DAYS = 90;
  const SVG_NS = "http://www.w3.org/2000/svg";
  const STORE_DONE = "alivesketch_90_done";   // { "1": { tree: true, house: false, living: true } }
  const STORE_DAY = "alivesketch_90_day";
  const STORE_THEME = "alivesketch_90_theme";

  const trees = window.ALIVE_TREES || [];
  const houses = window.ALIVE_HOUSES || [];
  const living = window.ALIVE_LIVING || [];
  if (!trees.length || !houses.length || !living.length) return;
  if (typeof window.applyTeacherGuides === "function") window.applyTeacherGuides();

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) { /* ignore */ }
  }

  const state = {
    day: Math.max(1, Math.min(TOTAL_DAYS, parseInt(loadJson(STORE_DAY, 1), 10) || 1)),
    doneMap: loadJson(STORE_DONE, {})
  };

  const $ = (id) => document.getElementById(id);
  const el = {
    prevDay: $("prevDay"),
    nextDay: $("nextDay"),
    daySelect: $("daySelect"),
    statText: $("statText"),
    printBtn: $("printBtn"),
    themeBtn: $("themeBtn"),
    dayTitle: $("dayTitle"),
    dayProgressText: $("dayProgressText"),
    board: $("board"),
    daysGrid: $("daysGrid"),
    watchModal: $("watchModal"),
    watchTitle: $("watchTitle"),
    watchSub: $("watchSub"),
    closeWatch: $("closeWatch"),
    watchStage: $("watchStage"),
    watchArt: $("watchArt"),
    watchPencil: $("watchPencil"),
    watchPlayBtn: $("watchPlayBtn"),
    watchScrub: $("watchScrub"),
    watchTip: $("watchTip")
  };

  // ── Theme ──
  function applyTheme(t) {
    const dark = t === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    el.themeBtn.textContent = dark ? "☀" : "☾";
    el.themeBtn.title = dark ? "Switch to light mode" : "Switch to dark mode";
    saveJson(STORE_THEME, dark ? "dark" : "light");
  }

  // ── Populate Day Selector ──
  function initDaySelect() {
    el.daySelect.innerHTML = "";
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      const opt = document.createElement("option");
      opt.value = String(d);
      opt.textContent = `Day ${d}`;
      el.daySelect.appendChild(opt);
    }
  }

  function getDayRecord(d) {
    return state.doneMap[d] || { tree: false, house: false, living: false };
  }

  function countDoneForDay(d) {
    const r = getDayRecord(d);
    return (r.tree ? 1 : 0) + (r.house ? 1 : 0) + (r.living ? 1 : 0);
  }

  function getTotalCompleteDays() {
    let n = 0;
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      if (countDoneForDay(d) === 3) n++;
    }
    return n;
  }

  function togglePanelDone(day, slot) {
    const rec = { ...getDayRecord(day) };
    rec[slot] = !rec[slot];
    state.doneMap[day] = rec;
    saveJson(STORE_DONE, state.doneMap);
    render();
  }

  function buildCumulativeInner(item, upToIdx) {
    let out = "";
    for (let j = 0; j <= upToIdx; j++) {
      out += `<g class="${j < upToIdx ? "is-past" : ""}">${item.steps[j].svg}</g>`;
    }
    return out;
  }

  // ── Render 3-Panel Daily Board ──
  function renderBoard() {
    const d = state.day;
    const i = d - 1;
    const rec = getDayRecord(d);
    const doneCount = countDoneForDay(d);

    el.daySelect.value = String(d);
    el.prevDay.disabled = d <= 1;
    el.nextDay.disabled = d >= TOTAL_DAYS;
    el.dayTitle.textContent = `Day ${d} of ${TOTAL_DAYS}`;
    el.dayProgressText.textContent = `${doneCount} of 3 drawn · Pure pencil, simple shapes & numbers`;
    el.statText.textContent = `${getTotalCompleteDays()}/${TOTAL_DAYS} days`;

    const slots = [
      { key: "tree", label: "Tree", item: trees[i] },
      { key: "house", label: "House", item: houses[i] },
      { key: "living", label: living[i].category, item: living[i] }
    ];

    el.board.innerHTML = "";

    slots.forEach(({ key, label, item }) => {
      const isDone = !!rec[key];
      const card = document.createElement("article");
      card.className = "panel-card";

      const head = document.createElement("div");
      head.className = "panel-head";
      head.innerHTML = `
        <div class="panel-title-wrap">
          <span class="panel-tag">${label}</span>
          <span class="panel-title">${item.title}</span>
          <span class="seed-pill">Start with: <strong>${item.symbol}</strong></span>
        </div>
      `;

      const actions = document.createElement("div");
      actions.className = "panel-actions";

      const watchBtn = document.createElement("button");
      watchBtn.type = "button";
      watchBtn.className = "btn";
      watchBtn.textContent = "▶ Watch";
      watchBtn.onclick = () => openWatch(item, 0);

      const doneBtn = document.createElement("button");
      doneBtn.type = "button";
      doneBtn.className = "btn" + (isDone ? " is-done" : "");
      doneBtn.textContent = isDone ? "✓ Done" : "Mark done";
      doneBtn.onclick = () => togglePanelDone(d, key);

      actions.appendChild(watchBtn);
      actions.appendChild(doneBtn);
      head.appendChild(actions);

      const row = document.createElement("div");
      row.className = "steps-row";

      item.steps.forEach((step, idx) => {
        const box = document.createElement("button");
        box.type = "button";
        box.className = "step-box";
        box.title = `Watch from Step ${idx + 1}`;
        box.innerHTML = `
          <div class="step-canvas">
            <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid meet">
              <g class="pencil-art">${buildCumulativeInner(item, idx)}</g>
            </svg>
          </div>
          <div class="step-caption">
            <span class="step-num">${idx + 1}.</span>
            <span class="step-name">${step.label}</span>
          </div>
        `;
        box.onclick = () => openWatch(item, idx);
        row.appendChild(box);
      });

      card.appendChild(head);
      card.appendChild(row);

      const drawer = document.createElement("details");
      drawer.className = "guide-drawer";
      drawer.open = true;
      drawer.innerHTML = `
        <summary>How to draw this (step-by-step teacher guide)</summary>
        <div class="guide-content">
          <ol class="guide-steps-list">
            ${item.steps.map((st, idx) => `
              <li>
                <span class="guide-num">${idx + 1}</span>
                <span class="guide-body">
                  <strong>${st.label}</strong>
                  <span class="pressure-tag">${st.pressure || st.weight}</span>
                  <span class="guide-desc">${st.text}</span>
                </span>
              </li>
            `).join("")}
          </ol>
          ${item.proSecret ? `<div class="pro-secret"><strong>Level-up tip:</strong> ${item.proSecret}</div>` : ""}
        </div>
      `;
      card.appendChild(drawer);
      el.board.appendChild(card);
    });
  }

  // ── GitHub-style 90-day contribution grid ──
  function renderGrid() {
    el.daysGrid.innerHTML = "";
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      const cnt = countDoneForDay(d);
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className =
        "day-cell" +
        (cnt > 0 ? ` lv${cnt}` : "") +
        (d === state.day ? " current" : "");
      cell.title = `Day ${d} — ${cnt}/3 done (${trees[d - 1].title}, ${houses[d - 1].title}, ${living[d - 1].title})`;
      cell.textContent = String(d);
      cell.setAttribute("aria-label", `Day ${d}`);
      cell.onclick = () => goToDay(d);
      el.daysGrid.appendChild(cell);
    }
  }

  function goToDay(d) {
    state.day = Math.max(1, Math.min(TOTAL_DAYS, d));
    saveJson(STORE_DAY, state.day);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    renderBoard();
    renderGrid();
  }

  // ── Minimal Animated Pencil Watch Modal ──
  const watch = {
    item: null,
    strokes: [],
    stepStarts: [],
    totalDur: 1,
    t: 0,
    playing: false,
    raf: null,
    lastTs: null
  };

  function safeLen(n) {
    try {
      if (typeof n.getTotalLength === "function") {
        const l = n.getTotalLength();
        if (Number.isFinite(l) && l > 0) return l;
      }
    } catch (_) { /* ignore */ }
    return 0;
  }

  function safePt(n, d) {
    try {
      if (typeof n.getPointAtLength === "function") return n.getPointAtLength(d);
    } catch (_) { /* ignore */ }
    return null;
  }

  function ease(p) {
    return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  }

  function buildWatchTimeline(item) {
    el.watchArt.innerHTML = "";
    const strokes = [];
    const stepStarts = [];
    let t = 0.05;

    item.steps.forEach((step, sIdx) => {
      stepStarts.push(t);
      const g = document.createElementNS(SVG_NS, "g");
      g.innerHTML = step.svg;
      el.watchArt.appendChild(g);
      [...g.children].forEach((n) => {
        const isDot = n.classList.contains("pdot");
        const isGuide = n.classList.contains("p2h");
        const isShade = n.classList.contains("pshade");
        const len = isDot ? 0 : safeLen(n);
        if (isDot || len === 0) {
          const pt = {
            x: parseFloat(n.getAttribute("cx") || "160"),
            y: parseFloat(n.getAttribute("cy") || "120")
          };
          strokes.push({ n, sIdx, isDot: true, isGuide, len: 0, start: t, end: t + 0.14, sPt: pt, ePt: pt });
          t += 0.22;
        } else {
          const dur = Math.min(1.2, Math.max(0.22, len * (isShade ? 0.0042 : 0.0056)));
          strokes.push({
            n, sIdx, isDot: false, isGuide, len,
            start: t, end: t + dur,
            sPt: safePt(n, 0), ePt: safePt(n, len)
          });
          t += dur + 0.07;
        }
      });
      t += 0.22;
    });

    watch.strokes = strokes;
    watch.stepStarts = stepStarts;
    watch.totalDur = Math.max(0.5, t);
  }

  function renderWatchFrame(t) {
    watch.t = Math.max(0, Math.min(watch.totalDur, t));
    let curStep = 0;
    for (let i = watch.stepStarts.length - 1; i >= 0; i--) {
      if (watch.t >= watch.stepStarts[i]) { curStep = i; break; }
    }

    let tip = null;
    for (let i = 0; i < watch.strokes.length; i++) {
      const s = watch.strokes[i];
      s.n.classList.toggle("is-past", s.sIdx < curStep);
      if (watch.t >= s.end) {
        s.n.style.visibility = "visible";
        if (s.isDot) s.n.style.opacity = "1";
        else { s.n.style.strokeDasharray = s.isGuide ? "4 4" : ""; s.n.style.strokeDashoffset = "0"; }
      } else if (watch.t > s.start) {
        const p = ease((watch.t - s.start) / (s.end - s.start));
        s.n.style.visibility = "visible";
        if (s.isDot) { s.n.style.opacity = String(p); tip = s.sPt; }
        else {
          s.n.style.strokeDasharray = `${s.len} ${s.len}`;
          s.n.style.strokeDashoffset = `${s.len * (1 - p)}`;
          tip = safePt(s.n, s.len * p);
        }
      } else {
        s.n.style.visibility = "hidden";
      }
    }

    if (tip && watch.playing) {
      el.watchPencil.style.display = "block";
      el.watchPencil.setAttribute("transform", `translate(${tip.x.toFixed(1)}, ${tip.y.toFixed(1)})`);
    } else {
      el.watchPencil.style.display = "none";
    }

    el.watchScrub.value = String(Math.round((watch.t / watch.totalDur) * 1000));
    const st = watch.item.steps[curStep];
    el.watchSub.textContent = `Step ${curStep + 1} of 4 · ${st.label} · ${st.pressure || st.weight}`;
    el.watchTip.textContent = st.text;
  }

  function stopWatchRaf() {
    if (watch.raf != null) { cancelAnimationFrame(watch.raf); watch.raf = null; }
    watch.lastTs = null;
  }

  function setWatchPlaying(p) {
    watch.playing = p;
    if (p) {
      el.watchPlayBtn.textContent = "❚❚ Pause";
      watch.lastTs = performance.now();
      watch.raf = requestAnimationFrame(watchTick);
    } else {
      stopWatchRaf();
      el.watchPlayBtn.textContent = watch.t >= watch.totalDur - 0.04 ? "↻ Replay" : "▶ Play";
      renderWatchFrame(watch.t);
    }
  }

  function watchTick(now) {
    if (!watch.playing) return;
    const dt = Math.min(0.08, (now - (watch.lastTs || now)) / 1000);
    watch.lastTs = now;
    const next = watch.t + dt;
    if (next >= watch.totalDur) {
      renderWatchFrame(watch.totalDur);
      setWatchPlaying(false);
      return;
    }
    renderWatchFrame(next);
    watch.raf = requestAnimationFrame(watchTick);
  }

  function openWatch(item, startStepIdx) {
    watch.item = item;
    el.watchTitle.textContent = `${item.title} (${item.symbol})`;
    buildWatchTimeline(item);
    el.watchModal.classList.add("open");
    renderWatchFrame(watch.stepStarts[startStepIdx] || 0);
    setWatchPlaying(true);
  }

  function closeWatch() {
    setWatchPlaying(false);
    el.watchModal.classList.remove("open");
  }

  el.closeWatch.onclick = closeWatch;
  el.watchModal.addEventListener("click", (e) => {
    if (e.target === el.watchModal) closeWatch();
  });
  el.watchStage.onclick = () => {
    if (watch.playing) setWatchPlaying(false);
    else {
      if (watch.t >= watch.totalDur - 0.04) renderWatchFrame(0);
      setWatchPlaying(true);
    }
  };
  el.watchPlayBtn.onclick = el.watchStage.onclick;
  el.watchScrub.addEventListener("input", (e) => {
    const frac = parseFloat(e.target.value) / 1000;
    setWatchPlaying(false);
    renderWatchFrame(frac * watch.totalDur);
  });

  // ── Header & Tab Switching ──
  const tabDaily = $("tabDaily");
  const tabPhoto = $("tabPhoto");
  const dailyView = $("dailyView");
  const photoView = $("photoView");
  const dayNav = $("dayNav");
  let activeTab = "daily";

  function switchTab(tab) {
    activeTab = tab;
    const isDaily = tab === "daily";
    tabDaily.classList.toggle("active", isDaily);
    tabPhoto.classList.toggle("active", !isDaily);
    tabDaily.setAttribute("aria-selected", String(isDaily));
    tabPhoto.setAttribute("aria-selected", String(!isDaily));
    dailyView.style.display = isDaily ? "" : "none";
    photoView.style.display = isDaily ? "none" : "";
    dayNav.style.visibility = isDaily ? "visible" : "hidden";
    el.statText.style.visibility = isDaily ? "visible" : "hidden";
  }

  tabDaily.onclick = () => switchTab("daily");
  tabPhoto.onclick = () => switchTab("photo");

  el.prevDay.onclick = () => goToDay(state.day - 1);
  el.nextDay.onclick = () => goToDay(state.day + 1);
  el.daySelect.onchange = (e) => goToDay(parseInt(e.target.value, 10) || 1);
  el.printBtn.onclick = () => window.print();
  el.themeBtn.onclick = () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  };

  window.addEventListener("keydown", (e) => {
    if (el.watchModal.classList.contains("open")) {
      if (e.key === "Escape") closeWatch();
      else if (e.key === " ") { e.preventDefault(); el.watchStage.onclick(); }
      return;
    }
    if (activeTab !== "daily") return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "SELECT" || tag === "INPUT") return;
    if (e.key === "ArrowLeft") goToDay(state.day - 1);
    else if (e.key === "ArrowRight") goToDay(state.day + 1);
  });

  // ── Boot ──
  applyTheme(loadJson(STORE_THEME, "light"));
  initDaySelect();
  render();
  if (typeof window.initPhotoSketch === "function") window.initPhotoSketch();
})();
