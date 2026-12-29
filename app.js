/* AliveSketch — Frame-Accurate Graphite Pencil Video Guide Engine
 * Drives SVG strokes with requestAnimationFrame so the user can:
 *   - Watch a sharpened pencil draw every stroke live on paper
 *   - Play / Pause mid-stroke or scrub freely across the whole timeline
 *   - Pause automatically after each step to draw on physical paper
 *   - Loop any single step, adjust speed (0.5x–2x), flip/mirror, or print a 4-step sheet
 */
(function () {
  "use strict";

  const STORE_DONE = "alivesketch_pencil_done";
  const STORE_DATES = "alivesketch_pencil_dates";
  const STORE_THEME = "alivesketch_pencil_theme";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const lessons = window.ALIVE_LESSONS || [];
  if (!lessons.length) return;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function computeStreak(datesObj) {
    const keys = Object.keys(datesObj || {}).filter((k) => (datesObj[k] || []).length > 0).sort();
    if (!keys.length) return 0;
    const set = new Set(keys);
    let streak = 0;
    const cur = new Date();
    // Allow streak to stay alive if practiced today or yesterday
    if (!set.has(todayKey())) {
      cur.setDate(cur.getDate() - 1);
    }
    while (true) {
      const k = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, "0")}-${String(cur.getDate()).padStart(2, "0")}`;
      if (set.has(k)) {
        streak++;
        cur.setDate(cur.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  // App state
  const state = {
    activeIdx: 0,
    catFilter: "all",
    searchQuery: "",
    showGuides: true,
    showGrid: false,
    flipped: false,
    zen: false,
    pausePerStep: true,
    loopStep: false,
    speed: 1,
    playing: false,
    playhead: 0,          // seconds within current lesson timeline
    totalDuration: 0,
    stepRanges: [],       // [{ start, end, stepIdx }]
    strokes: [],          // flat timed list of drawable SVG nodes
    activeStepIdx: 0,
    pausedAtStepEnd: false,
    rafId: null,
    lastTs: null,
    scrubbing: false,
    completed: new Set(loadJson(STORE_DONE, [])),
    practiceDates: loadJson(STORE_DATES, {})
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const el = {
    appShell: $("appShell"),
    workspace: $("workspace"),
    tabGuide: $("tabGuide"),
    tabDays: $("tabDays"),
    progressRing: $("progressRing"),
    progressText: $("progressText"),
    streakText: $("streakText"),
    zenToggle: $("zenToggle"),
    printSheet: $("printSheet"),
    themeToggle: $("themeToggle"),
    themeIcon: $("themeIcon"),
    themeLabel: $("themeLabel"),
    lessonSearch: $("lessonSearch"),
    dayList: $("dayList"),
    dayLabel: $("dayLabel"),
    lessonCat: $("lessonCat"),
    lessonSymbolLabel: $("lessonSymbolLabel"),
    lessonTitle: $("lessonTitle"),
    lessonGoal: $("lessonGoal"),
    recipeBar: $("recipeBar"),
    toggleDone: $("toggleDone"),
    paperFrame: $("paperFrame"),
    paperGrid: $("paperGrid"),
    stageSvg: $("stageSvg"),
    artLayer: $("artLayer"),
    pencilCursor: $("pencilCursor"),
    hudStep: $("hudStep"),
    hudTime: $("hudTime"),
    pauseHint: $("pauseHint"),
    timelineTrack: $("timelineTrack"),
    timelineRail: $("timelineRail"),
    timelineFill: $("timelineFill"),
    timelineThumb: $("timelineThumb"),
    playPauseBtn: $("playPauseBtn"),
    prevStepBtn: $("prevStepBtn"),
    nextStepBtn: $("nextStepBtn"),
    replayBtn: $("replayBtn"),
    speedSelect: $("speedSelect"),
    modePauseBtn: $("modePauseBtn"),
    loopStepBtn: $("loopStepBtn"),
    guideToggleBtn: $("guideToggleBtn"),
    gridToggleBtn: $("gridToggleBtn"),
    flipToggleBtn: $("flipToggleBtn"),
    stepHeading: $("stepHeading"),
    weightBadge: $("weightBadge"),
    stepText: $("stepText"),
    lessonTip: $("lessonTip"),
    stepsStrip: $("stepsStrip"),
    prevDayBtn: $("prevDayBtn"),
    nextDayBtn: $("nextDayBtn"),
    toast: $("toast")
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 1900);
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORE_DONE, JSON.stringify([...state.completed]));
      localStorage.setItem(STORE_DATES, JSON.stringify(state.practiceDates));
    } catch (_) { /* ignore */ }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  // ── Theme ──
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    el.themeIcon.textContent = isDark ? "☀" : "☾";
    el.themeLabel.textContent = isDark ? "Day Desk" : "Night Desk";
    try { localStorage.setItem(STORE_THEME, isDark ? "dark" : "light"); } catch (_) { /* ignore */ }
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(STORE_THEME); } catch (_) { /* ignore */ }
    if (saved) applyTheme(saved);
    else applyTheme("light");
  }

  // ── Progress & Streak ──
  function renderProgress() {
    const count = state.completed.size;
    const total = lessons.length;
    const circ = 2 * Math.PI * 11;
    el.progressRing.style.strokeDashoffset = String(circ * (1 - count / total));
    el.progressText.textContent = `${count} / ${total} Days`;
    const streak = computeStreak(state.practiceDates);
    el.streakText.textContent = `${streak} day streak`;
  }

  // ── Sidebar Curriculum List ──
  function renderDayList() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = lessons
      .map((lesson, idx) => ({ lesson, idx }))
      .filter(({ lesson }) => {
        if (state.catFilter !== "all" && lesson.category !== state.catFilter) return false;
        if (!q) return true;
        return (
          lesson.title.toLowerCase().includes(q) ||
          lesson.category.toLowerCase().includes(q) ||
          lesson.symbol.toLowerCase().includes(q) ||
          lesson.recipe.join(" ").toLowerCase().includes(q) ||
          `day ${lesson.day}`.includes(q)
        );
      });

    el.dayList.innerHTML = "";
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "empty-list";
      empty.textContent = "No lessons match your search.";
      el.dayList.appendChild(empty);
      return;
    }

    filtered.forEach(({ lesson, idx }) => {
      const isDone = state.completed.has(lesson.day);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-btn" + (idx === state.activeIdx ? " active" : "");
      btn.innerHTML = `
        <span class="seed-badge" title="Base shape/number: ${lesson.symbol}">${lesson.symbol}</span>
        <span class="day-meta">
          <span class="day-title">${lesson.title}</span>
          <span class="day-sub">
            <span>Day ${lesson.day} · ${lesson.category}</span>
            ${isDone ? '<span class="done-mark" title="Practiced">✓</span>' : ""}
          </span>
        </span>
      `;
      btn.onclick = () => selectLesson(idx, true);
      el.dayList.appendChild(btn);
    });
  }

  // ── Measure SVG primitives into a timed video sequence ──
  function getStrokeLength(node) {
    try {
      if (typeof node.getTotalLength === "function") {
        const len = node.getTotalLength();
        if (Number.isFinite(len) && len > 0) return len;
      }
    } catch (_) { /* ignore */ }
    return 0;
  }

  function getPointSafe(node, dist) {
    try {
      if (typeof node.getPointAtLength === "function") {
        return node.getPointAtLength(dist);
      }
    } catch (_) { /* ignore */ }
    return null;
  }

  function buildLessonTimeline(lesson) {
    el.artLayer.innerHTML = "";
    const strokes = [];
    const stepRanges = [];
    let t = 0.08; // brief leading stillness

    lesson.steps.forEach((step, stepIdx) => {
      const stepStart = t;
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("data-step", String(stepIdx));
      g.innerHTML = step.svg;
      el.artLayer.appendChild(g);

      const children = [...g.children];
      children.forEach((node) => {
        const isDot = node.classList.contains("pdot");
        const isGuide = node.classList.contains("p2h");
        const isShade = node.classList.contains("pshade");
        const len = isDot ? 0 : getStrokeLength(node);

        let startPt = null;
        let endPt = null;

        if (isDot || len === 0) {
          const cx = parseFloat(node.getAttribute("cx") || "160");
          const cy = parseFloat(node.getAttribute("cy") || "120");
          startPt = { x: cx, y: cy };
          endPt = { x: cx, y: cy };
          const dur = 0.18;
          strokes.push({
            node,
            stepIdx,
            isDot: true,
            isGuide,
            len: 0,
            start: t,
            end: t + dur,
            startPt,
            endPt
          });
          t += dur + 0.12;
        } else {
          startPt = getPointSafe(node, 0);
          endPt = getPointSafe(node, len);
          // Natural human hand speed: shading slightly brisk, 4B confident, 2H relaxed
          const pace = isShade ? 0.0052 : isGuide ? 0.0076 : 0.0068;
          const dur = Math.min(1.55, Math.max(0.28, len * pace));
          // Prepare dasharray so we only update strokeDashoffset per frame
          node.dataset.origDash = isGuide ? "4 4" : "";
          strokes.push({
            node,
            stepIdx,
            isDot: false,
            isGuide,
            len,
            start: t,
            end: t + dur,
            startPt,
            endPt
          });
          t += dur + 0.11;
        }
      });

      const stepEnd = t + 0.18; // gentle settle pause at end of step
      stepRanges.push({ stepIdx, start: stepStart, end: stepEnd });
      t = stepEnd;
    });

    state.strokes = strokes;
    state.stepRanges = stepRanges;
    state.totalDuration = Math.max(0.5, t);
    renderTimelineMarkers();
  }

  function renderTimelineMarkers() {
    el.timelineRail.querySelectorAll(".timeline-marker").forEach((m) => m.remove());
    state.stepRanges.forEach((range, i) => {
      if (i === 0) return;
      const pct = (range.start / state.totalDuration) * 100;
      const mark = document.createElement("div");
      mark.className = "timeline-marker";
      mark.style.left = `${pct}%`;
      el.timelineRail.appendChild(mark);
    });
  }

  // Natural ease-in-out curve for hand movement
  function easeStroke(p) {
    return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  }

  function getActiveStepFromPlayhead(time) {
    for (let i = state.stepRanges.length - 1; i >= 0; i--) {
      if (time >= state.stepRanges[i].start) return i;
    }
    return 0;
  }

  function renderFrameAt(time, forcedStepIdx = null) {
    const t = Math.max(0, Math.min(state.totalDuration, time));
    const stepIdx = forcedStepIdx !== null ? forcedStepIdx : getActiveStepFromPlayhead(t);
    const lesson = lessons[state.activeIdx];

    if (stepIdx !== state.activeStepIdx) {
      state.activeStepIdx = stepIdx;
      updateStepUI();
    }

    let pencilPt = null;
    let pencilLifted = false;
    let prevStroke = null;

    for (let i = 0; i < state.strokes.length; i++) {
      const s = state.strokes[i];
      const n = s.node;

      // Gently fade older 2H construction lines once final 4B lines cover them
      const isPast = s.stepIdx < stepIdx;
      n.classList.toggle("is-past", isPast);

      if (t >= s.end) {
        // Fully drawn stroke
        n.style.visibility = "visible";
        if (s.isDot) {
          n.style.opacity = "1";
        } else {
          n.style.strokeDasharray = s.isGuide ? "4 4" : "";
          n.style.strokeDashoffset = "0";
          n.style.opacity = "";
        }
        prevStroke = s;
      } else if (t > s.start) {
        // Currently drawing stroke!
        const rawP = (t - s.start) / (s.end - s.start);
        const eased = easeStroke(Math.max(0, Math.min(1, rawP)));
        n.style.visibility = "visible";

        if (s.isDot) {
          n.style.opacity = String(eased);
          pencilPt = s.startPt;
          pencilLifted = false;
        } else {
          // Temporarily solid while drawing, then snaps to crisp dashed 2H once done
          n.style.strokeDasharray = `${s.len} ${s.len}`;
          n.style.strokeDashoffset = `${s.len * (1 - eased)}`;
          n.style.opacity = "";
          const pt = getPointSafe(n, s.len * eased);
          if (pt) {
            pencilPt = pt;
            pencilLifted = false;
          }
        }
      } else {
        // Not started yet — check if pencil is traveling in mid-air toward this stroke
        n.style.visibility = "hidden";
        if (!pencilPt && prevStroke && prevStroke.endPt && s.startPt && s.stepIdx === stepIdx) {
          const gap = s.start - prevStroke.end;
          if (gap > 0.01 && t >= prevStroke.end && t <= s.start) {
            const gp = easeStroke((t - prevStroke.end) / gap);
            const lift = Math.sin(gp * Math.PI) * 9;
            pencilPt = {
              x: prevStroke.endPt.x + (s.startPt.x - prevStroke.endPt.x) * gp,
              y: prevStroke.endPt.y + (s.startPt.y - prevStroke.endPt.y) * gp - lift
            };
            pencilLifted = true;
          }
        }
      }
    }

    // Update animated pencil tip position (hide when fully paused at end of lesson)
    const showPencil = state.playing && pencilPt && (!state.strokes[0] || state.showGuides || !isGuideAtPoint(t));
    if (pencilPt && (state.playing || state.scrubbing) && t < state.totalDuration - 0.08) {
      el.pencilCursor.style.display = "block";
      const tilt = pencilLifted ? 6 : 0;
      el.pencilCursor.setAttribute(
        "transform",
        `translate(${pencilPt.x.toFixed(1)}, ${pencilPt.y.toFixed(1)}) rotate(${tilt})`
      );
      el.pencilCursor.style.opacity = pencilLifted ? "0.78" : "1";
    } else if (!showPencil) {
      el.pencilCursor.style.display = "none";
    }

    // Update timeline bar & HUD timestamp
    const pct = (t / state.totalDuration) * 100;
    el.timelineFill.style.width = `${pct}%`;
    el.timelineThumb.style.left = `${pct}%`;
    el.timelineTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
    el.hudTime.textContent = `${formatTime(t / state.speed)} / ${formatTime(state.totalDuration / state.speed)}`;

    // Keep HUD step text accurate
    const curStep = lesson.steps[stepIdx];
    el.hudStep.textContent = `Step ${stepIdx + 1} / ${lesson.steps.length} · ${curStep.weight}`;
  }

  function isGuideAtPoint(t) {
    const s = state.strokes.find((st) => t >= st.start && t <= st.end);
    return !!(s && s.isGuide);
  }

  // ── Playback Loop ──
  function stopRaf() {
    if (state.rafId != null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    state.lastTs = null;
  }

  function setPlaying(playing) {
    state.playing = playing;
    if (playing) {
      state.pausedAtStepEnd = false;
      el.pauseHint.classList.remove("show");
      el.playPauseBtn.textContent = "❚❚ Pause";
      state.lastTs = performance.now();
      state.rafId = requestAnimationFrame(tick);
    } else {
      stopRaf();
      const atEnd = state.playhead >= state.totalDuration - 0.05;
      el.playPauseBtn.textContent = atEnd ? "↻ Replay All" : "▶ Watch Step";
      renderFrameAt(state.playhead, state.pausedAtStepEnd ? state.activeStepIdx : null);
    }
  }

  function tick(now) {
    if (!state.playing) return;
    const dt = Math.min(0.08, (now - (state.lastTs || now)) / 1000) * state.speed;
    state.lastTs = now;

    const currentStepIdx = state.activeStepIdx;
    const activeRange = state.stepRanges[currentStepIdx];
    const nextTime = Math.min(state.totalDuration, state.playhead + dt);

    // Loop current step mode
    if (state.loopStep && activeRange && nextTime >= activeRange.end - 0.005) {
      state.playhead = activeRange.start;
      renderFrameAt(state.playhead, currentStepIdx);
      state.rafId = requestAnimationFrame(tick);
      return;
    }

    // Pause-after-each-step mode (ideal for following along on real paper!)
    if (
      state.pausePerStep &&
      activeRange &&
      nextTime >= activeRange.end - 0.005 &&
      currentStepIdx < state.stepRanges.length - 1
    ) {
      state.playhead = Math.max(activeRange.start, activeRange.end - 0.03);
      state.activeStepIdx = currentStepIdx;
      state.pausedAtStepEnd = true;
      updateStepUI();
      setPlaying(false);
      el.pauseHint.textContent = `Step ${currentStepIdx + 1} ready to draw — press Space or Next Step →`;
      el.pauseHint.classList.add("show");
      return;
    }

    state.playhead = nextTime;
    renderFrameAt(state.playhead);

    if (state.playhead >= state.totalDuration) {
      setPlaying(false);
      el.pauseHint.textContent = "Finished! Take your time finishing shading on paper.";
      el.pauseHint.classList.add("show");
      return;
    }

    state.rafId = requestAnimationFrame(tick);
  }

  function togglePlayPause() {
    if (state.playing) {
      setPlaying(false);
      return;
    }
    if (state.playhead >= state.totalDuration - 0.05) {
      state.playhead = 0;
      state.activeStepIdx = 0;
      updateStepUI();
    } else if (state.pausedAtStepEnd && state.activeStepIdx < state.stepRanges.length - 1) {
      // Pressing Space after a step pause smoothly advances right into the next step!
      jumpToStep(state.activeStepIdx + 1, true);
      return;
    }
    setPlaying(true);
  }

  function jumpToStep(stepIdx, autoPlay = true) {
    const clamped = Math.max(0, Math.min(state.stepRanges.length - 1, stepIdx));
    const range = state.stepRanges[clamped];
    state.activeStepIdx = clamped;
    state.playhead = range.start;
    state.pausedAtStepEnd = false;
    el.pauseHint.classList.remove("show");
    updateStepUI();
    renderFrameAt(state.playhead);
    if (autoPlay) setPlaying(true);
    else setPlaying(false);
  }

  function showStaticStepEnd(stepIdx) {
    const clamped = Math.max(0, Math.min(state.stepRanges.length - 1, stepIdx));
    state.activeStepIdx = clamped;
    state.playhead = state.stepRanges[clamped].end - 0.01;
    state.pausedAtStepEnd = false;
    setPlaying(false);
    updateStepUI();
    renderFrameAt(state.playhead);
  }

  // ── UI Updates ──
  function updateStepUI() {
    const lesson = lessons[state.activeIdx];
    const step = lesson.steps[state.activeStepIdx];

    el.stepHeading.textContent = `Step ${state.activeStepIdx + 1} · ${step.label}`;
    el.weightBadge.textContent = step.weight;
    el.stepText.textContent = step.text;
    el.prevStepBtn.disabled = state.activeStepIdx === 0;
    el.nextStepBtn.disabled = state.activeStepIdx >= lesson.steps.length - 1;

    document.querySelectorAll(".step-card").forEach((card, idx) => {
      card.classList.toggle("active", idx === state.activeStepIdx);
    });
  }

  function renderStepsStrip(lesson) {
    el.stepsStrip.innerHTML = "";
    lesson.steps.forEach((step, idx) => {
      // Cumulative SVG showing everything up to `idx` in crisp monochrome pencil
      let inner = "";
      for (let j = 0; j <= idx; j++) {
        const cls = j < idx ? "is-past" : "";
        inner += `<g class="${cls}">${lesson.steps[j].svg}</g>`;
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "step-card" + (idx === state.activeStepIdx ? " active" : "");
      btn.innerHTML = `
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid meet">
          <g class="pencil-art">${inner}</g>
        </svg>
        <div class="step-card-meta">
          <span class="step-card-num"><span>Step ${idx + 1}</span><span>${step.weight}</span></span>
          <span class="step-card-title">${step.label}</span>
          <span class="print-caption">${step.text}</span>
        </div>
      `;
      btn.onclick = () => jumpToStep(idx, true);
      el.stepsStrip.appendChild(btn);
    });
  }

  function renderLessonMeta() {
    const lesson = lessons[state.activeIdx];
    const isDone = state.completed.has(lesson.day);

    el.dayLabel.textContent = `Day ${lesson.day} of ${lessons.length}`;
    el.lessonCat.textContent = lesson.category;
    el.lessonSymbolLabel.textContent = `Shape / # : ${lesson.symbol}`;
    el.lessonTitle.textContent = lesson.title;
    el.lessonGoal.textContent = lesson.goal;
    el.lessonTip.textContent = lesson.tip;

    // Shape / number recipe strip
    el.recipeBar.innerHTML = `<span class="recipe-label">Recipe</span>`;
    lesson.recipe.forEach((part, idx) => {
      if (idx > 0) {
        const plus = document.createElement("span");
        plus.className = "recipe-plus";
        plus.textContent = "+";
        el.recipeBar.appendChild(plus);
      }
      const chip = document.createElement("span");
      chip.className = "recipe-step";
      chip.textContent = part;
      el.recipeBar.appendChild(chip);
    });

    el.toggleDone.textContent = isDone ? "✓ Practiced" : "Mark Day Practiced";
    el.toggleDone.className = isDone ? "btn" : "btn secondary";
    el.prevDayBtn.disabled = state.activeIdx === 0;
    el.nextDayBtn.disabled = state.activeIdx === lessons.length - 1;
  }

  function selectLesson(idx, autoPlay = true) {
    stopRaf();
    state.playing = false;
    state.activeIdx = Math.max(0, Math.min(lessons.length - 1, idx));
    state.activeStepIdx = 0;
    state.playhead = 0;
    state.pausedAtStepEnd = false;
    el.pauseHint.classList.remove("show");

    const lesson = lessons[state.activeIdx];
    renderDayList();
    renderLessonMeta();
    buildLessonTimeline(lesson);
    renderStepsStrip(lesson);
    updateStepUI();
    renderFrameAt(0);

    if (window.innerWidth <= 920) setMobileView("guide");
    if (autoPlay) setPlaying(true);
    else setPlaying(false);
  }

  // ── Timeline Scrubbing ──
  function scrubFromClientX(clientX) {
    const rect = el.timelineTrack.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    state.playhead = frac * state.totalDuration;
    state.pausedAtStepEnd = false;
    el.pauseHint.classList.remove("show");
    renderFrameAt(state.playhead);
  }

  el.timelineTrack.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    el.timelineTrack.setPointerCapture(e.pointerId);
    state.scrubbing = true;
    const wasPlaying = state.playing;
    if (wasPlaying) setPlaying(false);
    el.timelineTrack.dataset.resume = wasPlaying ? "1" : "0";
    scrubFromClientX(e.clientX);
  });

  el.timelineTrack.addEventListener("pointermove", (e) => {
    if (!state.scrubbing) return;
    scrubFromClientX(e.clientX);
  });

  el.timelineTrack.addEventListener("pointerup", () => {
    if (!state.scrubbing) return;
    state.scrubbing = false;
    if (el.timelineTrack.dataset.resume === "1") {
      setPlaying(true);
    } else {
      el.pencilCursor.style.display = "none";
    }
  });

  el.timelineTrack.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      state.playhead = Math.min(state.totalDuration, state.playhead + 0.5);
      renderFrameAt(state.playhead);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      state.playhead = Math.max(0, state.playhead - 0.5);
      renderFrameAt(state.playhead);
    }
  });

  // ── Controls Wiring ──
  function setMobileView(view) {
    el.workspace.setAttribute("data-view", view);
    const isGuide = view === "guide";
    el.tabGuide.classList.toggle("active", isGuide);
    el.tabDays.classList.toggle("active", !isGuide);
    el.tabGuide.setAttribute("aria-selected", String(isGuide));
    el.tabDays.setAttribute("aria-selected", String(!isGuide));
  }

  el.tabGuide.onclick = () => setMobileView("guide");
  el.tabDays.onclick = () => setMobileView("days");

  el.paperFrame.onclick = togglePlayPause;
  el.playPauseBtn.onclick = togglePlayPause;

  el.prevStepBtn.onclick = () => {
    if (state.activeStepIdx > 0) jumpToStep(state.activeStepIdx - 1, true);
  };

  el.nextStepBtn.onclick = () => {
    if (state.activeStepIdx < state.stepRanges.length - 1) {
      jumpToStep(state.activeStepIdx + 1, true);
    }
  };

  el.replayBtn.onclick = () => jumpToStep(state.activeStepIdx, true);

  el.speedSelect.onchange = (e) => {
    state.speed = parseFloat(e.target.value) || 1;
    renderFrameAt(state.playhead);
  };

  el.modePauseBtn.onclick = () => {
    state.pausePerStep = !state.pausePerStep;
    el.modePauseBtn.classList.toggle("active", state.pausePerStep);
    el.modePauseBtn.textContent = state.pausePerStep ? "Pause / Step" : "Continuous";
    showToast(state.pausePerStep ? "Will pause after each step" : "Continuous video mode");
  };

  el.loopStepBtn.onclick = () => {
    state.loopStep = !state.loopStep;
    el.loopStepBtn.classList.toggle("active", state.loopStep);
    showToast(state.loopStep ? "Looping current step" : "Step loop off");
  };

  el.guideToggleBtn.onclick = () => {
    state.showGuides = !state.showGuides;
    el.guideToggleBtn.classList.toggle("active", state.showGuides);
    el.artLayer.classList.toggle("hide-guides", !state.showGuides);
  };

  el.gridToggleBtn.onclick = () => {
    state.showGrid = !state.showGrid;
    el.gridToggleBtn.classList.toggle("active", state.showGrid);
    el.paperGrid.classList.toggle("visible", state.showGrid);
  };

  el.flipToggleBtn.onclick = () => {
    state.flipped = !state.flipped;
    el.flipToggleBtn.classList.toggle("active", state.flipped);
    el.stageSvg.classList.toggle("flipped", state.flipped);
  };

  el.zenToggle.onclick = () => {
    state.zen = !state.zen;
    el.appShell.classList.toggle("zen", state.zen);
    el.zenToggle.classList.toggle("active", state.zen);
    el.paperFrame.classList.toggle("fullscreen-like", state.zen);
  };

  el.printSheet.onclick = () => window.print();

  el.themeToggle.onclick = () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  };

  el.toggleDone.onclick = () => {
    const day = lessons[state.activeIdx].day;
    const tk = todayKey();
    if (state.completed.has(day)) {
      state.completed.delete(day);
      if (state.practiceDates[tk]) {
        state.practiceDates[tk] = state.practiceDates[tk].filter((d) => d !== day);
      }
      showToast(`Day ${day} unmarked`);
    } else {
      state.completed.add(day);
      if (!state.practiceDates[tk]) state.practiceDates[tk] = [];
      if (!state.practiceDates[tk].includes(day)) state.practiceDates[tk].push(day);
      showToast(`Day ${day} practiced — nice work!`);
    }
    saveProgress();
    renderProgress();
    renderDayList();
    renderLessonMeta();
  };

  el.prevDayBtn.onclick = () => {
    if (state.activeIdx > 0) selectLesson(state.activeIdx - 1, true);
  };

  el.nextDayBtn.onclick = () => {
    if (state.activeIdx < lessons.length - 1) selectLesson(state.activeIdx + 1, true);
  };

  el.lessonSearch.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderDayList();
  });

  document.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.onclick = () => {
      document.querySelectorAll(".cat-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.catFilter = tab.dataset.cat;
      renderDayList();
    };
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === " ") {
      e.preventDefault();
      togglePlayPause();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      el.nextStepBtn.click();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      el.prevStepBtn.click();
    } else if (e.key.toLowerCase() === "r") {
      el.replayBtn.click();
    } else if (e.key.toLowerCase() === "g") {
      el.guideToggleBtn.click();
    } else if (e.key.toLowerCase() === "f") {
      el.zenToggle.click();
    } else if (e.key.toLowerCase() === "d") {
      el.toggleDone.click();
    }
  });

  // ── Boot ──
  initTheme();
  renderProgress();
  selectLesson(0, false);
  // Start with Step 1 gently ready to animate (auto-show finished Step 1? Better: play Step 1 live on load!)
  setTimeout(() => {
    if (!state.playing && state.playhead === 0) setPlaying(true);
  }, 150);

  // Expose tiny helper for printable / debug inspection
  window.__ALIVESKETCH_SHOW_STEP__ = showStaticStepEnd;
})();
