// Gerenciador de atualizações in-app (ZXP-first) — zero dependências externas.
// Usa módulos nativos do Node.js disponíveis no Adobe CEP (--enable-nodejs).
(function (root) {
  var COOLDOWN_MS = 12 * 60 * 60 * 1000;
  var STORAGE_KEY_LAST_CHECK = "tidyflow_update_last_check";
  var HTTP_TIMEOUT_MS = 8000;
  var MAX_REDIRECTS = 5;

  function getNodeRequire() {
    if (typeof window !== "undefined" && window.cep_node && typeof window.cep_node.require === "function") {
      return window.cep_node.require;
    }
    if (typeof require === "function") {
      return require;
    }
    return null;
  }

  function parseSemver(v) {
    var clean = String(v || "").trim().replace(/^v/i, "").split("-")[0];
    var parts = clean.split(".");
    return [
      parseInt(parts[0], 10) || 0,
      parseInt(parts[1], 10) || 0,
      parseInt(parts[2], 10) || 0
    ];
  }

  // Retorna > 0 se a > b, < 0 se a < b, 0 se iguais
  function compareSemver(a, b) {
    var pa = parseSemver(a);
    var pb = parseSemver(b);
    for (var i = 0; i < 3; i++) {
      if (pa[i] !== pb[i]) return pa[i] - pb[i];
    }
    return 0;
  }

  function isAllowedUrl(rawUrl, allowLocalHttp) {
    if (!rawUrl || typeof rawUrl !== "string") return false;
    var trimmed = rawUrl.trim();
    if (/^https:\/\//i.test(trimmed)) return true;
    if (allowLocalHttp && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(trimmed)) {
      return true;
    }
    return false;
  }

  function validateManifest(data, allowLocalHttp) {
    if (!data || typeof data !== "object") {
      return { valid: false, error: "Manifesto de atualização inválido." };
    }
    var version = typeof data.version === "string" ? data.version.trim() : "";
    var downloadUrl = typeof data.downloadUrl === "string" ? data.downloadUrl.trim() : "";
    var sha256 = typeof data.sha256 === "string" ? data.sha256.trim().toLowerCase() : "";
    if (!/^\d+\.\d+\.\d+/.test(version.replace(/^v/i, ""))) {
      return { valid: false, error: "Versão ausente ou inválida no manifesto." };
    }
    if (!isAllowedUrl(downloadUrl, allowLocalHttp)) {
      return { valid: false, error: "URL de download deve usar HTTPS." };
    }
    if (!/^[a-f0-9]{64}$/.test(sha256)) {
      return { valid: false, error: "Hash SHA-256 ausente ou inválido no manifesto." };
    }
    return {
      valid: true,
      manifest: {
        version: version.replace(/^v/i, ""),
        downloadUrl: downloadUrl,
        sha256: sha256,
        releaseNotes: typeof data.releaseNotes === "string" ? data.releaseNotes.trim() : "",
        releasedAt: typeof data.releasedAt === "string" ? data.releasedAt.trim() : ""
      }
    };
  }

  function computeFileSha256(filePath) {
    var req = getNodeRequire();
    var fs = req("fs");
    var crypto = req("crypto");
    return new Promise(function (resolve, reject) {
      var hash = crypto.createHash("sha256");
      var stream = fs.createReadStream(filePath);
      stream.on("data", function (chunk) { hash.update(chunk); });
      stream.on("end", function () { resolve(hash.digest("hex").toLowerCase()); });
      stream.on("error", reject);
    });
  }

  function verifyFileSha256(filePath, expectedHex) {
    return computeFileSha256(filePath).then(function (actual) {
      var expected = String(expectedHex || "").trim().toLowerCase();
      return { ok: actual === expected, actual: actual, expected: expected };
    });
  }

  function httpGetRaw(targetUrl, allowLocalHttp, redirectCount) {
    var req = getNodeRequire();
    if (!req) return Promise.reject(new Error("Runtime Node.js indisponível."));
    var count = redirectCount || 0;
    if (count > MAX_REDIRECTS) {
      return Promise.reject(new Error("Muitos redirecionamentos."));
    }
    if (!isAllowedUrl(targetUrl, allowLocalHttp)) {
      return Promise.reject(new Error("URL bloqueada (apenas HTTPS)."));
    }

    var urlMod = req("url");
    var parsed = urlMod.parse(targetUrl);
    var client = parsed.protocol === "http:" ? req("http") : req("https");

    return new Promise(function (resolve, reject) {
      var request = client.get(targetUrl, { timeout: HTTP_TIMEOUT_MS }, function (res) {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          var nextUrl = urlMod.resolve(targetUrl, res.headers.location);
          resolve(httpGetRaw(nextUrl, allowLocalHttp, count + 1));
          return;
        }
        if (res.statusCode !== 200) {
          res.resume();
          reject(new Error("Servidor respondeu HTTP " + res.statusCode));
          return;
        }
        resolve(res);
      });
      request.on("timeout", function () {
        request.destroy(new Error("Tempo esgotado ao conectar ao servidor de atualizações."));
      });
      request.on("error", reject);
    });
  }

  function fetchJson(targetUrl, allowLocalHttp) {
    return httpGetRaw(targetUrl, allowLocalHttp, 0).then(function (res) {
      return new Promise(function (resolve, reject) {
        var chunks = [];
        var total = 0;
        res.on("data", function (chunk) {
          total += chunk.length;
          if (total > 256 * 1024) {
            res.destroy();
            reject(new Error("Manifesto muito grande."));
            return;
          }
          chunks.push(chunk);
        });
        res.on("end", function () {
          try {
            var text = Buffer.concat(chunks).toString("utf8").replace(/^\uFEFF/, "");
            resolve(JSON.parse(text));
          } catch (e) {
            reject(new Error("Manifesto JSON malformado."));
          }
        });
        res.on("error", reject);
      });
    });
  }

  function downloadFile(targetUrl, destPath, onProgress, allowLocalHttp) {
    var req = getNodeRequire();
    var fs = req("fs");
    return httpGetRaw(targetUrl, allowLocalHttp, 0).then(function (res) {
      return new Promise(function (resolve, reject) {
        var totalBytes = parseInt(res.headers["content-length"], 10) || 0;
        var downloaded = 0;
        var out = fs.createWriteStream(destPath);
        res.on("data", function (chunk) {
          downloaded += chunk.length;
          if (typeof onProgress === "function") {
            var pct = totalBytes > 0 ? Math.min(100, Math.round((downloaded / totalBytes) * 100)) : -1;
            onProgress(pct, downloaded, totalBytes);
          }
        });
        res.pipe(out);
        out.on("finish", function () {
          out.close(function () { resolve(destPath); });
        });
        out.on("error", function (err) {
          try { fs.unlinkSync(destPath); } catch (e) { }
          reject(err);
        });
        res.on("error", function (err) {
          try { out.destroy(); fs.unlinkSync(destPath); } catch (e) { }
          reject(err);
        });
      });
    });
  }

  function isDirWritable(dirPath) {
    var req = getNodeRequire();
    var fs = req("fs");
    var path = req("path");
    try {
      var probe = path.join(dirPath, ".tf_write_probe_" + Date.now());
      fs.writeFileSync(probe, "1");
      fs.unlinkSync(probe);
      return true;
    } catch (e) {
      return false;
    }
  }

  function runCommand(cmd, args) {
    var req = getNodeRequire();
    var cp = req("child_process");
    return new Promise(function (resolve, reject) {
      cp.execFile(cmd, args, { windowsHide: true }, function (err, stdout, stderr) {
        if (err) {
          reject(new Error((stderr || stdout || err.message || "").trim()));
          return;
        }
        resolve(stdout || "");
      });
    });
  }

  function extractZipArchive(zipPath, destDir) {
    var req = getNodeRequire();
    var fs = req("fs");
    var path = req("path");
    fs.mkdirSync(destDir, { recursive: true });

    if (process.platform === "win32") {
      // Expand-Archive exige extensão .zip no PowerShell 5.1; copia temporária garante compatibilidade com .zxp
      var zipCopy = zipPath.replace(/\.zxp$/i, "") + ".zip";
      if (zipCopy !== zipPath) {
        fs.copyFileSync(zipPath, zipCopy);
      }
      var psCmd =
        "Expand-Archive -LiteralPath '" + zipCopy.replace(/'/g, "''") +
        "' -DestinationPath '" + destDir.replace(/'/g, "''") + "' -Force";
      return runCommand("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", psCmd])
        .then(function () {
          if (zipCopy !== zipPath) {
            try { fs.unlinkSync(zipCopy); } catch (e) { }
          }
          return destDir;
        }, function (err) {
          if (zipCopy !== zipPath) {
            try { fs.unlinkSync(zipCopy); } catch (e) { }
          }
          throw err;
        });
    }

    return runCommand("unzip", ["-oq", zipPath, "-d", destDir]).then(function () {
      return destDir;
    });
  }

  function copyDirRecursive(srcDir, dstDir) {
    var req = getNodeRequire();
    var fs = req("fs");
    var path = req("path");
    fs.mkdirSync(dstDir, { recursive: true });
    var entries = fs.readdirSync(srcDir, { withFileTypes: true });
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      var src = path.join(srcDir, entry.name);
      var dst = path.join(dstDir, entry.name);
      if (entry.isDirectory()) {
        copyDirRecursive(src, dst);
      } else {
        fs.copyFileSync(src, dst);
      }
    }
  }

  function installFromStagingDirect(stagingDir, extPath) {
    var req = getNodeRequire();
    var fs = req("fs");
    var path = req("path");
    if (!fs.existsSync(path.join(stagingDir, "CSXS", "manifest.xml"))) {
      return Promise.reject(new Error("Pacote inválido: CSXS/manifest.xml não encontrado."));
    }
    copyDirRecursive(stagingDir, extPath);
    return Promise.resolve({ installed: true, elevated: false });
  }

  function installFromStagingElevated(stagingDir, extPath) {
    var req = getNodeRequire();
    var fs = req("fs");
    var path = req("path");
    var os = req("os");

    if (!fs.existsSync(path.join(stagingDir, "CSXS", "manifest.xml"))) {
      return Promise.reject(new Error("Pacote inválido: CSXS/manifest.xml não encontrado."));
    }

    if (process.platform === "win32") {
      var scriptPath = path.join(os.tmpdir(), "tidyflow_apply_update_" + Date.now() + ".ps1");
      var psBody =
        "$ErrorActionPreference = 'Stop'\r\n" +
        "Copy-Item -Path '" + stagingDir.replace(/'/g, "''") + "\\*' -Destination '" +
        extPath.replace(/'/g, "''") + "' -Recurse -Force\r\n";
      fs.writeFileSync(scriptPath, psBody, "utf8");

      var launcher =
        "$p = Start-Process -FilePath 'powershell.exe' -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File','" +
        scriptPath.replace(/'/g, "''") + "' -Verb RunAs -Wait -PassThru; exit $p.ExitCode";

      return runCommand("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", launcher])
        .then(function () {
          try { fs.unlinkSync(scriptPath); } catch (e) { }
          return { installed: true, elevated: true };
        }, function (err) {
          try { fs.unlinkSync(scriptPath); } catch (e) { }
          throw err;
        });
    }

    if (process.platform === "darwin") {
      var shellCmd = "cp -Rf " + JSON.stringify(stagingDir + "/.") + " " + JSON.stringify(extPath);
      var appleScript = "do shell script " + JSON.stringify(shellCmd) + " with administrator privileges";
      return runCommand("osascript", ["-e", appleScript]).then(function () {
        return { installed: true, elevated: true };
      });
    }

    return Promise.reject(new Error("Pasta do plugin sem permissão de escrita."));
  }

  function checkForUpdates(options) {
    var opts = options || {};
    var meta = opts.meta || root.AppMeta || {};
    var manifestUrl = (opts.manifestUrl !== undefined ? opts.manifestUrl : meta.updateManifestUrl || "").trim();
    var currentVersion = opts.currentVersion || meta.version || "1.0.0";
    var allowLocalHttp = !!opts.allowLocalHttp;

    if (!manifestUrl) {
      return Promise.resolve({
        status: "unconfigured",
        currentVersion: currentVersion
      });
    }

    if (!opts.force && typeof localStorage !== "undefined") {
      try {
        var lastCheck = parseInt(localStorage.getItem(STORAGE_KEY_LAST_CHECK), 10) || 0;
        if (Date.now() - lastCheck < COOLDOWN_MS) {
          return Promise.resolve({
            status: "skipped_cooldown",
            currentVersion: currentVersion
          });
        }
      } catch (e) { }
    }

    return fetchJson(manifestUrl, allowLocalHttp)
      .then(function (raw) {
        if (typeof localStorage !== "undefined") {
          try { localStorage.setItem(STORAGE_KEY_LAST_CHECK, String(Date.now())); } catch (e) { }
        }
        var checked = validateManifest(raw, allowLocalHttp);
        if (!checked.valid) {
          return { status: "error", currentVersion: currentVersion, error: checked.error };
        }
        var remote = checked.manifest;
        var hasUpdate = compareSemver(remote.version, currentVersion) > 0;
        return {
          status: hasUpdate ? "update_available" : "up_to_date",
          currentVersion: currentVersion,
          manifest: remote
        };
      })
      .catch(function (err) {
        return {
          status: "error",
          currentVersion: currentVersion,
          error: (err && err.message) || "Não foi possível verificar atualizações."
        };
      });
  }

  function downloadAndInstall(manifest, extPath, options) {
    var req = getNodeRequire();
    if (!req) {
      return Promise.reject(new Error("Instalação automática indisponível fora do Adobe CEP."));
    }
    var opts = options || {};
    var onProgress = opts.onProgress;
    var allowLocalHttp = !!opts.allowLocalHttp;
    var fs = req("fs");
    var path = req("path");
    var os = req("os");

    var checked = validateManifest(manifest, allowLocalHttp);
    if (!checked.valid) {
      return Promise.reject(new Error(checked.error));
    }
    var m = checked.manifest;
    var workDir = path.join(os.tmpdir(), "tidyflow-update-" + Date.now());
    var zxpPath = path.join(workDir, "TidyFlow_v" + m.version + ".zxp");
    var stagingDir = path.join(workDir, "staging");

    fs.mkdirSync(workDir, { recursive: true });

    function cleanup(keepZxp) {
      try { fs.rmSync(stagingDir, { recursive: true, force: true }); } catch (e) { }
      if (!keepZxp) {
        try { fs.rmSync(workDir, { recursive: true, force: true }); } catch (e) { }
      }
    }

    if (typeof onProgress === "function") onProgress("downloading", 0);

    return downloadFile(m.downloadUrl, zxpPath, function (pct) {
      if (typeof onProgress === "function") onProgress("downloading", pct);
    }, allowLocalHttp)
      .then(function () {
        if (typeof onProgress === "function") onProgress("verifying", 100);
        return verifyFileSha256(zxpPath, m.sha256);
      })
      .then(function (hashResult) {
        if (!hashResult.ok) {
          cleanup(false);
          throw new Error("Falha de integridade (SHA-256 incompatível). Atualização cancelada.");
        }
        if (typeof onProgress === "function") onProgress("extracting", 100);
        return extractZipArchive(zxpPath, stagingDir);
      })
      .then(function () {
        if (typeof onProgress === "function") onProgress("installing", 100);
        if (isDirWritable(extPath)) {
          return installFromStagingDirect(stagingDir, extPath);
        }
        return installFromStagingElevated(stagingDir, extPath);
      })
      .then(function (res) {
        cleanup(false);
        return {
          success: true,
          version: m.version,
          elevated: !!res.elevated
        };
      })
      .catch(function (err) {
        var hasZxp = fs.existsSync(zxpPath);
        cleanup(hasZxp);
        var wrapped = new Error((err && err.message) || "Erro ao instalar atualização.");
        if (hasZxp) {
          wrapped.fallbackPath = zxpPath;
        }
        throw wrapped;
      });
  }

  var api = {
    compareSemver: compareSemver,
    isAllowedUrl: isAllowedUrl,
    validateManifest: validateManifest,
    verifyFileSha256: verifyFileSha256,
    extractZipArchive: extractZipArchive,
    checkForUpdates: checkForUpdates,
    downloadAndInstall: downloadAndInstall
  };

  root.UpdateManager = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : global);
