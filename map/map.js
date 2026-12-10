(function(){
  "use strict";
  var M = window.GG_MARKETS || [], META = window.GG_MARKETS_META || {};
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
  var CAT = { hockey:"Top 10 hockey", basketball:"Top 10 basketball", dual:"Top 10 dual-sport" };
  var CATNAME = { hockey:"Hockey (rink passes)", basketball:"Basketball (court passes, no qualifying rink)", dual:"Dual-sport (rink and court pass)", none:"Rink and court not yet documented" };
  var BOUNDS = [[-125.5, 24.0], [-66.5, 49.8]];
  var STAR = '<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0,-11 L3.1,-3.6 L11,-3.4 L4.9,1.6 L6.8,9.4 L0,5.1 L-6.8,9.4 L-4.9,1.6 L-11,-3.4 L-3.1,-3.6Z" fill="currentColor" stroke="#fff" stroke-opacity=".75" stroke-width="1"/></svg>';
  var PIN = '<svg viewBox="-7 -7 14 14" aria-hidden="true"><circle r="5" fill="currentColor" stroke="#0b1424" stroke-width="1.5"/></svg>';
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function n(v){ return v == null ? "—" : Number(v).toLocaleString("en-US"); }

  /* ---------- unified intro (first visit in a session only) + section reveals ---------- */
  var introEl = document.getElementById("intro"), introMin = false, mapReady = false, introDone = true;
  var seen = false; try { seen = sessionStorage.getItem("gg-intro") === "1"; } catch(e){}
  if (introEl && !seen && !reduce && !/from=intro/.test(location.search)) {
    introDone = false; introEl.hidden = false; introEl.classList.add("play"); document.body.style.overflow = "hidden";
    setTimeout(function(){ introMin = true; finishIntro(); }, 2300);
    introEl.addEventListener("click", function(){ introMin = true; finishIntro(true); });
  } else if (introEl) { introEl.remove(); }
  function finishIntro(force){
    if (introDone || !(force || (introMin && mapReady))) return; introDone = true;
    try { sessionStorage.setItem("gg-intro", "1"); } catch(e){}
    introEl.classList.add("out"); document.body.style.overflow = "";
    setTimeout(function(){ introEl.remove(); }, 950);
  }
  if ("IntersectionObserver" in window && !reduce) {
    var rv = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }); }, { threshold: 0.08 });
    document.querySelectorAll(".ggm-rv").forEach(function(s){ rv.observe(s); });
  } else { document.querySelectorAll(".ggm-rv").forEach(function(s){ s.classList.add("in"); }); }

  /* ---------- intro hand-off wipe ---------- */
  if (/from=intro/.test(location.search)) {
    var w = document.createElement("div"); w.className = "ggm-intro-wipe"; document.body.appendChild(w);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ w.classList.add("off"); }); });
    setTimeout(function(){ w.remove(); }, 1400);
  }

  document.getElementById("ggm-src").textContent = "Source: " + (META.source || "") + ". " + (META.built || "") + ". " + (META.count || M.length) + " markets hold overall ranks 1–100 (ties share a rank). Locations: " + (META.geocoding || "") + ".";

  /* ---------- map ---------- */
  var wrap = document.querySelector(".ggm-mapwrap");
  var style = {
    version: 8,
    sources: { states: { type: "geojson", data: "data/us-states-lower48.geojson" } },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0b1424" } },
      { id: "states-shadow", type: "line", source: "states", paint: { "line-color": "#000", "line-width": 18, "line-blur": 16, "line-opacity": 0.55, "line-translate": [0, 10] } },
      { id: "states-fill", type: "fill", source: "states", paint: { "fill-color": ["interpolate", ["linear"], ["zoom"], 3, "#13253f", 7, "#16304f"], "fill-opacity": 0.96 } },
      { id: "states-glow", type: "line", source: "states", paint: { "line-color": "#c9a227", "line-width": ["interpolate", ["linear"], ["zoom"], 3, 5, 8, 9], "line-blur": 6, "line-opacity": 0.28 } },
      { id: "states-line", type: "line", source: "states", paint: { "line-color": "#f4f8fc", "line-width": ["interpolate", ["linear"], ["zoom"], 3, 0.8, 8, 1.6], "line-opacity": 0.55 } }
    ]
  };
  var map = new maplibregl.Map({
    container: "map", style: style, center: [-96.5, 38.6], zoom: 3, pitch: 0, bearing: -30,
    maxPitch: 70, attributionControl: false, dragRotate: true, pitchWithRotate: true, touchPitch: true,
    renderWorldCopies: false, maxBounds: [[-175, 0], [-15, 72]] /* loose clamp around the lower 48; no basemap, so nothing outside the US renders */, fadeDuration: 0
  });
  window.__ggmap = map;
  var home = null;
  function computeHome(){
    var cam = map.cameraForBounds(BOUNDS, { padding: { top: 30, bottom: 70, left: 16, right: 70 } , bearing: 0, pitch: 0});
    var small = wrap.clientWidth < 600;
    return { center: [-95.8, small ? 37.4 : 37.6], zoom: cam.zoom + (small ? 0.32 : 0.25), pitch: small ? 44 : 52, bearing: -6 };
  }
  map.on("load", function(){
    home = computeHome();
    map.setMinZoom(home.zoom - 0.5);
    document.getElementById("ggm-loading").classList.add("done"); mapReady = true; finishIntro();
    if (reduce) { map.jumpTo(home); }
    else {
      map.jumpTo({ center: [-96.4, 36], zoom: home.zoom - 0.6, pitch: 0, bearing: -32 });
      map.easeTo(Object.assign({ duration: 4800, easing: function(t){ return 1 - Math.pow(1 - t, 3); } }, home));
    }
    addMarkers();
  });
  setTimeout(function(){ if (!mapReady) { var l = document.getElementById("ggm-loading"); l.querySelector("span").textContent = "The 3D map could not load on this device. The rankings below still work."; l.querySelector("i").hidden = true; mapReady = true; finishIntro(); } }, 15000);
  map.on("resize", function(){ if (map.loaded()) { home = computeHome(); map.setMinZoom(home.zoom - 0.5); } });
  document.getElementById("zin").onclick = function(){ map.zoomIn({ duration: reduce ? 0 : 400 }); };
  document.getElementById("zout").onclick = function(){ map.zoomOut({ duration: reduce ? 0 : 400 }); };
  document.getElementById("reset").onclick = function(){ if (home) map.easeTo(Object.assign({ duration: reduce ? 0 : 1400 }, home)); closeCard(); };

  /* ---------- logo study ---------- */
  var LOGOS = window.GG_LOGOS || [], tabs = document.getElementById("logo-tabs"), pal = document.getElementById("logo-pal");
  function applyLogo(id){
    var L = LOGOS.filter(function(l){ return l.id === id; })[0] || LOGOS[0]; if (!L) return;
    ["hdr-logo", "map-logo"].forEach(function(i){ var im = document.getElementById(i); im.src = L.file; });
    document.getElementById("hdr-logo").alt = "Golden Guild Hockey League logo (" + L.name + ")";
    document.body.style.setProperty("--acc", L.theme.accent); document.body.style.setProperty("--acc2", L.theme.accent2);
    tabs.querySelectorAll(".ggm-tab").forEach(function(t){ var on = t.dataset.id === L.id; t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; });
    pal.innerHTML = L.palette.map(function(h){ return '<i style="background:' + h + '" title="' + h + '"></i>'; }).join("");
    pal.setAttribute("aria-label", "Palette sampled from " + L.name + ": " + L.palette.join(", "));
    function paint(){ map.setPaintProperty("states-glow", "line-color", L.theme.accent); map.setPaintProperty("states-line", "line-color", L.theme.line); }
    if (map.isStyleLoaded()) paint(); else map.once("load", paint);
    document.body.dataset.logo = L.id;
  }
  LOGOS.forEach(function(L){
    var b = document.createElement("button"); b.type = "button"; b.className = "ggm-tab"; b.setAttribute("role", "tab"); b.dataset.id = L.id;
    b.innerHTML = '<img src="' + L.file + '" alt="">' + '<span>' + L.name.replace(" · ", "<br>") + '<small>' + (L.badge === "Approved" ? "" : L.badge) + '</small></span>';
    if (L.badge === "Approved") b.classList.add("is-final");
    b.addEventListener("click", function(){ applyLogo(L.id); });
    b.addEventListener("keydown", function(e){ if (e.key === "ArrowRight" || e.key === "ArrowLeft") { var i = LOGOS.indexOf(L) + (e.key === "ArrowRight" ? 1 : -1); var nx = LOGOS[(i + LOGOS.length) % LOGOS.length]; applyLogo(nx.id); tabs.querySelector('[data-id="' + nx.id + '"]').focus(); } });
    tabs.appendChild(b);
  });
  var startLogo = (location.search.match(/[?&]logo=(\w+)/) || [])[1];
  applyLogo(LOGOS.some(function(l){ return l.id === startLogo; }) ? startLogo : "final");

  /* ---------- scroll-safe interaction lock ---------- */
  var lockBtn = document.getElementById("lock"), active = false;
  function setActive(on){
    active = on;
    wrap.classList.toggle("is-locked", !on);
    lockBtn.setAttribute("aria-pressed", on ? "true" : "false");
    lockBtn.textContent = on ? "Done exploring" : (fine ? "Click to zoom with the wheel" : "Tap to explore the map");
    var h = [map.touchZoomRotate, map.touchPitch, map.scrollZoom, map.doubleClickZoom];
    if (!fine) h.push(map.dragPan, map.dragRotate);
    h.forEach(function(x){ if (x) { on ? x.enable() : x.disable(); } });
    if (fine) { map.dragPan.enable(); map.dragRotate.enable(); }
  }
  setActive(false);
  lockBtn.addEventListener("click", function(){ setActive(!active); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.intersectionRatio < 0.35 && active) setActive(false); }); }, { threshold: [0, 0.35, 1] }).observe(wrap);
  }

  /* ---------- markers ---------- */
  var markers = [], activeEl = null;
  function addMarkers(){
    var sorted = M.slice().sort(function(a, b){ return (a.star ? 1 : 0) - (b.star ? 1 : 0) || b.rank - a.rank; });
    sorted.forEach(function(m){
      var el = document.createElement("button");
      el.type = "button";
      el.className = "ggm-mk " + (m.star ? "ggm-mk-star ggm-mk-" + m.star : "ggm-mk-pin");
      el.innerHTML = m.star ? STAR : PIN;
      el.setAttribute("aria-label", "#" + m.rank + " " + m.city + ", " + m.state + (m.star ? " — " + CAT[m.star] : ""));
      el.dataset.cat = m.star || "pin";
      el.addEventListener("click", function(ev){ ev.stopPropagation(); openCard(m, el, false); });
      var mk = new maplibregl.Marker({ element: el, anchor: "center", pitchAlignment: "viewport", rotationAlignment: "viewport" }).setLngLat([m.lon, m.lat]).addTo(map);
      markers.push({ m: m, el: el, mk: mk });
    });
  }
  document.querySelectorAll(".ggm-chip").forEach(function(c){
    c.addEventListener("click", function(){
      var on = c.getAttribute("aria-pressed") !== "true"; c.setAttribute("aria-pressed", on ? "true" : "false");
      markers.forEach(function(x){ if (x.el.dataset.cat === c.dataset.cat) x.el.classList.toggle("is-hidden", !on); });
    });
  });

  /* ---------- card ---------- */
  var card = document.getElementById("card"), body = document.getElementById("card-body"), lastFocus = null;
  function bar(label, v){ var w = v == null ? 0 : Math.max(0, Math.min(100, v)); return '<div class="ggm-bar"><span>' + label + '</span><b>' + (v == null ? "—" : v.toFixed(1)) + '</b><i style="--w:' + w + '%"></i></div>'; }
  function openCard(m, el, fly){
    lastFocus = document.activeElement;
    if (activeEl) activeEl.classList.remove("is-active");
    var mk = markers.filter(function(x){ return x.m === m; })[0];
    activeEl = el || (mk && mk.el); if (activeEl) activeEl.classList.add("is-active");
    var cat = m.star ? '<span class="ggm-cbadge ggm-cb-' + m.star + '">★ ' + CAT[m.star] + '</span>' : '<span class="ggm-cbadge ggm-cb-' + (m.cat) + '">' + esc(CATNAME[m.cat]) + '</span>';
    var s = m.sub || {};
    body.innerHTML = cat +
      '<h3 id="card-title">' + esc(m.city) + ', ' + esc(m.state) + '</h3>' +
      '<p class="ggm-rank">Overall rank #' + m.rank + ' · Tier ' + esc(m.tier) + (m.star ? ' · ' + esc(CATNAME[m.cat]) : '') + '</p>' +
      '<div class="ggm-score"><b>' + (m.score == null ? "—" : m.score.toFixed(1)) + '</b><span>Expansion Score (0–100)</span></div>' +
      '<div class="ggm-bars">' + bar("College", s.college) + bar("Community", s.community) + bar("Growth &amp; demographics", s.growth) + bar("Competition", s.competition) + bar("Arena fit", s.arena) + '</div>' +
      '<dl class="ggm-dl">' +
        '<dt>Rink</dt><dd>' + (m.rinkSeats ? esc(m.rinkVenue || "Venue on file") + ' (' + n(m.rinkSeats) + ' seats)' : 'Not documented yet') + '</dd>' +
        '<dt>Court</dt><dd>' + (m.courtSeats ? esc(m.courtVenue || "Venue on file") + ' (' + n(m.courtSeats) + ' seats)' : 'Not documented yet') + '</dd>' +
        '<dt>Best-fit arena</dt><dd>' + esc(m.bestArena || "—") + (m.bestCap ? ' (' + n(m.bestCap) + ')' : '') + '</dd>' +
        '<dt>College tier</dt><dd>' + esc(m.collegeTier || "—") + '</dd>' +
        '<dt>Market area</dt><dd>' + esc(m.area || "—") + (m.areaPop ? ' · ' + n(m.areaPop) + ' people' : '') + '</dd>' +
      '</dl>';
    card.hidden = false; card.classList.add("is-off");
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ card.classList.remove("is-off"); }); });
    if (fly) map.easeTo({ center: [m.lon, m.lat], zoom: Math.max(map.getZoom(), home ? home.zoom + 1.2 : 5), duration: reduce ? 0 : 1400 });
    document.getElementById("card-x").focus({ preventScroll: true });
  }
  function closeCard(){
    if (card.hidden) return;
    card.classList.add("is-off");
    if (activeEl) activeEl.classList.remove("is-active"); activeEl = null;
    setTimeout(function(){ card.hidden = true; }, reduce ? 0 : 420);
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch(e){}
  }
  document.getElementById("card-x").addEventListener("click", closeCard);
  map.on("click", function(){ closeCard(); });
  document.addEventListener("pointerdown", function(e){
    if (card.hidden) return;
    if (card.contains(e.target) || (e.target.closest && (e.target.closest(".ggm-mk") || e.target.closest(".ggm-sl button") || e.target.closest(".ggm-ctrl")))) return;
    if (e.target.closest && e.target.closest("#map")) return; // map click handler closes on tap, not on drag
    closeCard();
  });

  /* ---------- star lists ---------- */
  var lists = document.getElementById("starlists");
  ["hockey", "basketball", "dual"].forEach(function(c){
    var items = M.filter(function(m){ return m.star === c; }).sort(function(a, b){ return a.rank - b.rank; });
    var box = document.createElement("div"); box.className = "ggm-sl";
    box.innerHTML = '<h3><i class="ggm-sw ggm-sw-' + c + '"></i>' + CAT[c] + '</h3><ol></ol>';
    items.forEach(function(m){
      var li = document.createElement("li"), b = document.createElement("button"); b.type = "button";
      b.innerHTML = '<span class="rk">#' + m.rank + '</span><span>' + esc(m.city) + ', ' + esc(m.state) + '</span>';
      b.addEventListener("click", function(){ wrap.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); openCard(m, null, true); });
      li.appendChild(b); box.querySelector("ol").appendChild(li);
    });
    lists.appendChild(box);
  });

  /* ---------- roadmap (rendered at runtime from ../roadmap/roadmap.json) ---------- */
  var ol = document.getElementById("stages"), openStage = null, pinned = false;
  ol.innerHTML = '<li class="ggm-rmload" role="status"><i class="gg-spin" aria-hidden="true"></i><span>Loading the roadmap</span></li>';
  function renderRoadmap(R){
    document.getElementById("road-intro").textContent = (R.intro && R.intro.text) || "";
    var meta = document.getElementById("road-ver"); if (meta) meta.textContent = "Roadmap v" + R.version + " · updated " + R.updated;
    ol.innerHTML = "";
    var stages = R.stages.slice().sort(function(a, b){ return a.order - b.order; });
    stages.forEach(function(st, si){
      var items = R.items.filter(function(it){ return it.stage === st.id && it.status !== "retired"; }).sort(function(a, b){ return a.order - b.order; });
      var li = document.createElement("li"); li.className = "ggm-stage"; li.id = "stage-" + st.id;
      var bodyId = "sb-" + st.id, num = (si < 9 ? "0" : "") + (si + 1);
      li.innerHTML = '<div class="ggm-sbox">' +
        '<button type="button" class="ggm-shead" aria-expanded="false" aria-controls="' + bodyId + '"><span class="ggm-sn">' + num + '</span><span><span class="ggm-st">' + esc(st.title) + '</span><span class="ggm-stl">' + esc(st.tagline) + '</span></span></button>' +
        '<button type="button" class="ggm-sx" aria-label="Close ' + esc(st.title) + '"></button>' +
        '<div class="ggm-sbody" id="' + bodyId + '"><div>' +
          (st.progression ? '<ul class="ggm-prog" aria-label="Progression cycle">' + st.progression.map(function(p){ return '<li>' + esc(p) + '</li>'; }).join("") + '</ul>' : '') +
          '<ul>' + items.map(function(it){
            return '<li data-id="' + esc(it.id) + '">' + (it.showTitle ? '<b>' + esc(it.title) + '. </b>' : '') + esc(it.summary) +
              (it.status === "proposed" ? ' <span class="ggm-ptag">Proposed</span>' : '') + '</li>'; }).join("") + '</ul>' +
        '</div></div></div>';
      ol.appendChild(li);
      var head = li.querySelector(".ggm-shead"), x = li.querySelector(".ggm-sx");
      head.addEventListener("click", function(){ if (openStage === li && pinned) closeStage(); else { openStageFn(li); pinned = true; } });
      x.addEventListener("click", function(e){ e.stopPropagation(); closeStage(); head.focus({ preventScroll: true }); });
      if (fine) {
        li.addEventListener("mouseenter", function(){ if (!pinned) openStageFn(li); });
        li.addEventListener("mouseleave", function(){ if (!pinned && openStage === li) closeStage(); });
      }
    });
    if ("IntersectionObserver" in window && !reduce) {
      var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.15 });
      ol.querySelectorAll(".ggm-stage").forEach(function(s){ io.observe(s); });
    } else { ol.querySelectorAll(".ggm-stage").forEach(function(s){ s.classList.add("in"); }); }
  }
  fetch("../roadmap/roadmap.json", { cache: "no-cache" }).then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); }).then(renderRoadmap)
    .catch(function(){ ol.innerHTML = '<li class="ggm-rmload"><span>The roadmap could not be loaded. Please refresh the page.</span></li>'; });
  function openStageFn(li){
    if (openStage && openStage !== li) { openStage.classList.remove("is-open"); openStage.querySelector(".ggm-shead").setAttribute("aria-expanded", "false"); pinned = false; }
    openStage = li; li.classList.add("is-open"); li.querySelector(".ggm-shead").setAttribute("aria-expanded", "true");
  }
  function closeStage(){
    if (!openStage) return;
    openStage.classList.remove("is-open"); openStage.querySelector(".ggm-shead").setAttribute("aria-expanded", "false");
    openStage = null; pinned = false;
  }
  document.addEventListener("pointerdown", function(e){ if (openStage && !(e.target.closest && e.target.closest(".ggm-stage"))) closeStage(); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") { closeCard(); closeStage(); } });
})();
