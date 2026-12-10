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
  vid.src = C.videoSrc; if (C.poster) vid.poster = C.poster;
  if (C.captions) { var t = document.createElement("track"); t.kind = "captions"; t.srclang = "en"; t.label = "English"; t.src = C.captions; vid.appendChild(t); }

  function setCaptions(on){
    var tt = vid.textTracks && vid.textTracks[0]; if (tt) tt.mode = on ? "showing" : "hidden";
    cc.setAttribute("aria-pressed", on ? "true" : "false");
  }
  cc.addEventListener("click", function(){ setCaptions(cc.getAttribute("aria-pressed") !== "true"); });

  function goMap(){
    if (leaving) return; leaving = true;
    try { vid.pause(); } catch(e){}
    wipe.classList.add("on");
    setTimeout(function(){ location.href = C.mapUrl || "../map/"; }, reduce ? 50 : 1100);
  }

  enter.addEventListener("click", function(){
    splash.hidden = true; film.hidden = false;
    vid.muted = false; vid.volume = 1;
    if (testDur > 0) {
      var seek = function(){ if (vid.duration > testDur) vid.currentTime = vid.duration - testDur; };
      if (vid.readyState >= 1) seek(); else vid.addEventListener("loadedmetadata", seek, { once: true });
    }
    var p = vid.play();
    if (p && p.catch) p.catch(function(){
      // Sound blocked: fall back to muted playback with a tap-to-unmute button and captions on.
      vid.muted = true; unmute.hidden = false; setCaptions(true);
      vid.play().catch(function(){ unmute.hidden = false; });
    });
    skip.focus({ preventScroll: true });
  });
  unmute.addEventListener("click", function(){ vid.muted = false; vid.play(); unmute.hidden = true; });
  skip.addEventListener("click", goMap);
  vid.addEventListener("ended", goMap);
  vid.addEventListener("error", function(){ if (!film.hidden) goMap(); });
  var vload = document.getElementById("vload");
  function ready(){ vload.classList.add("done"); film.classList.add("is-ready"); }
  vid.addEventListener("playing", ready); vid.addEventListener("loadeddata", ready); vid.addEventListener("canplay", function(){ if (!vid.paused) ready(); });
  vid.addEventListener("waiting", function(){ if (!film.hidden) vload.classList.remove("done"); });
  vid.addEventListener("timeupdate", function(){ if (vid.duration) prog.style.width = (100 * vid.currentTime / vid.duration) + "%"; });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !film.hidden) goMap(); });
})();
