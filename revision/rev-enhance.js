/* ============================================================
   rev-enhance.js — Interactive study enhancements for Rapid Revision sheets
   Runs inside revision/unit*.html (embedded in app or standalone).
   ============================================================ */
(function () {
  var params = new URLSearchParams(window.location.search || "");
  var isEmbed = params.get("embed") === "1";
  if (isEmbed) document.documentElement.classList.add("rev-embedded");

  function applyStoredTheme() {
    try {
      var raw = localStorage.getItem("vmicro-theme");
      if (!raw) return;
      var t = JSON.parse(raw);
      document.documentElement.setAttribute("data-theme", t === "dark" ? "dark" : "light");
    } catch (e) {}
  }
  applyStoredTheme();

  var RECALL_SEL = ".bank div > span, tbody tr > th ~ td, tbody tr > td:not(:first-child), .skel ol";
  var lastPostedH = 0;

  var style = document.createElement("style");
  style.textContent = [
    ".rev-embedded, .rev-embedded body { height: auto !important; min-height: 0 !important; }",
    ".rev-embedded body { background: transparent !important; padding: 0 0 12px !important; margin: 0 !important; }",
    ".rev-embedded .toolbar { display: none !important; }",
    ".rev-embedded .sheet { width: 100% !important; max-width: 100% !important; min-height: auto !important; margin: 0 auto 14px !important; border-radius: 12px; font-size: calc(9.5pt * var(--rev-scale, 1)) !important; }",
    ".rev-embedded .sheet.cover { padding-top: 12mm !important; padding-bottom: 12mm !important; }",
    ".rev-embedded .sheet-foot { margin-top: 4mm !important; }",
    ".rev-hidden-sheet { display: none !important; }",
    "body.rev-recall-on .bank div > span, body.rev-recall-on tbody tr > th ~ td, body.rev-recall-on tbody tr > td:not(:first-child), body.rev-recall-on .skel ol { filter: blur(5.5px); cursor: pointer; user-select: none; border-radius: 3px; transition: filter 160ms ease, background 160ms ease; }",
    "body.rev-recall-on .bank div > span:hover, body.rev-recall-on tbody tr > th ~ td:hover, body.rev-recall-on tbody tr > td:not(:first-child):hover, body.rev-recall-on .skel ol:hover { background: var(--blue-w); }",
    "body.rev-recall-on .rev-revealed { filter: none !important; user-select: text !important; background: transparent !important; }",
    "body.rev-focus-active .rev-focus-miss { display: none !important; }",
    "body.rev-focus-active .row.rev-row-empty { display: none !important; }",
    "body.rev-focus-active .rev-focus-hit { border-left-width: 3pt !important; }",
    "@media print { .rev-embedded body { background: #fff !important; padding: 0 !important; } .rev-hidden-sheet { display: block !important; } body.rev-recall-on .bank div > span, body.rev-recall-on tbody tr > th ~ td, body.rev-recall-on tbody tr > td:not(:first-child), body.rev-recall-on .skel ol { filter: none !important; } body.rev-focus-active .rev-focus-miss, body.rev-focus-active .row.rev-row-empty { display: block !important; } }"
  ].join("\n");
  document.head.appendChild(style);

  function getSheetsMeta() {
    var sheets = Array.prototype.slice.call(document.querySelectorAll("section.sheet"));
    return sheets.map(function (sec, idx) {
      if (sec.classList.contains("cover")) {
        sec.setAttribute("data-rev-sheet", "cover");
        return { no: "cover", label: "Overview", title: "Unit Overview & Plan" };
      }
      var noEl = sec.querySelector(".sheet-head .no");
      var h2El = sec.querySelector(".sheet-head h2");
      var subEl = sec.querySelector(".sheet-head .sub");
      var no = noEl ? noEl.textContent.trim() : String(idx).padStart(2, "0");
      sec.setAttribute("data-rev-sheet", no);
      return {
        no: no,
        label: "Sheet " + no,
        title: h2El ? h2El.textContent.trim() : ("Sheet " + no),
        sub: subEl ? subEl.textContent.trim() : ""
      };
    });
  }

  function postToParent(payload) {
    if (!isEmbed || !window.parent || window.parent === window) return;
    try {
      window.parent.postMessage(payload, "*");
    } catch (e) {}
  }

  function measureContentHeight() {
    var visible = Array.prototype.slice.call(
      document.querySelectorAll("section.sheet:not(.rev-hidden-sheet):not(.rev-focus-miss)")
    );
    if (!visible.length) return 320;
    var last = visible[visible.length - 1];
    return Math.max(320, Math.ceil(last.getBoundingClientRect().bottom + (window.scrollY || 0) + 16));
  }

  function postHeight(force) {
    if (!isEmbed) return;
    var h = measureContentHeight();
    if (!force && Math.abs(h - lastPostedH) <= 1) return;
    lastPostedH = h;
    postToParent({ type: "rev-height", height: h });
  }

  function setSheetFilter(sheetNo) {
    var sheets = Array.prototype.slice.call(document.querySelectorAll("section.sheet"));
    sheets.forEach(function (sec) {
      var id = sec.getAttribute("data-rev-sheet");
      var show = !sheetNo || sheetNo === "all" || id === sheetNo;
      sec.classList.toggle("rev-hidden-sheet", !show);
    });
  }

  function setRecallMode(enabled) {
    document.body.classList.toggle("rev-recall-on", !!enabled);
    if (enabled) {
      var targets = document.querySelectorAll(RECALL_SEL);
      Array.prototype.forEach.call(targets, function (el) {
        if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
        if (!el.getAttribute("title")) el.setAttribute("title", "Tap to reveal or re-hide");
      });
    }
  }

  function setFocusMode(mode) {
    mode = mode || "all";
    var isActive = mode !== "all";
    document.body.classList.toggle("rev-focus-active", isActive);
    document.body.setAttribute("data-rev-focus", mode);

    var selectorMap = {
      traps: ".trap, .mnem",
      tables: "table",
      banks: ".bank",
      skeletons: ".skel"
    };
    var sel = selectorMap[mode];
    var mods = Array.prototype.slice.call(document.querySelectorAll(".mod"));
    mods.forEach(function (mod) {
      if (!isActive || !sel) {
        mod.classList.remove("rev-focus-hit", "rev-focus-miss");
        return;
      }
      var hasMatch = !!mod.querySelector(sel);
      mod.classList.toggle("rev-focus-hit", hasMatch);
      mod.classList.toggle("rev-focus-miss", !hasMatch);
    });

    var rows = Array.prototype.slice.call(document.querySelectorAll(".row"));
    rows.forEach(function (row) {
      if (!isActive) { row.classList.remove("rev-row-empty"); return; }
      var visibleMod = row.querySelector(".mod:not(.rev-focus-miss)");
      row.classList.toggle("rev-row-empty", !visibleMod);
    });

    var sheets = Array.prototype.slice.call(document.querySelectorAll("section.sheet"));
    sheets.forEach(function (sec) {
      if (sec.classList.contains("cover")) {
        sec.classList.toggle("rev-focus-miss", isActive);
      } else if (isActive) {
        var anyMod = sec.querySelector(".mod:not(.rev-focus-miss)");
        sec.classList.toggle("rev-focus-miss", !anyMod);
      } else {
        sec.classList.remove("rev-focus-miss");
      }
    });
  }

  function setZoom(scale) {
    var val = Math.max(0.8, Math.min(1.4, Number(scale) || 1));
    document.documentElement.style.setProperty("--rev-scale", String(val));
  }

  function collectSpeakText() {
    var visibleSheets = Array.prototype.slice.call(
      document.querySelectorAll("section.sheet:not(.rev-hidden-sheet):not(.rev-focus-miss)")
    );
    var parts = [];
    visibleSheets.forEach(function (sec) {
      var clone = sec.cloneNode(true);
      Array.prototype.forEach.call(clone.querySelectorAll("svg, .print-alt, .sheet-foot, .rev-focus-miss, .rev-row-empty"), function (el) {
        el.remove();
      });
      var txt = (clone.textContent || "").replace(/\s+/g, " ").trim();
      if (txt) parts.push(txt);
    });
    return parts.join(". ");
  }

  document.addEventListener("click", function (e) {
    if (!document.body.classList.contains("rev-recall-on")) return;
    var target = e.target.closest(RECALL_SEL);
    if (target) target.classList.toggle("rev-revealed");
  });

  document.addEventListener("keydown", function (e) {
    if (!document.body.classList.contains("rev-recall-on")) return;
    if (e.key === "Enter" || e.key === " ") {
      var target = e.target.closest(RECALL_SEL);
      if (target) {
        e.preventDefault();
        target.classList.toggle("rev-revealed");
      }
    }
  });

  window.addEventListener("message", function (e) {
    var d = e.data;
    if (!d || typeof d !== "object") return;
    if (d.type === "rev-theme") {
      document.documentElement.setAttribute("data-theme", d.theme === "dark" ? "dark" : "light");
    } else if (d.type === "rev-set-state") {
      if (d.theme) document.documentElement.setAttribute("data-theme", d.theme === "dark" ? "dark" : "light");
      if ("sheet" in d) setSheetFilter(d.sheet);
      if ("recall" in d) setRecallMode(d.recall);
      if ("focus" in d) setFocusMode(d.focus);
      if ("zoom" in d) setZoom(d.zoom);
      setTimeout(function () { postHeight(true); }, 40);
    } else if (d.type === "rev-reveal-all") {
      var targets = document.querySelectorAll(RECALL_SEL);
      Array.prototype.forEach.call(targets, function (el) {
        el.classList.toggle("rev-revealed", !!d.revealed);
      });
    } else if (d.type === "rev-print") {
      window.print();
    } else if (d.type === "rev-speak") {
      postToParent({ type: "rev-speak-text", text: collectSpeakText() });
    }
  });

  function init() {
    var meta = getSheetsMeta();
    var h = measureContentHeight();
    lastPostedH = h;
    postToParent({ type: "rev-ready", sheets: meta, height: h });

    if (typeof ResizeObserver !== "undefined" && document.body) {
      var ro = new ResizeObserver(function () { postHeight(false); });
      ro.observe(document.body);
    }
    window.addEventListener("resize", function () { postHeight(true); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
