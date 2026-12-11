(function(){
  "use strict";
  var C = window.GG_INTRO || {};
  var splash = document.getElementById("splash"), film = document.getElementById("film"),
      vid = document.getElementById("vid"), enter = document.getElementById("enter"),
      skip = document.getElementById("skip"), unmute = document.getElementById("unmute"),
      cc = document.getElementById("cc"), prog = document.getElementById("prog"), wipe = document.getElementById("wipe");
  var params = new URLSearchParams(location.search);
  var testDur = parseFloat(params.get("testdur")); // test hook: play only the last N seconds
  var leaving = false;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  try { sessionStorage.setItem("gg-intro", "1"); } catch(e){} // the splash is the intro; later pages skip their own load animation

  /* ---- A/B test: pick a variant (random 50/50 on first visit, remembered; ?variant= overrides and is never counted) ---- */
  var AB = C.abTest, ab = null, vcfg = { videoSrc: C.videoSrc, poster: C.poster, captions: C.captions };
  if (AB && AB.enabled && AB.variants) {
    var names = Object.keys(AB.variants), pick = null, source = "random", ov = params.get("variant");
    if (ov && AB.variants[ov]) { pick = ov; source = "override"; }
    if (!pick) { try { var st = localStorage.getItem(AB.storageKey); if (st && AB.variants[st]) { pick = st; source = "stored"; } } catch(e){} }
    if (!pick) {
      var total = 0, i; for (i = 0; i < names.length; i++) total += (AB.split && AB.split[names[i]]) || 0;
      var r = Math.random() * (total || names.length), acc = 0;
      for (i = 0; i < names.length; i++) { acc += total ? (AB.split[names[i]] || 0) : 1; if (r < acc) { pick = names[i]; break; } }
      pick = pick || names[0];
      try { localStorage.setItem(AB.storageKey, pick); } catch(e){}
    }
    vcfg = AB.variants[pick];
    ab = { variant: pick, source: source, counted: source !== "override" && params.get("nocount") !== "1" && !navigator.webdriver, done: {} };
    document.documentElement.setAttribute("data-gg-variant", pick);
    window.__ggab = ab;
  }
  /* Anonymous counts only: a GET to the counter, once per metric per page load. No cookies, no ids, no referrer; fails silently. */
  function count(metric){
    if (!ab || !ab.counted || ab.done[metric]) return;
    ab.done[metric] = true;
    try {
      var K = AB.counter, host = location.hostname, ns = K.namespace + ((K.prodHosts || [K.prodHost]).indexOf(host) >= 0 ? "" : "-dev");
      fetch(K.base + "/hit/" + ns + "/" + ab.variant + "-" + metric, { mode: "cors", credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer", keepalive: true }).catch(function(){});
    } catch(e){}
  }
  vid.src = vcfg.videoSrc; if (vcfg.poster) vid.poster = vcfg.poster;
  if (vcfg.captions) { var t = document.createElement("track"); t.kind = "captions"; t.srclang = "en"; t.label = "English"; t.src = vcfg.captions; vid.appendChild(t); }

  function setCaptions(on){
    var tt = vid.textTracks && vid.textTracks[0]; if (tt) tt.mode = on ? "showing" : "hidden";
    cc.setAttribute("aria-pressed", on ? "true" : "false");
  }
  cc.addEventListener("click", function(){ setCaptions(cc.getAttribute("aria-pressed") !== "true"); });

  function goMap(){
    if (leaving) return; leaving = true;
    if (ab && ab.done.views) count("tomap"); // reached the map after the video started (tap or automatic)
    try { vid.pause(); } catch(e){}
    wipe.classList.add("on");
    setTimeout(function(){ location.href = C.mapUrl || "../map/"; }, reduce ? 50 : 1100);
  }

  /* Sound: start with sound on. If the browser refuses unmuted playback, play muted with the gold
     "Tap for sound" button, and unmute on the visitor's first interaction anywhere. The same button is the
     mute toggle: once sound is on it reads "Mute sound" and lets the visitor shut sound off (owner, Dec 11 2026 1:04 PM CT). */
  var sound = { blocked: false, userMuted: false };
  function syncSoundBtn(){
    var on = !vid.muted;
    unmute.hidden = false;
    unmute.textContent = on ? "Mute sound" : (sound.blocked ? "Tap for sound" : "Turn sound on");
    unmute.setAttribute("aria-pressed", on ? "false" : "true");
    unmute.classList.toggle("ggi-btn-gold", !on);
  }
  function turnSoundOn(){
    vid.muted = false; vid.volume = 1; sound.blocked = false;
    if (vid.paused) vid.play().catch(function(){});
    syncSoundBtn();
  }
  function onFirstGesture(e){
    if (sound.userMuted || !vid.muted || film.hidden || leaving) return;
    if (e.target && e.target.closest && e.target.closest("#unmute, #cc, #skip")) return; // those buttons handle themselves
    turnSoundOn();
  }
  ["pointerdown", "touchend", "click", "keydown"].forEach(function(ev){ document.addEventListener(ev, onFirstGesture, true); });

  enter.addEventListener("click", function(){
    splash.hidden = true; film.hidden = false;
    vid.muted = false; vid.volume = 1;
    if (testDur > 0) {
      var seek = function(){ if (vid.duration > testDur) vid.currentTime = vid.duration - testDur; };
      if (vid.readyState >= 1) seek(); else vid.addEventListener("loadedmetadata", seek, { once: true });
    }
    var p = vid.play();
    if (p && p.then) p.then(function(){ syncSoundBtn(); }).catch(function(){
      // Sound blocked: fall back to muted playback with a tap-to-unmute button and captions on.
      sound.blocked = true;
      vid.muted = true; setCaptions(true);
      vid.play().catch(function(){});
      syncSoundBtn();
    });
    else syncSoundBtn();
    skip.focus({ preventScroll: true });
  });
  unmute.addEventListener("click", function(){
    if (vid.muted) { sound.userMuted = false; turnSoundOn(); }
    else { vid.muted = true; sound.userMuted = true; syncSoundBtn(); }
  });
  skip.addEventListener("click", function(){ if (!leaving && ab && ab.done.views) count("clicks"); goMap(); });
  vid.addEventListener("playing", function(){ count("views"); }, { once: true });
  vid.addEventListener("ended", function(){ count("finishes"); goMap(); });
  vid.addEventListener("error", function(){ if (!film.hidden) goMap(); });
  var vload = document.getElementById("vload");
  function ready(){ vload.classList.add("done"); film.classList.add("is-ready"); }
  vid.addEventListener("playing", ready); vid.addEventListener("loadeddata", ready); vid.addEventListener("canplay", function(){ if (!vid.paused) ready(); });
  vid.addEventListener("waiting", function(){ if (!film.hidden) vload.classList.remove("done"); });
  vid.addEventListener("timeupdate", function(){ if (vid.duration) { prog.style.width = (100 * vid.currentTime / vid.duration) + "%"; if (vid.currentTime / vid.duration >= 0.95) count("finishes"); } });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !film.hidden) { if (!leaving && ab && ab.done.views) count("clicks"); goMap(); } });
})();
