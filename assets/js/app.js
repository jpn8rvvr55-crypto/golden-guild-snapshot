/* ==========================================================================
   Golden Guild interactive report: renderer (visual-first, touch-first).
   Reads window.GG_REPORT (assets/data/report.js). No build step, no CDNs.
   Owner directives (voice, Dec 10, 2026, 6:34-6:38 PM CT): every fact is shown
   through tiles, diagrams, charts and tap pop-ups; full text lives in the DOM
   inside .pop-src blocks and opens with a tap (assets/js/gg-pop.js).
   Sections:
     1. Helpers and icons
     2. Tiles, charts, fee matrix, accordions
     3. Gamification tiles
     4. Organization diagram + Review panel: open seats
     5. Milestone path (timeline and Breakout Roadmap)
     6. Built to Move Up opener
     7. Page assembly, tabs and interactivity
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- 1. Helpers and icons ---------- */
  /* Site root, so pages in sub-folders (for example /preview/) resolve the same asset paths. */
  var BASE = ((document.currentScript && document.currentScript.src) || "").replace(/assets\/js\/app\.js.*$/, "");
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function attr(name, v) { return v ? ' ' + name + '="' + esc(v) + '"' : ""; }
  function cut(t, n) {
    t = String(t || "").replace(/\s+/g, " ").trim();
    n = n || 90;
    return t.length <= n ? t : t.slice(0, n).replace(/\s+\S*$/, "") + "\u2026";
  }
  /* Items that mention professional advisers keep their original rendering, untouched. */
  var KEEP = /counsel|attorney|accountant|\bCPA\b/i;
  function keep(o) { return KEEP.test(JSON.stringify(o || "")); }

  var P = {
    money: '<path d="M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 2 2.6 4.5 3 4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3"/>',
    pct: '<path d="M5 19L19 5"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    seat: '<path d="M6 11V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5M4 11h16v5H4zM6 16v4M18 16v4"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    bldg: '<path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 11h.01M15 11h.01"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    note: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2c2.9.4 5 2.9 5 5.8"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/>',
    chart: '<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3"/>',
    gate: '<path d="M4 21V5M20 21V5M4 9h16M4 14h16"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    tree: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
    path: '<circle cx="5" cy="18" r="2"/><circle cx="12" cy="9" r="2"/><circle cx="19" cy="15" r="2"/><path d="M6.5 16.5L10.5 10.5M13.5 10.5l4 3"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.5"/>',
    rocket: '<path d="M12 3c4 2 6 6 5 11l-3 3h-4l-3-3c-1-5 1-9 5-11z"/><circle cx="12" cy="9.5" r="1.8"/><path d="M8 17l-2 4M16 17l2 4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
    door: '<path d="M5 21V3h11v18M16 5l3 1v15M5 21h14"/><circle cx="13" cy="12" r=".8"/>',
    up: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    coin: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
    dot: '<circle cx="12" cy="12" r="4"/>',
    /* Scoreboard coverage icons (moved from the scoreboards site, owner directive Dec 10, 2026, 8:23 PM CT) */
    board: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M8 10h3M13 10h3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    franchise: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5v4M12 11.5l-6 4.5M12 11.5l6 4.5"/>',
    modular: '<path d="M3 20V8l9-4 9 4v12"/><path d="M9 20v-6h6v6"/>',
    court: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M12 5v14"/><circle cx="12" cy="12" r="2.6"/><path d="M3 9.5h3v5H3M21 9.5h-3v5h3"/>',
    mall: '<path d="M3 9l2-5h14l2 5"/><path d="M3 9h18v11H3z"/><path d="M9 20v-6h6v6"/><path d="M3 9c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0"/>',
    casino: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/>',
    leased: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4M15 12v3"/>',
    owned: '<ellipse cx="12" cy="8" rx="9" ry="4"/><path d="M3 8v8c0 2.2 4 4 9 4s9-1.8 9-4V8"/><path d="M8 11v7M16 11v7"/>',
    /* Included Franchise Benefits icons (owner directive, voice, Dec 10, 2026, 8:31 PM CT) */
    tiers: '<rect x="4" y="14" width="16" height="6" rx="1.5"/><rect x="6" y="8" width="12" height="6" rx="1.5"/><rect x="8" y="3" width="8" height="5" rx="1.5"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    ice: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M10 4.5l2 1.5 2-1.5M10 19.5l2-1.5 2 1.5"/>',
    boards: '<rect x="3" y="6" width="18" height="12" rx="6"/><path d="M12 6v12"/><circle cx="12" cy="12" r="2"/>',
    bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    booth: '<path d="M4 10l2-6h12l2 6M4 10h16v10H4zM9 20v-5h6v5"/>',
    wall: '<path d="M3 5h18v14H3zM3 10h18M3 15h18M9 5v5M15 10v5M9 15v4"/>',
    light: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    ticker: '<rect x="2" y="8" width="20" height="8" rx="2"/><path d="M6 12h3M12 12h2M17 12h1"/>',
    lower: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15h12v5H3z"/>',
    swap: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 0 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3M4 20h16"/>',
    handshake: '<path d="M3 11l4-4 4 2 3-2 4 1 3 3M3 11l5 5c1 1 2 1 3 0l1-1 1 1c1 1 2 1 3 0l3-3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>',
  };
  function icon(k, cls) {
    return '<svg class="' + (cls || "vi") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (P[k] || P.dot) + '</svg>';
  }
  function iconFor(t) {
    t = String(t || "");
    if (/per due diligence/i.test(t) && !/\$/.test(t)) return "shield";
    if (/%|royalty|marketing fund/i.test(t)) return "pct";
    if (/seat|threshold/i.test(t)) return "seat";
    if (/gate|tier/i.test(t)) return "gate";
    if (/\$|cost|fee|rent|price|buy-in|clawback|license|lease/i.test(t)) return "money";
    if (/timeline|date|season|year|schedule/i.test(t)) return "cal";
    if (/market|mall|casino|arena|venue/i.test(t)) return "pin";
    if (/gamif|points|token|attendance/i.test(t)) return "trophy";
    if (/trademark|evolv|manager|company|llc/i.test(t)) return "bldg";
    if (/sport|golf|soccer|football|games|league/i.test(t)) return "star";
    return "chart";
  }

  /* Label "Title: value (aside)" -> parts */
  function parseLabel(l) {
    l = String(l || "");
    var i = l.indexOf(": ");
    if (i < 0) return { t: l, v: "", sub: "" };
    var v = l.slice(i + 2), sub = "";
    var m = v.match(/^(.*?)\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*$/);
    if (m && m[1]) { v = m[1]; sub = m[2]; }
    return { t: l.slice(0, i), v: v, sub: sub };
  }
  function num(s) { var m = String(s).replace(/,/g, "").match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : NaN; }
  /* "$56.9M", "$126,121", "$22.5K" -> dollars */
  function money(s) {
    var m = String(s).match(/\$\s?([\d,]+(?:\.\d+)?)\s*([KM])?/);
    if (!m) return NaN;
    var v = parseFloat(m[1].replace(/,/g, ""));
    return m[2] === "M" ? v * 1e6 : m[2] === "K" ? v * 1e3 : v;
  }

  /* Hidden full-text block (opened by a tap). */
  function popSrc(title, inner) { return '<div class="pop-src" hidden data-title="' + esc(title) + '">' + inner + '</div>'; }
  function kvHTML(k, v) { return '<span class="pp-k">' + esc(k) + '</span><span class="pp-v">' + esc(v) + '</span>'; }
  function cardDetail(c) {
    var h = '<p><b>' + esc(c.label) + '</b></p>';
    if (c.pill) h += '<span class="pp-chip">' + esc(c.pill) + '</span>';
    (c.fields || []).forEach(function (f) { h += '<p>' + kvHTML(f.k, f.v) + '</p>'; });
    (c.metrics || []).forEach(function (m) { h += '<p>' + kvHTML(m.k, m.v) + '</p>'; });
    (c.notes || []).forEach(function (n) { h += '<p>' + esc(n) + '</p>'; });
    if (c.source) h += '<p class="pp-src">Source: ' + esc(c.source) + '</p>';
    return h;
  }

  /* ---------- 2. Tiles, charts, fee matrix, accordions ---------- */
  /* Original card markup, kept unchanged for items that must stay exactly as rendered. */
  function legacyCard(c) {
    var h = '<div class="gg-card vt-legacy"' + attr("id", c.id) + attr("data-anchor", c.anchor) + '>';
    if (c.label) h += '<div class="gg-label">' + esc(c.label) + '</div>';
    if (c.pill) h += '<div><span class="gg-pill">' + esc(c.pill) + '</span></div>';
    (c.fields || []).forEach(function (f) {
      h += '<div class="gg-kv"><div class="gg-k">' + esc(f.k) + '</div><div class="gg-v">' + esc(f.v) + '</div></div>';
    });
    if (c.metrics && c.metrics.length) {
      h += '<div class="gg-dgrid">' + c.metrics.map(function (m) {
        return '<div class="gg-dcell"><div class="gg-dk">' + esc(m.k) + '</div><div class="gg-dv">' + esc(m.v) + '</div></div>';
      }).join("") + '</div>';
    }
    (c.notes || []).forEach(function (n) { h += '<p class="gg-note">' + esc(n) + '</p>'; });
    if (c.source) h += '<div class="gg-src">Source: ' + esc(c.source) + '</div>';
    return h + '</div>';
  }

  /* Small bar list: rows of [label, value, display] */
  function bars(rows, cls) {
    var max = Math.max.apply(null, rows.map(function (r) { return r[1]; }).concat([1]));
    return '<span class="vbars ' + (cls || "") + '">' + rows.map(function (r) {
      return '<span class="vbar"><span class="vbar-l">' + esc(r[0]) + '</span><span class="vbar-t"><span class="vbar-f" style="width:' +
        Math.max(3, Math.round(r[1] / max * 100)) + '%"></span></span><span class="vbar-v">' + esc(r[2]) + '</span></span>';
    }).join("") + '</span>';
  }
  /* Stacked status bar: pass / pending / fail */
  function stack(parts) {
    var tot = parts.reduce(function (a, p) { return a + p[1]; }, 0) || 1;
    return '<span class="vstack" role="img" aria-label="' + esc(parts.map(function (p) { return p[1].toLocaleString("en-US") + " " + p[0]; }).join(", ")) + '">' +
      '<span class="vstack-bar">' + parts.map(function (p) {
        return p[1] ? '<span class="vstack-s vs-' + p[0] + '" style="flex:' + p[1] + '"></span>' : "";
      }).join("") + '</span><span class="vstack-k">' + parts.map(function (p) {
        return '<span><i class="vs-' + p[0] + '"></i>' + esc(p[1].toLocaleString("en-US")) + ' ' + esc(p[0]) + '</span>';
      }).join("") + '</span></span>';
  }
  function tileViz(text, parts) {
    text = String(text).replace(/\((?:was|previously) [^)]*\)/g, "");
    var of = text.match(/([\d,]+) of ([\d,]+) cleared/);
    if (of) return stack([["cleared", num(of[1])], ["not cleared", num(of[2]) - num(of[1])]]);
    var pass = text.match(/([\d,]+) pass\b/), pend = text.match(/([\d,]+) pending/), fail = text.match(/([\d,]+) fail\b/);
    if (pass && pend) {
      var p = [["pass", num(pass[1])], ["pending", num(pend[1])]];
      if (fail) p.push(["fail", num(fail[1])]);
      return stack(p);
    }
    var cl = text.match(/([\d,]+) (?:found|markets|candidates)[^\u00b7;]*?\u00b7 ([\d,]+) cleared/);
    if (cl) return stack([["cleared", num(cl[2])], ["not cleared", num(cl[1]) - num(cl[2])]]);
    var top = text.match(/Top markets: (.+?)\.?$/);
    if (top) {
      var rows = [];
      top[1].split(/,\s(?=[A-Z])/).forEach(function (s) { var m = s.match(/^(.+?) (\d+(?:\.\d+)?)$/); if (m) rows.push([m[1], parseFloat(m[2]), m[2]]); });
      if (rows.length > 1) return bars(rows, "vbars-score");
    }
    if (parts && parts.length > 1 && parts.every(function (s) { return !isNaN(money(s)); })) {
      return bars(parts.map(function (s) {
        var lab = s.replace(/\$\s?[\d,]+(?:\.\d+)?\s*[KM]?/, "").replace(/\s+/g, " ").trim();
        return [lab || s, money(s), (s.match(/\$\s?[\d,]+(?:\.\d+)?\s*[KM]?/) || [""])[0]];
      }));
    }
    return "";
  }

  var KEYF = /count on file|where it sits|timing|build/i;
  function tile(c) {
    if (keep(c)) return legacyCard(c);
    var L = parseLabel(c.label), shown = [];
    var keyField = (c.fields || []).filter(function (f) { return KEYF.test(f.k); })[0];
    var val = L.v, valK = "";
    if (!val && keyField) { val = keyField.v; valK = keyField.k; shown.push(keyField); }
    var parts = val && val.indexOf(" \u00b7 ") > -1 ? val.split(" \u00b7 ") : null;
    var vizText = [c.label].concat((c.fields || []).map(function (f) { return f.v; })).join(" \u00b7 ");
    var viz = tileViz(L.v ? L.v : vizText, parts) || (!L.v ? tileViz(vizText, null) : "");
    var tabled = c.pill === "Tabled" || /\(tabled/i.test(c.label);
    if (tabled) { val = ""; parts = null; viz = ""; }
    var topN = (c.notes || []).map(function (n) { return n.match(/^(Top \d+ by [^:]+): (.+?)\.(?: Plus .*)?$/); }).filter(Boolean)[0];
    if (topN && !viz) {
      var rk = [];
      topN[2].split(" \u00b7 ").forEach(function (x, i) { var mm = x.match(/^(.+?) (\d+(?:\.\d+)?)$/); if (mm) rk.push(["#" + (i + 1) + " " + mm[1], parseFloat(mm[2]), mm[2]]); });
      if (rk.length > 2) viz = '<span class="vt-k">' + esc(topN[1]) + '</span>' + bars(rk, "vbars-score vbars-rank");
    }
    var all = JSON.stringify(c);
    var dd = /per due diligence/i.test(all) && !/per due diligence/i.test(val) ? '<span class="vchip vchip-dd">Per due diligence</span>' : "";
    var own = /awaiting owner approval/i.test(all) ? '<span class="vchip vchip-own">Awaiting owner approval</span>' : "";
    var na = /^N\/A$/.test(val);
    var h = '<span class="vt-top">' + icon(iconFor(c.label), "vi vt-ic") + '<span class="vt-t">' + esc(L.t) + '</span></span>';
    if (valK) h += '<span class="vt-k">' + esc(valK) + '</span>';
    if (val) {
      if (na) h += '<span class="gg-na">N/A</span>';
      else if (parts && !viz) h += '<span class="vt-chips">' + parts.map(function (p) { return '<span class="vchip">' + esc(p) + '</span>'; }).join("") + '</span>';
      else if (!parts) h += '<span class="vt-v' + (val.length > 26 ? " vt-v-md" : "") + (/per due diligence|not on file/i.test(val) ? " vt-v-dd" : "") + '">' + esc(val) + '</span>';
    }
    if (viz) h += viz;
    if (c.metrics && c.metrics.length && !tabled) {
      h += '<span class="vt-mets">' + c.metrics.map(function (m) { return '<span class="vt-met"><span class="vt-met-k">' + esc(m.k) + '</span><span class="vt-met-v">' + esc(m.v) + '</span></span>'; }).join("") + '</span>';
    }
    var chips = (L.sub ? '<span class="vchip vchip-sub">' + esc(L.sub) + '</span>' : "") + (c.pill ? '<span class="vchip vchip-pill">' + esc(c.pill) + '</span>' : "") + dd + own;
    if (chips) h += '<span class="vt-chips">' + chips + '</span>';
    var hasMore = tabled || (c.notes && c.notes.length) || (c.fields && c.fields.length > shown.length) || c.source || L.sub || (parts && viz);
    var ex = (c.notes && c.notes[0]) || ((c.fields || []).filter(function (f) { return shown.indexOf(f) < 0; }).map(function (f) { return f.k + ": " + f.v; })[0]) || "";
    if (!hasMore) return '<div class="vt-w"' + attr("id", c.id) + attr("data-anchor", c.anchor) + '><div class="vt vt-static">' + h + '</div></div>';
    h += '<span class="vt-more" aria-hidden="true">' + icon("info", "vi vi-s") + '</span>';
    return '<div class="vt-w"' + attr("id", c.id) + attr("data-anchor", c.anchor) + '>' +
      '<button type="button" class="vt" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(L.t) + '"' + attr("data-excerpt", ex ? cut(ex, 90) : "") + '>' + h + '</button>' +
      popSrc(L.t, cardDetail(c)) + '</div>';
  }

  /* Range chart for "$a–bM" build-cost tiles in a block (data-driven). */
  function rangeChart(items) {
    var rows = [];
    items.forEach(function (c) {
      if (keep(c)) return;
      var L = parseLabel(c.label);
      var m = L.v.match(/^\$([\d.]+)(?:\u2013\$?([\d.]+))?M$/);
      if (!m) return;
      var cap = (L.sub.match(/cap \$([\d.]+)M/) || [])[1];
      rows.push({ t: L.t, a: parseFloat(m[1]), b: parseFloat(m[2] || m[1]), cap: cap ? parseFloat(cap) : null, v: L.v });
    });
    if (rows.length < 2) return "";
    var max = Math.ceil(Math.max.apply(null, rows.map(function (r) { return Math.max(r.b, r.cap || 0); })) / 4) * 4;
    var ticks = ""; for (var t = 0; t <= max; t += 4) ticks += '<span style="left:' + (t / max * 100) + '%">$' + t + 'M</span>';
    return '<figure class="vrange" aria-label="Build-cost ranges">' + '<figcaption>' + icon("money", "vi vi-s") + 'Build-cost ranges</figcaption>' +
      rows.map(function (r) {
        return '<div class="vr-row"><span class="vr-l">' + esc(r.t) + '</span><span class="vr-track"><span class="vr-bar" style="left:' + (r.a / max * 100) + '%;width:' + Math.max(2, (r.b - r.a) / max * 100) + '%"></span>' +
          (r.cap ? '<span class="vr-cap" style="left:' + (r.cap / max * 100) + '%" title="cap"></span>' : "") + '</span><span class="vr-v">' + esc(r.v) + '</span></div>';
      }).join("") + '<div class="vr-axis">' + ticks + '</div></figure>';
  }
  /* Count chart for tiles carrying a "Count on file" field. */
  function countChart(items) {
    var rows = [];
    items.forEach(function (c) {
      var f = (c.fields || []).filter(function (x) { return /count on file/i.test(x.k); })[0];
      if (f && !isNaN(num(f.v))) rows.push([c.label, num(f.v), String(num(f.v))]);
    });
    if (rows.length < 3) return "";
    return '<figure class="vcount"><figcaption>' + icon("chart", "vi vi-s") + 'Count on file</figcaption>' + bars(rows, "vbars-count") + '</figure>';
  }
  function notOnFile(c) { return !keep(c) && /^not on file$/i.test(parseLabel(c.label).v); }
  function grid(items) {
    var nof = items.filter(notOnFile), rest = items.filter(function (c) { return !notOnFile(c); });
    var nofTile = "";
    if (nof.length) {
      var t = "Not on file yet";
      nofTile = '<div class="vt-w"' + attr("id", nof[0].id) + '><button type="button" class="vt vt-nof" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + t + '" data-excerpt="' + esc(nof.map(function (c) { return parseLabel(c.label).t; }).join(" \u00b7 ")) + '">' +
        '<span class="vt-top">' + icon("note", "vi vt-ic") + '<span class="vt-t">' + t + '</span></span><span class="vt-chips">' + nof.map(function (c) { return '<span class="vchip">' + esc(parseLabel(c.label).t) + '</span>'; }).join("") + '</span>' +
        '<span class="vt-more" aria-hidden="true">' + icon("info", "vi vi-s") + '</span></button>' + popSrc(t, nof.map(cardDetail).join("")) + '</div>';
      nof.slice(1).forEach(function (c) { nofTile += '<span class="vt-anchor"' + attr("id", c.id) + '></span>'; });
    }
    return rangeChart(rest) + countChart(rest) + '<div class="vt-grid">' + rest.map(tile).join("") + nofTile + '</div>';
  }

  /* Fee matrix: one tappable row per fee, single and dual side by side. */
  function side(pkg, d, heading) {
    if (!d) return "";
    return '<div class="gg-side" data-pkg="' + pkg + '"><div class="gg-side-h">' + esc(heading) + '</div>' +
      (/: N\/A$/.test(d.headline || "") ? '<div class="gg-side-t">' + esc(d.headline.replace(/: N\/A$/, "")) + '</div><div class="gg-na">N/A</div>' : '<div class="gg-side-t">' + esc(d.headline) + '</div>') +
      (d.detail ? '<div class="gg-side-d">' + esc(d.detail) + '</div>' : "") + '</div>';
  }
  function fmVal(d) { var L = parseLabel(d && d.headline); return L.v ? { v: L.v, sub: L.sub } : { v: (d && d.headline) || "", sub: "" }; }
  function fmCell(pkg, d, other) {
    var x = fmVal(d), o = fmVal(other), viz = "";
    if (/^N\/A$/.test(x.v)) return '<span class="fm-cell" data-pkg="' + pkg + '"><span class="fm-h">' + (pkg === "single" ? "Single" : "Dual") + '</span><span class="gg-na">N/A</span></span>';
    var segs = x.v.split(" \u00b7 ");
    if (segs.length > 1 && segs.every(function (s) { return !isNaN(money(s)); })) {
      var tot = segs.reduce(function (a, s) { return a + money(s); }, 0);
      viz = '<span class="fm-seg">' + segs.map(function (s, i) { return '<span class="fm-seg-s s' + i + '" style="flex:' + money(s) / tot + '"></span>'; }).join("") + '</span>';
    } else if (!isNaN(money(x.v)) && !isNaN(money(o.v)) && /^\$/.test(x.v) && /^\$/.test(o.v)) {
      var mx = Math.max(money(x.v), money(o.v));
      viz = '<span class="fm-bar"><span style="width:' + Math.round(money(x.v) / mx * 100) + '%"></span></span>';
    }
    return '<span class="fm-cell" data-pkg="' + pkg + '"><span class="fm-h">' + (pkg === "single" ? "Single" : "Dual") + '</span><span class="fm-v">' + esc(x.v).replace(/\//g, "/<wbr>") + '</span>' +
      (x.sub ? '<span class="fm-sub">' + esc(x.sub) + '</span>' : "") + viz + '</span>';
  }
  function pairRow(p) {
    var ex = [p.single && p.single.detail, p.dual && p.dual.detail].filter(Boolean)[0] || "";
    return '<div class="fm-w"' + attr("id", p.id) + '><button type="button" class="fm-row" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(p.fee) + '"' + attr("data-excerpt", cut(ex, 90)) + '>' +
      '<span class="fm-fee">' + icon(iconFor(p.fee + " " + (p.single && p.single.headline)), "vi fm-ic") + '<span>' + esc(p.fee) + '</span></span>' +
      fmCell("single", p.single, p.dual) + fmCell("dual", p.dual, p.single) + '</button>' +
      popSrc(p.fee, '<div class="gg-pair-grid">' + side("single", p.single, "Single-sport package") + side("dual", p.dual, "Dual-sport package") + '</div>' +
        (p.source ? '<p class="pp-src">Source: ' + esc(p.source) + '</p>' : "")) + '</div>';
  }
  function pkgToggle() {
    return '<div class="pkg-toggle" role="group" aria-label="Show fee packages">' +
      '<button type="button" class="chip pkg-btn" data-pkg-set="paired" aria-pressed="true">Both</button>' +
      '<button type="button" class="chip pkg-btn" data-pkg-set="single" aria-pressed="false">Single-sport</button>' +
      '<button type="button" class="chip pkg-btn" data-pkg-set="dual" aria-pressed="false">Dual-sport</button>' +
      '</div>';
  }
  function accordion(id, letter, title, count, inner, open) {
    return '<details class="vacc"' + attr("id", id) + (open ? " open" : "") + '><summary class="vacc-s">' +
      (letter ? '<span class="vacc-l">' + esc(letter) + '</span>' : icon("chart", "vi vacc-ic")) + '<span class="vacc-t">' + esc(title) + '</span>' +
      (count ? '<span class="vacc-c">' + esc(count) + '</span>' : "") + '<span class="vacc-caret" aria-hidden="true"></span></summary>' +
      '<div class="vacc-b">' + inner + '</div></details>';
  }
  /* One fee set on the page: identical pair blocks elsewhere link to the Fees section. */
  var PAIR_HOME = {};
  function pairSig(b) { return JSON.stringify((b.pairs || []).map(function (p) { return [p.fee, p.single, p.dual]; })); }
  function blocks(list) {
    return (list || []).map(function (b) {
      if (b.view === "path") return pathCards(b);
      if (b.type === "cards") return '<div class="gg-cards"' + attr("id", b.id) + '>' + grid(b.items) + '</div>';
      if (b.type === "group") {
        var m = String(b.title || "").match(/^([A-Z])\.\s+(.*)$/);
        return accordion(b.id, m ? m[1] : "", m ? m[2] : b.title, b.count, grid(b.items), false);
      }
      if (b.type === "pairs" && PAIR_HOME[pairSig(b)] && PAIR_HOME[pairSig(b)] !== b.id) {
        return '<div' + attr("id", b.id) + '><a class="vjump" href="#sec-fees">' + icon("tag", "vi vi-s") + 'Fees: single and dual side by side \u2192</a></div>';
      }
      if (b.type === "pairs") {
        var inner = pkgToggle() + '<div class="fm" role="list">' + b.pairs.map(pairRow).join("") + '</div>';
        return b.title ? accordion(b.id, "", b.title, b.pairs.length + " fees", inner, true)
          : accordion(b.id, "", "Fees and pricing", b.pairs.length + " fees", inner, false);
      }
      if (b.type === "gamification") return gamification(b);
      return "";
    }).join("");
  }

  /* ---------- 3. Gamification tiles ---------- */
  function gamification(b) {
    var rows = b.rows || [];
    var inner = (b.caption ? '<div class="vt-w"><button type="button" class="vinfo" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="About this table" data-excerpt="' + esc(cut(b.caption, 90)) + '">' + icon("info", "vi vi-s") + 'About this table</button>' + popSrc("About this table", '<p>' + esc(b.caption) + '</p>') + '</div>' : "") +
      '<div class="vt-grid">' + rows.map(function (r) {
        if (keep(r)) return '<div class="gg-card vt-legacy"' + attr("id", r.id) + '><div class="gg-gk">' + esc(r.item) + '</div><div class="' + (r.emphasis ? "gg-gd" : "gg-gt") + '">' + esc(r.detail) + '</div></div>';
        if (r.emphasis) return '<div class="vt-w"' + attr("id", r.id) + '><div class="vt vt-static"><span class="vt-top">' + icon("trophy", "vi vt-ic") + '<span class="vt-t">' + esc(r.item) + '</span></span><span class="vt-v">' + esc(r.detail) + '</span></div></div>';
        return '<div class="vt-w"' + attr("id", r.id) + '><button type="button" class="vt" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(r.item) + '" data-excerpt="' + esc(cut(r.detail, 90)) + '">' +
          '<span class="vt-top">' + icon(iconFor(r.item + " gamif"), "vi vt-ic") + '<span class="vt-t">' + esc(r.item) + '</span></span><span class="vt-more" aria-hidden="true">' + icon("info", "vi vi-s") + '</span></button>' +
          popSrc(r.item, '<p>' + esc(r.detail) + '</p>') + '</div>';
      }).join("") + '</div>' + (b.source ? '<p class="vsrc">Source: ' + esc(b.source) + '</p>' : "");
    return accordion(b.id, "", b.title, rows.length + " items", inner, false);
  }

  /* ---------- 4. Organization diagram ---------- */
  /* Original expandable node, kept unchanged for items that must stay exactly as rendered. */
  function orgNode(n, openDefault) {
    var open = openDefault || n.open ? " open" : "";
    var inner = "";
    if (n.tag) inner += '<div class="org-tag">' + esc(n.tag) + '</div>';
    if (n.body) inner += '<p class="org-body">' + esc(n.body) + '</p>';
    if (n.note) inner += '<p class="org-note">' + esc(n.note) + '</p>';
    if (n.functions && n.functions.length) {
      inner += '<div class="org-fns">' + n.functions.map(function (f) {
        var p = "";
        if (f.parked) {
          p = '<div class="org-parked"><div class="org-tag">' + esc(f.parked.tag) + '</div><b>' + esc(f.parked.title) + '</b><p>' +
            esc(f.parked.body) + '</p><p class="org-note">' + esc(f.parked.path) + '</p></div>';
        }
        return '<div class="org-fn"><b>' + esc(f.name) + '</b><span>' + esc(f.detail) + '</span>' + p + '</div>';
      }).join("") + '</div>';
    }
    var kids = (n.children && n.children.length)
      ? '<div class="org-children">' + n.children.map(function (k) { return orgNode(k); }).join("") + '</div>' : "";
    var hasDetail = inner !== "";
    return '<details class="org-node' + (n.dashed ? " org-dashed" : "") + '"' + attr("data-id", n.id) + open + '>' +
      '<summary class="org-sum"><span class="org-title">' + esc(n.title) + '</span></summary>' +
      (hasDetail ? '<div class="org-detail">' + inner + '</div>' : "") + kids + '</details>';
  }
  function orgIcon(n) {
    var t = (n.title || "") + " " + (n.tag || "");
    if (/holdings/i.test(t)) return "shield";
    if (/franchis|league/i.test(t)) return "trophy";
    if (/partner|people/i.test(t)) return "people";
    if (/crm|technolog/i.test(t)) return "chart";
    if (/event/i.test(t)) return "cal";
    if (/apparel|merch/i.test(t)) return "tag";
    if (/relationship/i.test(t)) return "flag";
    return "bldg";
  }
  function orgTile(n) {
    var tags = n.tag ? String(n.tag).split(" \u00b7 ") : [];
    var detail = (n.tag ? '<p>' + tags.map(function (t) { return '<span class="pp-chip">' + esc(t) + '</span>'; }).join("") + '</p>' : "") +
      (n.body ? '<p>' + esc(n.body) + '</p>' : "") + (n.note ? '<p class="pp-src">' + esc(n.note) + '</p>' : "");
    var face = icon(orgIcon(n), "vi og-ic") + '<span class="og-title">' + esc(n.title) + '</span>' +
      (tags.length ? '<span class="og-tags">' + tags.map(function (t) { return '<span class="vchip">' + esc(t) + '</span>'; }).join("") + '</span>' : "");
    if (!detail) return '<div class="og-tile og-static' + (n.dashed ? " og-dashed" : "") + '"' + attr("data-id", n.id) + '>' + face + '</div>';
    return '<div class="og-w"' + attr("data-id", n.id) + '><button type="button" class="og-tile' + (n.dashed ? " og-dashed" : "") + '" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(n.title) + '"' +
      attr("data-excerpt", cut(n.body || n.tag, 90)) + '>' + face + '</button>' + popSrc(n.title, detail) + '</div>';
  }
  function fnChip(f) {
    var d = '<p><b>' + esc(f.name) + '</b></p><p>' + esc(f.detail) + '</p>';
    if (f.parked) d += '<p><span class="pp-chip">' + esc(f.parked.tag) + '</span></p><p><b>' + esc(f.parked.title) + '</b></p><p>' + esc(f.parked.body) + '</p>' + (f.parked.path ? '<p class="pp-src">' + esc(f.parked.path) + '</p>' : "");
    return '<div class="og-fw"><button type="button" class="og-fn' + (f.parked ? " og-fn-parked" : "") + '" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(f.name) + '" data-excerpt="' + esc(f.detail) + '">' +
      '<span class="og-fn-n">' + esc(f.name) + '</span><span class="og-fn-d">' + esc(f.detail) + '</span>' + (f.parked ? '<span class="vchip vchip-pill">' + esc(f.parked.tag) + '</span>' : "") + '</button>' + popSrc(f.name, d) + '</div>';
  }
  function orgTree(n, depth) {
    if (keep(n)) return '<div class="og-node og-legacy">' + orgNode(n) + '</div>';
    var fns = (n.functions && n.functions.length) ? '<div class="og-fns">' + n.functions.map(fnChip).join("") + '</div>' : "";
    var kids = (n.children && n.children.length) ? '<div class="og-kids og-kids-' + n.children.length + '">' + n.children.map(function (k) { return orgTree(k, depth + 1); }).join("") + '</div>' : "";
    return '<div class="og-node og-d' + depth + '">' + orgTile(n) + fns + kids + '</div>';
  }
  /* Tile art: League logos (lg:hockey, lg:basketball, lg:pair) or an icon. Used by Included Franchise Benefits. */
  function sbcArt(k) {
    var lg = (R.leagues && R.leagues.items) || [];
    function logo(sport) {
      var l = lg.filter(function (x) { return x.sport === sport; })[0];
      return l ? '<img class="sbc-logo" src="' + esc(BASE + l.logo) + '" alt="" width="512" height="512" loading="lazy" decoding="async">' : "";
    }
    if (k === "lg:pair") return '<span class="sbc-art sbc-pair">' + logo("hockey") + logo("basketball") + '</span>';
    if (/^lg:/.test(k)) return '<span class="sbc-art">' + logo(k.slice(3)) + '</span>';
    return '<span class="sbc-art">' + icon(k, "vi sbc-ic") + '</span>';
  }
  /* Scoreboard coverage was absorbed into Included Franchise Benefits (Game-day displays), Dec 10, 2026, 8:31 PM CT. */

  function org(o) {
    return '<div class="og">' + orgTree(o.root, 0) + '</div>' +
      '<div class="org-support"><div class="org-support-h">' + icon("people", "vi vi-s") + esc(o.supportTitle) + '</div><div class="og-support">' +
      (o.support || []).map(function (s) { s = Object.assign({ dashed: true }, s); return keep(s) ? '<div class="og-legacy">' + orgNode(s) + '</div>' : orgTile(s); }).join("") + '</div>' +
      (o.supportNote ? '<p class="org-note">' + esc(o.supportNote) + '</p>' : "") + '</div>' +
      (o.reviewPanel ? '<div id="rp-host">' + reviewPanel(o.reviewPanel) + '</div>' : "") +
      includedBenefitsBlock();
  }

  /* ---------- 4b. Review panel: open seats (owner directive, voice, Dec 10, 2026, 6:17 PM CT) ----------
     Static site: a tap only saves the choice in this browser (localStorage). No network calls.
     An official status set in report.js (approved / denied / reserved) overrides the saved choice. */
  var RP_KEY = "gg-review-panel-seats";
  function rpLocal() {
    try { return JSON.parse(window.localStorage.getItem(RP_KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function rpSave(m) {
    try { window.localStorage.setItem(RP_KEY, JSON.stringify(m)); } catch (e) { /* storage unavailable: choice lasts for this view only */ }
  }
  var rpSession = null;
  function rpChoices() { return rpSession || (rpSession = rpLocal()); }
  function rpOfficial(s) {
    var v = String(s.status || "open").toLowerCase();
    return (v === "approved" || v === "denied" || v === "reserved") ? v : "open";
  }
  function rpState(s) {
    var off = rpOfficial(s);
    if (off !== "open") return { state: off, official: true };
    var l = rpChoices()[s.id];
    return { state: (l === "approved" || l === "denied" || l === "reserved") ? l : "open", official: false };
  }
  function rpButtons(s) {
    var n = esc(s.name);
    return '<div class="rp-actions" role="group" aria-label="Choice for ' + n + '">' +
      '<button type="button" class="rp-btn rp-approve" data-rp-seat="' + esc(s.id) + '" data-rp-choice="approved" aria-label="Approve ' + n + '">Approve</button>' +
      '<button type="button" class="rp-btn rp-deny" data-rp-seat="' + esc(s.id) + '" data-rp-choice="denied" aria-label="Deny ' + n + '">Deny</button>' +
      '<button type="button" class="rp-btn rp-reserve" data-rp-seat="' + esc(s.id) + '" data-rp-choice="reserved" aria-label="Reserve ' + n + ' for later">Reserve for Later</button>' +
      '</div>';
  }
  function rpSeat(s, st) {
    var h = '<div class="rp-seat rp-' + st.state + '" data-rp-id="' + esc(s.id) + '"><div class="rp-head"><div class="rp-name">' + esc(s.name) + '</div>' +
      (s.badge ? '<span class="rp-badge rp-badge-dd">' + esc(s.badge) + '</span>' : "") + '</div>';
    if (s.covers) h += '<p class="rp-covers">' + esc(s.covers) + '</p>';
    if (st.state === "approved") h += '<div class="rp-state rp-state-ok">Approved \u2014 adding to panel' + (st.official ? ' <span class="rp-official">(official)</span>' : "") + '</div>';
    if (st.state === "reserved") h += '<div><span class="rp-badge rp-badge-res">Reserved for later</span>' + (st.official ? ' <span class="rp-official">(official)</span>' : "") + '</div>';
    if (!st.official) h += rpButtons(s);
    if (!st.official && st.state !== "open") h += '<button type="button" class="rp-link" data-rp-seat="' + esc(s.id) + '" data-rp-choice="open">Clear my choice</button>';
    return h + '</div>';
  }
  function reviewPanel(p) {
    if (!p) return "";
    var list = "", removed = "", nRemoved = 0;
    (p.filled || []).forEach(function (f) {
      list += '<div class="rp-seat rp-filled" data-rp-id="' + esc(f.id) + '"><div class="rp-head"><div class="rp-name">' + esc(f.name) + '</div>' +
        '<span class="rp-badge rp-badge-filled">' + esc(f.badge || "Filled") + '</span></div>' +
        (f.covers ? '<p class="rp-covers">' + esc(f.covers) + '</p>' : "") + '</div>';
    });
    (p.seats || []).forEach(function (s) {
      var st = rpState(s);
      if (st.state === "denied") {
        nRemoved++;
        removed += '<div class="rp-seat rp-denied" data-rp-id="' + esc(s.id) + '"><div class="rp-head"><div class="rp-name">' + esc(s.name) + '</div>' +
          '<span class="rp-badge rp-badge-den">Denied' + (st.official ? " (official)" : "") + '</span></div>' +
          (st.official ? "" : '<button type="button" class="rp-btn rp-undo" data-rp-seat="' + esc(s.id) + '" data-rp-choice="open" aria-label="Undo deny for ' + esc(s.name) + '">Undo</button>') + '</div>';
      } else {
        list += rpSeat(s, st);
      }
    });
    return '<section class="rp"' + attr("id", p.id || "review-panel-open-seats") + ' aria-labelledby="rp-title">' +
      '<h3 class="rp-title" id="rp-title">' + esc(p.title) + '</h3>' +
      '<p class="rp-notice">' + esc(p.notice) + '</p>' +
      '<div class="rp-list">' + list + '</div>' +
      (nRemoved ? '<details class="rp-removed"><summary class="rp-removed-sum">' + esc(p.removedTitle || "Removed from consideration") + ' (' + nRemoved + ')</summary><div class="rp-list">' + removed + '</div></details>' : "") +
      '<p class="rp-live" aria-live="polite"></p></section>';
  }
  function rpWire(root) {
    (root || document).querySelectorAll("[data-rp-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-rp-seat"), choice = btn.getAttribute("data-rp-choice");
        var m = rpChoices();
        if (choice === "open") delete m[id]; else m[id] = choice;
        rpSession = m;
        rpSave(m);
        var host = document.getElementById("rp-host");
        var p = window.GG_REPORT && window.GG_REPORT.org && window.GG_REPORT.org.reviewPanel;
        if (!host || !p) return;
        var wasOpen = host.querySelector(".rp-removed") ? host.querySelector(".rp-removed").open : false;
        host.innerHTML = reviewPanel(p);
        var det = host.querySelector(".rp-removed");
        if (det && (wasOpen || choice === "denied")) det.open = true;
        rpWire(host);
        var again = host.querySelector('[data-rp-seat="' + id + '"][data-rp-choice="' + (choice === "open" ? "approved" : choice) + '"]') ||
          host.querySelector('[data-rp-id="' + id + '"] button');
        if (again) again.focus();
      });
    });
  }

  /* ---------- 5. Milestone path (timeline and Breakout Roadmap) ----------
     Each milestone is a 48px+ dot on the path. Long-press or hover shows a one-line excerpt;
     a tap opens the full write-up in a navy-and-gold pop-up in place (no separate details list). */
  function tlDetail(phase, date, status, notes, link) {
    return (phase ? '<p><b>Phase:</b> ' + esc(phase) + '</p>' : "") +
      (date ? '<p><b>Date:</b> ' + esc(date) + '</p>' : "") +
      (status ? '<p><b>Status:</b> ' + esc(status) + '</p>' : "") +
      (notes || []).map(function (n) { return '<p>' + esc(n) + '</p>'; }).join("") +
      (link && link.url ? '<p class="tl-link"><a href="' + esc(link.url) + '" target="_blank" rel="noopener">' + esc(link.label || link.url) + '</a></p>' : "");
  }
  function stop(o) {
    return '<li class="mp-stop mp-' + esc(o.kind) + '"' + attr("data-id", o.id) + (o.op ? ' style="--op:' + o.op + '"' : "") + '>' +
      '<button type="button" class="mp-btn" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(o.name) + '"' + attr("data-excerpt", o.excerpt) + '>' +
      '<span class="mp-dot" aria-hidden="true">' + (o.icon ? icon(o.icon, "vi mp-ic") : "") + '</span>' +
      '<span class="mp-txt">' + (o.track ? '<span class="mp-track">' + esc(o.track) + '</span>' : "") + '<span class="mp-name">' + esc(o.name) + '</span>' +
      (o.date ? '<span class="mp-date">' + esc(o.date) + '</span>' : "") + (o.status ? '<span class="mp-status">' + esc(o.status) + '</span>' : "") + '</span></button>' +
      popSrc(o.name, o.detail) + '</li>';
  }
  function legend(items) {
    return '<div class="mp-legend" aria-label="Legend">' + items.map(function (x) { return '<span class="mp-lg mp-lg-' + x[0] + '"><i></i>' + esc(x[1]) + '</span>'; }).join("") + '</div>';
  }
  function infoBtn(label, text) {
    return '<div class="vt-w vinfo-w"><button type="button" class="vinfo" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(label) + '" data-excerpt="' + esc(cut(text, 90)) + '">' +
      icon("info", "vi vi-s") + esc(label) + '</button>' + popSrc(label, '<p>' + esc(text) + '</p>') + '</div>';
  }
  function timeline(t) {
    var nodes = t.nodes || [], total = nodes.length, out = [];
    nodes.forEach(function (n, i) {
      var op = n.kind === "now" ? 1 : Math.max(0.55, 1 - (i / Math.max(1, total - 1)) * 0.45);
      out.push(stop({ id: n.id, kind: n.kind, op: op.toFixed(2), name: n.name, track: n.track, date: n.date, status: n.status,
        icon: n.kind === "now" ? "pin" : n.kind === "done" ? "shield" : "",
        excerpt: cut([n.status, n.date].filter(Boolean).join(" \u00b7 "), 90), detail: tlDetail(n.name, n.date, n.status, n.notes, n.link) }));
      if (n.kind === "now" && t.branch) {
        var b = t.branch;
        out.push(stop({ id: b.id, kind: "branch", name: b.name, track: "Side branch \u00b7 off the main timeline", status: b.label,
          excerpt: cut(b.label, 90), detail: tlDetail(b.name, "", b.label, b.notes) }));
      }
    });
    return '<div class="mp-wrap">' + '<div class="mp-head">' + legend([["now", "Today"], ["done", "Complete"], ["future", "Ahead"], ["branch", "Parked side branch"]]) +
      (t.caption ? infoBtn("How to read this timeline", t.caption) : "") + '</div><ol class="mp">' + out.join("") + '</ol></div>';
  }
  function pathCards(b) {
    var items = b.items || [], banner = "";
    if (b.bannerFirst && items.length) {
      var c = items[0];
      banner = '<div class="vt-w mp-banner"' + attr("id", c.id) + '><button type="button" class="vt vt-banner" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(c.label) + '"' + attr("data-excerpt", cut((c.notes || [])[0], 90)) + '>' +
        '<span class="vt-top">' + icon("lock", "vi vt-ic") + '<span class="vt-t">' + esc(c.label) + '</span></span>' + (c.pill ? '<span class="vt-chips"><span class="vchip vchip-pill">' + esc(c.pill) + '</span></span>' : "") +
        '</button>' + popSrc(c.label, cardDetail(c)) + '</div>';
      items = items.slice(1);
    }
    var stops = items.map(function (c, i) {
      if (keep(c)) return '<li class="mp-stop mp-legacy">' + legacyCard(c) + '</li>';
      var L = parseLabel(c.label);
      var first = (c.notes && c.notes[0]) || ((c.fields || [])[0] ? c.fields[0].v : "");
      return stop({ id: c.id, kind: "future", op: Math.max(0.6, 1 - i * 0.07).toFixed(2), name: L.v ? (L.v + (L.sub ? " (" + L.sub + ")" : "")) : L.t, track: L.v ? L.t : "", status: c.pill || "",
        icon: iconFor(c.label), excerpt: cut(first, 90), detail: cardDetail(c) });
    });
    return '<div' + attr("id", b.id) + '>' + banner + '<div class="mp-wrap mp-wrap-road"><ol class="mp mp-road">' + stops.join("") + '</ol></div></div>';
  }

  /* ---------- 6. Built to Move Up: sales presentation opener (owner, Dec 10, 2026, 4:04 PM CT) ----------
     Beats switch with radio inputs + labels. Each beat shows an icon, its name and a one-line
     excerpt; the full beat text opens with a tap. Narration video: hockey revision (4:07 PM CT). */
  var BEATS = [
    { n: "Entry", ic: "door", t: "Every Golden Guild market starts with a door wide open. New markets join at single-A, and that's where we develop them: we build the team, the fan base and the finances that make the next step possible." },
    { n: "Development", ic: "up", t: "Our job is to get every franchisee ready to rise, on the ice and court and on the balance sheet, so when double-A calls, they're ready to answer." },
    { n: "Financial Strength", ic: "coin", t: "The cycle never closes. New markets come in, grow up through the levels and step into double-A, including the double-A levels the League builds next." },
    { n: "Advancement", ic: "trophy", t: "Entry, development, financial strength, advancement. That climb is how we're organized, how we present ourselves, and the reason behind everything we do for our franchisees." },
    { n: "Closing", ic: "star", sports: "On the ice, on the court, and in whatever sport comes next.", trio: "Start here. Grow here. Move up." }
  ];
  function firstLine(t) {
    var s = t.match(/^.*?[.!?](\s|$)/); s = s ? s[0].trim() : t;
    if (s.split(" ").length <= 12) return s;
    var c = t.match(/^((?:\S+\s+){4,}?\S+?)[,:;](\s|$)/);
    return c ? c[1] + "\u2026" : cut(t, 70);
  }
  function opener() {
    var radios = BEATS.map(function (b, i) { return '<input class="btmu-in" type="radio" name="btmu-beat" id="btmu-b' + (i + 1) + '"' + (i ? "" : " checked") + ' />'; }).join("");
    var tabs = BEATS.map(function (b, i) { return '<label class="btmu-tab" for="btmu-b' + (i + 1) + '"><span class="btmu-num" aria-hidden="true">' + (i + 1) + '</span>' + esc(b.n) + '</label>'; }).join("");
    var panels = BEATS.map(function (b, i) {
      var k = i + 1;
      if (b.trio) return '<div class="btmu-panel btmu-p' + k + '"><div class="btmu-beat">' + icon(b.ic, "vi btmu-ic") + esc(b.n) + '</div><p class="btmu-sports">' + esc(b.sports) + '</p><p class="btmu-trio">' + esc(b.trio) + '</p></div>';
      return '<div class="btmu-panel btmu-p' + k + '"><div class="btmu-beat">' + icon(b.ic, "vi btmu-ic") + esc(b.n) + '</div><p class="btmu-text">' + esc(firstLine(b.t)) + '</p>' +
        '<div class="vt-w"><button type="button" class="vinfo vinfo-gold" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(b.n) + '">' + icon("info", "vi vi-s") + 'Full beat</button>' + popSrc(b.n, '<p>' + esc(b.t) + '</p>') + '</div></div>';
    }).join("");
    var prev = "", next = "", count = "";
    for (var i = 2; i <= 5; i++) prev += '<label class="btmu-ctl btmu-prev btmu-prev-on' + i + '" for="btmu-b' + (i - 1) + '">&#8592; Back</label>';
    for (var j = 1; j <= 4; j++) next += '<label class="btmu-ctl btmu-next btmu-next-on' + j + '" for="btmu-b' + (j + 1) + '">Next &#8594;</label>';
    for (var c = 1; c <= 5; c++) count += '<span class="btmu-c' + c + '">' + c + ' of 5</span>';
    return '<section class="btmu" aria-labelledby="btmu-title">' + radios +
      '<p class="btmu-kicker" id="btmu-title">' + icon("film", "vi vi-s") + ' The film \u00b7 Golden Guild: Built to Move Up</p>' +
      '<div class="btmu-layout"><div class="btmu-media">' +
      '<video class="btmu-video" controls playsinline preload="none" poster="' + BASE + 'assets/media/btmu-poster-hockey.jpg" aria-label="Narrated video: an AI voice reads Golden Guild: Built to Move Up over cinematic hockey-rink visuals.">' +
      '<source src="' + BASE + 'assets/media/btmu-narrated-hockey.mp4" type="video/mp4"></video>' +
      '<p class="btmu-cap">' + icon("film", "vi vi-s") + 'Narrated by an AI voice.</p></div>' +
      '<div class="btmu-stage"><div class="btmu-tabs" role="group" aria-label="Presentation beats">' + tabs + '</div>' +
      '<div class="btmu-panels" aria-live="polite">' + panels + '</div>' +
      '<div class="btmu-nav"><div class="btmu-slot">' + prev + '</div><div class="btmu-count" aria-hidden="true">' + count + '</div><div class="btmu-slot btmu-slot-next">' + next + '</div></div>' +
      '</div></div></section>';
  }

  /* ---------- 7. Seven-step sales arc: step templates (owner directive, voice, Dec 10, 2026, 6:49 PM CT) ----------
     Steps and their parts come from GG_REPORT.arc; each part name maps to one template below.
     Brand steps use the navy theme, data steps the neutral theme. Every step ends with a forward cue. */
  var SEC_ICON = { org: "tree", financial: "money", timeline: "path", market: "pin", fees: "tag", footnotes: "note", "breakout-roadmap": "rocket" };
  var R = null, SECS = {};
  function logos(cls) {
    return '<div class="arc-logos ' + (cls || "") + '">' + ((R.leagues && R.leagues.items) || []).map(function (l, i) {
      return '<img class="arc-logo" style="--i:' + i + '" src="' + esc(BASE + l.logo) + '" alt="' + esc(l.name) + ' logo" width="512" height="512" decoding="async">';
    }).join("") + '</div>';
  }
  function ctaCards(cls) {
    return '<div class="arc-ctas ' + (cls || "") + '">' + ((R.cta && R.cta.cards) || []).map(function (c, i) {
      return '<a class="arc-cta" data-rv style="--d:' + (i * 120) + 'ms" href="' + esc(c.href) + '">' + icon(c.icon, "vi arc-cta-ic") + '<span>' + esc(c.label) + '</span><span class="arc-cta-go" aria-hidden="true">\u2192</span></a>';
    }).join("") + '</div>';
  }
  function partHero() {
    var m = R.meta || {}, sub = String(m.subtitle || ""), subShort = (sub.match(/^.*?\.(\s|$)/) || [sub])[0].trim();
    return '<header class="arc-hero"><div class="arc-hero-bg" data-cam="0.18" data-push="0.06" aria-hidden="true"></div>' +
      logos("arc-logos-hero") + '<p class="arc-kicker">' + esc(m.title) + '</p><h1 class="arc-h1">Built to <em>Move Up</em></h1>' +
      '<p class="gg-sub">' + esc(subShort) + '</p>' + (subShort !== sub ? infoBtn("About this snapshot", sub) : "") + ctaCards("arc-ctas-hero") + '</header>';
  }
  function partFilm() { return opener(); }
  function partLeagues() {
    var L = R.leagues || {};
    return '<div class="arc-leagues">' + (L.items || []).map(function (l, i) {
      var scene = l.scene ? '<img class="arc-scene-img" src="' + esc(BASE + l.scene) + '" alt="" loading="lazy" decoding="async" data-cam="' + (i ? "-0.08" : "0.08") + '">' :
        '<svg class="arc-scene-court" viewBox="0 0 400 240" aria-hidden="true" data-cam="-0.08"><rect x="10" y="10" width="380" height="220" rx="6"/><path d="M200 10v220"/><circle cx="200" cy="120" r="34"/><path d="M10 70h70v100H10M390 70h-70v100h70"/><path d="M80 120a50 50 0 0 1 0 0"/><circle cx="62" cy="120" r="9"/><circle cx="338" cy="120" r="9"/></svg>';
      return '<figure class="arc-scene arc-scene-' + esc(l.sport) + '" data-rv style="--d:' + (i * 160) + 'ms"><div class="arc-scene-art">' + scene + '<span class="arc-scene-glow" aria-hidden="true"></span></div>' +
        '<img class="arc-scene-logo" src="' + esc(BASE + l.logo) + '" alt="' + esc(l.name) + ' logo" width="512" height="512" loading="lazy" decoding="async">' +
        '<figcaption>' + esc(l.name) + '</figcaption></figure>';
    }).join("") + '</div>' + (L.tagline ? '<p class="arc-tagline" data-rv>' + icon("trophy", "vi vi-s") + esc(L.tagline) + '</p>' : "");
  }
  function partMapTeaser() {
    var M = window.GG_MARKETS || [];
    var pins = M.filter(function (m) { return m.lon > -125 && m.lon < -66 && m.lat > 24 && m.lat < 50; }).map(function (m, i) {
      var x = ((m.lon + 125) / 59 * 560 + 20).toFixed(1), y = ((50 - m.lat) / 26 * 300 + 20).toFixed(1);
      return '<circle class="mt-pin mt-' + esc(m.star || "pin") + '" cx="' + x + '" cy="' + y + '" r="' + (m.star ? 7 : 4.5) + '" style="--d:' + Math.min(i * 14, 1400) + 'ms"><title>#' + esc(m.rank) + ' ' + esc(m.city) + ', ' + esc(m.state) + ' \u00b7 ' + esc(m.score) + '</title></circle>';
    }).join("");
    return '<div class="arc-map" data-rv><div class="arc-map-art"><svg class="arc-map-svg" viewBox="0 0 600 340" role="img" aria-label="Top ' + M.length + ' target markets pinned across the lower 48" data-cam="0.06" data-pan="1">' +
      '<rect x="0" y="0" width="600" height="340" rx="18" class="mt-bg"/>' + pins + '</svg></div>' +
      '<div class="arc-map-side"><span class="arc-big">' + M.length + '</span><span class="arc-big-l">target markets scored and pinned</span>' +
      '<span class="mp-legend mt-legend"><span class="mp-lg"><i class="mt-k mt-hockey"></i>Hockey</span><span class="mp-lg"><i class="mt-k mt-basketball"></i>Basketball</span><span class="mp-lg"><i class="mt-k mt-dual"></i>Dual-sport</span><span class="mp-lg"><i class="mt-k mt-pin"></i>Other</span></span>' +
      '<a class="arc-btn" href="' + BASE + 'map/">' + icon("pin", "vi vi-s") + 'Open the market map</a></div></div>';
  }
  function partBenefits() {
    var B = R.benefits || {};
    return '<div class="bt" id="package" data-rv><div class="bt-head">' + logos("arc-logos-tile") + '<div><h3 class="bt-h">' + esc(B.headline) + '</h3><p class="bt-trio">' + esc(B.trio) + '</p></div></div>' +
      '<div class="bt-chips">' + (B.chips || []).map(function (c, i) {
        var more = c.more ? '<p><a class="arc-btn arc-btn-pop" href="' + esc(c.more) + '">More \u2192</a></p>' : "";
        return '<div class="vt-w"><button type="button" class="bt-chip" data-rv style="--d:' + (i * 70) + 'ms" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(c.label) + '" data-excerpt="' + esc(cut(c.excerpt, 90)) + '">' +
          icon(c.icon, "vi bt-ic") + '<span>' + esc(c.label) + '</span></button>' + popSrc(c.label, '<p>' + esc(c.excerpt) + '</p>' + more) + '</div>';
      }).join("") + '</div>' + '<div class="bt-ctas">' + (B.cta2 ? '<a class="arc-btn arc-btn-gold" href="' + esc(B.cta2.href) + '">' + esc(B.cta2.label) + ' \u2193</a>' : "") + (B.cta ? '<a class="arc-btn bt-cta-2" href="' + esc(B.cta.href) + '">' + esc(B.cta.label) + ' \u2192</a>' : "") + '</div></div>';
  }
  /* Included Franchise Benefits (owner directive, voice, Dec 10, 2026, 8:31 PM CT): everything a franchise receives.
     Group hub (tap to filter, 48px+), icon tiles with a one-line label and a status chip, tap pop-ups. No hover dependence. */
  function ibChip(st) {
    if (!st) return "";
    var c = /due diligence/i.test(st) ? " vchip-dd" : /owner approval/i.test(st) ? " vchip-own" : "";
    return '<span class="vchip ib-st' + c + '">' + esc(st) + '</span>';
  }
  function includedBenefitsBlock() { return partIncluded(); }
  function partIncluded() {
    var I = R.includedBenefits; if (!I || !(I.categories || []).length) return "";
    var cats = I.categories, total = 0;
    cats.forEach(function (c) { total += c.tiles.length; });
    var first = cats[0].id;
    var hub = '<div class="ib-hub" role="group" aria-label="Benefit groups">' + cats.map(function (c, i) {
      return '<button type="button" class="ib-g" data-ib="' + esc(c.id) + '" aria-pressed="' + (i ? "false" : "true") + '">' + icon(c.icon, "vi ib-g-ic") +
        '<span class="ib-g-n">' + esc(c.name) + '</span><span class="ib-g-c">' + c.tiles.length + '</span></button>';
    }).join("") + '<button type="button" class="ib-g ib-g-all" data-ib="all" aria-pressed="false">' + icon("check", "vi ib-g-ic") +
      '<span class="ib-g-n">' + esc(I.allLabel || "All") + '</span><span class="ib-g-c">' + total + '</span></button></div>';
    var groups = cats.map(function (c) {
      return '<div class="ib-grp" data-ib-grp="' + esc(c.id) + '"' + (c.id === first ? "" : " hidden") + '><h4 class="ib-grp-h">' + icon(c.icon, "vi vi-s") + esc(c.name) + '</h4><div class="ib-grid">' +
        c.tiles.map(function (t, k) {
          var d = t.soon ? '<p><span class="pp-chip">' + esc(c.name) + '</span></p><p><span class="ib-soon ib-soon-pop">\u2728 ' + esc(t.line) + '</span></p>'
            : '<p>' + esc(t.line) + '</p><p><span class="pp-chip">' + esc(c.name) + '</span>' + (t.status ? '<span class="pp-chip">' + esc(t.status) + '</span>' : '<span class="pp-chip">Included</span>') + '</p>';
          return '<div class="vt-w ib-w" style="--k:' + k + '"><button type="button" class="ib-t' + (t.status ? " ib-t-st" : "") + '" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(t.name) + '" data-excerpt="' + esc(t.line) + '">' +
            sbcArt(t.icon) + '<span class="ib-txt"><span class="ib-name">' + esc(t.name) + '</span>' + (t.soon ? '<span class="ib-soon">\u2728 ' + esc(t.line) + '</span>' : '<span class="ib-line">' + esc(t.line) + '</span>' + ibChip(t.status)) + '</span></button>' + popSrc(t.name, d) + '</div>';
        }).join("") + '</div></div>';
    }).join("");
    return '<div class="ib" id="included-franchise-benefits" data-rv><div class="ib-head"><h3 class="ib-h">' + icon("trophy", "vi ib-h-ic") + esc(I.title) + '</h3><span class="vchip vchip-pill ib-total">' + total + ' included</span></div>' +
      '<p class="ib-sub">' + esc(I.sub) + '</p>' + hub + '<div class="ib-body">' + groups + '</div>' + (I.note ? '<p class="ib-note">' + icon("shield", "vi vi-s") + esc(I.note) + '</p>' : "") + '</div>';
  }
  function ibWire(root) {
    if (!root) return;
    root.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".ib-g"); if (!b) return;
      var id = b.getAttribute("data-ib");
      root.querySelectorAll(".ib-g").forEach(function (g) { g.setAttribute("aria-pressed", g === b ? "true" : "false"); });
      root.querySelectorAll(".ib-grp").forEach(function (g) {
        var on = id === "all" || g.getAttribute("data-ib-grp") === id;
        g.hidden = !on; if (on) { g.classList.remove("ib-anim"); void g.offsetWidth; g.classList.add("ib-anim"); }
      });
    });
  }
  function partLadder() {
    var rungs = BEATS.slice().reverse();
    return '<div class="ld" id="ladder" data-rv><div class="ld-end ld-top">' + icon("trophy", "vi vi-s") + 'Double-A</div><ol class="ld-rungs">' + rungs.map(function (b, i) {
      var n = BEATS.length - i, txt = b.t || (b.sports + " " + b.trio);
      return '<li class="ld-rung" style="--k:' + n + '"><div class="vt-w"><button type="button" class="ld-btn" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(b.n) + '" data-excerpt="' + esc(firstLine(txt)) + '">' +
        '<span class="ld-n">' + n + '</span>' + icon(b.ic, "vi ld-ic") + '<span class="ld-t">' + esc(b.n) + '</span></button>' + popSrc(b.n, '<p>' + esc(txt) + '</p>') + '</div></li>';
    }).join("") + '</ol><div class="ld-end ld-bottom">' + icon("door", "vi vi-s") + 'Single-A</div><span class="ld-climber" aria-hidden="true"></span></div>';
  }
  function panel(s, inTabs, first) {
    return '<section class="gg-section vpanel' + (inTabs ? "" : " vpanel-open") + '" id="sec-' + esc(s.id) + '"' + (inTabs ? ' role="tabpanel" aria-labelledby="tab-' + esc(s.id) + '"' + (first ? "" : " hidden") : "") + '>' +
      '<div class="gg-sec-sum"><h3 class="gg-h2">' + icon(SEC_ICON[s.id] || "dot", "vi vh2-ic") + esc(s.number) + '. ' + esc(s.title) + '</h3></div>' +
      '<div class="gg-sec-body">' + (s.id === "footnotes" ? footnotes(s) : sectionBody(s, R)) + '</div></section>';
  }
  function partTabs(ids) {
    var list = ids.map(function (id) { return SECS[id]; }).filter(Boolean);
    return '<div class="vtabset"><nav class="vtabs" role="tablist" aria-label="Proof sections">' + list.map(function (s, i) {
      return '<a class="chip vtab" role="tab" id="tab-' + esc(s.id) + '" href="#sec-' + esc(s.id) + '" data-jump="' + esc(s.id) + '" aria-controls="sec-' + esc(s.id) + '" aria-selected="' + (i ? "false" : "true") + '"' + (i ? ' tabindex="-1"' : "") + '>' +
        icon(SEC_ICON[s.id] || "dot", "vi vtab-ic") + '<span class="vtab-n">' + esc(s.number) + '</span><span class="vtab-t">' + esc(s.navTitle || s.title) + '</span></a>';
    }).join("") + '</nav>' + list.map(function (s, i) { return panel(s, true, i === 0); }).join("") + '</div>';
  }
  function partCheckpoints() {
    var hits = [];
    Object.keys(SECS).forEach(function (k) {
      (SECS[k].blocks || []).forEach(function (b) {
        (b.items || []).forEach(function (c) { if (!keep(c) && /per due diligence/i.test(JSON.stringify(c)) && !hits.some(function (h) { return h.label === c.label; })) hits.push(c); });
      });
    });
    if (!hits.length) return "";
    return '<div class="ck" data-rv><h3 class="ck-h">' + icon("shield", "vi vi-s") + 'Checkpoints: Per due diligence</h3><div class="ck-list">' + hits.map(function (c, i) {
      var L = parseLabel(c.label);
      return '<div class="vt-w"><button type="button" class="ck-b" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(L.t) + '" data-excerpt="Per due diligence">' +
        '<span class="ck-tick" aria-hidden="true">' + icon("shield", "vi vi-s") + '</span><span class="ck-t">' + esc(L.t) + '</span></button>' + popSrc(L.t, cardDetail(c)) + '</div>';
    }).join("") + '</div></div>';
  }
  function partFootnotes(id) {
    var s = SECS[id]; if (!s) return "";
    return '<section class="gg-section vpanel vpanel-open" id="sec-' + esc(s.id) + '">' + accordion("fn-acc", "", s.number + ". " + s.title, ((s.blocks || [])[0] || { items: [] }).items.length + " notes", footnotes(s), false) + '</section>';
  }
  function partCta() {
    return '<div class="arc-close" data-rv>' + logos("arc-logos-close") + ctaCards("arc-ctas-close") + '</div>';
  }
  function part(name) {
    var p = String(name).split(":"), k = p[0], arg = p[1] || "";
    if (k === "hero") return partHero();
    if (k === "film") return partFilm();
    if (k === "leagues") return partLeagues();
    if (k === "mapTeaser") return partMapTeaser();
    if (k === "benefits") return partBenefits();
    if (k === "included") return partIncluded();
    if (k === "ladder") return partLadder();
    if (k === "tabs") return partTabs(arg.split(","));
    if (k === "section") return SECS[arg] ? panel(SECS[arg], false) : "";
    if (k === "checkpoints") return partCheckpoints();
    if (k === "footnotes") return partFootnotes(arg);
    if (k === "cta") return partCta();
    return "";
  }

  /* ---------- 8. Page assembly and interactivity ---------- */
  function sectionBody(sec, r) {
    if (sec.type === "org") return org(r.org);
    if (sec.type === "timeline") return timeline(r.timeline);
    return blocks(sec.blocks);
  }
  function footnotes(sec) {
    /* Footnotes stay compact behind a tap: numbered chips, each opens its note. */
    var items = [];
    (sec.blocks || []).forEach(function (b) { items = items.concat(b.items || []); });
    return '<div class="vfn">' + items.map(function (c) {
      if (keep(c)) return legacyCard(c);
      var m = String(c.label).match(/^(\d+)\s\u00b7\s(.*)$/);
      return '<div class="vt-w"' + attr("id", c.id) + '><button type="button" class="vfn-b" data-pop aria-haspopup="dialog" aria-expanded="false" data-pop-title="' + esc(c.label) + '"' + attr("data-excerpt", cut((c.notes || [])[0], 90)) + '>' +
        '<span class="vfn-n">' + esc(m ? m[1] : "\u2022") + '</span><span class="vfn-t">' + esc(m ? m[2] : c.label) + '</span></button>' + popSrc(c.label, cardDetail(c)) + '</div>';
    }).join("") + '</div>';
  }

  function render(r) {
    R = r;
    var app = document.getElementById("app");
    var m = r.meta || {};
    (r.sections || []).forEach(function (s) { SECS[s.id] = s; });
    if (SECS.fees) (SECS.fees.blocks || []).forEach(function (b) { if (b.type === "pairs") PAIR_HOME[pairSig(b)] = b.id; });
    var steps = (r.arc && r.arc.steps) || [];
    var rail = '<div class="site-tools arc-railwrap"><nav class="site-nav arc-rail" aria-label="Seven steps">' + steps.map(function (st) {
      return '<a class="arc-rl" href="#arc-' + esc(st.id) + '" data-step="' + esc(st.id) + '"><span class="arc-rl-n">' + esc(st.n) + '</span><span class="arc-rl-t">' + esc(st.name) + '</span></a>';
    }).join("") + '</nav></div>';
    var body = steps.map(function (st, i) {
      var next = steps[i + 1];
      var head = st.parts[0] === "hero" ? "" : '<div class="arc-h" data-rv><span class="arc-badge"><b>' + esc(st.n) + '</b>' + esc(st.name) + '</span><h2 class="arc-title">' + esc(st.title) + '</h2></div>';
      return '<section class="arc-step arc-' + esc(st.theme) + '" id="arc-' + esc(st.id) + '" data-step="' + esc(st.id) + '" aria-label="Step ' + esc(st.n) + ': ' + esc(st.name) + '">' + head +
        st.parts.map(part).join("") +
        (next && st.cue ? '<a class="arc-cue" href="#arc-' + esc(next.id) + '"><span>' + esc(st.cue) + '</span><span class="arc-cue-ar" aria-hidden="true">\u2193</span></a>' : "") + '</section>';
    }).join("");
    var hero = body.indexOf('<header class="arc-hero"');
    app.innerHTML = body + '<footer class="site-footer">' + esc(m.footer) + '</footer>';
    var first = app.querySelector(".arc-step");
    if (first) first.insertAdjacentHTML("afterend", rail);
    document.body.setAttribute("data-pkg-view", "paired");
    wire();
    motion();
  }

  function activate(id, focusTab) {
    var panel = document.getElementById("sec-" + id);
    if (!panel || !panel.classList.contains("vpanel")) return false;
    var set = panel.closest(".vtabset");
    if (!set) return true;
    set.querySelectorAll(":scope > .vpanel").forEach(function (p) { p.hidden = p !== panel; });
    set.querySelectorAll(".vtab").forEach(function (t) {
      var on = t.getAttribute("data-jump") === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    return true;
  }
  function jumpTo(h, smooth) {
    if (!h) return;
    var el = document.getElementById(h);
    if (/^sec-/.test(h)) activate(h.slice(4));
    else { var p = el && el.closest && el.closest(".vpanel"); if (p) activate(p.id.slice(4)); }
    var acc = el && el.closest && el.closest("details"); if (acc) acc.open = true;
    if (el) setTimeout(function () { el.scrollIntoView({ block: "start", behavior: smooth && !REDUCED ? "smooth" : "auto" }); }, 20);
  }
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function wire() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".vtab"));
    tabs.forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        activate(a.getAttribute("data-jump"));
      });
      a.addEventListener("keydown", function (e) {
        var sib = Array.prototype.slice.call(a.parentNode.querySelectorAll(".vtab")), i = sib.indexOf(a);
        var k = e.key, j = k === "ArrowRight" || k === "ArrowDown" ? i + 1 : k === "ArrowLeft" || k === "ArrowUp" ? i - 1 : k === "Home" ? 0 : k === "End" ? sib.length - 1 : null;
        if (j === null) return;
        e.preventDefault(); j = (j + sib.length) % sib.length;
        activate(sib[j].getAttribute("data-jump"), true);
      });
    });
    // In-page links (cues, CTA cards, "More" links inside pop-ups) open the right tab and glide there
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.classList.contains("vtab")) return;
      var h = decodeURIComponent(a.getAttribute("href").slice(1));
      if (!document.getElementById(h)) return;
      e.preventDefault();
      if (window.GGPop) window.GGPop.close();
      if (history.pushState) history.pushState(null, "", "#" + h);
      jumpTo(h, true);
    });
    window.addEventListener("hashchange", function () { jumpTo(decodeURIComponent(location.hash.slice(1)), false); });
    if (location.hash) jumpTo(decodeURIComponent(location.hash.slice(1)), false);
    // Fee package toggle (applies to every fee view)
    document.querySelectorAll(".pkg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var v = btn.getAttribute("data-pkg-set");
        document.body.setAttribute("data-pkg-view", v);
        document.querySelectorAll(".pkg-btn").forEach(function (b) {
          b.setAttribute("aria-pressed", b.getAttribute("data-pkg-set") === v ? "true" : "false");
        });
      });
    });
    // Review panel seat buttons (saved on this device only)
    rpWire(document.getElementById("rp-host"));
    ibWire(document.getElementById("included-franchise-benefits"));
  }

  /* Motion: reveal once on entering view; scroll-linked camera (transform only, rAF, passive listeners,
     no scroll hijacking); step rail follows the current step. Reduced motion: fades only, no camera. */
  function motion() {
    var root = document.documentElement;
    root.classList.add("arc-js");
    if (REDUCED) root.classList.add("arc-reduced");
    var rv = document.querySelectorAll("[data-rv], .arc-step");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      rv.forEach(function (el) { io.observe(el); });
      var rail = document.querySelectorAll(".arc-rl");
      var so = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var id = e.target.getAttribute("data-step");
          rail.forEach(function (l) { l.setAttribute("aria-current", l.getAttribute("data-step") === id ? "step" : "false"); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      document.querySelectorAll(".arc-step").forEach(function (s) { so.observe(s); });
    } else rv.forEach(function (el) { el.classList.add("in"); });
    document.querySelectorAll(".ld").forEach(function (ld) { ld.style.setProperty("--ld-h", Math.max(0, ld.offsetHeight - 68) + "px"); });
    if (REDUCED) return;
    var cams = Array.prototype.slice.call(document.querySelectorAll("[data-cam]")), live = new Set(), ticking = false;
    function frame() {
      ticking = false;
      var vh = window.innerHeight;
      live.forEach(function (el) {
        var r = el.getBoundingClientRect(), c = (r.top + r.height / 2 - vh / 2) / vh;   // -1..1 across the screen
        c = Math.max(-1.2, Math.min(1.2, c));
        var d = parseFloat(el.getAttribute("data-cam")) || 0, push = parseFloat(el.getAttribute("data-push")) || 0;
        var y = (-c * d * 100).toFixed(2), x = el.hasAttribute("data-pan") ? (c * 18).toFixed(2) : 0, s = (1 + push * (1 - Math.abs(c))).toFixed(4);
        el.style.transform = "translate3d(" + x + "px," + y + "px,0) scale(" + s + ")";
      });
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    if ("IntersectionObserver" in window) {
      var co = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) live.add(e.target); else live.delete(e.target); }); req(); }, { rootMargin: "20% 0px" });
      cams.forEach(function (el) { co.observe(el); });
    }
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
  }

  function boot() {
    var r = window.GG_REPORT;
    if (!r) {
      document.getElementById("app").innerHTML = '<p class="gg-sub">Content file assets/data/report.js did not load.</p>';
      return;
    }
    render(r);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
