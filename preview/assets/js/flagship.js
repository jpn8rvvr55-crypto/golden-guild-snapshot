/* ==========================================================================
   Golden Guild flagship layer (PREVIEW). Runs after ../assets/js/app.js has
   rendered the report into #app. Plain JS, no build step.
     1. Setup + reduced-motion
     2. Restructure the rendered report (menu, header, remove old opener)
     3. Intro (signature mark)
     4. Hero: narrated film, scroll scale/blur, parallax, progress bar
     5. Particles / light streaks (paused off-screen)
     6. Five beats: wipes, progress, swipe, keys
     7. Section wipes + scroll reveals + press feedback
     8. Ambient sound (Web Audio, off by default)
     9. Menu sheet
   ========================================================================== */
(function () {
  "use strict";
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = RM.matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 2. Restructure the rendered report ---------- */
  function restructure() {
    var app = $("#app");
    if (!app) return;
    var old = $(".btmu", app);                    // old opener: its content now lives in the hero + beats
    if (old) { $$("video", old).forEach(function (v) { v.removeAttribute("src"); $$("source", v).forEach(function (s) { s.remove(); }); }); old.remove(); }
    var head = $("header", app);
    if (head) {
      var h1 = $("h1", head), intro = $("#report-intro");
      var h = document.createElement("h2"); h.className = "report-title"; h.textContent = h1 ? h1.textContent : "";
      intro.appendChild(h);
      var sub = $(".gg-sub", head); if (sub) intro.appendChild(sub);
      head.remove();
    }
    var tools = $(".site-tools", app);
    if (tools) {
      var menu = $("#menu-body");
      var nav = $(".site-nav", tools);
      if (nav) menu.appendChild(nav);
      var right = $(".tools-right", tools);
      if (right) { right.className = "tools-inline"; app.insertBefore(right, app.firstChild); }
      tools.remove();
    }
    // Alternate the covering surface per section: court over ice, then ice over court
    $$(".gg-section", app).forEach(function (s, i) {
      s.classList.add(i % 2 ? "w-ice" : "w-court");
      var w = document.createElement("div"); w.className = "sec-wipe"; w.setAttribute("aria-hidden", "true");
      s.appendChild(w);
    });
  }

  /* ---------- 3. Intro ---------- */
  function intro() {
    var el = $("#intro");
    if (!el) return;
    var seen = false;
    try { seen = sessionStorage.getItem("gg-intro") === "1"; } catch (e) {}
    if (reduced || seen) { el.remove(); return; }
    document.body.style.overflow = "hidden";
    el.classList.add("play");
    var done = false;
    function finish() {
      if (done) return; done = true;
      try { sessionStorage.setItem("gg-intro", "1"); } catch (e) {}
      el.classList.add("out");
      document.body.style.overflow = "";
      setTimeout(function () { el.remove(); }, 950);
      heroIn();
    }
    el.addEventListener("click", finish);
    setTimeout(finish, 2700);
  }
  function heroIn() {
    var copy = $("#hero-copy");
    if (!copy || reduced || !copy.animate) return;
    $$(".kicker, .hero-title, .hero-lead, .hero-ctas, .hero-cap", copy).forEach(function (n, i) {
      n.animate([{ opacity: 0, transform: "translateY(30px)", filter: "blur(8px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }],
        { duration: 900, delay: 120 + i * 110, easing: "cubic-bezier(.22,.9,.24,1)", fill: "backwards" });
    });
  }

  /* ---------- 4. Hero film + scroll effects ---------- */
  var video, hero, filmOn = false;
  function film() {
    video = $("#hero-video"); hero = $("#hero");
    var btn = $("#play-film"), pill = $("#now-playing");
    var saveData = navigator.connection && navigator.connection.saveData;
    /* Sound on load, same behavior as the intro (owner, Dec 11 2026 4:52 PM CT: "the preview page is no longer
       loading with sound on"). Try unmuted playback first. If the browser refuses it, play muted with captions on
       and the gold "Tap for sound" button; the first interaction anywhere unmutes. The same button is the mute
       toggle: once sound is on it reads "Mute sound". */
    var sbtn = $("#hero-sound"), snd = { blocked: false, userMuted: false, auto: false };
    function syncSound() {
      if (!sbtn) return;
      var on = !video.muted;
      sbtn.hidden = !snd.auto;
      sbtn.textContent = on ? "Mute sound" : (snd.blocked ? "Tap for sound" : "Turn sound on");
      sbtn.setAttribute("aria-pressed", on ? "false" : "true");
      sbtn.classList.toggle("ggi-btn-gold", !on);
      // gold while sound is off (invite), quiet outline once sound is on (toggle), as on the intro
      sbtn.style.background = on ? "rgba(11,20,36,.62)" : "linear-gradient(180deg,var(--gg-gold-3),var(--gg-gold))";
      sbtn.style.color = on ? "var(--gg-ice)" : "#1a1405";
      sbtn.style.borderColor = on ? "rgba(244,248,252,.45)" : "var(--gg-gold)";
    }
    function captions(on) { var tt = video.textTracks && video.textTracks[0]; if (tt) tt.mode = on ? "showing" : "hidden"; }
    function soundOn() {
      video.muted = false; video.volume = 1; snd.blocked = false;
      if (video.paused) { var q = video.play(); if (q && q.catch) q.catch(function () {}); }
      syncSound();
    }
    function firstGesture(e) {
      if (!snd.auto || snd.userMuted || !video.muted) return;
      if (e.target && e.target.closest && e.target.closest("#hero-sound, #play-film")) return;
      soundOn();
    }
    ["pointerdown", "touchend", "click", "keydown"].forEach(function (ev) { document.addEventListener(ev, firstGesture, true); });
    if (sbtn) sbtn.addEventListener("click", function () {
      if (video.muted) { snd.userMuted = false; soundOn(); }
      else { video.muted = true; snd.userMuted = true; syncSound(); }
    });
    if (!reduced && !saveData) {
      snd.auto = true; video.loop = false; video.muted = false; video.volume = 1;
      var p = video.play();
      if (p && p.then) p.then(function () { syncSound(); }).catch(function () {
        snd.blocked = true; video.muted = true; captions(true);
        var q = video.play(); if (q && q.catch) q.catch(function () {});
        syncSound();
      });
      else syncSound();
    }
    function setLabel() {
      $(".pf-label", btn).textContent = filmOn ? (video.paused ? "Resume the narrated film" : "Pause the narrated film") : "Play the narrated film";
    }
    btn.addEventListener("click", function () {
      if (snd.auto && !filmOn) { snd.auto = false; if (sbtn) sbtn.hidden = true; }
      if (!filmOn) {
        filmOn = true; hero.classList.add("film-on");
        video.loop = false; video.muted = false; video.currentTime = 0; video.controls = true;
        var p = video.play(); if (p && p.catch) p.catch(function () {});
        Sound.duck(true);
      } else if (video.paused) { video.play(); } else { video.pause(); }
      setLabel();
    });
    video.addEventListener("play", setLabel);
    video.addEventListener("pause", function () { setLabel(); updatePill(); });
    video.addEventListener("ended", function () { filmOn = false; hero.classList.remove("film-on"); video.controls = false; video.muted = true; video.loop = true; Sound.duck(false); setLabel(); updatePill(); var p = video.play(); if (p && p.catch) p.catch(function () {}); });
    pill.addEventListener("click", function () { video.pause(); });
    var heroVisible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; updatePill(); }, { threshold: 0.15 }).observe($(".hero-sticky"));
    }
    function updatePill() { pill.hidden = !(filmOn && !video.paused && !heroVisible); }
    video.addEventListener("playing", updatePill);
  }

  var depthEls = [], ticking = false;
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }
  function frame() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset, vh = window.innerHeight;
    var doc = document.documentElement.scrollHeight - vh;
    $("#scroll-bar").style.transform = "scaleX(" + (doc > 0 ? Math.min(1, y / doc) : 0) + ")";
    if (reduced) return;
    // Hero: the film scales down, rounds and blurs cinematically as you leave it
    var hh = hero.offsetHeight - vh;
    var p = Math.max(0, Math.min(1, y / Math.max(1, hh)));
    var media = $("#hero-media"), copy = $("#hero-copy");
    var blur = filmOn ? p * 4 : p * 12;
    media.style.transform = "scale(" + (1.06 - p * 0.2).toFixed(4) + ") translateY(" + (p * -4).toFixed(2) + "%)";
    media.style.filter = "blur(" + blur.toFixed(2) + "px) brightness(" + (1 - p * 0.45).toFixed(3) + ") saturate(" + (1 + p * 0.2).toFixed(3) + ")";
    media.style.borderRadius = (p * 36).toFixed(1) + "px";
    media.style.overflow = "hidden";
    copy.style.transform = "translateY(" + (p * -90).toFixed(1) + "px)";
    copy.style.opacity = String(Math.max(0, 1 - p * 1.6).toFixed(3));
    // Parallax depth layers
    for (var i = 0; i < depthEls.length; i++) {
      var el = depthEls[i], r = el.parentNode.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      var d = parseFloat(el.getAttribute("data-depth")) || 0;
      el.style.transform = "translate3d(0," + ((r.top + r.height / 2 - vh / 2) * d).toFixed(1) + "px,0)";
    }
  }

  /* ---------- 5. Gold particles + light streaks ---------- */
  function Particles(canvas, opts) {
    var ctx = canvas.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = 0, h = 0, parts = [], streaks = [], running = false, raf = 0, last = 0;
    function size() {
      var r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(opts.max, (w * h) / 16000));
      parts = [];
      for (var i = 0; i < n; i++) parts.push(spawn(true));
    }
    function spawn(any) {
      return { x: Math.random() * w, y: any ? Math.random() * h : h + 10, r: Math.random() * 1.8 + 0.4,
        vy: -(Math.random() * 0.35 + 0.1), vx: (Math.random() - 0.5) * 0.15, a: Math.random() * 0.6 + 0.25,
        tw: Math.random() * Math.PI * 2, ice: Math.random() < 0.22 };
    }
    function draw(t) {
      var dt = Math.min(50, t - (last || t)); last = t;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx * dt * 0.06; p.y += p.vy * dt * 0.06; p.tw += dt * 0.003;
        if (p.y < -10) parts[i] = p = spawn(false);
        var a = p.a * (0.6 + 0.4 * Math.sin(p.tw));
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = p.ice ? "rgba(214,236,248," + a + ")" : "rgba(243,210,120," + a + ")";
        ctx.shadowBlur = 8; ctx.shadowColor = p.ice ? "rgba(190,228,246,.9)" : "rgba(212,175,55,.9)";
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (Math.random() < opts.streak && streaks.length < 3) {
        streaks.push({ x: Math.random() * w * 0.8, y: Math.random() * h * 0.7, len: 120 + Math.random() * 220, life: 0, dur: 900 + Math.random() * 600 });
      }
      for (var j = streaks.length - 1; j >= 0; j--) {
        var s = streaks[j]; s.life += dt;
        var k = s.life / s.dur; if (k >= 1) { streaks.splice(j, 1); continue; }
        var hx = s.x + k * s.len * 1.6, hy = s.y + k * s.len * 0.55;
        var g = ctx.createLinearGradient(hx - s.len, hy - s.len * 0.34, hx, hy);
        var al = Math.sin(k * Math.PI) * 0.8;
        g.addColorStop(0, "rgba(243,220,143,0)"); g.addColorStop(1, "rgba(255,240,200," + al + ")");
        ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(hx - s.len, hy - s.len * 0.34); ctx.lineTo(hx, hy); ctx.stroke();
      }
      if (running) raf = requestAnimationFrame(draw);
    }
    function start() { if (running || reduced) return; running = true; last = 0; raf = requestAnimationFrame(draw); }
    function stop() { running = false; cancelAnimationFrame(raf); }
    size();
    if (reduced) { draw(16); }
    window.addEventListener("resize", function () { size(); if (!running) draw(16); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { if (e[0].isIntersecting && !document.hidden) start(); else stop(); }).observe(canvas.parentNode);
    } else start();
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); });
    return { start: start, stop: stop, isRunning: function () { return running; } };
  }

  /* ---------- 6. Five beats ---------- */
  function beats() {
    var stage = $("#beat-stage"), track = $(".stage-track", stage), wipe = $(".wipe", stage);
    var list = $$(".beat", stage), segs = $$(".prog-seg"), prev = $("#beat-prev"), next = $("#beat-next");
    var now = $("#beat-now"), cur = 0, busy = false, flip = 0, queued = null;
    // Split text into words for the trailer-style reveal
    list.forEach(function (b) {
      var n = 0;
      $$(".beat-text, .beat-sports, .beat-trio span", b).forEach(function (p) {
        var words = p.textContent.split(/\s+/).filter(Boolean);
        p.setAttribute("aria-label", p.textContent);
        p.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true" style="--i:' + (n++) + '">' + w.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }) + '</span>'; }).join(" ");
      });
    });
    function paint(i) {
      list.forEach(function (b, k) {
        var on = k === i;
        b.classList.toggle("is-active", on); b.classList.remove("in");
        b.setAttribute("aria-hidden", on ? "false" : "true");
      });
      void list[i].offsetWidth; list[i].classList.add("in");
      segs.forEach(function (s, k) { s.setAttribute("aria-selected", k === i ? "true" : "false"); s.classList.toggle("done", k < i); s.tabIndex = k === i ? 0 : -1; });
      now.textContent = "0" + (i + 1);
      prev.disabled = i === 0; next.disabled = i === list.length - 1;
      stage.setAttribute("aria-label", "Built to Move Up, beat " + (i + 1) + " of 5: " + $(".beat-name", list[i]).textContent + ". Use left and right arrow keys or swipe.");
      cur = i;
    }
    function go(i) {
      if (i < 0 || i >= list.length) return;
      if (busy) { queued = i; return; }
      if (i === cur) return;
      var fwd = i > cur;
      Sound.whoosh(fwd);
      if (reduced || !wipe.animate) { paint(i); return; }
      busy = true;
      // Alternate surfaces: court crawls over ice, then ice crawls over court; direction follows travel
      var court = (flip++ % 2) === 0;
      wipe.className = "wipe " + (court ? "court" : "ice") + (fwd ? " from-left" : " from-right");
      var a = fwd ? ["inset(0 100% 0 0)", "inset(0 0% 0 0)", "inset(0 0 0 100%)"] : ["inset(0 0 0 100%)", "inset(0 0 0 0%)", "inset(0 100% 0 0)"];
      wipe.animate([{ clipPath: a[0] }, { clipPath: a[1] }], { duration: 480, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" });
      setTimeout(function () {
        paint(i);
        wipe.animate([{ clipPath: a[1] }, { clipPath: a[2] }], { duration: 520, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" });
      }, 500);
      setTimeout(function () {
        busy = false;
        if (queued !== null) { var q = queued; queued = null; go(q); }
      }, 1040);
    }
    prev.addEventListener("click", function () { go(cur - 1); });
    next.addEventListener("click", function () { go(cur + 1); });
    segs.forEach(function (s, k) { s.addEventListener("click", function () { go(k); }); });
    function keys(e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
      else if (e.key === "Home") { e.preventDefault(); go(0); }
      else if (e.key === "End") { e.preventDefault(); go(list.length - 1); }
    }
    stage.addEventListener("keydown", keys);
    $("#beat-tabs").addEventListener("keydown", function (e) { keys(e); setTimeout(function () { segs[cur].focus(); }, 0); });

    // Swipe / drag with horizontal-intent detection; vertical scrolling stays native (touch-action: pan-y)
    var sx = 0, sy = 0, dx = 0, id = null, mode = null;
    stage.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      id = e.pointerId; sx = e.clientX; sy = e.clientY; dx = 0; mode = null;
    });
    stage.addEventListener("pointermove", function (e) {
      if (e.pointerId !== id) return;
      var mx = e.clientX - sx, my = e.clientY - sy;
      if (!mode) {
        if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
        mode = Math.abs(mx) > Math.abs(my) * 1.2 ? "x" : "y";
        if (mode === "x") { if (e.pointerType === "mouse") { try { stage.setPointerCapture(id); } catch (err) {} } stage.classList.add("dragging"); }
      }
      if (mode !== "x") return;
      dx = mx;
      var edge = (cur === 0 && dx > 0) || (cur === list.length - 1 && dx < 0);
      track.style.transform = "translateX(" + (dx * (edge ? 0.15 : 0.35)).toFixed(1) + "px)";
    });
    function end(e) {
      if (e.pointerId !== id) return;
      var wasX = mode === "x", d = dx;
      id = null; mode = null; dx = 0;
      stage.classList.remove("dragging"); track.style.transform = "";
      if (wasX && Math.abs(d) > 50) go(d < 0 ? cur + 1 : cur - 1);
    }
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);

    paint(0);
    list[0].classList.remove("in");
    if ("IntersectionObserver" in window) {
      var once = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { list[cur].classList.add("in"); once.disconnect(); } }, { threshold: 0.35 });
      once.observe(stage);
    } else list[0].classList.add("in");
    window.GGBeats = { go: go, current: function () { return cur; } };
  }

  /* ---------- 7. Section wipes, reveals, press feedback ---------- */
  function reveals() {
    var els = $$(".reveal, .gg-section");
    if (reduced || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target; t.classList.add("in");
        if (t.classList.contains("gg-section")) t.classList.add("wiping");
        io.unobserve(t);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }
  function pressFx() {
    document.addEventListener("pointerdown", function (e) {
      var b = e.target.closest && e.target.closest(".chip, .btn, .btn-gold, .btn-ghost, .icon-btn, .nav-btn, .tl-btn");
      if (!b) return;
      b.classList.remove("press"); void b.offsetWidth; b.classList.add("press");
    }, { passive: true });
  }

  /* ---------- 8. Ambient sound (generated in the browser; off by default) ---------- */
  var Sound = (function () {
    var ctx = null, master = null, pad = null, on = false, ducked = false;
    function build() {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900; lp.Q.value = 0.6; lp.connect(master);
      pad = ctx.createGain(); pad.gain.value = 0.5; pad.connect(lp);
      [110, 164.81, 220.5, 277.18].forEach(function (f, i) {          // A2, E3, A3, C#4: warm major pad
        var o = ctx.createOscillator(); o.type = i % 2 ? "triangle" : "sine"; o.frequency.value = f; o.detune.value = (i - 1.5) * 4;
        var g = ctx.createGain(); g.gain.value = [0.28, 0.16, 0.12, 0.06][i];
        var lfo = ctx.createOscillator(); lfo.frequency.value = 0.05 + i * 0.03;
        var lg = ctx.createGain(); lg.gain.value = 0.05; lfo.connect(lg); lg.connect(g.gain);
        o.connect(g); g.connect(pad); o.start(); lfo.start();
      });
      return true;
    }
    function level() { return on ? (ducked ? 0.012 : 0.07) : 0; }
    function set(v) {
      on = v;
      if (on && !ctx && !build()) return false;
      if (!ctx) return true;
      if (ctx.state === "suspended") ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(level(), ctx.currentTime, 0.6);
      return true;
    }
    function whoosh(fwd) {
      if (!on || !ctx) return;
      var len = 0.7, buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
      var src = ctx.createBufferSource(); src.buffer = buf;
      var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.2;
      bp.frequency.setValueAtTime(fwd ? 400 : 2400, ctx.currentTime);
      bp.frequency.exponentialRampToValueAtTime(fwd ? 2400 : 400, ctx.currentTime + len);
      var g = ctx.createGain(); g.gain.value = ducked ? 0.04 : 0.14;
      src.connect(bp); bp.connect(g); g.connect(ctx.destination); src.start();
      var o = ctx.createOscillator(), og = ctx.createGain(); o.type = "sine"; o.frequency.value = fwd ? 880 : 659.25;
      og.gain.setValueAtTime(0, ctx.currentTime + 0.35); og.gain.linearRampToValueAtTime(ducked ? 0.02 : 0.06, ctx.currentTime + 0.38);
      og.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.6);
      o.connect(og); og.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 1.7);
    }
    function duck(v) { ducked = v; if (ctx && on) master.gain.setTargetAtTime(level(), ctx.currentTime, 0.4); }
    return { set: set, whoosh: whoosh, duck: duck, isOn: function () { return on; } };
  })();
  function soundToggle() {
    var b = $("#sound-toggle");
    b.addEventListener("click", function () {
      var v = b.getAttribute("aria-pressed") !== "true";
      if (!Sound.set(v)) return;
      b.setAttribute("aria-pressed", v ? "true" : "false");
      $(".snd-state", b).textContent = v ? "on" : "off";
      b.setAttribute("aria-label", v ? "Ambient sound on. Turn off" : "Ambient sound off. Turn on");
    });
  }

  /* ---------- 9. Menu sheet ---------- */
  function menu() {
    var btn = $("#menu-btn"), sheet = $("#menu-sheet"), close = $("#menu-close"), lastFocus = null;
    function open() { lastFocus = document.activeElement; sheet.hidden = false; btn.setAttribute("aria-expanded", "true"); document.body.classList.add("menu-open"); close.focus(); }
    function shut() { sheet.hidden = true; btn.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); if (lastFocus) lastFocus.focus(); }
    btn.addEventListener("click", open);
    close.addEventListener("click", shut);
    sheet.addEventListener("click", function (e) { if (e.target === sheet) shut(); if (e.target.closest("a")) { var id = (e.target.closest("a").getAttribute("href") || "").slice(1); var d = document.getElementById(id); if (d && d.tagName === "DETAILS") d.open = true; shut(); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sheet.hidden) shut(); });
  }

  /* ---------- 1. Boot ---------- */
  function boot() {
    restructure();
    intro();
    film();
    beats();
    reveals();
    pressFx();
    soundToggle();
    menu();
    depthEls = $$("[data-depth]");
    if ($("#fx-hero")) Particles($("#fx-hero"), { max: 70, streak: 0.012 });
    if ($("#fx-beats")) Particles($("#fx-beats"), { max: 45, streak: 0.006 });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    frame();
    if (RM.addEventListener) RM.addEventListener("change", function (e) { reduced = e.matches; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
