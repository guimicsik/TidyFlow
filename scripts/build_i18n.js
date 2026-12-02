/* ==========================================================================
   TidyFlow — Gerador de client/i18n_strings.js a partir de i18n/TEXTOS.md
   Uso: npm run i18n   (ou require('./build_i18n') nos testes)
   ========================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var REPO_ROOT = path.resolve(__dirname, "..");
var SOURCE_MD = path.join(REPO_ROOT, "i18n", "TEXTOS.md");
var OUTPUT_JS = path.join(REPO_ROOT, "client", "i18n_strings.js");

function splitTableRow(line) {
  var trimmed = line.trim();
  if (trimmed.charAt(0) === "|") trimmed = trimmed.slice(1);
  if (trimmed.charAt(trimmed.length - 1) === "|") trimmed = trimmed.slice(0, -1);

  var cells = [];
  var current = "";
  for (var i = 0; i < trimmed.length; i++) {
    if (trimmed.charAt(i) === "\\" && trimmed.charAt(i + 1) === "|") {
      current += "|";
      i++;
    } else if (trimmed.charAt(i) === "|") {
      cells.push(current.trim());
      current = "";
    } else {
      current += trimmed.charAt(i);
    }
  }
  cells.push(current.trim());
  return cells;
}

function extractPlaceholders(str) {
  var matches = String(str || "").match(/\{[a-zA-Z0-9_]+\}/g) || [];
  var uniq = {};
  for (var i = 0; i < matches.length; i++) uniq[matches[i]] = true;
  return Object.keys(uniq).sort();
}

function parseMarkdown(mdText) {
  var lines = String(mdText || "").split(/\r?\n/);
  var entries = {};
  var duplicates = [];
  var errors = [];

  for (var i = 0; i < lines.length; i++) {
    var raw = lines[i].trim();
    if (!raw || raw.charAt(0) !== "|") continue;

    var cells = splitTableRow(raw);
    if (cells.length < 3) continue;

    // Ignora cabeçalho e separador | --- | --- | --- |
    var col0 = cells[0].replace(/^`|`$/g, "").trim();
    if (col0.toLowerCase() === "chave" || /^-+$/.test(col0.replace(/\s+/g, ""))) {
      continue;
    }

    var key = col0;
    var pt = cells[1];
    var en = cells[2];

    if (!key) continue;
    if (entries[key]) {
      duplicates.push(key);
      continue;
    }
    if (!pt || !en) {
      errors.push("Linha " + (i + 1) + " (" + key + "): tradução vazia em PT ou EN.");
      continue;
    }

    var ptVars = extractPlaceholders(pt);
    var enVars = extractPlaceholders(en);
    if (ptVars.join(",") !== enVars.join(",")) {
      errors.push(
        "Linha " + (i + 1) + " (" + key + "): variáveis diferentes entre PT [" +
        ptVars.join(", ") + "] e EN [" + enVars.join(", ") + "]."
      );
      continue;
    }

    entries[key] = { "pt-BR": pt, "en-US": en };
  }

  return { entries: entries, duplicates: duplicates, errors: errors };
}

function generateJsContent(entries) {
  var keys = Object.keys(entries);
  var ptMap = {};
  var enMap = {};
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    ptMap[k] = entries[k]["pt-BR"];
    enMap[k] = entries[k]["en-US"];
  }

  var payload = {
    "pt-BR": ptMap,
    "en-US": enMap
  };

  return (
    "// ARQUIVO GERADO AUTOMATICAMENTE por `npm run i18n` a partir de `i18n/TEXTOS.md`.\n" +
    "// Não edite este arquivo manualmente — edite `i18n/TEXTOS.md` e rode `npm run i18n`.\n" +
    "(function (root) {\n" +
    "  var strings = " + JSON.stringify(payload, null, 2) + ";\n" +
    "  root.TidyFlowI18nStrings = strings;\n" +
    "  if (typeof module !== \"undefined\" && module.exports) {\n" +
    "    module.exports = strings;\n" +
    "  }\n" +
    "})(typeof window !== \"undefined\" ? window : global);\n"
  );
}

function build(options) {
  var opts = options || {};
  var mdPath = opts.sourceMd || SOURCE_MD;
  var outPath = opts.outputJs || OUTPUT_JS;
  var mdText = fs.readFileSync(mdPath, "utf8");
  var parsed = parseMarkdown(mdText);

  if (parsed.duplicates.length > 0) {
    throw new Error("Chaves duplicadas em TEXTOS.md: " + parsed.duplicates.join(", "));
  }
  if (parsed.errors.length > 0) {
    throw new Error("Erros em TEXTOS.md:\n - " + parsed.errors.join("\n - "));
  }

  var content = generateJsContent(parsed.entries);
  if (!opts.dryRun) {
    fs.writeFileSync(outPath, content, "utf8");
  }
  return {
    count: Object.keys(parsed.entries).length,
    entries: parsed.entries,
    content: content
  };
}

if (require.main === module) {
  try {
    var res = build();
    console.log("i18n gerado com sucesso: " + res.count + " chaves em client/i18n_strings.js");
  } catch (err) {
    console.error("Erro ao gerar i18n:", err.message);
    process.exit(1);
  }
}

module.exports = {
  SOURCE_MD: SOURCE_MD,
  OUTPUT_JS: OUTPUT_JS,
  parseMarkdown: parseMarkdown,
  generateJsContent: generateJsContent,
  build: build
};
