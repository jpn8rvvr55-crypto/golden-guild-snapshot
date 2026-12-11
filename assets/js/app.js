/* ==========================================================================
   Golden Guild interactive report: renderer.
   Reads window.GG_REPORT (assets/data/report.js). No build step.
   Sections:
     1. Helpers
     2. Cards, fee pairs, group blocks
     3. Gamification table
     4. Organization tree
     5. Timeline
     6. Personal-content scan
     7. Creative IP Log
     8. Page assembly and interactivity
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- 1. Helpers ---------- */
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function attr(name, v) { return v ? ' ' + name + '="' + esc(v) + '"' : ""; }

  /* ---------- 2. Cards, fee pairs, group blocks ---------- */
  function card(c) {
    var h = '<div class="gg-card"' + attr("id", c.id) + attr("data-anchor", c.anchor) + '>';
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

  function side(pkg, d, heading) {
    if (!d) return "";
    return '<div class="gg-side" data-pkg="' + pkg + '"><div class="gg-side-h">' + esc(heading) + '</div>' +
      (/: N\/A$/.test(d.headline || "") ? '<div class="gg-side-t">' + esc(d.headline.replace(/: N\/A$/, "")) + '</div><div class="gg-na">N/A</div>' : '<div class="gg-side-t">' + esc(d.headline) + '</div>') +
      (d.detail ? '<div class="gg-side-d">' + esc(d.detail) + '</div>' : "") + '</div>';
  }

  function pair(p) {
    return '<div class="gg-pair"' + attr("id", p.id) + '><div class="gg-pair-fee">' + esc(p.fee) + '</div>' +
      '<div class="gg-pair-grid">' + side("single", p.single, "Single-sport package") + side("dual", p.dual, "Dual-sport package") + '</div>' +
      (p.source ? '<div class="gg-src">Source: ' + esc(p.source) + '</div>' : "") + '</div>';
  }

  function pkgToggle() {
    return '<div class="pkg-toggle" role="group" aria-label="Show fee packages">' +
      '<span class="pkg-label">Show fees for:</span>' +
      '<button type="button" class="chip pkg-btn" data-pkg-set="paired" aria-pressed="true">Both, side by side</button>' +
      '<button type="button" class="chip pkg-btn" data-pkg-set="single" aria-pressed="false">Single-sport only</button>' +
      '<button type="button" class="chip pkg-btn" data-pkg-set="dual" aria-pressed="false">Dual-sport only</button>' +
      '</div>';
  }

  function blocks(list) {
    return (list || []).map(function (b) {
      if (b.type === "cards") {
        return '<div class="gg-cards"' + attr("id", b.id) + '>' + b.items.map(card).join("") + '</div>';
      }
      if (b.type === "group") {
        return '<div' + attr("id", b.id) + '><h3 class="gg-h3">' + esc(b.title) +
          (b.count ? '<span class="gg-cnt">' + esc(b.count) + '</span>' : "") + '</h3>' +
          '<div class="gg-cards">' + b.items.map(card).join("") + '</div></div>';
      }
      if (b.type === "pairs") {
        return '<div' + attr("id", b.id) + '>' + (b.title ? '<div class="gg-pair-title">' + esc(b.title) + '</div>' : "") +
          pkgToggle() + '<div class="gg-cards">' + b.pairs.map(pair).join("") + '</div></div>';
      }
      if (b.type === "gamification") return gamification(b);
      return "";
    }).join("");
  }

  /* ---------- 3. Gamification table ---------- */
  function gamification(b) {
    var rows = b.rows || [];
    var table = '<table class="gg-gtable"><thead><tr><th scope="col">Item</th><th scope="col">Detail</th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr' + attr("id", r.id) + '><td class="gg-gi">' + esc(r.item) + '</td><td class="' + (r.emphasis ? "gg-gd" : "gg-gt") + '">' + esc(r.detail) + '</td></tr>';
      }).join("") + '</tbody></table>';
    var cards = '<div class="gg-cards gg-gcards">' + rows.map(function (r) {
      return '<div class="gg-card"><div class="gg-gk">' + esc(r.item) + '</div><div class="' + (r.emphasis ? "gg-gd" : "gg-gt") + '">' + esc(r.detail) + '</div></div>';
    }).join("") + '</div>';
    return '<div class="gg-gsec"' + attr("id", b.id) + '><h3 class="gg-h3">' + esc(b.title) + '</h3>' +
      (b.caption ? '<p class="gg-sub">' + esc(b.caption) + '</p>' : "") + table + cards +
      (b.source ? '<div class="gg-src">Source: ' + esc(b.source) + '</div>' : "") + '</div>';
  }

  /* ---------- 4. Organization tree ---------- */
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

  function org(o) {
    return '<div class="org-toolbar"><button type="button" class="btn" data-org="expand">Expand all</button>' +
      '<button type="button" class="btn" data-org="collapse">Collapse all</button></div>' +
      '<div class="org-tree">' + orgNode(o.root, true) + '</div>' +
      '<div class="org-support"><div class="org-support-h">' + esc(o.supportTitle) + '</div><div class="org-support-grid">' +
      (o.support || []).map(function (s) { s = Object.assign({ dashed: true }, s); return orgNode(s); }).join("") + '</div>' +
      (o.supportNote ? '<p class="org-note">' + esc(o.supportNote) + '</p>' : "") + '</div>' +
      (o.reviewPanel ? '<div id="rp-host">' + reviewPanel(o.reviewPanel) + '</div>' : "");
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

  /* ---------- 5. Timeline ---------- */
  function tlDetail(id, phase, date, status, notes, link) {
    return '<div class="tl-detail" id="tl-d-' + esc(id) + '" hidden>' +
      (phase ? '<p><b>Phase:</b> ' + esc(phase) + '</p>' : "") +
      (date ? '<p><b>Date:</b> ' + esc(date) + '</p>' : "") +
      (status ? '<p><b>Status:</b> ' + esc(status) + '</p>' : "") +
      (notes || []).map(function (n) { return '<p>' + esc(n) + '</p>'; }).join("") +
      (link && link.url ? '<p class="tl-link"><a href="' + esc(link.url) + '" target="_blank" rel="noopener">' + esc(link.label || link.url) + '</a></p>' : "") + '</div>';
  }

  function timeline(t) {
    var nodes = t.nodes || [];
    var total = nodes.length;
    var items = nodes.map(function (n, i) {
      // Future nodes fade forward by dimming the glowing node only; text stays full contrast.
      var op = n.kind === "now" ? 1 : Math.max(0.45, 1 - (i / Math.max(1, total - 1)) * 0.55);
      var branch = "";
      if (n.kind === "now" && t.branch) {
        var b = t.branch;
        branch = '<div class="tl-branch">' +
          '<svg class="tl-branch-svg" viewBox="0 0 80 60" aria-hidden="true"><path d="M4 0 C 4 40, 30 50, 76 50" fill="none" stroke="#b9b9b9" stroke-width="3" stroke-dasharray="6 6"/></svg>' +
          '<div class="tl-branch-card">' +
          '<button type="button" class="tl-btn tl-btn-branch" aria-expanded="false" aria-controls="tl-d-' + esc(b.id) + '">' +
          '<span class="tl-track">Side branch · off the main timeline</span>' +
          '<span class="tl-name">' + esc(b.name) + '</span>' +
          '<span class="tl-date">' + esc(b.label) + '</span></button>' +
          tlDetail(b.id, b.name, "", b.label, b.notes) + '</div></div>';
      }
      return '<li class="tl-item tl-' + esc(n.kind) + '" style="--op:' + op.toFixed(2) + '"' + attr("data-id", n.id) + '>' +
        '<div class="tl-rail" aria-hidden="true"><span class="tl-node' + (n.kind === "now" ? " tl-node-now" : "") + '"></span></div>' +
        '<div class="tl-body">' +
        '<button type="button" class="tl-btn" aria-expanded="false" aria-controls="tl-d-' + esc(n.id) + '">' +
        '<span class="tl-track">' + esc(n.track) + '</span>' +
        '<span class="tl-name">' + esc(n.name) + '</span>' +
        '<span class="tl-date">' + esc(n.date) + '</span>' +
        (n.status ? '<span class="tl-status">' + esc(n.status) + '</span>' : "") + '</button>' +
        tlDetail(n.id, n.name, n.date, n.status, n.notes, n.link) + branch +
        '</div></li>';
    }).join("");
    return '<div class="tl-wrap"><p class="tl-cap">' + esc(t.caption) + '</p><ol class="tl">' + items + '</ol></div>';
  }

  /* ---------- 6. Personal-content scan ---------- */
  function scan(s) {
    return (s.caption ? '<p class="gg-sub">' + esc(s.caption) + '</p>' : "") +
      '<div class="scan-list">' + (s.rows || []).map(function (r) {
        return '<div class="scan-row"' + attr("id", "scan-" + r.id) + '><span class="scan-name">' + esc(r.classification) +
          '</span><span class="scan-count">' + esc(r.count) + '</span></div>';
      }).join("") + '</div>' +
      ((s.redactions && s.redactions.length)
        ? '<div class="gg-cards" style="margin-top:14px">' + s.redactions.map(function (x) {
            return '<div class="gg-card"><div class="gg-note" style="margin:0">' + esc(x) + '</div></div>';
          }).join("") + '</div>' : "");
  }

  /* ---------- 7. Creative IP Log ---------- */
  function ipCard(e) {
    var st = (e.status || "").toLowerCase();
    var fields = [
      ["Category", e.category], ["Created", e.createdDate], ["Creator", e.creator],
      ["Location", e.location, /^https?:\/\//.test(e.location || "")]
    ].filter(function (f) { return f[1]; });
    return '<div class="gg-card ip-card" data-status="' + esc(st) + '"' + attr("data-id", e.id) + '>' +
      '<div class="ip-head"><div class="gg-label">' + (e.id ? '<span class="ip-id">' + esc(e.id) + '</span> ' : "") + esc(e.assetName) + '</div>' +
      (st ? '<span class="ip-status ip-status-' + esc(st) + '">' + esc(st.charAt(0).toUpperCase() + st.slice(1)) + '</span>' : "") + '</div>' +
      (e.description ? '<p class="gg-note" style="margin:0">' + esc(e.description) + '</p>' : "") +
      '<div class="ip-grid">' + fields.map(function (f) {
        var val = f[2] ? '<a href="' + esc(f[1]) + '" target="_blank" rel="noopener">' + esc(f[1]) + '</a>' : esc(f[1]);
        return '<div class="gg-kv"><div class="gg-k">' + esc(f[0]) + '</div><div class="gg-v">' + val + '</div></div>';
      }).join("") + '</div>' +
      (e.notes ? '<p class="gg-note">' + esc(e.notes) + '</p>' : "") + '</div>';
  }

  function ipLog(list, syncedFrom) {
    var entries = list || [];
    var statuses = ["all", "active", "parked", "retired"];
    // Add any other status values the source log uses (for example "superseded").
    entries.forEach(function (e) {
      var st = (e.status || "").toLowerCase();
      if (st && statuses.indexOf(st) === -1) statuses.push(st);
    });
    var counts = { all: entries.length };
    entries.forEach(function (e) { var s = (e.status || "").toLowerCase(); counts[s] = (counts[s] || 0) + 1; });
    var chips = '<div class="ip-filters" role="group" aria-label="Filter Creative IP Log by status">' +
      statuses.map(function (s, i) {
        return '<button type="button" class="chip ip-chip" data-ip-filter="' + s + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' +
          (s.charAt(0).toUpperCase() + s.slice(1)) + ' (' + (counts[s] || 0) + ')</button>';
      }).join("") + '</div>';
    var body = entries.length
      ? '<div class="gg-cards ip-list">' + entries.map(ipCard).join("") + '</div><p class="ip-empty ip-none" hidden>No entries with this status.</p>'
      : '<p class="ip-empty">No Creative IP Log entries yet. Entries load from /workspace/creative-ip-log/creative-ip-log.json at build time.</p>';
    return (syncedFrom ? '<p class="gg-src">Source of truth: ' + esc(syncedFrom) + '</p>' : "") + chips + body;
  }

  /* ---------- Built to Move Up: sales presentation opener (owner, Dec 10, 2026, 4:04 PM CT) ----------
     Lead-in before section 1. Beats switch with radio inputs + labels (same markup as the snapshot Page).
     Narration video: hockey revision (owner, Dec 10, 2026, 4:07 PM CT). */
  function opener() {
    return `
<section class="btmu" aria-labelledby="btmu-title">
<input class="btmu-in" type="radio" name="btmu-beat" id="btmu-b1" checked />
<input class="btmu-in" type="radio" name="btmu-beat" id="btmu-b2" />
<input class="btmu-in" type="radio" name="btmu-beat" id="btmu-b3" />
<input class="btmu-in" type="radio" name="btmu-beat" id="btmu-b4" />
<input class="btmu-in" type="radio" name="btmu-beat" id="btmu-b5" />
<p class="btmu-kicker">Sales presentation opener</p>
<h2 class="btmu-title" id="btmu-title">Golden Guild: Built to Move Up</h2>
<div class="btmu-layout">
<div class="btmu-media">
<video class="btmu-video" controls playsinline preload="metadata" poster="assets/media/btmu-poster-hockey.jpg" aria-label="Narrated video: an AI voice reads Golden Guild: Built to Move Up over cinematic hockey-rink visuals.">
<source src="assets/media/btmu-narrated-hockey.mp4" type="video/mp4">
</video>
<p class="btmu-cap">Narrated by an AI voice.</p>
</div>
<div class="btmu-stage">
<div class="btmu-tabs" role="group" aria-label="Presentation beats">
<label class="btmu-tab" for="btmu-b1"><span class="btmu-num" aria-hidden="true">1</span>Entry</label>
<label class="btmu-tab" for="btmu-b2"><span class="btmu-num" aria-hidden="true">2</span>Development</label>
<label class="btmu-tab" for="btmu-b3"><span class="btmu-num" aria-hidden="true">3</span>Financial Strength</label>
<label class="btmu-tab" for="btmu-b4"><span class="btmu-num" aria-hidden="true">4</span>Advancement</label>
<label class="btmu-tab" for="btmu-b5"><span class="btmu-num" aria-hidden="true">5</span>Closing</label>
</div>
<div class="btmu-panels" aria-live="polite">
<div class="btmu-panel btmu-p1"><div class="btmu-beat">Entry</div><p class="btmu-text">Every Golden Guild market starts with a door wide open. New markets join at single-A, and that&#x27;s where we develop them: we build the team, the fan base and the finances that make the next step possible.</p></div>
<div class="btmu-panel btmu-p2"><div class="btmu-beat">Development</div><p class="btmu-text">Our job is to get every franchisee ready to rise, on the ice and court and on the balance sheet, so when double-A calls, they&#x27;re ready to answer.</p></div>
<div class="btmu-panel btmu-p3"><div class="btmu-beat">Financial Strength</div><p class="btmu-text">The cycle never closes. New markets come in, grow up through the levels and step into double-A, including the double-A levels the League builds next.</p></div>
<div class="btmu-panel btmu-p4"><div class="btmu-beat">Advancement</div><p class="btmu-text">Entry, development, financial strength, advancement. That climb is how we&#x27;re organized, how we present ourselves, and the reason behind everything we do for our franchisees.</p></div>
<div class="btmu-panel btmu-p5"><div class="btmu-beat">Closing</div><p class="btmu-sports">On the ice, on the court, and in whatever sport comes next.</p><p class="btmu-trio">Start here. Grow here. Move up.</p></div>
</div>
<div class="btmu-nav">
<div class="btmu-slot">
<label class="btmu-ctl btmu-prev btmu-prev-on2" for="btmu-b1">&#8592; Back</label>
<label class="btmu-ctl btmu-prev btmu-prev-on3" for="btmu-b2">&#8592; Back</label>
<label class="btmu-ctl btmu-prev btmu-prev-on4" for="btmu-b3">&#8592; Back</label>
<label class="btmu-ctl btmu-prev btmu-prev-on5" for="btmu-b4">&#8592; Back</label>
</div>
<div class="btmu-count" aria-hidden="true"><span class="btmu-c1">1 of 5</span><span class="btmu-c2">2 of 5</span><span class="btmu-c3">3 of 5</span><span class="btmu-c4">4 of 5</span><span class="btmu-c5">5 of 5</span></div>
<div class="btmu-slot btmu-slot-next">
<label class="btmu-ctl btmu-next btmu-next-on1" for="btmu-b2">Next &#8594;</label>
<label class="btmu-ctl btmu-next btmu-next-on2" for="btmu-b3">Next &#8594;</label>
<label class="btmu-ctl btmu-next btmu-next-on3" for="btmu-b4">Next &#8594;</label>
<label class="btmu-ctl btmu-next btmu-next-on4" for="btmu-b5">Next &#8594;</label>
</div>
</div>
</div>
</div>
</section>
`;
  }

  /* ---------- 8. Page assembly and interactivity ---------- */
  function sectionBody(sec, r) {
    if (sec.type === "org") return org(r.org);
    if (sec.type === "timeline") return timeline(r.timeline);
    if (sec.type === "scan") return scan(r.scan);
    if (sec.type === "iplog") return ipLog(r.ipLog, r.ipLogSource);
    return blocks(sec.blocks);
  }

  function render(r) {
    var app = document.getElementById("app");
    var m = r.meta || {};
    var nav = '<nav class="site-nav" aria-label="Sections">' + r.sections.map(function (s) {
      return '<a class="chip" href="#sec-' + esc(s.id) + '" data-jump="' + esc(s.id) + '">' + esc(s.number) + '. ' + esc(s.navTitle || s.title) + '</a>';
    }).join("") + '</nav>';
    var tools = '<div class="site-tools">' + nav +
      '<div class="tools-right"><button type="button" class="btn" data-sections="expand">Open all sections</button>' +
      '<button type="button" class="btn" data-sections="collapse">Close all sections</button></div></div>';
    var secs = r.sections.map(function (s) {
      return '<details class="gg-section" id="sec-' + esc(s.id) + '" open>' +
        '<summary class="gg-sec-sum"><h2 class="gg-h2">' + esc(s.number) + '. ' + esc(s.title) + '</h2><span class="gg-sec-caret" aria-hidden="true"></span></summary>' +
        '<div class="gg-sec-body">' + sectionBody(s, r) + '</div></details>';
    }).join("");
    app.innerHTML = '<header><h1>' + esc(m.title) + '</h1><p class="gg-sub">' + esc(m.subtitle) + '</p></header>' +
      opener() + tools + secs +
      '<footer class="site-footer">' + esc(m.footer) + '</footer>';
    document.body.setAttribute("data-pkg-view", "paired");
    wire();
  }

  function wire() {
    // Timeline node details
    document.querySelectorAll(".tl-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", open ? "false" : "true");
        if (panel) panel.hidden = open;
      });
    });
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
    // Org tree expand/collapse all
    document.querySelectorAll("[data-org]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("data-org") === "expand";
        document.querySelectorAll(".org-node").forEach(function (d) { d.open = open; });
      });
    });
    // Review panel seat buttons (saved on this device only)
    rpWire(document.getElementById("rp-host"));
    // Section open/close all
    document.querySelectorAll("[data-sections]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("data-sections") === "expand";
        document.querySelectorAll(".gg-section").forEach(function (d) { d.open = open; });
      });
    });
    // Nav jump opens the target section
    document.querySelectorAll("[data-jump]").forEach(function (a) {
      a.addEventListener("click", function () {
        var d = document.getElementById("sec-" + a.getAttribute("data-jump"));
        if (d) d.open = true;
      });
    });
    // Creative IP Log status filter
    document.querySelectorAll(".ip-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-ip-filter");
        document.querySelectorAll(".ip-chip").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        var shown = 0;
        document.querySelectorAll(".ip-card").forEach(function (c) {
          var ok = f === "all" || c.getAttribute("data-status") === f;
          c.hidden = !ok;
          if (ok) shown++;
        });
        var none = document.querySelector(".ip-none");
        if (none) none.hidden = shown !== 0;
      });
    });
  }

  function boot() {
    var r = window.GG_REPORT;
    if (!r) {
      document.getElementById("app").innerHTML = '<p class="ip-empty">Content file assets/data/report.js did not load.</p>';
      return;
    }
    render(r);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
