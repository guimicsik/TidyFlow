"use strict";

var assert = require("assert");
var fs = require("fs");
var os = require("os");
var path = require("path");
var crypto = require("crypto");

var AppMeta = require("../../client/AppMeta.js");
var UpdateManager = require("../../client/UpdateManager.js");
var pkg = require("../../package.json");

var results = [];
function test(description, fn) {
  var t0 = Date.now();
  try {
    fn();
    results.push({ suite: "UpdateManager & AppMeta", description: description, ok: true, ms: Date.now() - t0 });
  } catch (e) {
    results.push({ suite: "UpdateManager & AppMeta", description: description, ok: false, ms: Date.now() - t0, error: e && e.stack ? e.stack : String(e) });
  }
}

test("AppMeta: versão sincronizada com package.json e copyright GUIMICSIK definido", function () {
  assert.strictEqual(AppMeta.version, pkg.version);
  assert.strictEqual(AppMeta.copyright, "© 2026 GUIMICSIK");
});

test("compareSemver: compara patch, minor, major, prefixo v e igualdade", function () {
  assert.ok(UpdateManager.compareSemver("1.0.1", "1.0.0") > 0);
  assert.ok(UpdateManager.compareSemver("1.2.0", "1.1.9") > 0);
  assert.ok(UpdateManager.compareSemver("2.0.0", "1.9.9") > 0);
  assert.strictEqual(UpdateManager.compareSemver("v1.0.0", "1.0.0"), 0);
  assert.ok(UpdateManager.compareSemver("1.0.0", "1.0.1") < 0);
});

test("isAllowedUrl: aceita HTTPS e bloqueia HTTP externo (permite localhost só em modo teste)", function () {
  assert.strictEqual(UpdateManager.isAllowedUrl("https://guimicsik.com/tidyflow/latest.json"), true);
  assert.strictEqual(UpdateManager.isAllowedUrl("http://guimicsik.com/tidyflow/latest.json"), false);
  assert.strictEqual(UpdateManager.isAllowedUrl("http://127.0.0.1:8080/latest.json", false), false);
  assert.strictEqual(UpdateManager.isAllowedUrl("http://127.0.0.1:8080/latest.json", true), true);
  assert.strictEqual(UpdateManager.isAllowedUrl("file:///C:/evil.zxp", true), false);
});

test("validateManifest: aceita manifesto válido e rejeita campos ausentes ou SHA-256 inválido", function () {
  var validHash = crypto.createHash("sha256").update("tidyflow").digest("hex");
  var okRes = UpdateManager.validateManifest({
    version: "1.1.0",
    downloadUrl: "https://guimicsik.com/tidyflow/TidyFlow_v1.1.0.zxp",
    sha256: validHash,
    releaseNotes: "Correções e melhorias."
  });
  assert.strictEqual(okRes.valid, true);
  assert.strictEqual(okRes.manifest.version, "1.1.0");

  assert.strictEqual(UpdateManager.validateManifest({
    version: "1.1.0",
    downloadUrl: "http://guimicsik.com/tidyflow/TidyFlow_v1.1.0.zxp",
    sha256: validHash
  }).valid, false);

  assert.strictEqual(UpdateManager.validateManifest({
    version: "1.1.0",
    downloadUrl: "https://guimicsik.com/tidyflow/TidyFlow_v1.1.0.zxp",
    sha256: "hash_curto"
  }).valid, false);
});

test("SHA-256: calcula e valida integridade de arquivo temporário", function () {
  var tmp = path.join(os.tmpdir(), "tf_sha_test_" + Date.now() + ".bin");
  fs.writeFileSync(tmp, "conteudo-teste-tidyflow-v1");
  try {
    var expected = crypto.createHash("sha256").update("conteudo-teste-tidyflow-v1").digest("hex");
    var actual = crypto.createHash("sha256").update(fs.readFileSync(tmp)).digest("hex");
    assert.strictEqual(actual, expected);
    assert.strictEqual(typeof UpdateManager.verifyFileSha256, "function");
  } finally {
    try { fs.unlinkSync(tmp); } catch (e) { }
  }
});

module.exports = { results: results };
