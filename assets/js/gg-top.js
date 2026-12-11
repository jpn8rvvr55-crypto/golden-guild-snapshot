/* Scroll-to-top arrow (owner directive, voice, Dec 10, 2026, 8:40 PM CT). Bottom-left; bottom-right reserved for a future launcher.
   Shows after about one viewport height of scrolling; tap smooth-scrolls to the top (instant with prefers-reduced-motion). Touch-only friendly: no hover needed. */
(function () {
  "use strict";
  if (document.querySelector(".gg-top")) return;
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "gg-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.setAttribute("title", "Back to top");
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(btn);
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  var ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    var on = y > window.innerHeight * 0.9;
    if (on !== btn.classList.contains("is-on")) {
      btn.classList.toggle("is-on", on);
      if (!on && document.activeElement === btn) btn.blur();
    }
    btn.tabIndex = on ? 0 : -1;
    btn.setAttribute("aria-hidden", on ? "false" : "true");
  }
  function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  btn.addEventListener("click", function () {
    var instant = reduce && reduce.matches;
    try { window.scrollTo({ top: 0, left: 0, behavior: instant ? "auto" : "smooth" }); } catch (e) { window.scrollTo(0, 0); }
    if (instant) window.scrollTo(0, 0);
  });
  update();
})();
