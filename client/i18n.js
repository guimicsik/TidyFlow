/* ==========================================================================
   TidyFlow — Motor de Internacionalização (pt-BR / en-US)
   Lê client/i18n_strings.js (gerado a partir de i18n/TEXTOS.md).
   ========================================================================== */
(function (root) {
  var STORAGE_KEY = "tidyflow_lang";
  var EVENT_NAME = "com.tidyflow.langChanged";
  // Etapa 5: detecção automática (pt_* -> pt-BR, outros -> en-US) liberada.
  var lockedToPt = false;
  var memoryPref = null;

  function getLangFilePath(csInterface) {
    try {
      var req = (typeof window !== "undefined" && window.cep_node && window.cep_node.require)
        ? window.cep_node.require
        : (typeof require === "function" ? require : null);
      if (!req || !csInterface || typeof csInterface.getSystemPath !== "function") return null;
      var path = req("path");
      var fs = req("fs");
      var userData = csInterface.getSystemPath(SystemPath.USER_DATA);
      if (!userData) return null;
      var dir = path.join(userData, "TidyFlow");
      return { fs: fs, dir: dir, file: path.join(dir, "lang.txt") };
    } catch (e) {
      return null;
    }
  }

  function readPrefFromDisk(csInterface) {
    var io = getLangFilePath(csInterface);
    if (!io) return null;
    try {
      if (io.fs.existsSync(io.file)) {
        var val = String(io.fs.readFileSync(io.file, "utf8") || "").trim();
        if (val === "pt-BR" || val === "en-US" || val === "auto") return val;
      }
    } catch (e) { }
    return null;
  }

  function writePrefToDisk(pref, csInterface) {
    var io = getLangFilePath(csInterface);
    if (!io) return;
    try {
      if (!io.fs.existsSync(io.dir)) io.fs.mkdirSync(io.dir, { recursive: true });
      io.fs.writeFileSync(io.file, pref, "utf8");
    } catch (e) { }
  }

  function getStrings() {
    if (root.TidyFlowI18nStrings) return root.TidyFlowI18nStrings;
    if (typeof require === "function") {
      try { return require("./i18n_strings.js"); } catch (e) { }
    }
    return { "pt-BR": {}, "en-US": {} };
  }

  function detectHostLanguage(csInterface) {
    try {
      if (csInterface && typeof csInterface.getHostEnvironment === "function") {
        var env = csInterface.getHostEnvironment();
        var locale = env && env.appUILocale ? String(env.appUILocale) : "";
        if (locale) {
          return /^pt/i.test(locale) ? "pt-BR" : "en-US";
        }
      }
    } catch (e) { }
    return "pt-BR";
  }

  function getPreference(csInterface) {
    if (memoryPref === "pt-BR" || memoryPref === "en-US" || memoryPref === "auto") {
      return memoryPref;
    }
    var diskPref = readPrefFromDisk(csInterface);
    if (diskPref) {
      memoryPref = diskPref;
      return diskPref;
    }
    try {
      if (typeof localStorage !== "undefined") {
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "pt-BR" || saved === "en-US" || saved === "auto") return saved;
      }
    } catch (e) { }
    return "auto";
  }

  function getLanguage(csInterface) {
    if (lockedToPt) return "pt-BR";
    var pref = getPreference(csInterface);
    if (pref === "pt-BR" || pref === "en-US") return pref;
    return detectHostLanguage(csInterface);
  }

  function interpolate(template, vars) {
    if (!vars || typeof template !== "string") return template;
    return template.replace(/\{([a-zA-Z0-9_]+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match;
    });
  }

  function t(key, vars, csInterface) {
    var strings = getStrings();
    var lang = getLanguage(csInterface);
    var dict = strings[lang] || strings["pt-BR"] || {};
    var fallbackDict = strings["pt-BR"] || {};
    var raw = Object.prototype.hasOwnProperty.call(dict, key)
      ? dict[key]
      : (Object.prototype.hasOwnProperty.call(fallbackDict, key) ? fallbackDict[key] : key);
    return interpolate(raw, vars);
  }

  function setElementTextSafe(el, text) {
    if (!el) return;
    if (text.indexOf("<br>") !== -1) {
      // Quebra controlada apenas via <br> (escapa qualquer outro HTML por segurança)
      var parts = text.split("<br>");
      el.textContent = "";
      for (var i = 0; i < parts.length; i++) {
        if (i > 0) el.appendChild(document.createElement("br"));
        el.appendChild(document.createTextNode(parts[i]));
      }
      return;
    }
    el.textContent = text;
  }

  function applyToDOM(rootEl, csInterface) {
    if (typeof document === "undefined") return;
    var container = rootEl || document;
    var lang = getLanguage(csInterface);
    if (document.documentElement) {
      document.documentElement.lang = lang;
    }

    var textNodes = container.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute("data-i18n");
      if (key) setElementTextSafe(el, t(key, null, csInterface));
    }

    var titleNodes = container.querySelectorAll("[data-i18n-title]");
    for (var j = 0; j < titleNodes.length; j++) {
      var tEl = titleNodes[j];
      var tKey = tEl.getAttribute("data-i18n-title");
      if (tKey) tEl.setAttribute("title", t(tKey, null, csInterface));
    }

    var phNodes = container.querySelectorAll("[data-i18n-placeholder]");
    for (var k = 0; k < phNodes.length; k++) {
      var pEl = phNodes[k];
      var pKey = pEl.getAttribute("data-i18n-placeholder");
      if (pKey) pEl.setAttribute("placeholder", t(pKey, null, csInterface));
    }

    if (root.TidyFlowFitText && typeof root.TidyFlowFitText.refitAll === "function") {
      root.TidyFlowFitText.refitAll(lang);
    }
  }

  function setLanguage(pref, csInterface) {
    var normalized = (pref === "pt-BR" || pref === "en-US" || pref === "auto") ? pref : "auto";
    memoryPref = normalized;
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(STORAGE_KEY, normalized);
      }
    } catch (e) { }
    writePrefToDisk(normalized, csInterface);

    applyToDOM(typeof document !== "undefined" ? document : null, csInterface);

    try {
      if (csInterface && typeof CSEvent !== "undefined") {
        var evt = new CSEvent(EVENT_NAME, "APPLICATION");
        evt.data = JSON.stringify({ pref: normalized, lang: getLanguage(csInterface) });
        csInterface.dispatchEvent(evt);
      }
    } catch (eEvt) { }
  }

  function onLanguageChanged(csInterface, callback) {
    function handleChange() {
      applyToDOM(typeof document !== "undefined" ? document : null, csInterface);
      if (typeof callback === "function") callback(getLanguage(csInterface));
    }

    if (csInterface && typeof csInterface.addEventListener === "function") {
      csInterface.addEventListener(EVENT_NAME, function (evt) {
        try {
          var raw = evt && evt.data;
          if (typeof raw === "string" && raw.charAt(0) === "{") {
            var parsed = JSON.parse(raw);
            if (parsed && (parsed.pref === "pt-BR" || parsed.pref === "en-US" || parsed.pref === "auto")) {
              memoryPref = parsed.pref;
              if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, parsed.pref);
            }
          } else if (raw === "pt-BR" || raw === "en-US" || raw === "auto") {
            memoryPref = raw;
            if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, raw);
          }
        } catch (eParse) { }
        handleChange();
      });
    }

    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("storage", function (ev) {
        if (ev && ev.key === STORAGE_KEY) {
          memoryPref = (ev.newValue === "pt-BR" || ev.newValue === "en-US" || ev.newValue === "auto") ? ev.newValue : "auto";
          handleChange();
        }
      });
    }
  }

  function translateHostError(response, csInterface, fallbackKey) {
    if (response && response.errorCode) {
      var codeKey = "host." + response.errorCode;
      var translated = t(codeKey, response.errorVars || null, csInterface);
      if (translated && translated !== codeKey) return translated;
    }
    if (response && response.error) return String(response.error);
    return fallbackKey ? t(fallbackKey, null, csInterface) : "";
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    EVENT_NAME: EVENT_NAME,
    detectHostLanguage: detectHostLanguage,
    getPreference: getPreference,
    getLanguage: getLanguage,
    setLanguage: setLanguage,
    t: t,
    translateHostError: translateHostError,
    applyToDOM: applyToDOM,
    onLanguageChanged: onLanguageChanged,
    isLockedToPt: function () { return lockedToPt; },
    setLockedToPt: function (val) { lockedToPt = !!val; }
  };

  root.TidyFlowI18n = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : global);
