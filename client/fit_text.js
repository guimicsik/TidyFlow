/* ==========================================================================
   TidyFlow — Ajuste Cirúrgico de Texto em Botões (client/fit_text.js)
   Só age em inglês (en-US). Em português remove qualquer ajuste inline.
   Compatível com CSXS 9 (usa window.resize, sem ResizeObserver).
   ========================================================================== */
(function (root) {
  var MIN_FONT_PX = 9;
  var MIN_RATIO = 0.75;
  var STEP_PX = 0.5;
  var resizeTimer = null;

  function clearElement(el) {
    el.style.fontSize = "";
    el.style.overflow = "";
    el.style.textOverflow = "";
    if (el.dataset && el.dataset.fitAddedTitle === "1") {
      el.removeAttribute("title");
      delete el.dataset.fitAddedTitle;
    }
  }

  function getBaseFontSize(el) {
    if (el.dataset && el.dataset.fitBaseSize) {
      return parseFloat(el.dataset.fitBaseSize);
    }
    el.style.fontSize = "";
    var computed = parseFloat(window.getComputedStyle(el).fontSize) || 12;
    if (el.dataset) el.dataset.fitBaseSize = String(computed);
    return computed;
  }

  function isOverflowing(el) {
    return el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1;
  }

  function fitSingle(el) {
    var base = getBaseFontSize(el);
    var minSize = Math.max(MIN_FONT_PX, base * MIN_RATIO);
    el.style.fontSize = base + "px";

    var size = base;
    while (size > minSize && isOverflowing(el)) {
      size = Math.max(minSize, Math.round((size - STEP_PX) * 10) / 10);
      el.style.fontSize = size + "px";
    }

    if (isOverflowing(el)) {
      el.style.overflow = "hidden";
      el.style.textOverflow = "ellipsis";
      if (!el.getAttribute("title")) {
        el.setAttribute("title", (el.textContent || "").trim());
        if (el.dataset) el.dataset.fitAddedTitle = "1";
      }
    }
    return size;
  }

  function refitAll(lang) {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    var activeLang = lang || (root.TidyFlowI18n ? root.TidyFlowI18n.getLanguage() : "pt-BR");
    var nodes = document.querySelectorAll("[data-fit-group], [data-fit-text]");
    if (!nodes.length) return;

    if (activeLang === "pt-BR") {
      for (var c = 0; c < nodes.length; c++) clearElement(nodes[c]);
      return;
    }

    var groups = {};
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      clearElement(el);
      var size = fitSingle(el);
      var groupName = el.getAttribute("data-fit-group");
      if (groupName) {
        if (!groups[groupName]) groups[groupName] = { els: [], min: size };
        groups[groupName].els.push(el);
        if (size < groups[groupName].min) groups[groupName].min = size;
      }
    }

    for (var g in groups) {
      if (!Object.prototype.hasOwnProperty.call(groups, g)) continue;
      var grp = groups[g];
      for (var j = 0; j < grp.els.length; j++) {
        grp.els[j].style.fontSize = grp.min + "px";
      }
    }
  }

  if (typeof window !== "undefined") {
    window.addEventListener("resize", function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { refitAll(); }, 80);
    });
    if (typeof document !== "undefined" && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { refitAll(); });
    }
  }

  var api = { refitAll: refitAll };
  root.TidyFlowFitText = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : global);
