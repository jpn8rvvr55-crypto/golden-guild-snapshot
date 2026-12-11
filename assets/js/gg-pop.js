/* ==========================================================================
   Golden Guild shared pop-ups (owner directives, voice, Dec 10, 2026, 6:34-6:38 PM CT).
   One touch-first pattern on every public page:
     - TAP (or click) any [data-pop] element  -> full pop-up box with the complete text.
     - LONG-PRESS (touch) or hover (mouse)    -> one-line excerpt from data-excerpt.
   The full text lives in the page DOM (a hidden .pop-src child, or the element named by
   data-pop="#id"), so nothing is deleted; it is only moved behind a tap.
   Pop-up: navy and gold, 48px close button, Esc closes, tap outside closes, focus moves in
   and back, always kept inside the viewport (bottom sheet on phones). No body scroll lock.
   ========================================================================== */
(function () {
  "use strict";
  if (window.GGPop) return;
  var layer, box, body, title, xbtn, tip, lastTrigger = null, openFor = null;
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function build() {
    if (layer) return;
    layer = document.createElement("div");
    layer.className = "ggp-layer"; layer.hidden = true;
    layer.innerHTML = '<div class="ggp-box" role="dialog" aria-modal="true" aria-labelledby="ggp-title" tabindex="-1">' +
      '<div class="ggp-head"><h3 class="ggp-title" id="ggp-title"></h3>' +
      '<button type="button" class="ggp-x" aria-label="Close">\u00d7</button></div>' +
      '<div class="ggp-body"></div></div>';
    document.body.appendChild(layer);
    box = layer.querySelector(".ggp-box"); body = layer.querySelector(".ggp-body");
    title = layer.querySelector(".ggp-title"); xbtn = layer.querySelector(".ggp-x");
    xbtn.addEventListener("click", function (e) { e.stopPropagation(); close(); });
    layer.addEventListener("click", function (e) { if (e.target === layer) close(); });
    tip = document.createElement("div");
    tip.className = "ggp-tip"; tip.setAttribute("role", "tooltip"); tip.id = "ggp-tip"; tip.hidden = true;
    document.body.appendChild(tip);
  }

  function place() {
    if (!openFor || layer.hidden) return;
    var vw = document.documentElement.clientWidth, vh = window.innerHeight;
    if (vw < 640) { box.style.left = box.style.top = ""; layer.classList.add("ggp-sheet"); return; }
    layer.classList.remove("ggp-sheet");
    var r = openFor.getBoundingClientRect(), bw = box.offsetWidth, bh = box.offsetHeight, m = 12;
    var left = Math.min(Math.max(m, r.left + r.width / 2 - bw / 2), vw - bw - m);
    var top = r.bottom + 10;
    if (top + bh > vh - m) top = r.top - bh - 10;
    if (top < m) top = Math.max(m, (vh - bh) / 2);
    box.style.left = left + "px"; box.style.top = top + "px";
  }

  function srcFor(el) {
    var ref = el.getAttribute("data-pop");
    if (ref && ref.charAt(0) === "#") return document.getElementById(ref.slice(1));
    return el.querySelector(":scope > .pop-src") || el.parentNode.querySelector(":scope > .pop-src");
  }

  function open(el) {
    build(); hideTip();
    var src = srcFor(el); if (!src) return;
    lastTrigger = el; openFor = el;
    title.textContent = el.getAttribute("data-pop-title") || (src.getAttribute("data-title") || "");
    body.innerHTML = src.innerHTML;
    layer.hidden = false;
    el.setAttribute("aria-expanded", "true");
    box.scrollTop = 0;
    place();
    requestAnimationFrame(function () { layer.classList.add("ggp-on"); place(); });
    xbtn.focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent("ggpop:open", { detail: { trigger: el } }));
  }

  function close() {
    if (!layer || layer.hidden) return;
    layer.classList.remove("ggp-on"); layer.hidden = true; body.innerHTML = "";
    if (openFor) openFor.setAttribute("aria-expanded", "false");
    openFor = null;
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
  }

  /* ---- one-line excerpt (hover with a mouse, long-press on touch, keyboard focus) ---- */
  function showTip(el) {
    var t = el.getAttribute("data-excerpt"); if (!t) return;
    build();
    tip.textContent = t; tip.hidden = false;
    var vw = document.documentElement.clientWidth, r = el.getBoundingClientRect(), m = 8;
    tip.style.maxWidth = Math.min(420, vw - 2 * m) + "px";
    var tw = tip.offsetWidth, th = tip.offsetHeight;
    var left = Math.min(Math.max(m, r.left + r.width / 2 - tw / 2), vw - tw - m);
    var top = r.top - th - 8; if (top < m) top = r.bottom + 8;
    tip.style.left = left + "px"; tip.style.top = top + "px";
    el.setAttribute("aria-describedby", "ggp-tip");
  }
  function hideTip() { if (tip) tip.hidden = true; }

  var press = null, suppressClick = false;
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-pop]");
    if (!el) return;
    if (suppressClick) { suppressClick = false; e.preventDefault(); return; }
    e.preventDefault();
    if (openFor === el) { close(); return; }
    open(el);
  });
  document.addEventListener("touchstart", function (e) {
    var el = e.target.closest && e.target.closest("[data-excerpt]");
    if (!el) { hideTip(); return; }
    var t = e.touches[0];
    press = { el: el, x: t.clientX, y: t.clientY, timer: setTimeout(function () { showTip(el); suppressClick = true; }, 450) };
  }, { passive: true });
  document.addEventListener("touchmove", function (e) {
    if (!press) return;
    var t = e.touches[0];
    if (Math.abs(t.clientX - press.x) > 10 || Math.abs(t.clientY - press.y) > 10) { clearTimeout(press.timer); press = null; hideTip(); }
  }, { passive: true });
  document.addEventListener("touchend", function () {
    if (press) { clearTimeout(press.timer); press = null; }
    if (tip && !tip.hidden) setTimeout(hideTip, 1600);
    setTimeout(function () { suppressClick = false; }, 700);
  }, { passive: true });
  document.addEventListener("contextmenu", function (e) { if (e.target.closest && e.target.closest("[data-excerpt]")) e.preventDefault(); });
  if (finePointer) {
    document.addEventListener("mouseover", function (e) { var el = e.target.closest && e.target.closest("[data-excerpt]"); if (el && openFor !== el) showTip(el); });
    document.addEventListener("mouseout", function (e) { var el = e.target.closest && e.target.closest("[data-excerpt]"); if (el && !el.contains(e.relatedTarget)) hideTip(); });
  }
  document.addEventListener("focusin", function (e) {
    var el = e.target.closest && e.target.closest("[data-excerpt]");
    if (el && el.matches(":focus-visible") && openFor !== el) showTip(el); else hideTip();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { hideTip(); close(); return; }
    if (e.key === "Tab" && layer && !layer.hidden) {
      var f = box.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("scroll", function () { hideTip(); place(); }, { passive: true });
  window.addEventListener("resize", function () { hideTip(); place(); });

  window.GGPop = { open: open, close: close };
})();
