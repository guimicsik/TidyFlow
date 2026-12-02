(function () {
  var csInterface = new CSInterface();
  var presetManager = new PresetManager(csInterface);
  var isPPro = presetManager.isPremierePro();
  var hostAppName = presetManager.getHostDisplayName();
  var i18n = window.TidyFlowI18n || null;
  function t(key, vars) {
    return i18n ? i18n.t(key, vars, csInterface) : key;
  }
  function getCompWords() {
    return {
      plural: t(isPPro ? "main.comp_word_plural_ppro" : "main.comp_word_plural_ae"),
      lowerPlural: t(isPPro ? "main.comp_word_lower_plural_ppro" : "main.comp_word_lower_plural_ae"),
      singular: t(isPPro ? "main.comp_word_singular_ppro" : "main.comp_word_singular_ae")
    };
  }

  // Chaves de storage centralizadas no PresetManager (fallback local por segurança)
  var KEYS = (typeof PresetManager !== "undefined" && PresetManager.STORAGE_KEYS) || {
    rollbackSnapshot: "ae_organizer_rollback_snapshot",
    saveProject: "ae_organizer_save_project",
    deleteEmpty: "ae_organizer_delete_empty"
  };

  var noticeText = document.getElementById("noticeText");
  var presetSelect = document.getElementById("presetSelect");
  var btnOpenPresetBuilder = document.getElementById("btnOpenPresetBuilder");
  var btnOrganize = document.getElementById("btnOrganize");
  var btnCreateStructure = document.getElementById("btnCreateStructure");
  var btnMediaOnly = document.getElementById("btnMediaOnly");
  var chkSaveProject = document.getElementById("chkSaveProject");
  var chkDeleteEmptyFolders = document.getElementById("chkDeleteEmptyFolders");
  var btnCheckUnused = document.getElementById("btnCheckUnused");
  var btnRollback = document.getElementById("btnRollback");
  var rollbackModalBackdrop = document.getElementById("rollbackModalBackdrop");
  var btnRollbackSaveAndContinue = document.getElementById("btnRollbackSaveAndContinue");
  var btnRollbackContinueWithoutSave = document.getElementById("btnRollbackContinueWithoutSave");
  var btnRollbackCancel = document.getElementById("btnRollbackCancel");
  var statusMsg = document.getElementById("statusMsg");

  function applyPanelHostTexts() {
    if (isPPro) {
      document.title = "TidyFlow — Premiere Pro";
      if (noticeText) {
        noticeText.setAttribute("data-i18n", "main.notice_ppro");
        noticeText.textContent = t("main.notice_ppro");
      }
    }
  }
  applyPanelHostTexts();
  if (i18n) {
    i18n.applyToDOM(document, csInterface);
    i18n.onLanguageChanged(csInterface, function () {
      applyPanelHostTexts();
      if (settingsLangSelect && settingsLangSelect.__neoSelect) {
        settingsLangSelect.__neoSelect.update();
      }
      if (pendingUpdateManifest) {
        if (btnUpdateBadge) {
          btnUpdateBadge.textContent = t("settings.update_badge_new", { version: pendingUpdateManifest.version });
        }
        if (aboutUpdateStatus) {
          aboutUpdateStatus.textContent = t("settings.update_available", { version: pendingUpdateManifest.version });
        }
      } else if (!appMeta.updateManifestUrl && aboutUpdateStatus) {
        aboutUpdateStatus.textContent = t("settings.update_unconfigured");
      }
    });
  }

  var activePreset = presetManager.getActivePreset();

  function loadOrReloadHostScripts(callback) {
    if (window.TidyFlowShared) {
      window.TidyFlowShared.loadOrReloadHostScripts(csInterface, callback);
      return;
    }
    if (typeof callback === "function") callback();
  }

  function setStatus(text, type) {
    statusMsg.textContent = text || "";
    statusMsg.className = type || "";
    // Todo erro exibido no painel tambem vai para o OrgLog (diagnostico em campo)
    if (type === "error") {
      try {
        if (window.OrgLog) OrgLog.error("panel", text || "");
      } catch (eLog) { }
    }
  }

  function setBusy(isBusy) {
    btnOrganize.disabled = isBusy;
    if (btnCreateStructure) btnCreateStructure.disabled = isBusy;
    btnMediaOnly.disabled = isBusy;
    if (btnOpenCollect) btnOpenCollect.disabled = isBusy;
    if (presetSelect) {
      presetSelect.disabled = isBusy;
      if (presetSelect.__neoSelect) {
        presetSelect.__neoSelect.update();
      }
    }
    if (btnOpenPresetBuilder) btnOpenPresetBuilder.disabled = isBusy;
    if (chkSaveProject) chkSaveProject.disabled = isBusy;
    if (chkDeleteEmptyFolders) chkDeleteEmptyFolders.disabled = isBusy;
    if (btnCheckUnused) btnCheckUnused.disabled = isBusy;
    if (btnRollback) btnRollback.disabled = isBusy;
  }

  function syncRollbackSnapshotToLocalStorage() {
    try {
      csInterface.evalScript("$.global.getRollbackSnapshotJson()", function (snapJson) {
        if (snapJson && snapJson !== "EvalScript error." && snapJson !== "undefined") {
          try {
            localStorage.setItem(KEYS.rollbackSnapshot, snapJson);
          } catch (eLs) {
            // Cota estourada: o snapshot continua vivo no host, mas o painel perde a
            // copia de seguranca entre sessoes. Registrar para diagnostico.
            try {
              if (window.OrgLog) {
                OrgLog.warn("panel", "Falha ao salvar snapshot de rollback no localStorage", eLs);
              }
            } catch (eLog) { }
          }
        }
      });
    } catch (e) { }
  }

  function setupNeoSelect(selectEl) {
    if (window.TidyFlowShared) {
      window.TidyFlowShared.setupNeoSelect(selectEl, "main-preset");
    }
  }

  // Reduzir o projeto remove itens (acao destrutiva). Sempre que estiver ativo, o
  // salvamento previo do projeto é obrigatório: sem isso o usuario nao teria como
  // voltar atras. Os toggles vem de chaves independentes no localStorage, entao o
  // par invalido (reduzir=on, salvar=off) pode reaparecer a cada carga.
  function syncPresetsAndToggles() {
    var list = presetManager.listPresets();
    var currentName = presetManager.getActivePresetName();
    activePreset = presetManager.loadPreset(currentName);

    if (presetSelect) {
      presetSelect.innerHTML = "";
      for (var i = 0; i < list.length; i++) {
        var opt = document.createElement("option");
        opt.value = list[i].presetName;
        opt.textContent = list[i].isBuiltIn ? "[Default]" : list[i].presetName;
        if (list[i].presetName === activePreset.presetName) {
          opt.selected = true;
        }
        presetSelect.appendChild(opt);
      }
      setupNeoSelect(presetSelect);
    }

    var s = activePreset.settings || {};
    if (chkDeleteEmptyFolders) {
      chkDeleteEmptyFolders.checked = (s.deleteEmptyFolders !== false);
    }

    try {
      var savedSave = localStorage.getItem(KEYS.saveProject);
      if (chkSaveProject) {
        chkSaveProject.checked = savedSave !== null ? (savedSave === "true") : (s.saveProjectBefore !== false);
      }
    } catch (e) { }
  }

  function persistTogglesToActivePreset() {
    if (!activePreset) return;
    if (!activePreset.settings) activePreset.settings = {};

    if (chkSaveProject) {
      activePreset.settings.saveProjectBefore = chkSaveProject.checked;
      try {
        localStorage.setItem(KEYS.saveProject, chkSaveProject.checked ? "true" : "false");
      } catch (e) { }
    }
    if (chkDeleteEmptyFolders) {
      activePreset.settings.deleteEmptyFolders = chkDeleteEmptyFolders.checked;
      try {
        localStorage.setItem(KEYS.deleteEmpty, chkDeleteEmptyFolders.checked ? "true" : "false");
      } catch (e) { }
    }

    presetManager.savePreset(activePreset);
    // A árvore do Default é protegida: se o salvamento descartou estrutura,
    // avisa no rodapé em vez de deixar o usuário achar que foi gravado.
    if (typeof presetManager.consumeSaveWarning === "function") {
      var saveWarning = presetManager.consumeSaveWarning();
      if (saveWarning) setStatus(saveWarning, "warning");
    }
    // savePreset() ja dispara notifyPresetsUpdated (invalida cache e avisa o editor);
    // chamar de novo aqui duplicava o evento com.tidyflow.presetsUpdated.
  }

  if (presetSelect) {
    presetSelect.addEventListener("change", function () {
      var chosenName = presetSelect.value;
      presetManager.setActivePresetName(chosenName);
      syncPresetsAndToggles();
      setStatus(t("main.status_preset_active", { name: chosenName }), "");
    });
  }

  if (chkSaveProject) {
    chkSaveProject.addEventListener("change", function () {
      persistTogglesToActivePreset();
    });
  }
  if (chkDeleteEmptyFolders) {
    chkDeleteEmptyFolders.addEventListener("change", persistTogglesToActivePreset);
  }

  // Abrir o Preset Builder SEMPRE em uma Janela Separada Flutuante
  var floatingEditorWin = null;

  if (btnOpenPresetBuilder) {
    btnOpenPresetBuilder.addEventListener("click", function () {
      try {
        if (window.__adobe_cep__) {
          csInterface.requestOpenExtension("com.tidyflow.editor", "");
          return;
        }
      } catch (e1) { }

      try {
        if (floatingEditorWin && !floatingEditorWin.closed) {
          floatingEditorWin.focus();
          return;
        }
      } catch (eFocus) { }

      var winFeatures = "width=740,height=640,resizable=yes,scrollbars=yes,status=no,toolbar=no,menubar=no,location=no";
      try {
        floatingEditorWin = window.open("tree_editor.html", "AEOrganizerPresetBuilder", winFeatures);
        if (floatingEditorWin) {
          floatingEditorWin.focus();
          return;
        }
      } catch (e2) { }

      try {
        var extPath = csInterface.getSystemPath(SystemPath.EXTENSION);
        if (extPath) {
          var absUrl = "file:///" + (extPath + "/client/tree_editor.html").replace(/\\/g, "/");
          floatingEditorWin = window.open(absUrl, "AEOrganizerPresetBuilder", winFeatures);
          if (floatingEditorWin) {
            floatingEditorWin.focus();
          }
        }
      } catch (e3) { }
    });
  }

  // Collect Files: abre a janela com.tidyflow.collect (COLLECT_FILES_SPEC.md §2)
  var btnOpenCollect = document.getElementById("btnOpenCollect");
  var floatingCollectWin = null;

  function saveMainPanelRect() {
    try {
      var req = (window.cep_node && window.cep_node.require) ? window.cep_node.require
        : (typeof require === "function" ? require : null);
      if (!req) return;
      var fs = req("fs");
      var p = req("path");
      var extPath = csInterface.getSystemPath(SystemPath.EXTENSION);
      if (!extPath) return;
      var cleanExt = extPath.replace(/^file:\/\/\/?/i, "").replace(/^[\\\/]([a-zA-Z]:)/, "$1").replace(/\//g, "\\");
      var rectFile = p.join(cleanExt, "scripts", "main_panel_rect.json");
      var data = {
        screenX: window.screenX || window.screenLeft || 0,
        screenY: window.screenY || window.screenTop || 0,
        innerW: window.innerWidth || document.documentElement.clientWidth || 0,
        innerH: window.innerHeight || document.documentElement.clientHeight || 0,
        outerW: window.outerWidth || 0,
        outerH: window.outerHeight || 0,
        ts: Date.now()
      };
      fs.writeFileSync(rectFile, JSON.stringify(data), "utf8");
    } catch (eRect) { }
  }

  function triggerCollectWindowResize(width, height) {
    // TESTE: resize_window.ps1 desligado (suspeita de crash do CEP ao fechar a janela)
    return;
    saveMainPanelRect();
    try {
      var req = (window.cep_node && window.cep_node.require) ? window.cep_node.require
        : (typeof require === "function" ? require : null);
      if (!req) return;
      var cp = req("child_process");
      var p = req("path");
      var extPath = csInterface.getSystemPath(SystemPath.EXTENSION);
      if (!extPath) return;
      var cleanExt = extPath.replace(/^file:\/\/\/?/i, "").replace(/^[\\\/]([a-zA-Z]:)/, "$1").replace(/\//g, "\\");
      var psScript = p.join(cleanExt, "scripts", "resize_window.ps1");
      var w = width || 600;
      var h = height || 750;
      var cmd = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File "' + psScript + '" -Width ' + w + ' -Height ' + h;
      setTimeout(function () {
        try { cp.exec(cmd, { timeout: 4000 }); } catch (eExec) { }
      }, 60);
    } catch (e) { }
  }

  if (btnOpenCollect) {
    btnOpenCollect.addEventListener("click", function () {
      try {
        if (floatingCollectWin && !floatingCollectWin.closed) {
          floatingCollectWin.focus();
          return;
        }
      } catch (eFocus) { }

      var width = 600;
      var height = 750;
      var left = Math.max(0, Math.round((window.screen.width - width) / 2));
      var top = Math.max(0, Math.round((window.screen.height - height) / 2));
      var winFeatures = "width=" + width + ",height=" + height + ",left=" + left + ",top=" + top + ",resizable=no,scrollbars=no,status=no,toolbar=no,menubar=no,location=no";
      try {
        floatingCollectWin = window.open("collect.html", "TidyFlowCollect", winFeatures);
        if (floatingCollectWin) {
          floatingCollectWin.focus();
          return;
        }
      } catch (eOpen) { }

      try {
        if (window.__adobe_cep__) {
          csInterface.requestOpenExtension("com.tidyflow.collect", "");
          try {
            var openEvt = new CSEvent("com.tidyflow.collect.open", "APPLICATION");
            openEvt.data = "reload";
            csInterface.dispatchEvent(openEvt);
          } catch (eDispatch) { }
          triggerCollectWindowResize(600, 750);
          setTimeout(function () { triggerCollectWindowResize(600, 750); }, 350);
          setTimeout(function () { triggerCollectWindowResize(600, 750); }, 800);
        }
      } catch (e1) { }
    });
  }

  window.onPresetBuilderUpdated = function (name) {
    if (typeof name === "string" && name) {
      presetManager.setActivePresetNameSilent(name);
    }
    // O editor pode ter salvo/excluído presets: descarta o cache antes de re-sincronizar
    presetManager.invalidatePresetCache();
    syncPresetsAndToggles();
  };

  try {
    csInterface.addEventListener("com.tidyflow.presetsUpdated", function (evt) {
      try {
        var d = evt && evt.data ? (typeof evt.data === "string" ? JSON.parse(evt.data) : evt.data) : null;
        if (d && d.activePreset) {
          presetManager.setActivePresetNameSilent(d.activePreset);
        }
      } catch (eEvt) { }
      presetManager.invalidatePresetCache();
      syncPresetsAndToggles();
    });
  } catch (e) { }

  window.addEventListener("focus", function () {
    syncPresetsAndToggles();
  });

  // Alguma pasta do preset declara o tipo "Audios"? (Premiere Pro)
  function presetHasAudioNode(preset) {
    var found = false;
    (function walk(nodes) {
      for (var i = 0; i < (nodes || []).length; i++) {
        var node = nodes[i];
        if (!node) continue;
        var types = (node.rules && node.rules.types) || [];
        for (var t = 0; t < types.length; t++) {
          if (types[t] === "Audios") {
            found = true;
            return;
          }
        }
        if (node.children && node.children.length) {
          walk(node.children);
          if (found) return;
        }
      }
    })(preset && preset.tree);
    return found;
  }

  // Resumo da triagem de audio (MANIFESTO 2.3): o que antes era silencioso
  // (ESP desligado, item sem pasta correspondente, bins vazias remanescentes)
  // passa a aparecer no status do painel.
  function buildAudioSummary(response) {
    var info = { text: "", warn: false };
    if (!isPPro || !response) return info;

    var total = response.audioTotal || 0;
    var noMatch = response.audioNoMatch || 0;
    var roles = response.audioRoles || {};
    var roleParts = [];
    var order = ["Dialogue", "Music", "SFX", "Ambience", "Others"];
    for (var i = 0; i < order.length; i++) {
      var qty = roles[order[i]] || 0;
      if (qty > 0) roleParts.push(order[i] + " " + qty);
    }

    if (response.audioSeparate === false && total > 0 && presetHasAudioNode(activePreset)) {
      info.warn = true;
      info.text = t("main.audio_esp_disabled", { total: total });
    } else if (total > 0) {
      info.text = t("main.audio_summary", {
        total: total,
        roles: roleParts.length ? (" (" + roleParts.join(", ") + ")") : ""
      });
      if (noMatch > 0) {
        info.warn = true;
        info.text += " " + t("main.audio_no_match", { count: noMatch });
      }
    }

    var leftovers = response.emptyLeftovers || [];
    if (leftovers.length > 0) {
      info.warn = true;
      var listStr = leftovers.slice(0, 3).join(", ") + (leftovers.length > 3 ? "…" : "");
      info.text += (info.text ? " — " : "") + t("main.audio_leftovers", { count: leftovers.length, list: listStr });
    }

    return info;
  }

  function runOrganizer(mainCompArg, progressMessage, overrideSave) {
    setBusy(true);
    setStatus(progressMessage, "");

    activePreset = presetManager.getActivePreset();
    if (!activePreset.settings) activePreset.settings = {};
    activePreset.settings.usePrefixNumbering = activePreset.settings.usePrefixNumbering !== false;
    activePreset.settings.reduceProject = false;
    if (typeof overrideSave === "boolean") {
      activePreset.settings.saveProjectBefore = overrideSave;
    } else {
      activePreset.settings.saveProjectBefore = chkSaveProject ? chkSaveProject.checked : true;
    }
    activePreset.settings.deleteEmptyFolders = chkDeleteEmptyFolders ? chkDeleteEmptyFolders.checked : true;

    loadOrReloadHostScripts(function () {
      csInterface.evalScript(
        "$.global.organizeWithPreset(" +
        mainCompArg +
        ", " +
        JSON.stringify(JSON.stringify(activePreset)) +
        ")",
        function (result) {
          setBusy(false);

          if (!result || result === "EvalScript error.") {
            setStatus(t("main.err_exec_script", { host: hostAppName }), "error");
            return;
          }

          try {
            var response = JSON.parse(result);
            var words = getCompWords();
            if (response && response.success) {
              var movedComps = response.movedComps || 0;
              var movedFootages = response.movedFootages || 0;
              var cleanedFolders = response.cleanedFolders || 0;
              var reducedCount = response.reducedCount || 0;
              var projectSaved = response.projectSaved;

              var summaryParts = [
                words.plural + ": " + movedComps,
                t("main.summary_media", { count: movedFootages })
              ];
              if (reducedCount > 0) {
                summaryParts.push(t("main.summary_reduced", { count: reducedCount }));
              }
              if (cleanedFolders > 0) {
                summaryParts.push(t("main.summary_cleaned", { count: cleanedFolders }));
              }
              if (projectSaved) {
                summaryParts.push(t("main.summary_saved"));
              }

              var audioInfo = buildAudioSummary(response);
              if (audioInfo.text) {
                summaryParts.push(audioInfo.text);
                try {
                  if (window.OrgLog) {
                    OrgLog.info("panel.audio", audioInfo.text);
                    if (response.audioSamples && response.audioSamples.length) {
                      OrgLog.debug("panel.audio.samples", JSON.stringify(response.audioSamples));
                    }
                    if (response.debugTrace) {
                      OrgLog.debug("panel.audio.trace", response.debugTrace);
                    }
                  }
                } catch (eLogAudio) { }
              }

              setStatus(
                t("main.status_organized", { summary: summaryParts.join(", ") }),
                audioInfo.warn ? "warning" : "success"
              );
              syncRollbackSnapshotToLocalStorage();
            } else {
              var errCode = response && response.errorCode;
              var errRaw = (response && response.error) || "";
              // Mesmo em falha o host pode ja ter mutado o projeto: manter a copia do
              // snapshot atualizada para o botao Restaurar continuar funcionando.
              syncRollbackSnapshotToLocalStorage();
              if (errCode === "NO_SELECTION" || errRaw.indexOf("Nenhuma composi") !== -1 || errRaw.indexOf("Nenhuma sequ") !== -1) {
                setStatus(t("main.warn_no_selection", { comp: words.singular }), "warning");
              } else {
                var errMsg = i18n ? i18n.translateHostError(response, csInterface, "main.err_unknown") : (errRaw || t("main.err_unknown"));
                setStatus(t("main.err_prefix", { error: errMsg }), "error");
              }
            }
          } catch (e) {
            setStatus(t("main.err_invalid_response", { host: hostAppName }), "error");
          }
        }
      );
    });
  }

  btnOrganize.addEventListener("click", function () {
    runOrganizer('"selection"', t("main.status_organizing"));
  });

  if (btnCreateStructure) {
    btnCreateStructure.addEventListener("click", function () {
      setBusy(true);
      setStatus(t("main.status_creating_structure"), "");

      activePreset = presetManager.getActivePreset();
      if (!activePreset.settings) activePreset.settings = {};
      activePreset.settings.usePrefixNumbering = activePreset.settings.usePrefixNumbering !== false;

      loadOrReloadHostScripts(function () {
        csInterface.evalScript(
          "$.global.createPresetFolderStructure(" +
          JSON.stringify(JSON.stringify(activePreset)) +
          ")",
          function (result) {
            setBusy(false);

            if (!result || result === "EvalScript error.") {
              setStatus(t("main.err_exec_script", { host: hostAppName }), "error");
              return;
            }

            try {
              var response = JSON.parse(result);
              if (response && response.success) {
                var created = response.createdCount || 0;
                var existing = response.existingCount || 0;

                if (created > 0 && existing > 0) {
                  setStatus(
                    t("main.structure_created_and_existing", { created: created, existing: existing }),
                    "success"
                  );
                } else if (created > 0) {
                  setStatus(
                    t("main.structure_created", { created: created }),
                    "success"
                  );
                } else {
                  setStatus(
                    t("main.structure_exists", { existing: existing }),
                    "success"
                  );
                }
                syncRollbackSnapshotToLocalStorage();
              } else {
                var errMsg = i18n ? i18n.translateHostError(response, csInterface, "main.err_unknown") : ((response && response.error) || t("main.err_unknown"));
                setStatus(t("main.err_prefix", { error: errMsg }), "error");
              }
            } catch (e) {
              setStatus(t("main.err_invalid_response", { host: hostAppName }), "error");
            }
          }
        );
      });
    });
  }

  btnMediaOnly.addEventListener("click", function () {
    runOrganizer('"media_only"', t("main.status_organizing_media"));
  });

  if (btnCheckUnused) {
    btnCheckUnused.addEventListener("click", function () {
      var words = getCompWords();
      setBusy(true);
      setStatus(t("main.status_checking_unused", { comps: words.lowerPlural }), "");

      activePreset = presetManager.getActivePreset();
      if (!activePreset.settings) activePreset.settings = {};

      loadOrReloadHostScripts(function () {
        csInterface.evalScript(
          "$.global.checkUnusedComps(" +
          JSON.stringify(JSON.stringify(activePreset)) +
          ")",
          function (result) {
            setBusy(false);

            if (!result || result === "EvalScript error.") {
              setStatus(t("main.err_exec_check", { host: hostAppName }), "error");
              return;
            }

            try {
              var response = JSON.parse(result);
              if (response && response.success) {
                var moved = response.movedCount || 0;
                var empty = response.emptyCount || 0;
                var unusedMedia = response.unusedMediaCount || 0;
                var unusedComps = Math.max(0, moved - empty - unusedMedia);

                if (moved === 0) {
                  setStatus(t("main.unused_none", { comp: words.singular }), "success");
                } else {
                  var parts = [];
                  if (unusedComps > 0) parts.push(t("main.unused_part_comps", { comps: words.lowerPlural, count: unusedComps }));
                  if (empty > 0) parts.push(t("main.unused_part_empty", { count: empty }));
                  if (unusedMedia > 0) parts.push(t("main.unused_part_media", { count: unusedMedia }));
                  setStatus(
                    t("main.unused_moved", {
                      count: moved,
                      details: parts.length ? (" (" + parts.join(", ") + ")") : ""
                    }),
                    "success"
                  );
                  syncRollbackSnapshotToLocalStorage();
                }
              } else {
                var errMsg = i18n ? i18n.translateHostError(response, csInterface, "main.err_unknown") : ((response && response.error) || t("main.err_unknown"));
                setStatus(t("main.err_prefix", { error: errMsg }), "error");
              }
            } catch (e) {
              setStatus(t("main.err_invalid_response", { host: hostAppName }), "error");
            }
          }
        );
      });
    });
  }

  function openRollbackModal() {
    if (rollbackModalBackdrop) {
      rollbackModalBackdrop.classList.add("open");
    }
  }

  function closeRollbackModal() {
    if (rollbackModalBackdrop) {
      rollbackModalBackdrop.classList.remove("open");
    }
  }

  function runRollback(saveBefore) {
    closeRollbackModal();
    setBusy(true);
    setStatus(
      t(saveBefore ? "main.status_rollback_save" : "main.status_rollback"),
      ""
    );

    var backupSnap = "";
    try {
      backupSnap = localStorage.getItem(KEYS.rollbackSnapshot) || "";
    } catch (e) { }

    loadOrReloadHostScripts(function () {
      csInterface.evalScript(
        "$.global.rollbackProject(" +
        (saveBefore ? "true" : "false") +
        ", " +
        JSON.stringify(backupSnap) +
        ")",
        function (result) {
          setBusy(false);

          if (!result || result === "EvalScript error.") {
            setStatus(t("main.err_exec_rollback", { host: hostAppName }), "error");
            return;
          }

          try {
            var response = JSON.parse(result);
            if (response && response.success) {
              try {
                localStorage.removeItem(KEYS.rollbackSnapshot);
              } catch (eRm) { }

              var restoredItems = response.restoredItems || 0;
              var recreatedFolders = response.recreatedFolders || 0;
              var removedFolders = response.removedFolders || 0;
              var projectSaved = response.projectSaved;

              var parts = [t("main.rollback_restored", { count: restoredItems })];
              if (recreatedFolders > 0) {
                parts.push(t("main.rollback_recreated", { count: recreatedFolders }));
              }
              if (removedFolders > 0) {
                parts.push(t("main.rollback_removed", { count: removedFolders }));
              }
              if (projectSaved) {
                parts.push(t("main.summary_saved"));
              }

              setStatus(t("main.rollback_done", { summary: parts.join(", ") }), "success");
            } else {
              var errMsg = i18n ? i18n.translateHostError(response, csInterface, "main.err_unknown_rollback") : ((response && response.error) || t("main.err_unknown_rollback"));
              setStatus(t("main.err_prefix", { error: errMsg }), "error");
            }
          } catch (e) {
            setStatus(t("main.err_invalid_response", { host: hostAppName }), "error");
          }
        }
      );
    });
  }

  if (btnRollback) {
    btnRollback.addEventListener("click", function () {
      openRollbackModal();
    });
  }

  if (btnRollbackSaveAndContinue) {
    btnRollbackSaveAndContinue.addEventListener("click", function () {
      runRollback(true);
    });
  }

  if (btnRollbackContinueWithoutSave) {
    btnRollbackContinueWithoutSave.addEventListener("click", function () {
      runRollback(false);
    });
  }

  if (btnRollbackCancel) {
    btnRollbackCancel.addEventListener("click", function () {
      closeRollbackModal();
    });
  }

  if (rollbackModalBackdrop) {
    rollbackModalBackdrop.addEventListener("click", function (evt) {
      if (evt.target === rollbackModalBackdrop) {
        closeRollbackModal();
      }
    });
  }

  window.addEventListener("keydown", function (event) {
    if (event.key === "Escape" || event.keyCode === 27) {
      if (rollbackModalBackdrop && rollbackModalBackdrop.classList.contains("open")) {
        event.preventDefault();
        closeRollbackModal();
        return;
      }
    }
    var isCtrlR =
      (event.ctrlKey || event.metaKey) &&
      (event.key === "r" || event.key === "R" || event.keyCode === 82);
    var isF5 = event.key === "F5" || event.keyCode === 116;

    if (isCtrlR || isF5) {
      event.preventDefault();
      loadOrReloadHostScripts(function () {
        window.location.reload();
      });
    }
  });

  var PANEL_MIN_WIDTH = 320;
  var lastEnforcedResizeAt = 0;

  function enforcePanelMinWidth() {
    try {
      var w = window.innerWidth || document.documentElement.clientWidth || 0;
      var h = window.innerHeight || document.documentElement.clientHeight || 0;
      if (w > 0 && w < PANEL_MIN_WIDTH && window.__adobe_cep__ && typeof csInterface.resizeContent === "function") {
        var now = Date.now();
        if (now - lastEnforcedResizeAt > 120) {
          lastEnforcedResizeAt = now;
          csInterface.resizeContent(PANEL_MIN_WIDTH, Math.max(80, h));
        }
      }
    } catch (eMinW) { }
  }

  window.addEventListener("resize", function () {
    enforcePanelMinWidth();
    saveMainPanelRect();
  });
  enforcePanelMinWidth();
  saveMainPanelRect();

  // Garantir que a versão mais recente de host/organizer.jsx + motor AEFT/PPRO esteja avaliada ao inicializar
  loadOrReloadHostScripts();
  syncPresetsAndToggles();

  // ===== RODAPÉ DE DIREITOS AUTORAIS, MODAL CONFIGURAÇÕES & AUTO-UPDATE =====
  var appFooterCopyright = document.getElementById("appFooterCopyright");
  var btnOpenSettings = document.getElementById("btnOpenSettings");
  var btnUpdateBadge = document.getElementById("btnUpdateBadge");
  var settingsModalBackdrop = document.getElementById("settingsModalBackdrop");
  var settingsLangSelect = document.getElementById("settingsLangSelect");
  var aboutVersionBadge = document.getElementById("aboutVersionBadge");
  var settingsCreditsText = document.getElementById("settingsCreditsText");
  var aboutUpdateStatus = document.getElementById("aboutUpdateStatus");
  var aboutReleaseNotes = document.getElementById("aboutReleaseNotes");
  var updateProgressWrap = document.getElementById("updateProgressWrap");
  var updateProgressBar = document.getElementById("updateProgressBar");
  var btnCheckUpdate = document.getElementById("btnCheckUpdate");
  var btnInstallUpdate = document.getElementById("btnInstallUpdate");
  var btnCloseSettings = document.getElementById("btnCloseSettings");
  var btnSaveSettings = document.getElementById("btnSaveSettings");

  var appMeta = window.AppMeta || {
    productName: "TidyFlow",
    version: "1.0.0",
    copyright: "© 2026 GUIMICSIK",
    copyrightNotice: "© 2026 GUIMICSIK. Todos os direitos reservados.",
    credits: "Obrigado por usar o TidyFlow!",
    websiteUrl: "https://guimicsik.com",
    updateManifestUrl: ""
  };
  var pendingUpdateManifest = null;
  var isUpdating = false;

  if (appFooterCopyright) {
    appFooterCopyright.textContent = "v" + appMeta.version + " · " + appMeta.copyright;
  }
  if (aboutVersionBadge) {
    aboutVersionBadge.textContent = "v" + appMeta.version;
  }
  if (settingsCreditsText) {
    if (appMeta.websiteUrl) {
      settingsCreditsText.setAttribute("href", appMeta.websiteUrl);
    } else {
      settingsCreditsText.removeAttribute("href");
    }
  }
  if (settingsLangSelect && i18n) {
    settingsLangSelect.value = i18n.getPreference(csInterface);
    if (window.TidyFlowShared) {
      window.TidyFlowShared.setupNeoSelect(settingsLangSelect, "settings-lang");
    }
  }

  function saveAndCloseSettings() {
    if (settingsLangSelect && i18n) {
      i18n.setLanguage(settingsLangSelect.value, csInterface);
      applyPanelHostTexts();
      if (settingsLangSelect.__neoSelect) {
        settingsLangSelect.__neoSelect.update();
      }
    }
    closeSettingsModal();
  }

  function openSettingsModal() {
    if (!settingsModalBackdrop) return;
    if (settingsLangSelect && i18n) {
      settingsLangSelect.value = i18n.getPreference(csInterface);
      if (settingsLangSelect.__neoSelect) settingsLangSelect.__neoSelect.update();
    }
    settingsModalBackdrop.classList.add("open");
    if (!pendingUpdateManifest && !appMeta.updateManifestUrl && aboutUpdateStatus) {
      aboutUpdateStatus.textContent = t("settings.update_unconfigured");
    }
    if (window.TidyFlowFitText && typeof window.TidyFlowFitText.refitAll === "function") {
      window.TidyFlowFitText.refitAll();
    }
  }

  function closeSettingsModal() {
    if (!settingsModalBackdrop || isUpdating) return;
    settingsModalBackdrop.classList.remove("open");
  }

  function openWebsite(e) {
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    var url = appMeta.websiteUrl;
    if (!url) return;
    try {
      if (window.__adobe_cep__ && typeof csInterface.openURLInDefaultBrowser === "function") {
        csInterface.openURLInDefaultBrowser(url);
        return;
      }
    } catch (eUrl) { }
    try {
      window.open(url, "_blank");
    } catch (eWin) { }
  }

  function renderUpdateCheckResult(res, isManual) {
    if (!res) return;
    if (res.status === "update_available" && res.manifest) {
      pendingUpdateManifest = res.manifest;
      if (btnUpdateBadge) {
        btnUpdateBadge.textContent = t("settings.update_badge_new", { version: res.manifest.version });
        btnUpdateBadge.hidden = false;
      }
      if (aboutUpdateStatus) {
        aboutUpdateStatus.textContent = t("settings.update_available", { version: res.manifest.version });
      }
      if (aboutReleaseNotes) {
        aboutReleaseNotes.textContent = res.manifest.releaseNotes || "";
        aboutReleaseNotes.hidden = !res.manifest.releaseNotes;
      }
      if (btnInstallUpdate) btnInstallUpdate.hidden = false;
      return;
    }

    if (!isManual) return;

    if (res.status === "unconfigured") {
      if (aboutUpdateStatus) {
        aboutUpdateStatus.textContent = t("settings.update_unconfigured");
      }
      if (btnInstallUpdate) btnInstallUpdate.hidden = true;
    } else if (res.status === "up_to_date") {
      if (aboutUpdateStatus) {
        aboutUpdateStatus.textContent = t("settings.update_up_to_date", { version: appMeta.version });
      }
      if (aboutReleaseNotes) aboutReleaseNotes.hidden = true;
      if (btnInstallUpdate) btnInstallUpdate.hidden = true;
    } else if (res.status === "error") {
      if (aboutUpdateStatus) {
        aboutUpdateStatus.textContent = t("settings.update_error", { error: res.error || t("settings.update_no_connection") });
      }
    }
  }

  function runUpdateCheck(force) {
    if (!window.UpdateManager) return;
    if (force && aboutUpdateStatus) {
      aboutUpdateStatus.textContent = t("settings.update_checking");
    }
    if (force && btnCheckUpdate) btnCheckUpdate.disabled = true;

    window.UpdateManager.checkForUpdates({ force: !!force, meta: appMeta })
      .then(function (res) {
        if (force && btnCheckUpdate) btnCheckUpdate.disabled = false;
        renderUpdateCheckResult(res, !!force);
      })
      .catch(function () {
        if (force && btnCheckUpdate) btnCheckUpdate.disabled = false;
      });
  }

  function runUpdateInstall() {
    if (!window.UpdateManager || !pendingUpdateManifest || isUpdating) return;
    isUpdating = true;
    if (btnInstallUpdate) btnInstallUpdate.disabled = true;
    if (btnCheckUpdate) btnCheckUpdate.disabled = true;
    if (btnCloseSettings) btnCloseSettings.disabled = true;
    if (updateProgressWrap) updateProgressWrap.hidden = false;
    if (updateProgressBar) updateProgressBar.style.width = "10%";

    var extPath = "";
    try {
      extPath = csInterface.getSystemPath(SystemPath.EXTENSION) || "";
      extPath = extPath.replace(/^file:\/\/\/?/i, "").replace(/^[\\\/]([a-zA-Z]:)/, "$1");
    } catch (e) { }

    window.UpdateManager.downloadAndInstall(pendingUpdateManifest, extPath, {
      onProgress: function (stage, pct) {
        if (!aboutUpdateStatus) return;
        if (stage === "downloading") {
          aboutUpdateStatus.textContent = pct >= 0
            ? t("settings.update_downloading_pct", { pct: pct })
            : t("settings.update_downloading");
          if (updateProgressBar) updateProgressBar.style.width = (pct >= 0 ? Math.max(10, pct) : 45) + "%";
        } else if (stage === "verifying") {
          aboutUpdateStatus.textContent = t("settings.update_verifying");
          if (updateProgressBar) updateProgressBar.style.width = "100%";
        } else if (stage === "extracting") {
          aboutUpdateStatus.textContent = t("settings.update_extracting");
        } else if (stage === "installing") {
          aboutUpdateStatus.textContent = t("settings.update_installing");
        }
      }
    }).then(function (result) {
      isUpdating = false;
      if (btnCloseSettings) btnCloseSettings.disabled = false;
      if (btnInstallUpdate) btnInstallUpdate.hidden = true;
      if (btnUpdateBadge) btnUpdateBadge.hidden = true;
      if (aboutUpdateStatus) {
        aboutUpdateStatus.textContent = t("settings.update_installed", { version: result.version, host: hostAppName });
      }
    }).catch(function (err) {
      isUpdating = false;
      if (btnInstallUpdate) btnInstallUpdate.disabled = false;
      if (btnCheckUpdate) btnCheckUpdate.disabled = false;
      if (btnCloseSettings) btnCloseSettings.disabled = false;
      if (updateProgressWrap) updateProgressWrap.hidden = true;
      if (aboutUpdateStatus) {
        aboutUpdateStatus.textContent = (err && err.message) || t("settings.update_install_error");
      }
      if (err && err.fallbackPath) {
        try {
          var req = (window.cep_node && window.cep_node.require) ? window.cep_node.require : require;
          var pathMod = req("path");
          var cp = req("child_process");
          if (process.platform === "win32") {
            cp.execFile("explorer.exe", ["/select,", err.fallbackPath], function () { });
          } else if (process.platform === "darwin") {
            cp.execFile("open", ["-R", err.fallbackPath], function () { });
          } else {
            cp.execFile("xdg-open", [pathMod.dirname(err.fallbackPath)], function () { });
          }
        } catch (eOpen) { }
      }
    });
  }

  if (btnOpenSettings) btnOpenSettings.addEventListener("click", openSettingsModal);
  if (btnUpdateBadge) btnUpdateBadge.addEventListener("click", openSettingsModal);
  if (btnCloseSettings) btnCloseSettings.addEventListener("click", closeSettingsModal);
  if (btnSaveSettings) btnSaveSettings.addEventListener("click", saveAndCloseSettings);
  if (settingsCreditsText) settingsCreditsText.addEventListener("click", openWebsite);
  if (btnCheckUpdate) btnCheckUpdate.addEventListener("click", function () { runUpdateCheck(true); });
  if (btnInstallUpdate) btnInstallUpdate.addEventListener("click", runUpdateInstall);
  if (settingsModalBackdrop) {
    settingsModalBackdrop.addEventListener("click", function (e) {
      if (e.target === settingsModalBackdrop) closeSettingsModal();
    });
  }
  window.addEventListener("keydown", function (e) {
    if ((e.key === "Escape" || e.keyCode === 27) && settingsModalBackdrop && settingsModalBackdrop.classList.contains("open")) {
      closeSettingsModal();
    }
  });

  // Checagem silenciosa em background (respeita cooldown de 12h e não faz rede se URL estiver vazia)
  setTimeout(function () { runUpdateCheck(false); }, 1500);
})();
