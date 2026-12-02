/* ==========================================================================
   TidyFlow — Testes de Internacionalização (i18n)
   Valida:
   - Parse de i18n/TEXTOS.md (sem chaves duplicadas, vazias ou vars divergentes)
   - client/i18n_strings.js sincronizado com i18n/TEXTOS.md
   - Português dos HTMLs marcado com data-i18n batendo com TEXTOS.md
   - Detecção de idioma do host (pt_* -> pt-BR, outros -> en-US)
   - Interpolação de variáveis e fallback
   ========================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var harnessLib = require("./lib/harness");
var builder = require("../build_i18n");

var REPO_ROOT = path.resolve(__dirname, "..", "..");
var h = harnessLib.createHarness("i18n (pt-BR / en-US)");
var test = h.test;
var assert = h.assert;

test("i18n/TEXTOS.md faz parse sem chaves duplicadas, vazias ou variáveis divergentes", function () {
  var md = fs.readFileSync(builder.SOURCE_MD, "utf8");
  var parsed = builder.parseMarkdown(md);
  assert.deepEq(parsed.duplicates, [], "chaves duplicadas em TEXTOS.md");
  assert.deepEq(parsed.errors, [], "erros de tradução em TEXTOS.md");
  assert.ok(Object.keys(parsed.entries).length > 0, "TEXTOS.md deve conter chaves");
});

test("client/i18n_strings.js está sincronizado com i18n/TEXTOS.md", function () {
  var expected = builder.build({ dryRun: true }).content.replace(/\r\n/g, "\n");
  var actual = fs.readFileSync(builder.OUTPUT_JS, "utf8").replace(/\r\n/g, "\n");
  assert.eq(actual, expected, "client/i18n_strings.js está desatualizado — rode `npm run i18n`");
});

test("português dos data-i18n nas 3 janelas bate com i18n/TEXTOS.md", function () {
  var strings = require("../../client/i18n_strings.js");
  var ptMap = strings["pt-BR"];
  var files = ["client/index.html", "client/collect.html", "client/tree_editor.html"];
  var totalChecked = 0;

  for (var f = 0; f < files.length; f++) {
    var html = fs.readFileSync(path.join(REPO_ROOT, files[f]), "utf8");

    var reText = /data-i18n="([^"]+)"[^>]*>([^<]*(?:<br\s*\/?>[^<]*)*)</g;
    var m;
    while ((m = reText.exec(html)) !== null) {
      var key = m[1];
      var htmlText = m[2].replace(/\s+/g, " ").trim();
      assert.ok(Object.prototype.hasOwnProperty.call(ptMap, key), files[f] + ": chave data-i18n inexistente: " + key);
      assert.eq(htmlText, ptMap[key], files[f] + ": português do HTML difere de TEXTOS.md na chave " + key);
      totalChecked++;
    }

    var reTitle = /data-i18n-title="([^"]+)"/g;
    while ((m = reTitle.exec(html)) !== null) {
      assert.ok(Object.prototype.hasOwnProperty.call(ptMap, m[1]), files[f] + ": chave data-i18n-title inexistente: " + m[1]);
    }

    var rePh = /data-i18n-placeholder="([^"]+)"/g;
    while ((m = rePh.exec(html)) !== null) {
      assert.ok(Object.prototype.hasOwnProperty.call(ptMap, m[1]), files[f] + ": chave data-i18n-placeholder inexistente: " + m[1]);
    }
  }
  assert.ok(totalChecked >= 45, "esperava validar pelo menos 45 chaves data-i18n nas 3 janelas");
});

test("CollectEngine.buildReportText e formatTimeRemaining respeitam tradutor en-US", function () {
  var i18n = require("../../client/i18n.js");
  var CollectEngine = require("../../client/CollectEngine.js");
  var prevLock = i18n.isLockedToPt();
  try {
    i18n.setLockedToPt(false);
    var csEn = { getHostEnvironment: function () { return { appUILocale: "en_US" }; } };
    var tEn = function (k, vars) { return i18n.t(k, vars, csEn); };

    assert.eq(CollectEngine.formatTimeRemaining(75, tEn), "1 min 15 s");
    var report = CollectEngine.buildReportText({
      projectPath: "C:\\proj\\test.aep",
      destPath: "D:\\dest",
      modeLabel: "All",
      collectedCount: 2,
      totalBytes: 2048
    }, tEn);
    assert.includes(report, "TIDYFLOW - PROJECT COLLECT REPORT");
    assert.includes(report, "1. GENERAL SUMMARY");
    assert.includes(report, "2 file(s)");
  } finally {
    i18n.setLockedToPt(prevLock);
  }
});

test("detectHostLanguage: pt_* -> pt-BR e qualquer outro locale -> en-US", function () {
  var i18n = require("../../client/i18n.js");
  var mockCs = function (locale) {
    return { getHostEnvironment: function () { return { appUILocale: locale }; } };
  };
  assert.eq(i18n.detectHostLanguage(mockCs("pt_BR")), "pt-BR");
  assert.eq(i18n.detectHostLanguage(mockCs("pt_PT")), "pt-BR");
  assert.eq(i18n.detectHostLanguage(mockCs("en_US")), "en-US");
  assert.eq(i18n.detectHostLanguage(mockCs("es_ES")), "en-US");
  assert.eq(i18n.detectHostLanguage(mockCs("ja_JP")), "en-US");
});

test("t(key, vars) traduz corretamente em pt-BR e en-US e interpola variáveis", function () {
  var i18n = require("../../client/i18n.js");
  var prevLock = i18n.isLockedToPt();
  try {
    i18n.setLockedToPt(false);
    var csPt = { getHostEnvironment: function () { return { appUILocale: "pt_BR" }; } };
    var csEn = { getHostEnvironment: function () { return { appUILocale: "en_US" }; } };

    assert.eq(i18n.t("main.organize", null, csPt), "Organizar Projeto");
    assert.eq(i18n.t("main.organize", null, csEn), "Organize Project");
    assert.eq(
      i18n.t("settings.update_installed", { version: "1.2.0", host: "After Effects" }, csEn),
      "v1.2.0 installed! Restart After Effects to apply."
    );
    assert.eq(i18n.t("chave.inexistente", null, csEn), "chave.inexistente");
  } finally {
    i18n.setLockedToPt(prevLock);
  }
});

test("translateHostError traduz errorCode + errorVars e faz fallback para error cru", function () {
  var i18n = require("../../client/i18n.js");
  var prevLock = i18n.isLockedToPt();
  try {
    i18n.setLockedToPt(false);
    var csEn = { getHostEnvironment: function () { return { appUILocale: "en_US" }; } };
    assert.eq(
      i18n.translateHostError({ errorCode: "NO_PROJECT", error: "Nenhum projeto aberto." }, csEn),
      "No open project."
    );
    assert.eq(
      i18n.translateHostError({
        errorCode: "HOST_ENGINE_UNAVAILABLE",
        errorVars: { host: "After Effects" },
        error: "Motor do After Effects indisponivel."
      }, csEn),
      "After Effects engine unavailable."
    );
    assert.eq(
      i18n.translateHostError({ error: "Erro inesperado" }, csEn),
      "Erro inesperado"
    );
  } finally {
    i18n.setLockedToPt(prevLock);
  }
});

module.exports = { results: h.results };
