(function () {
  "use strict";

  var csInterface = new CSInterface();
  var presetManager = new PresetManager(csInterface);
  var isPPro = presetManager.isPremierePro();
  var hostAppName = presetManager.getHostDisplayName();
  var i18n = window.TidyFlowI18n || null;
  function t(key, vars) {
    return i18n ? i18n.t(key, vars, csInterface) : key;
  }

  function applyHostEditorTexts() {
    document.title = t(isPPro ? "editor.window_title_ppro" : "editor.window_title_ae");
    var treeToolbarTitle = document.getElementById("treeToolbarTitle");
    if (treeToolbarTitle) {
      var tbKey = isPPro ? "editor.toolbar_title_ppro" : "editor.toolbar_title_ae";
      treeToolbarTitle.setAttribute("data-i18n", tbKey);
      treeToolbarTitle.textContent = t(tbKey);
    }
    if (!isPPro) return;

    var lblTypeMainComp = document.getElementById("lblTypeMainComp");
    if (lblTypeMainComp) {
      lblTypeMainComp.setAttribute("data-i18n", "editor.type_main_comp_ppro");
      lblTypeMainComp.textContent = t("editor.type_main_comp_ppro");
    }
    var tileTypeMainComp = document.getElementById("tileTypeMainComp");
    if (tileTypeMainComp) {
      tileTypeMainComp.setAttribute("data-tooltip", t("editor.type_main_comp_ppro_tip"));
    }
    var lblTypePreComps = document.getElementById("lblTypePreComps");
    if (lblTypePreComps) {
      lblTypePreComps.setAttribute("data-i18n", "editor.type_precomps_ppro");
      lblTypePreComps.textContent = t("editor.type_precomps_ppro");
    }
    var tileTypePreComps = document.getElementById("tileTypePreComps");
    if (tileTypePreComps) {
      tileTypePreComps.setAttribute("data-tooltip", t("editor.type_precomps_ppro_tip"));
    }
    var tileTypeStillImages = document.getElementById("tileTypeStillImages");
    if (tileTypeStillImages) {
      tileTypeStillImages.setAttribute("data-tooltip", t("editor.type_still_ppro_tip"));
    }
    var tileTypeVideos = document.getElementById("tileTypeVideos");
    if (tileTypeVideos) {
      tileTypeVideos.setAttribute("data-tooltip", t("editor.type_videos_ppro_tip"));
    }
    var tileTypeAudios = document.getElementById("tileTypeAudios");
    if (tileTypeAudios) {
      tileTypeAudios.setAttribute("data-tooltip", t("editor.type_audios_ppro_tip"));
    }
    var lblTypeSolids = document.getElementById("lblTypeSolids");
    if (lblTypeSolids) {
      lblTypeSolids.setAttribute("data-i18n", "editor.type_solids_ppro");
      lblTypeSolids.textContent = t("editor.type_solids_ppro");
    }
    var tileTypeSolids = document.getElementById("tileTypeSolids");
    if (tileTypeSolids) {
      tileTypeSolids.setAttribute("data-tooltip", t("editor.type_solids_ppro_tip"));
    }
    var lblTypeDataFiles = document.getElementById("lblTypeDataFiles");
    if (lblTypeDataFiles) {
      lblTypeDataFiles.setAttribute("data-i18n", "editor.type_data_ppro");
      lblTypeDataFiles.textContent = t("editor.type_data_ppro");
    }
    var tileTypeDataFiles = document.getElementById("tileTypeDataFiles");
    if (tileTypeDataFiles) {
      tileTypeDataFiles.setAttribute("data-tooltip", t("editor.type_data_ppro_tip"));
    }
    var lblRuleGroupByMainComp = document.getElementById("lblRuleGroupByMainComp");
    if (lblRuleGroupByMainComp) {
      lblRuleGroupByMainComp.setAttribute("data-i18n", "editor.rule_group_main_ppro");
      lblRuleGroupByMainComp.textContent = t("editor.rule_group_main_ppro");
    }
    var tileRuleGroupByMainComp = document.getElementById("tileRuleGroupByMainComp");
    if (tileRuleGroupByMainComp) {
      tileRuleGroupByMainComp.setAttribute("data-tooltip", t("editor.rule_group_main_ppro_tip"));
    }
  }
  applyHostEditorTexts();

  // Elementos DOM - Barra Superior
  var presetSelect = document.getElementById("presetSelect");
  var badgeBuiltIn = document.getElementById("badgeBuiltIn");
  var badgeUnsaved = document.getElementById("badgeUnsaved");
  var btnSaveAsPreset = document.getElementById("btnSaveAsPreset");
  var btnResetDefault = document.getElementById("btnResetDefault");
  var btnImportJson = document.getElementById("btnImportJson");
  var btnExportJson = document.getElementById("btnExportJson");
  var btnOpenPresetsFolder = document.getElementById("btnOpenPresetsFolder");
  var btnRenamePreset = document.getElementById("btnRenamePreset");
  var btnDeletePreset = document.getElementById("btnDeletePreset");
  var hiddenFileInput = document.getElementById("hiddenFileInput");

  // Elementos DOM - Barra de Configurações
  var chkUsePrefixNumbering = document.getElementById("chkUsePrefixNumbering");
  var chkGroupBySourceFolder = document.getElementById("chkGroupBySourceFolder");
  var lblGroupBySourceFolder = document.getElementById("lblGroupBySourceFolder");
  var chkSeparateAudioCategories = document.getElementById("chkSeparateAudioCategories");
  var chkNumberAudioCategories = document.getElementById("chkNumberAudioCategories");
  var lblSeparateAudioCategories = document.getElementById("lblSeparateAudioCategories");
  var lblNumberAudioCategories = document.getElementById("lblNumberAudioCategories");

  var SOURCE_MODE_ORDER = ["both", "project", "disk", "off"];
  function getSourceModeLabel(mode) {
    if (mode === "project") return t("editor.source_mode_project");
    if (mode === "disk") return t("editor.source_mode_disk");
    if (mode === "off") return t("editor.source_mode_off");
    return t("editor.source_mode_both");
  }
  function getSourceModeModalLabel(mode) {
    if (mode === "off") return t("editor.source_mode_modal_off");
    return getSourceModeLabel(mode);
  }
  function getSourceModeTooltip(mode) {
    if (mode === "project") return t("editor.source_tip_project");
    if (mode === "disk") return t("editor.source_tip_disk");
    if (mode === "off") return t("editor.source_tip_off");
    return t("editor.source_tip_both");
  }

  function getNodeSourceMode(rules) {
    if (!rules) return "both";
    if (typeof PresetManager.normalizeSourceFolderMode === "function") {
      return PresetManager.normalizeSourceFolderMode(rules.sourceFolderMode, rules.groupBySourceFolder);
    }
    if (rules.groupBySourceFolder === false || rules.sourceFolderMode === "off") return "off";
    return rules.sourceFolderMode || "both";
  }

  function nextSourceMode(currentMode) {
    var idx = SOURCE_MODE_ORDER.indexOf(currentMode);
    if (idx === -1) return "both";
    return SOURCE_MODE_ORDER[(idx + 1) % SOURCE_MODE_ORDER.length];
  }

  function getSourceDropdownOptions() {
    return [
      { value: "both", label: t("editor.source_opt_both") },
      { value: "project", label: t("editor.source_opt_project") },
      { value: "disk", label: t("editor.source_opt_disk") }
    ];
  }

  function ensureSplitSourceToggle(labelEl, chkEl, onSelectActiveMode) {
    if (!labelEl || !chkEl) return null;
    var faceEl = labelEl.querySelector(".tf-toggle__face");
    if (!faceEl) return null;

    if (labelEl.__splitSource && faceEl.querySelector(".tf-split-main")) {
      return labelEl.__splitSource;
    }

    labelEl.classList.add("tf-toggle--split");
    var initialText = (faceEl.textContent || t("editor.source_mode_both")).trim();
    faceEl.innerHTML = "";

    var mainSpan = document.createElement("span");
    mainSpan.className = "tf-split-main";
    mainSpan.textContent = initialText;

    var arrowBtn = document.createElement("span");
    arrowBtn.className = "tf-split-arrow";
    arrowBtn.setAttribute("role", "button");
    arrowBtn.setAttribute("tabindex", "0");
    arrowBtn.title = t("editor.source_arrow_title");
    arrowBtn.innerHTML =
      '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M4 6l4 4 4-4"/>' +
      '</svg>';

    faceEl.appendChild(mainSpan);
    faceEl.appendChild(arrowBtn);

    var oldMenus = labelEl.querySelectorAll(".tf-split-menu");
    for (var m = 0; m < oldMenus.length; m++) {
      if (oldMenus[m].parentNode) oldMenus[m].parentNode.removeChild(oldMenus[m]);
    }

    var menuEl = document.createElement("div");
    menuEl.className = "tf-select-menu tf-split-menu";
    labelEl.appendChild(menuEl);

    function closeMenu() {
      menuEl.classList.remove("is-open");
      labelEl.classList.remove("is-menu-open");
    }

    function renderMenu(activeSubMode, isOff) {
      menuEl.innerHTML = "";
      var dropdownOpts = getSourceDropdownOptions();
      for (var i = 0; i < dropdownOpts.length; i++) {
        (function (opt) {
          var isSelected = (!isOff && activeSubMode === opt.value);
          var item = document.createElement("div");
          item.className = "tf-select-item" + (isSelected ? " is-selected" : "");

          var txt = document.createElement("span");
          txt.textContent = opt.label;
          item.appendChild(txt);

          if (isSelected) {
            var chkSpan = document.createElement("span");
            chkSpan.className = "tf-select-item-check";
            chkSpan.textContent = "✓";
            item.appendChild(chkSpan);
          }

          item.addEventListener("click", function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            closeMenu();
            chkEl.setAttribute("data-last-active-mode", opt.value);
            if (typeof onSelectActiveMode === "function") {
              onSelectActiveMode(opt.value);
            }
          });

          menuEl.appendChild(item);
        })(dropdownOpts[i]);
      }
    }

    arrowBtn.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var isOpen = menuEl.classList.contains("is-open");
      if (isOpen) {
        closeMenu();
      } else {
        var curMode = chkEl.getAttribute("data-source-mode") || "both";
        var lastActive = (curMode === "both" || curMode === "project" || curMode === "disk")
          ? curMode
          : (chkEl.getAttribute("data-last-active-mode") || "both");
        renderMenu(lastActive, curMode === "off");
        menuEl.classList.add("is-open");
        labelEl.classList.add("is-menu-open");
      }
    });

    menuEl.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
    });

    document.addEventListener("click", function (ev) {
      if (!labelEl.contains(ev.target)) {
        closeMenu();
      }
    });

    var api = {
      setLabel: function (text) {
        mainSpan.textContent = text;
      },
      closeMenu: closeMenu
    };
    labelEl.__splitSource = api;
    return api;
  }

  function setModalSourceFolderMode(mode) {
    if (!chkRuleGroupBySourceFolder) return;
    var norm = (SOURCE_MODE_ORDER.indexOf(mode) !== -1) ? mode : "both";
    if (norm !== "off") {
      chkRuleGroupBySourceFolder.setAttribute("data-last-active-mode", norm);
    }
    var lastActive = chkRuleGroupBySourceFolder.getAttribute("data-last-active-mode") || "both";
    var displayMode = (norm === "off") ? lastActive : norm;
    chkRuleGroupBySourceFolder.setAttribute("data-source-mode", norm);
    chkRuleGroupBySourceFolder.checked = (norm !== "off");
    var parentLbl = chkRuleGroupBySourceFolder.parentNode;
    if (parentLbl) {
      var splitUi = ensureSplitSourceToggle(parentLbl, chkRuleGroupBySourceFolder, function (chosenMode) {
        setModalSourceFolderMode(chosenMode);
      });
      parentLbl.classList.toggle("active", norm !== "off");
      parentLbl.setAttribute("data-tooltip", getSourceModeTooltip(norm));
      var labelText = getSourceModeModalLabel(displayMode);
      if (splitUi) {
        splitUi.setLabel(labelText);
      } else {
        var faceEl = parentLbl.querySelector(".tf-toggle__face");
        if (faceEl) faceEl.textContent = labelText;
      }
    }
    if (false && parentLbl) {
      parentLbl.classList.toggle("active", norm !== "off");
      parentLbl.setAttribute("data-tooltip", getSourceModeTooltip(norm));
      var faceEl = parentLbl.querySelector(".tf-toggle__face");
      if (faceEl) {
        faceEl.textContent = getSourceModeModalLabel(norm);
      }
    }
  }

  function syncGroupBySourceToggleState() {
    if (!chkGroupBySourceFolder) return;
    var modesFound = {};
    var modeList = [];
    var nodeSummary = [];
    var total = 0;
    function walk(nodes) {
      for (var i = 0; i < (nodes || []).length; i++) {
        var n = nodes[i];
        total++;
        var m = getNodeSourceMode(n.rules);
        if (!modesFound[m]) {
          modesFound[m] = true;
          modeList.push(m);
        }
        nodeSummary.push(n.name + " (" + getSourceModeLabel(m) + ")");
        walk(n.children);
      }
    }
    if (currentPreset) walk(currentPreset.tree);

    var isPartial = modeList.length > 1;
    var uniformMode = "both";
    if (total > 0) {
      uniformMode = isPartial ? "partial" : (modeList[0] || "both");
    } else {
      var s = (currentPreset && currentPreset.settings) || {};
      uniformMode = getNodeSourceMode(s);
    }

    if (uniformMode === "both" || uniformMode === "project" || uniformMode === "disk") {
      chkGroupBySourceFolder.setAttribute("data-last-active-mode", uniformMode);
    }
    var lastMasterActive = chkGroupBySourceFolder.getAttribute("data-last-active-mode") || "both";
    chkGroupBySourceFolder.setAttribute("data-source-mode", uniformMode);
    chkGroupBySourceFolder.checked = (uniformMode !== "off");

    if (lblGroupBySourceFolder) {
      var masterSplit = ensureSplitSourceToggle(lblGroupBySourceFolder, chkGroupBySourceFolder, function (chosenMode) {
        applyMasterSourceMode(chosenMode);
      });
      var displayMaster = (uniformMode === "off") ? lastMasterActive : uniformMode;
      var textMaster = isPartial ? t("editor.source_mode_partial") : getSourceModeLabel(displayMaster);
      if (masterSplit) {
        masterSplit.setLabel(textMaster);
      }
      if (isPartial) {
        lblGroupBySourceFolder.classList.add("partial");
        lblGroupBySourceFolder.title = t("editor.source_tip_partial", { summary: nodeSummary.join(", ") });
      } else {
        lblGroupBySourceFolder.classList.remove("partial");
        lblGroupBySourceFolder.title = getSourceModeTooltip(uniformMode);
      }
      var arrowEl = lblGroupBySourceFolder.querySelector(".tf-split-arrow");
      if (arrowEl) arrowEl.title = t("editor.source_arrow_title");
    }
    if (false && lblGroupBySourceFolder) {
      var faceSpan = lblGroupBySourceFolder.querySelector(".tf-toggle__face");
      if (isPartial) {
        lblGroupBySourceFolder.classList.add("partial");
        if (faceSpan) faceSpan.textContent = t("editor.source_mode_partial");
        lblGroupBySourceFolder.title = t("editor.source_tip_partial", { summary: nodeSummary.join(", ") });
      } else {
        lblGroupBySourceFolder.classList.remove("partial");
        if (faceSpan) faceSpan.textContent = getSourceModeLabel(uniformMode);
        lblGroupBySourceFolder.title = getSourceModeTooltip(uniformMode);
      }
    }
  }

  function syncGroupBySourceToggleState_UNUSED() {
    if (!chkGroupBySourceFolder) return;
    var missing = [];
    var total = 0;
    function walk(nodes) {
      for (var i = 0; i < (nodes || []).length; i++) {
        var n = nodes[i];
        total++;
        if (n.rules && n.rules.groupBySourceFolder === false) missing.push(n.name);
        walk(n.children);
      }
    }
    if (currentPreset) walk(currentPreset.tree);

    if (total > 0) {
      chkGroupBySourceFolder.checked = (missing.length < total);
    } else {
      var s = (currentPreset && currentPreset.settings) || {};
      chkGroupBySourceFolder.checked = (s.groupBySourceFolder !== false);
    }

    if (lblGroupBySourceFolder) {
      if (missing.length && missing.length < total) {
        lblGroupBySourceFolder.classList.add("partial");
        lblGroupBySourceFolder.title =
          "Parcial: " + missing.join(", ") + " não usa(m) 'Pasta de origem'. Clique para aplicar a todas.";
      } else {
        lblGroupBySourceFolder.classList.remove("partial");
        lblGroupBySourceFolder.title =
          "Cria uma subpasta com o nome da pasta em que o arquivo reside no disco";
      }
    }
  }

  function syncAudioSubToggleState() {
    if (!isPPro) {
      if (chkSeparateAudioCategories) chkSeparateAudioCategories.disabled = true;
      if (chkNumberAudioCategories) chkNumberAudioCategories.disabled = true;
      if (lblSeparateAudioCategories) {
        lblSeparateAudioCategories.classList.add("is-disabled");
        lblSeparateAudioCategories.title = t("editor.esp_ppro_only_title");
      }
      if (lblNumberAudioCategories) {
        lblNumberAudioCategories.classList.add("is-disabled");
        lblNumberAudioCategories.title = t("editor.esp_ppro_only_title");
      }
      return;
    }
    if (chkSeparateAudioCategories) chkSeparateAudioCategories.disabled = false;
    if (lblSeparateAudioCategories) lblSeparateAudioCategories.classList.remove("is-disabled");
    if (!chkNumberAudioCategories) return;
    var espOn = chkSeparateAudioCategories ? Boolean(chkSeparateAudioCategories.checked) : true;
    chkNumberAudioCategories.disabled = !espOn;
    if (lblNumberAudioCategories) {
      lblNumberAudioCategories.classList.toggle("is-disabled", !espOn);
    }
  }

  // Elementos DOM - Árvore e Rodapé
  var btnAddTopFolder = document.getElementById("btnAddTopFolder");
  var treeRootList = document.getElementById("treeRootList");
  var editorStatus = document.getElementById("editorStatus");
  var btnFooterSave = document.getElementById("btnFooterSave");
  var btnCloseModal = document.getElementById("btnCloseModal");

  // Modal de Alterações Não Salvas (ao Fechar)
  var unsavedCloseModalBackdrop = document.getElementById("unsavedCloseModalBackdrop");
  var btnUnsavedCancel = document.getElementById("btnUnsavedCancel");
  var btnUnsavedDiscard = document.getElementById("btnUnsavedDiscard");
  var btnUnsavedSaveClose = document.getElementById("btnUnsavedSaveClose");

  // Popover de Cores AE e Tooltip de Info
  var labelPopover = document.getElementById("labelPopover");
  var ruleInfoTooltip = document.getElementById("ruleInfoTooltip");

  // Modal de Regras (V2)
  var rulesModalBackdrop = document.getElementById("rulesModalBackdrop");
  var rulesModalSwatch = document.getElementById("rulesModalSwatch");
  var rulesModalTitleText = document.getElementById("rulesModalTitleText");
  var btnCloseRulesModalX = document.getElementById("btnCloseRulesModalX");
  var ruleTypeCheckboxes = document.querySelectorAll(".rule-type-chk");
  var chkRuleGroupExt = document.getElementById("chkRuleGroupExt");
  var chkRuleGroupBySourceFolder = null;
  var chkRuleGroupByMainComp = document.getElementById("chkRuleGroupByMainComp");
  var chkRulePsdBundles = document.getElementById("chkRulePsdBundles");
  var chkRuleCatchOthers = document.getElementById("chkRuleCatchOthers");
  var btnClearAllExts = document.getElementById("btnClearAllExts");
  var inpNewExtension = document.getElementById("inpNewExtension");
  var extTagsContainer = document.getElementById("extTagsContainer");
  var extChipsList = document.getElementById("extChipsList");
  var btnClearAllNameTags = document.getElementById("btnClearAllNameTags");
  var inpNewNameTag = document.getElementById("inpNewNameTag");
  var btnAddNameTag = document.getElementById("btnAddNameTag");
  var nameTagsContainer = document.getElementById("nameTagsContainer");
  var btnCancelRulesModal = document.getElementById("btnCancelRulesModal");
  var btnApplyRulesModal = document.getElementById("btnApplyRulesModal");

  // Modal Salvar Como
  var saveAsModalBackdrop = document.getElementById("saveAsModalBackdrop");
  var inpSaveAsName = document.getElementById("inpSaveAsName");
  var btnCancelSaveAs = document.getElementById("btnCancelSaveAs");
  var btnConfirmSaveAs = document.getElementById("btnConfirmSaveAs");

  // Modal Confirmação
  var confirmModalBackdrop = document.getElementById("confirmModalBackdrop");
  var confirmModalTitle = document.getElementById("confirmModalTitle");
  var confirmModalMessage = document.getElementById("confirmModalMessage");
  var btnCancelConfirm = document.getElementById("btnCancelConfirm");
  var btnAcceptConfirm = document.getElementById("btnAcceptConfirm");

  // Estado em memória
  var currentPreset = null;
  var collapsedNodeIds = {};
  var isDirty = false;
  var activeColorPopoverNodeId = null;
  var editingRulesNodeId = null;
  var modalCustomExts = [];
  var modalWorkingNameTags = [];
  var pendingConfirmCallback = null;
  var draggedNodeId = null;
  var closeAfterSaveAs = false;
  var activeDefaultExtensions = presetManager.getDefaultExtensions();

  function setStatus(msg, type) {
    if (!editorStatus) return;
    editorStatus.textContent = msg || "";
    editorStatus.className = type || "";
  }

  // Falha de escrita em disco nao pode virar "salvo com sucesso"
  function reportSaveError() {
    if (!presetManager.lastSaveError) return false;
    setStatus(t("editor.status_save_error", { error: presetManager.lastSaveError }), "error");
    try {
      if (window.OrgLog) OrgLog.error("tree_editor.save", presetManager.lastSaveError);
    } catch (e) { }
    return true;
  }

  // Gravacao que descartou parte do conteudo (arvore do preset Default):
  // avisa no rodape e mantem o badge "Nao salvo*" em vez de dar por salvo.
  function reportSaveWarning() {
    var warning = (presetManager && typeof presetManager.consumeSaveWarning === "function")
      ? presetManager.consumeSaveWarning()
      : null;
    if (!warning) return;
    setDirty(true);
    setStatus(warning, "warning");
    try {
      if (window.OrgLog) OrgLog.warn("tree_editor.save", warning);
    } catch (e) { }
  }

  function setDirty(dirtyState) {
    isDirty = Boolean(dirtyState);
    if (badgeUnsaved) {
      badgeUnsaved.style.display = isDirty ? "inline-block" : "none";
    }
  }

  function clearAllDragOverIndicators() {
    var rows = document.querySelectorAll(".tree-row");
    for (var i = 0; i < rows.length; i++) {
      rows[i].classList.remove("drag-over-before", "drag-over-after", "drag-over-inside");
    }
  }

  function isDescendantOf(candidateChildNode, ancestorNode) {
    if (!ancestorNode || !Array.isArray(ancestorNode.children)) return false;
    for (var i = 0; i < ancestorNode.children.length; i++) {
      var ch = ancestorNode.children[i];
      if (ch.id === candidateChildNode.id) return true;
      if (isDescendantOf(candidateChildNode, ch)) return true;
    }
    return false;
  }

  function findNodeAndParentById(treeArray, targetId, parentNode) {
    if (!Array.isArray(treeArray)) return null;
    for (var i = 0; i < treeArray.length; i++) {
      var n = treeArray[i];
      if (n.id === targetId) {
        return {
          node: n,
          parentArray: treeArray,
          index: i,
          parentNode: parentNode || null
        };
      }
      if (n.children && n.children.length > 0) {
        var found = findNodeAndParentById(n.children, targetId, n);
        if (found) return found;
      }
    }
    return null;
  }

  // Dropdown Customizado Neo-Brutalista (Inspirado em neobrutalism.dev/docs/select)
  function setupNeoSelect(selectEl) {
    if (window.TidyFlowShared) {
      window.TidyFlowShared.setupNeoSelect(selectEl, "editor-preset");
    }
  }

  function refreshPresetSelectDropdown(selectedName) {
    var list = presetManager.listPresets();
    presetSelect.innerHTML = "";
    for (var i = 0; i < list.length; i++) {
      var opt = document.createElement("option");
      opt.value = list[i].presetName;
      opt.textContent = list[i].isBuiltIn ? "[Default]" : list[i].presetName;
      if (list[i].presetName === selectedName) {
        opt.selected = true;
      }
      presetSelect.appendChild(opt);
    }
    setupNeoSelect(presetSelect);
  }

  function loadSelectedPresetIntoEditor(presetName) {
    currentPreset = presetManager.loadPreset(presetName);
    refreshPresetSelectDropdown(currentPreset.presetName);

    var isDefault = (currentPreset.presetName === PresetManager.DEFAULT_PRESET_NAME || currentPreset.isBuiltIn);
    if (badgeBuiltIn) {
      badgeBuiltIn.style.display = isDefault ? "inline-block" : "none";
    }
    if (btnRenamePreset) {
      btnRenamePreset.disabled = isDefault;
    }
    if (btnDeletePreset) {
      btnDeletePreset.disabled = isDefault;
    }

    chkUsePrefixNumbering.checked = Boolean(currentPreset.settings.usePrefixNumbering);
    if (chkSeparateAudioCategories) {
      chkSeparateAudioCategories.checked = (currentPreset.settings.separateAudioCategories !== false);
    }
    if (chkNumberAudioCategories) {
      chkNumberAudioCategories.checked = (currentPreset.settings.numberAudioCategories !== false);
    }
    syncGroupBySourceToggleState();
    syncAudioSubToggleState();

    setDirty(false);
    renderTree();
  }

  // Coleta as extensões padrão dos pacotes correspondentes às categorias marcadas
  function collectStandardPackExtsForTypes(typesArray, includeBothHosts) {
    var types = Array.isArray(typesArray) ? typesArray : [];
    var dicts = includeBothHosts
      ? [PresetManager.DEFAULT_EXTENSIONS_AE, PresetManager.DEFAULT_EXTENSIONS_PPRO]
      : [activeDefaultExtensions];
    var result = [];
    var seen = {};

    function addPack(packName) {
      for (var d = 0; d < dicts.length; d++) {
        var dict = dicts[d];
        var list = (dict && dict[packName]) || [];
        for (var i = 0; i < list.length; i++) {
          var ext = String(list[i]).toLowerCase();
          if (ext && !seen[ext]) {
            seen[ext] = true;
            result.push(ext);
          }
        }
      }
    }

    if (types.indexOf("StillImages") !== -1) addPack("Images");
    if (types.indexOf("Videos") !== -1 || types.indexOf("ImageSequences") !== -1) {
      addPack("Videos");
      addPack("ImageSequences");
    }
    if (types.indexOf("Audios") !== -1) addPack("Audios");
    if (types.indexOf("DataFiles") !== -1) addPack("DataFiles");

    return { list: result, map: seen };
  }

  // Extrai apenas as tags de formatos específicos/avulsos configuradas na pasta
  function extractCustomExtsFromRules(rules) {
    if (!rules) return [];
    if (Array.isArray(rules.customExtensions)) {
      return rules.customExtensions.slice();
    }
    var rawExts = Array.isArray(rules.extensions) ? rules.extensions : [];
    if (rawExts.length === 0) return [];

    var std = collectStandardPackExtsForTypes(rules.types, true);
    var custom = [];
    for (var i = 0; i < rawExts.length; i++) {
      var ext = String(rawExts[i] || "").trim().replace(/^\.+/, "").toLowerCase();
      if (ext && !std.map[ext] && custom.indexOf(ext) === -1) {
        custom.push(ext);
      }
    }
    return custom;
  }

  function getLabelDisplayName(lbl) {
    if (!lbl) return "";
    if (!i18n || i18n.getLanguage(csInterface) === "pt-BR") {
      return lbl.ptName;
    }
    if (lbl.index === 0) return lbl.name;
    var num = (typeof lbl.pproIndex === "number" && lbl.pproIndex >= 0) ? (lbl.pproIndex + 1) : lbl.index;
    return num + ". " + lbl.name;
  }

  // Renderiza o resumo de regras em pílulas visuais para cada pasta da árvore
  function buildRuleSummaryElements(node) {
    var rules = (node && node.rules) || {};
    var pills = [];

    var typeLabels = {
      MainComp: { text: t(isPPro ? "editor.pill_main_comp_ppro" : "editor.pill_main_comp_ae"), tag: isPPro ? "Seq. Principal" : "Comp Principal" },
      PreComps: { text: t(isPPro ? "editor.pill_precomps_ppro" : "editor.pill_precomps_ae"), tag: isPPro ? "Nested Seqs" : "Pre-Comps" },
      StillImages: { text: t("editor.pill_images"), tag: "Images" },
      Videos: { text: t("editor.pill_footages"), tag: "Footages" },
      ImageSequences: { text: t("editor.pill_footages"), tag: "Footages" },
      Audios: { text: t("editor.pill_audios"), tag: "Audios" },
      Solids: { text: t(isPPro ? "editor.pill_solids_ppro" : "editor.pill_solids_ae"), tag: isPPro ? "Sintéticos/Solids" : "Solids" },
      DataFiles: { text: t(isPPro ? "editor.pill_data_ppro" : "editor.pill_data_ae"), tag: isPPro ? "Data/MOGRT" : "Data/3D" }
    };

    var types = Array.isArray(rules.types) ? rules.types : [];
    var seenPillLabels = {};
    for (var i = 0; i < types.length; i++) {
      var info = typeLabels[types[i]];
      var label = info ? info.text : types[i];
      var designTag = info ? info.tag : types[i];
      if (!seenPillLabels[designTag]) {
        seenPillLabels[designTag] = true;
        pills.push({ text: label, cls: "", designTag: designTag });
      }
    }

    if (rules.groupByMainComp && types.indexOf("PreComps") !== -1) {
      pills.push({ text: t("editor.pill_group_main"), cls: "pill-ext", designTag: "Agrupar por MainComp" });
    }
    if (rules.handlePsdBundles) {
      pills.push({ text: t("editor.pill_psd_bundles"), cls: "pill-ext", designTag: "Bundles PSD/AI" });
    }
    if (rules.groupSubfoldersByExt) {
      pills.push({ text: t("editor.pill_subfolders_ext"), cls: "pill-ext", designTag: "Subpastas: EXT" });
    }
    var nodeSrcMode = "off";
    if (nodeSrcMode !== "off") {
      pills.push({ text: getSourceModeLabel(nodeSrcMode), cls: "pill-ext", designTag: "Origem: Ambos" });
    } else if (false && rules.groupBySourceFolder) {
      pills.push({ text: t("editor.pill_source_folder"), cls: "pill-ext", designTag: "Pasta Origem" });
    }

    var customExts = extractCustomExtsFromRules(rules);
    if (customExts.length > 0) {
      var preview = customExts.slice(0, 4).map(function (e) { return "." + e; }).join(", ");
      if (customExts.length > 4) {
        preview += " +" + (customExts.length - 4);
      }
      pills.push({ text: preview, cls: "pill-ext", designTag: preview });
    }

    if (rules.catchOthers) {
      pills.push({ text: t("editor.pill_fallback_others"), cls: "pill-fallback", designTag: "Fallback: OTHERS" });
    }

    if (rules.nameFilter && String(rules.nameFilter).trim() !== "") {
      var prefix = rules.nameFilterMode === "regex" ? t("editor.pill_regex_prefix") : t("editor.pill_name_prefix");
      pills.push({ text: prefix + " " + rules.nameFilter, cls: "pill-name", designTag: "Nome: " + rules.nameFilter });
    }

    return pills;
  }

  function renderTree() {
    treeRootList.innerHTML = "";
    if (!currentPreset || !Array.isArray(currentPreset.tree)) return;

    var usePrefix = Boolean(currentPreset.settings.usePrefixNumbering);

    function createNodesDom(nodesArray, containerUl) {
      // Pré-calcular sequência apenas entre os nós que possuem useNumbering !== false
      var seqCounter = 0;
      var nodeSeqMap = {};
      for (var s = 0; s < nodesArray.length; s++) {
        if (nodesArray[s].useNumbering !== false) {
          seqCounter++;
          nodeSeqMap[nodesArray[s].id] = seqCounter;
        }
      }

      for (var i = 0; i < nodesArray.length; i++) {
        (function (node, idx, siblings) {
          var li = document.createElement("li");

          var row = document.createElement("div");
          row.className = "tree-row";
          row.setAttribute("data-tf-design", "folder-row");
          row.setAttribute("data-node-id", node.id);

          // 0. Alça de Arraste (Drag Handle)
          var dragHandle = document.createElement("span");
          dragHandle.className = "drag-handle";
          dragHandle.setAttribute("data-tf-design", "folder-drag-handle");
          dragHandle.textContent = "⋮⋮";
          dragHandle.title = t("editor.drag_title");
          dragHandle.setAttribute("draggable", "true");

          dragHandle.addEventListener("dragstart", function (ev) {
            draggedNodeId = node.id;
            row.classList.add("dragging");
            if (ev.dataTransfer) {
              ev.dataTransfer.effectAllowed = "move";
              ev.dataTransfer.setData("text/plain", node.id);
            }
          });

          dragHandle.addEventListener("dragend", function () {
            draggedNodeId = null;
            row.classList.remove("dragging");
            clearAllDragOverIndicators();
          });

          row.appendChild(dragHandle);

          // Listeners de Drop no Container da Linha (row)
          row.addEventListener("dragover", function (ev) {
            if (!draggedNodeId || draggedNodeId === node.id) return;
            var draggedInfo = findNodeAndParentById(currentPreset.tree, draggedNodeId);
            if (!draggedInfo) return;

            // Evitar soltar nó pai dentro de si mesmo ou seus próprios filhos
            if (isDescendantOf(node, draggedInfo.node)) return;

            ev.preventDefault();
            if (ev.dataTransfer) {
              ev.dataTransfer.dropEffect = "move";
            }

            var rect = row.getBoundingClientRect();
            var relY = ev.clientY - rect.top;
            var height = rect.height;

            clearAllDragOverIndicators();

            // Zonas de Drop: 25% Superior = Antes, 50% Centro = Dentro da pasta, 25% Inferior = Depois
            if (relY < height * 0.25) {
              row.classList.add("drag-over-before");
            } else if (relY > height * 0.75) {
              row.classList.add("drag-over-after");
            } else {
              row.classList.add("drag-over-inside");
            }
          });

          row.addEventListener("dragleave", function (ev) {
            // Só limpa se o ponteiro realmente saiu dos limites deste elemento
            var rect = row.getBoundingClientRect();
            if (
              ev.clientX < rect.left ||
              ev.clientX >= rect.right ||
              ev.clientY < rect.top ||
              ev.clientY >= rect.bottom
            ) {
              row.classList.remove("drag-over-before", "drag-over-after", "drag-over-inside");
            }
          });

          row.addEventListener("drop", function (ev) {
            ev.preventDefault();
            ev.stopPropagation();

            if (!draggedNodeId || draggedNodeId === node.id) {
              clearAllDragOverIndicators();
              return;
            }

            var draggedInfo = findNodeAndParentById(currentPreset.tree, draggedNodeId);
            if (!draggedInfo) {
              clearAllDragOverIndicators();
              return;
            }

            if (isDescendantOf(node, draggedInfo.node)) {
              setStatus(t("editor.err_move_descendant"), "warning");
              clearAllDragOverIndicators();
              return;
            }

            var rect = row.getBoundingClientRect();
            var relY = ev.clientY - rect.top;
            var height = rect.height;
            var dropMode = "inside";
            if (relY < height * 0.25) {
              dropMode = "before";
            } else if (relY > height * 0.75) {
              dropMode = "after";
            }

            clearAllDragOverIndicators();

            // 1. Remover o item da sua localização de origem
            draggedInfo.parentArray.splice(draggedInfo.index, 1);

            // 2. Inserir na nova posição conforme dropMode
            if (dropMode === "inside") {
              if (!Array.isArray(node.children)) {
                node.children = [];
              }
              node.children.push(draggedInfo.node);
              collapsedNodeIds[node.id] = false; // expandir para ver o item solto
              setStatus(t("editor.status_moved_inside", { src: draggedInfo.node.name, dest: node.name }), "success");
            } else {
              // Localizar o novo índice do nó destino (caso a remoção tenha afetado a mesma lista de irmãos)
              var targetIdx = siblings.indexOf(node);
              if (targetIdx === -1) targetIdx = idx;

              if (dropMode === "before") {
                siblings.splice(targetIdx, 0, draggedInfo.node);
                setStatus(t("editor.status_moved_before", { src: draggedInfo.node.name, dest: node.name }), "success");
              } else {
                siblings.splice(targetIdx + 1, 0, draggedInfo.node);
                setStatus(t("editor.status_moved_after", { src: draggedInfo.node.name, dest: node.name }), "success");
              }
            }

            draggedNodeId = null;
            setDirty(true);
            renderTree();
          });

          // 1. Botão Expandir / Recolher
          var hasChildren = Array.isArray(node.children) && node.children.length > 0;
          var isCollapsed = Boolean(collapsedNodeIds[node.id]);
          var collapseBtn = document.createElement("button");
          collapseBtn.type = "button";
          collapseBtn.setAttribute("data-tf-design", "folder-collapse");
          collapseBtn.className = "collapse-btn" + (hasChildren ? "" : " empty");
          collapseBtn.textContent = isCollapsed ? "▸" : "▾";
          collapseBtn.title = t(isCollapsed ? "editor.expand_subfolders" : "editor.collapse_subfolders");
          collapseBtn.addEventListener("click", function () {
            collapsedNodeIds[node.id] = !collapsedNodeIds[node.id];
            renderTree();
          });
          row.appendChild(collapseBtn);

          // 2. Seletor de Color Label do Host (0 a 16)
          var labelInfo = presetManager.getLabelInfo(node.label);
          var swatchBtn = document.createElement("button");
          swatchBtn.type = "button";
          swatchBtn.setAttribute("data-tf-design", "folder-label-swatch");
          swatchBtn.className = "label-swatch-btn";
          swatchBtn.style.backgroundColor = labelInfo.color;
          swatchBtn.title = t("editor.color_title", { host: hostAppName, color: getLabelDisplayName(labelInfo) });
          swatchBtn.addEventListener("click", function (ev) {
            ev.stopPropagation();
            openColorLabelPopover(node.id, swatchBtn);
          });
          row.appendChild(swatchBtn);

          // 3. Badge e Controle de Numeração Individual (01_ / OFF)
          var isNodeNumbered = (node.useNumbering !== false);
          var isPrefixActive = Boolean(isNodeNumbered && usePrefix);
          var prefixBadge = document.createElement("button");
          prefixBadge.type = "button";
          prefixBadge.setAttribute("data-tf-design", isPrefixActive ? "folder-prefix" : "folder-prefix-off");
          prefixBadge.className = "prefix-preview" + (isPrefixActive ? "" : " prefix-off");

          if (isNodeNumbered) {
            var mySeq = nodeSeqMap[node.id] || (idx + 1);
            var numStr = mySeq < 10 ? "0" + mySeq : String(mySeq);
            prefixBadge.textContent = usePrefix ? (numStr + "_") : "OFF";
            prefixBadge.title = t("editor.prefix_on_title", { prefix: usePrefix ? numStr + "_" : "01_" });
          } else {
            prefixBadge.textContent = "OFF";
            prefixBadge.title = t("editor.prefix_off_title");
          }

          prefixBadge.addEventListener("click", function (ev) {
            ev.stopPropagation();
            node.useNumbering = !isNodeNumbered;
            setDirty(true);
            renderTree();
          });
          row.appendChild(prefixBadge);

          // 4. Input do Nome da Pasta
          var nameInput = document.createElement("input");
          nameInput.type = "text";
          nameInput.setAttribute("data-tf-design", "folder-name-input");
          nameInput.className = "folder-name-input";
          nameInput.value = node.name || "";
          nameInput.placeholder = t("editor.folder_name_placeholder");
          nameInput.addEventListener("input", function () {
            node.name = nameInput.value;
            setDirty(true);
          });
          row.appendChild(nameInput);

          // 5. Botão / Área de Regras e Filtros
          var rulesBtn = document.createElement("button");
          rulesBtn.type = "button";
          rulesBtn.setAttribute("data-tf-design", "folder-rules-summary");
          rulesBtn.className = "rules-summary-btn";
          rulesBtn.title = t("editor.rules_btn_title");

          var pills = buildRuleSummaryElements(node);
          if (pills.length === 0) {
            var emptyHint = document.createElement("span");
            emptyHint.className = "rule-empty-hint";
            emptyHint.setAttribute("data-tf-design", "folder-rules-empty");
            emptyHint.textContent = t(hasChildren ? "editor.rules_empty_container" : "editor.rules_empty_leaf");
            rulesBtn.appendChild(emptyHint);
          } else {
            for (var p = 0; p < pills.length; p++) {
              var pillEl = document.createElement("span");
              pillEl.className = "rule-pill " + (pills[p].cls || "");
              pillEl.textContent = pills[p].text;
              pillEl.setAttribute("data-tf-design", "tag-" + encodeURIComponent(pills[p].designTag || pills[p].text));
              rulesBtn.appendChild(pillEl);
            }
          }

          rulesBtn.addEventListener("click", function () {
            openRulesModalForNode(node.id);
          });
          row.appendChild(rulesBtn);

          // 6. Controles em linha: Subir, Descer, + Subpasta, - Remover
          var actionsDiv = document.createElement("div");
          actionsDiv.className = "row-actions";

          var btnUp = document.createElement("button");
          btnUp.type = "button";
          btnUp.className = "tf-btn tf-btn--ghost tf-btn--mini row-btn";
          btnUp.setAttribute("data-tf-design", "folder-up");
          btnUp.textContent = "↑";
          btnUp.title = t("editor.move_up_title");
          btnUp.disabled = (idx === 0);
          btnUp.addEventListener("click", function () {
            if (idx > 0) {
              var temp = siblings[idx - 1];
              siblings[idx - 1] = siblings[idx];
              siblings[idx] = temp;
              setDirty(true);
              renderTree();
            }
          });
          actionsDiv.appendChild(btnUp);

          var btnDown = document.createElement("button");
          btnDown.type = "button";
          btnDown.className = "tf-btn tf-btn--ghost tf-btn--mini row-btn";
          btnDown.setAttribute("data-tf-design", "folder-down");
          btnDown.textContent = "↓";
          btnDown.title = t("editor.move_down_title");
          btnDown.disabled = (idx === siblings.length - 1);
          btnDown.addEventListener("click", function () {
            if (idx < siblings.length - 1) {
              var temp = siblings[idx + 1];
              siblings[idx + 1] = siblings[idx];
              siblings[idx] = temp;
              setDirty(true);
              renderTree();
            }
          });
          actionsDiv.appendChild(btnDown);

          var btnAddChild = document.createElement("button");
          btnAddChild.type = "button";
          btnAddChild.className = "tf-btn tf-btn--ghost tf-btn--mini row-btn add-child";
          btnAddChild.setAttribute("data-tf-design", "folder-add");
          btnAddChild.textContent = "+";
          btnAddChild.title = t("editor.add_child_title", { name: node.name });
          btnAddChild.addEventListener("click", function () {
            if (!Array.isArray(node.children)) {
              node.children = [];
            }
            var newChild = presetManager.createEmptyNode(t("editor.default_subfolder_name"), node.label || 0);
            node.children.push(newChild);
            collapsedNodeIds[node.id] = false;
            setDirty(true);
            renderTree();
            setStatus(t("editor.status_child_added", { name: node.name }), "success");
          });
          actionsDiv.appendChild(btnAddChild);

          var btnRemove = document.createElement("button");
          btnRemove.type = "button";
          btnRemove.className = "tf-btn tf-btn--ghost tf-btn--mini row-btn remove-node";
          btnRemove.setAttribute("data-tf-design", "folder-remove");
          btnRemove.textContent = "−";
          btnRemove.title = t("editor.remove_folder_title", { name: node.name });
          btnRemove.addEventListener("click", function () {
            var childCount = (node.children && node.children.length) ? node.children.length : 0;
            var msg = childCount > 0
              ? t("editor.confirm_remove_with_children", { name: node.name, count: childCount })
              : t("editor.confirm_remove_single", { name: node.name });
            openConfirmModal(t("editor.confirm_remove_title"), msg, function () {
              siblings.splice(idx, 1);
              setDirty(true);
              renderTree();
              setStatus(t("editor.status_folder_removed", { name: node.name }), "warning");
            });
          });
          actionsDiv.appendChild(btnRemove);

          row.appendChild(actionsDiv);
          li.appendChild(row);

          // Renderizar subpastas recursivamente
          if (hasChildren && !isCollapsed) {
            var childUl = document.createElement("ul");
            childUl.className = "tree-children";
            createNodesDom(node.children, childUl);
            li.appendChild(childUl);
          }

          containerUl.appendChild(li);
        })(nodesArray[i], i, nodesArray);
      }
    }

    createNodesDom(currentPreset.tree, treeRootList);

    // Suporte para soltar pasta na área vazia da árvore (torna-se pasta raiz ao final)
    treeRootList.ondragover = function (ev) {
      if (!draggedNodeId) return;
      if (ev.target === treeRootList || ev.target.classList.contains("tree-scroll-area")) {
        ev.preventDefault();
        if (ev.dataTransfer) ev.dataTransfer.dropEffect = "move";
      }
    };

    treeRootList.ondrop = function (ev) {
      if (!draggedNodeId) return;
      if (ev.target === treeRootList || ev.target.classList.contains("tree-scroll-area")) {
        ev.preventDefault();
        var draggedInfo = findNodeAndParentById(currentPreset.tree, draggedNodeId);
        if (draggedInfo) {
          draggedInfo.parentArray.splice(draggedInfo.index, 1);
          currentPreset.tree.push(draggedInfo.node);
          clearAllDragOverIndicators();
          draggedNodeId = null;
          setDirty(true);
          renderTree();
          setStatus(t("editor.status_moved_root"), "success");
        }
      }
    };
  }

  // Popover de Seleção de Color Label (16 cores do AE + None)
  function openColorLabelPopover(nodeId, anchorEl) {
    activeColorPopoverNodeId = nodeId;
    var found = findNodeAndParentById(currentPreset.tree, nodeId);
    if (!found) return;

    labelPopover.innerHTML = "";
    var labels = presetManager.getLabelsList();
    for (var i = 0; i < labels.length; i++) {
      (function (lbl) {
        var item = document.createElement("div");
        item.className = "label-option" + (found.node.label === lbl.index ? " active" : "");

        var dot = document.createElement("span");
        dot.className = "label-option-dot";
        dot.style.backgroundColor = lbl.color;

        var txt = document.createElement("span");
        txt.textContent = getLabelDisplayName(lbl);

        item.appendChild(dot);
        item.appendChild(txt);

        item.addEventListener("click", function (ev) {
          ev.stopPropagation();
          found.node.label = lbl.index;
          closeColorLabelPopover();
          setDirty(true);
          renderTree();
        });

        labelPopover.appendChild(item);
      })(labels[i]);
    }

    labelPopover.style.display = "block";
    var rect = anchorEl.getBoundingClientRect();
    var popHeight = 290;
    var topPos = rect.bottom + 4;
    if (topPos + popHeight > window.innerHeight) {
      topPos = Math.max(8, rect.top - popHeight - 4);
    }
    var leftPos = Math.min(rect.left, window.innerWidth - 205);
    labelPopover.style.top = topPos + "px";
    labelPopover.style.left = Math.max(8, leftPos) + "px";
  }

  function closeColorLabelPopover() {
    labelPopover.style.display = "none";
    activeColorPopoverNodeId = null;
  }

  document.addEventListener("click", function () {
    closeColorLabelPopover();
  });

  // Sincronização visual dos tiles de regra: a classe .active alimenta o componente
  // .tf-toggle (theme.css), compartilhado com os toggles do painel principal.
  var allRuleToggleLabels = document.querySelectorAll(".rule-toggle-btn");

  function syncAllRuleToggleButtons() {
    for (var i = 0; i < allRuleToggleLabels.length; i++) {
      var lbl = allRuleToggleLabels[i];
      var chk = lbl.querySelector('input[type="checkbox"]');
      if (chk) {
        lbl.classList.toggle("active", Boolean(chk.checked));
      }
    }
  }

  for (var tIdx = 0; tIdx < allRuleToggleLabels.length; tIdx++) {
    (function (lbl) {
      var chk = lbl.querySelector('input[type="checkbox"]');
      if (chk) {
        chk.addEventListener("change", function () {
          if (chk === chkRuleGroupBySourceFolder) {
            var curM = chkRuleGroupBySourceFolder.getAttribute("data-source-mode") || "both";
            var lastM = chkRuleGroupBySourceFolder.getAttribute("data-last-active-mode") || "both";
            setModalSourceFolderMode(curM === "off" ? lastM : "off");
            return;
          }
          lbl.classList.toggle("active", Boolean(chk.checked));
        });
      }
    })(allRuleToggleLabels[tIdx]);
  }

  // Tooltip de informação ao deixar o mouse sobre os botões de regra
  var tooltipHoverTimer = null;

  function hideRuleTooltip() {
    if (tooltipHoverTimer) {
      clearTimeout(tooltipHoverTimer);
      tooltipHoverTimer = null;
    }
    if (ruleInfoTooltip) {
      ruleInfoTooltip.style.display = "none";
    }
  }

  function showTooltipForElement(targetEl) {
    var text = targetEl.getAttribute("data-tooltip");
    if (!text || !ruleInfoTooltip) return;
    ruleInfoTooltip.textContent = text;
    ruleInfoTooltip.style.display = "block";

    var rect = targetEl.getBoundingClientRect();
    var tipRect = ruleInfoTooltip.getBoundingClientRect();
    var topPos = rect.top - tipRect.height - 6;
    if (topPos < 8) {
      topPos = rect.bottom + 6;
    }
    var leftPos = rect.left + rect.width / 2 - tipRect.width / 2;
    if (leftPos + tipRect.width > window.innerWidth - 10) {
      leftPos = window.innerWidth - tipRect.width - 10;
    }
    if (leftPos < 10) {
      leftPos = 10;
    }
    ruleInfoTooltip.style.top = Math.round(topPos) + "px";
    ruleInfoTooltip.style.left = Math.round(leftPos) + "px";
  }

  for (var infIdx = 0; infIdx < allRuleToggleLabels.length; infIdx++) {
    (function (tileEl) {
      tileEl.addEventListener("mouseenter", function () {
        if (tooltipHoverTimer) clearTimeout(tooltipHoverTimer);
        tooltipHoverTimer = setTimeout(function () {
          showTooltipForElement(tileEl);
        }, 220);
      });
      tileEl.addEventListener("mouseleave", hideRuleTooltip);
    })(allRuleToggleLabels[infIdx]);
  }

  // Modal de Regras e Filtros V2 — Caixa Inline de Formatos Específicos (Seção 1)
  function updateClearExtsButtonVisibility() {
    if (btnClearAllExts) {
      btnClearAllExts.style.display = modalCustomExts.length > 0 ? "inline-flex" : "none";
    }
  }

  function renderModalCustomExts() {
    if (!extChipsList) return;
    extChipsList.innerHTML = "";
    updateClearExtsButtonVisibility();

    if (inpNewExtension) {
      inpNewExtension.placeholder = modalCustomExts.length === 0 ? t("editor.ext_placeholder") : "";
    }

    for (var i = 0; i < modalCustomExts.length; i++) {
      (function (ext, idx) {
        var tag = document.createElement("span");
        tag.className = "ext-tag";

        var label = document.createElement("span");
        label.textContent = "." + ext;

        var btnRem = document.createElement("button");
        btnRem.type = "button";
        btnRem.textContent = "×";
        btnRem.title = t("editor.remove_ext_title", { ext: ext });
        btnRem.addEventListener("click", function (ev) {
          ev.stopPropagation();
          modalCustomExts.splice(idx, 1);
          renderModalCustomExts();
        });

        tag.appendChild(label);
        tag.appendChild(btnRem);
        extChipsList.appendChild(tag);
      })(modalCustomExts[i], i);
    }
  }

  function addCustomExtensionsFromString(rawStr) {
    if (!rawStr) return;
    var parts = String(rawStr).split(/[\s,;]+/);
    var changed = false;
    for (var i = 0; i < parts.length; i++) {
      var clean = parts[i].trim().replace(/^\.+/, "").toLowerCase();
      if (clean && modalCustomExts.indexOf(clean) === -1) {
        modalCustomExts.push(clean);
        changed = true;
      }
    }
    if (changed) {
      renderModalCustomExts();
    }
  }

  if (extTagsContainer && inpNewExtension) {
    extTagsContainer.addEventListener("click", function (ev) {
      if (ev.target && ev.target.tagName === "BUTTON") return;
      inpNewExtension.focus();
    });
  }

  // Modal de Regras e Filtros — Tags de Nomenclatura
  function renderModalNameTags() {
    if (!nameTagsContainer) return;
    nameTagsContainer.innerHTML = "";
    if (btnClearAllNameTags) {
      btnClearAllNameTags.style.display = modalWorkingNameTags.length > 0 ? "inline-flex" : "none";
    }

    if (modalWorkingNameTags.length === 0) {
      var emptyMsg = document.createElement("span");
      emptyMsg.className = "rule-empty-hint";
      emptyMsg.textContent = t("editor.name_filter_empty");
      nameTagsContainer.appendChild(emptyMsg);
      return;
    }

    for (var i = 0; i < modalWorkingNameTags.length; i++) {
      (function (word, idx) {
        var tag = document.createElement("span");
        tag.className = "ext-tag";

        var label = document.createElement("span");
        label.textContent = word;

        var btnRem = document.createElement("button");
        btnRem.type = "button";
        btnRem.textContent = "×";
        btnRem.title = t("editor.remove_name_tag_title", { word: word });
        btnRem.addEventListener("click", function () {
          modalWorkingNameTags.splice(idx, 1);
          renderModalNameTags();
        });

        tag.appendChild(label);
        tag.appendChild(btnRem);
        nameTagsContainer.appendChild(tag);
      })(modalWorkingNameTags[i], i);
    }
  }

  function addNameTagsFromInputString(rawStr) {
    if (!rawStr) return;
    var parts = String(rawStr).split(/[,;]+/);
    for (var i = 0; i < parts.length; i++) {
      var clean = parts[i].trim();
      if (!clean) continue;
      var exists = false;
      for (var j = 0; j < modalWorkingNameTags.length; j++) {
        if (modalWorkingNameTags[j].toLowerCase() === clean.toLowerCase()) {
          exists = true;
          break;
        }
      }
      if (!exists) {
        modalWorkingNameTags.push(clean);
      }
    }
    renderModalNameTags();
  }

  function openRulesModalForNode(nodeId) {
    var found = findNodeAndParentById(currentPreset.tree, nodeId);
    if (!found) return;
    editingRulesNodeId = nodeId;

    var node = found.node;
    var rules = node.rules || {};
    var lblInfo = presetManager.getLabelInfo(node.label);

    rulesModalSwatch.style.backgroundColor = lblInfo.color;
    rulesModalTitleText.textContent = t("editor.rules_modal_title", { name: node.name });

    var activeTypes = Array.isArray(rules.types) ? rules.types : [];
    for (var i = 0; i < ruleTypeCheckboxes.length; i++) {
      var chk = ruleTypeCheckboxes[i];
      if (chk.value === "Videos") {
        // "Vídeos / Footages" unifica Videos + ImageSequences
        chk.checked = (activeTypes.indexOf("Videos") !== -1 || activeTypes.indexOf("ImageSequences") !== -1);
      } else {
        chk.checked = (activeTypes.indexOf(chk.value) !== -1);
      }
    }

    chkRuleGroupExt.checked = Boolean(rules.groupSubfoldersByExt);
    if (chkRuleGroupBySourceFolder) {
      setModalSourceFolderMode(getNodeSourceMode(rules));
    }
    chkRuleGroupByMainComp.checked = Boolean(rules.groupByMainComp);
    chkRulePsdBundles.checked = Boolean(rules.handlePsdBundles);
    chkRuleCatchOthers.checked = Boolean(rules.catchOthers);

    syncAllRuleToggleButtons();

    modalCustomExts = extractCustomExtsFromRules(rules);
    renderModalCustomExts();

    modalWorkingNameTags = [];
    if (rules.nameFilter && String(rules.nameFilter).trim() !== "") {
      addNameTagsFromInputString(String(rules.nameFilter));
    } else {
      renderModalNameTags();
    }

    if (inpNewExtension) inpNewExtension.value = "";
    if (inpNewNameTag) inpNewNameTag.value = "";

    rulesModalBackdrop.classList.add("open");
  }

  function closeRulesModal() {
    hideRuleTooltip();
    rulesModalBackdrop.classList.remove("open");
    editingRulesNodeId = null;
  }

  btnCloseRulesModalX.addEventListener("click", closeRulesModal);
  btnCancelRulesModal.addEventListener("click", closeRulesModal);

  if (inpNewExtension) {
    inpNewExtension.addEventListener("keydown", function (ev) {
      var isSpace = (ev.key === " " || ev.code === "Space" || ev.keyCode === 32);
      var isCommitKey = isSpace || ev.key === "Enter" || ev.key === "," || ev.key === ";";
      if (isCommitKey) {
        ev.preventDefault();
        if (inpNewExtension.value.trim() !== "") {
          addCustomExtensionsFromString(inpNewExtension.value);
        }
        inpNewExtension.value = "";
        return;
      }
      if (ev.key === "Backspace" && inpNewExtension.value === "" && modalCustomExts.length > 0) {
        ev.preventDefault();
        modalCustomExts.pop();
        renderModalCustomExts();
      }
    });

    inpNewExtension.addEventListener("input", function () {
      if (/[\s,;]$/.test(inpNewExtension.value)) {
        addCustomExtensionsFromString(inpNewExtension.value);
        inpNewExtension.value = "";
      }
    });
  }

  if (btnClearAllExts) {
    btnClearAllExts.addEventListener("click", function () {
      modalCustomExts = [];
      renderModalCustomExts();
    });
  }

  if (btnAddNameTag) {
    btnAddNameTag.addEventListener("click", function () {
      addNameTagsFromInputString(inpNewNameTag.value);
      inpNewNameTag.value = "";
      inpNewNameTag.focus();
    });
  }

  if (inpNewNameTag) {
    inpNewNameTag.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        addNameTagsFromInputString(inpNewNameTag.value);
        inpNewNameTag.value = "";
      }
    });
  }

  if (btnClearAllNameTags) {
    btnClearAllNameTags.addEventListener("click", function () {
      modalWorkingNameTags = [];
      renderModalNameTags();
    });
  }

  btnApplyRulesModal.addEventListener("click", function () {
    if (!editingRulesNodeId) return;
    var found = findNodeAndParentById(currentPreset.tree, editingRulesNodeId);
    if (!found) return;

    // Se o usuário digitou um formato específico e não apertou Espaço/Enter, salva também
    if (inpNewExtension && inpNewExtension.value.trim() !== "") {
      addCustomExtensionsFromString(inpNewExtension.value);
      inpNewExtension.value = "";
    }

    // Se o usuário digitou algo no input de nome e não clicou em [+], adiciona também
    if (inpNewNameTag && inpNewNameTag.value.trim() !== "") {
      addNameTagsFromInputString(inpNewNameTag.value);
      inpNewNameTag.value = "";
    }

    var selectedTypes = [];
    for (var i = 0; i < ruleTypeCheckboxes.length; i++) {
      if (ruleTypeCheckboxes[i].checked) {
        var val = ruleTypeCheckboxes[i].value;
        selectedTypes.push(val);
        if (val === "Videos" && selectedTypes.indexOf("ImageSequences") === -1) {
          selectedTypes.push("ImageSequences");
        }
      }
    }

    var stdPack = collectStandardPackExtsForTypes(selectedTypes, false);
    var finalExtensions = stdPack.list.slice();
    for (var c = 0; c < modalCustomExts.length; c++) {
      if (finalExtensions.indexOf(modalCustomExts[c]) === -1) {
        finalExtensions.push(modalCustomExts[c]);
      }
    }

    found.node.rules = {
      types: selectedTypes,
      extensions: finalExtensions,
      customExtensions: modalCustomExts.slice(),
      groupSubfoldersByExt: chkRuleGroupExt.checked,
      groupSubfoldersByExt: chkRuleGroupExt.checked,
      sourceFolderMode: (currentPreset && currentPreset.settings) ? getNodeSourceMode(currentPreset.settings) : "both",
      groupBySourceFolder: ((currentPreset && currentPreset.settings) ? getNodeSourceMode(currentPreset.settings) : "both") !== "off",
      groupByMainComp: chkRuleGroupByMainComp.checked,
      handlePsdBundles: chkRulePsdBundles.checked,
      catchOthers: chkRuleCatchOthers.checked,
      nameFilterMode: "contains",
      nameFilter: modalWorkingNameTags.join(", ")
    };

    closeRulesModal();
    syncGroupBySourceToggleState();
    setDirty(true);
    renderTree();
    setStatus(t("editor.status_rules_applied", { name: found.node.name }), "success");
  });

  // Modal de Confirmação
  function openConfirmModal(title, message, onConfirm) {
    confirmModalTitle.textContent = title || t("editor.confirm_title");
    confirmModalMessage.textContent = message || "";
    pendingConfirmCallback = onConfirm;
    confirmModalBackdrop.classList.add("open");
  }

  function closeConfirmModal() {
    confirmModalBackdrop.classList.remove("open");
    pendingConfirmCallback = null;
  }

  btnCancelConfirm.addEventListener("click", closeConfirmModal);
  btnAcceptConfirm.addEventListener("click", function () {
    var cb = pendingConfirmCallback;
    closeConfirmModal();
    if (typeof cb === "function") cb();
  });

  // Modal Salvar Como Novo / Renomear Preset
  var saveAsModalMode = "saveAs";
  var lblSaveAsTitle = document.getElementById("lblSaveAsTitle");
  var lblSaveAsInstruction = document.getElementById("lblSaveAsInstruction");

  function openSaveAsModal(defaultSuggestedName) {
    saveAsModalMode = "saveAs";
    if (lblSaveAsTitle) lblSaveAsTitle.textContent = t("editor.save_as_title");
    if (lblSaveAsInstruction) lblSaveAsInstruction.textContent = t("editor.save_as_instruction");
    if (btnConfirmSaveAs) btnConfirmSaveAs.innerHTML = "<span>" + t("editor.btn_save") + "</span>";
    inpSaveAsName.value = defaultSuggestedName || "";
    saveAsModalBackdrop.classList.add("open");
    setTimeout(function () {
      inpSaveAsName.focus();
      inpSaveAsName.select();
    }, 40);
  }

  function openRenamePresetModal() {
    if (!currentPreset || currentPreset.presetName === PresetManager.DEFAULT_PRESET_NAME || currentPreset.isBuiltIn) {
      return;
    }
    saveAsModalMode = "rename";
    if (lblSaveAsTitle) lblSaveAsTitle.textContent = t("editor.rename_title");
    if (lblSaveAsInstruction) lblSaveAsInstruction.textContent = t("editor.rename_instruction", { name: currentPreset.presetName });
    if (btnConfirmSaveAs) btnConfirmSaveAs.innerHTML = "<span>" + t("editor.btn_rename") + "</span>";
    inpSaveAsName.value = currentPreset.presetName;
    saveAsModalBackdrop.classList.add("open");
    setTimeout(function () {
      inpSaveAsName.focus();
      inpSaveAsName.select();
    }, 40);
  }

  function closeSaveAsModal() {
    saveAsModalBackdrop.classList.remove("open");
  }

  btnCancelSaveAs.addEventListener("click", function () {
    closeAfterSaveAs = false;
    closeSaveAsModal();
  });

  function executeSaveAs() {
    var newName = inpSaveAsName.value.trim();
    if (!newName) {
      setStatus(t("editor.status_invalid_preset_name"), "warning");
      return;
    }
    if (newName.toLowerCase() === PresetManager.DEFAULT_PRESET_NAME.toLowerCase() || newName.toLowerCase() === "[default]") {
      setStatus(t("editor.status_reserved_default_name"), "warning");
      return;
    }

    if (saveAsModalMode === "rename") {
      var oldName = currentPreset ? currentPreset.presetName : "";
      if (!oldName || oldName === PresetManager.DEFAULT_PRESET_NAME || currentPreset.isBuiltIn) {
        closeSaveAsModal();
        return;
      }
      if (newName === oldName) {
        closeSaveAsModal();
        return;
      }
      var renameWillOverwrite = (newName.toLowerCase() !== oldName.toLowerCase()) && presetManager.presetExists(newName);
      if (renameWillOverwrite) {
        openConfirmModal(
          t("editor.confirm_overwrite_title"),
          t("editor.confirm_overwrite_rename", { newName: newName, oldName: oldName }),
          function () {
            doRenamePreset(oldName, newName);
          }
        );
        return;
      }
      doRenamePreset(oldName, newName);
      return;
    }

    // Sobrescrever outro preset é destrutivo: confirma antes (AGENTS §4)
    var willOverwrite = false;
    if (currentPreset && newName.toLowerCase() !== String(currentPreset.presetName).toLowerCase()) {
      willOverwrite = presetManager.presetExists(newName);
    }
    if (willOverwrite) {
      openConfirmModal(
        t("editor.confirm_overwrite_title"),
        t("editor.confirm_overwrite_save_as", { newName: newName }),
        function () {
          doSaveAs(newName);
        }
      );
      return;
    }

    doSaveAs(newName);
  }

  function doRenamePreset(oldName, newName) {
    currentPreset.presetName = newName;
    currentPreset.isBuiltIn = false;
    currentPreset = presetManager.savePreset(currentPreset);
    if (reportSaveError()) {
      currentPreset.presetName = oldName;
      return;
    }
    if (oldName.toLowerCase() !== newName.toLowerCase()) {
      try {
        presetManager.deletePreset(oldName);
      } catch (eDelOld) { }
    }
    presetManager.setActivePresetName(currentPreset.presetName);
    closeSaveAsModal();
    loadSelectedPresetIntoEditor(currentPreset.presetName);
    setStatus(t("editor.status_renamed", { name: currentPreset.presetName }), "success");
    reportSaveWarning();
    try {
      if (window.parent && window.parent !== window && typeof window.parent.onPresetBuilderUpdated === "function") {
        window.parent.onPresetBuilderUpdated(currentPreset.presetName);
      }
    } catch (eSyncRename) { }
  }

  function doSaveAs(newName) {
    currentPreset.presetName = newName;
    currentPreset.isBuiltIn = false;
    currentPreset = presetManager.savePreset(currentPreset);
    if (reportSaveError()) return;
    closeSaveAsModal();
    loadSelectedPresetIntoEditor(currentPreset.presetName);
    setStatus(t("editor.status_saved_as", { name: currentPreset.presetName }), "success");
    reportSaveWarning();
    try {
      if (window.parent && window.parent !== window && typeof window.parent.onPresetBuilderUpdated === "function") {
        window.parent.onPresetBuilderUpdated(currentPreset.presetName);
      }
    } catch (eSync2) { }
    if (closeAfterSaveAs) {
      closeAfterSaveAs = false;
      closeEditorWindow();
    }
  }

  btnConfirmSaveAs.addEventListener("click", executeSaveAs);
  inpSaveAsName.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") {
      ev.preventDefault();
      executeSaveAs();
    }
  });

  // Eventos da Barra Superior e Configurações
  presetSelect.addEventListener("change", function () {
    var targetName = presetSelect.value;

    var applySwitch = function () {
      presetManager.setActivePresetName(targetName);
      loadSelectedPresetIntoEditor(targetName);
      setStatus(t("editor.status_loaded", { name: targetName }), "");
    };

    if (isDirty) {
      // Não descartar edições não salvas em silêncio: o <select> volta a mostrar o
      // preset real e a troca só acontece se o usuário confirmar.
      if (currentPreset) presetSelect.value = currentPreset.presetName;
      openConfirmModal(
        t("editor.confirm_unsaved_title"),
        t("editor.confirm_unsaved_switch", { name: currentPreset ? currentPreset.presetName : "" }),
        applySwitch
      );
      return;
    }

    applySwitch();
  });

  chkUsePrefixNumbering.addEventListener("change", function () {
    if (!currentPreset) return;
    currentPreset.settings.usePrefixNumbering = chkUsePrefixNumbering.checked;
    renderTree();
    // NÃO gravar em disco aqui: o objeto em edição pode ter alterações não salvas
    // (árvore, regras, labels). Gravar neste ponto empurraria essas alterações para
    // o disco sem aviso. Marcamos como não salvo e deixamos o Salvar explícito.
    setDirty(true);
    setStatus(t("editor.status_numbering_updated"), "");
  });

  function applyMasterSourceMode(targetMode) {
    if (!currentPreset) return;
    if (!currentPreset.settings) currentPreset.settings = {};
    var gv = (targetMode !== "off");
    if (gv) {
      chkGroupBySourceFolder.setAttribute("data-last-active-mode", targetMode);
    }
    currentPreset.settings.sourceFolderMode = targetMode;
    currentPreset.settings.groupBySourceFolder = gv;
    (function applyAll(nodes) {
      for (var i = 0; i < (nodes || []).length; i++) {
        if (!nodes[i].rules) nodes[i].rules = {};
        nodes[i].rules.sourceFolderMode = targetMode;
        nodes[i].rules.groupBySourceFolder = gv;
        applyAll(nodes[i].children);
      }
    })(currentPreset.tree);
    var wasCleanBeforeToggle = !isDirty;
    syncGroupBySourceToggleState();
    renderTree();
    if (wasCleanBeforeToggle) {
      currentPreset = presetManager.savePreset(currentPreset);
      if (!reportSaveError()) {
        setDirty(false);
        setStatus(t("editor.status_source_saved", { mode: getSourceModeLabel(targetMode) }), "success");
        return;
      }
    }
    setDirty(true);
    setStatus(t("editor.status_source_updated", { mode: getSourceModeLabel(targetMode) }), "");
  }

  if (chkGroupBySourceFolder) {
    chkGroupBySourceFolder.addEventListener("change", function () {
      if (!currentPreset) return;
      var prevMasterMode = chkGroupBySourceFolder.getAttribute("data-source-mode") || "both";
      var lastActive = chkGroupBySourceFolder.getAttribute("data-last-active-mode") || "both";
      var nextMasterMode = (prevMasterMode === "off") ? lastActive : "off";
      applyMasterSourceMode(nextMasterMode);
      return;
      if (!currentPreset.settings) currentPreset.settings = {};
      var prevMasterMode = chkGroupBySourceFolder.getAttribute("data-source-mode") || "both";
      var nextMasterMode = (prevMasterMode === "partial") ? "both" : nextSourceMode(prevMasterMode);
      var gv = (nextMasterMode !== "off");
      currentPreset.settings.sourceFolderMode = nextMasterMode;
      currentPreset.settings.groupBySourceFolder = gv;
      (function applyAll(nodes) {
        for (var i = 0; i < (nodes || []).length; i++) {
          if (!nodes[i].rules) nodes[i].rules = {};
          nodes[i].rules.sourceFolderMode = nextMasterMode;
          nodes[i].rules.groupBySourceFolder = gv;
          applyAll(nodes[i].children);
        }
      })(currentPreset.tree);
      syncGroupBySourceToggleState();
      renderTree();
      setDirty(true);
      setStatus(t("editor.status_source_updated", { mode: getSourceModeLabel(nextMasterMode) }), "");
    });
  }

  if (chkSeparateAudioCategories) {
    chkSeparateAudioCategories.addEventListener("change", function () {
      if (!currentPreset) return;
      if (!currentPreset.settings) currentPreset.settings = {};
      currentPreset.settings.separateAudioCategories = chkSeparateAudioCategories.checked;
      syncAudioSubToggleState();
      setDirty(true);
      setStatus(t("editor.status_audio_cat_updated"), "");
    });
  }

  if (chkNumberAudioCategories) {
    chkNumberAudioCategories.addEventListener("change", function () {
      if (!currentPreset) return;
      if (!currentPreset.settings) currentPreset.settings = {};
      currentPreset.settings.numberAudioCategories = chkNumberAudioCategories.checked;
      setDirty(true);
      setStatus(t("editor.status_audio_num_updated"), "");
    });
  }

  btnAddTopFolder.addEventListener("click", function () {
    if (!currentPreset) return;
    var newNode = presetManager.createEmptyNode(t("editor.default_new_folder_name"), 8);
    currentPreset.tree.push(newNode);
    setDirty(true);
    renderTree();
    setStatus(t("editor.status_root_added"), "success");
  });

  // Salvar Preset Atual
  function saveCurrentPresetOrPromptNew(onSavedCallback) {
    if (!currentPreset) return;

    if (currentPreset.presetName === PresetManager.DEFAULT_PRESET_NAME || currentPreset.isBuiltIn) {
      // Se o usuário editou a estrutura do Default, oferecer salvar como novo preset para proteger o Default
      openSaveAsModal("Custom Clean");
      return;
    }

    currentPreset = presetManager.savePreset(currentPreset);
    if (reportSaveError()) {
      setDirty(true);
      return;
    }
    setDirty(false);
    refreshPresetSelectDropdown(currentPreset.presetName);
    setStatus(t("editor.status_saved", { name: currentPreset.presetName }), "success");
    reportSaveWarning();
    try {
      if (window.parent && window.parent !== window && typeof window.parent.onPresetBuilderUpdated === "function") {
        window.parent.onPresetBuilderUpdated(currentPreset.presetName);
      }
    } catch (eSync) { }
    if (typeof onSavedCallback === "function") {
      onSavedCallback();
    }
  }

  btnSaveAsPreset.addEventListener("click", function () {
    var baseSuggestion = (currentPreset && currentPreset.presetName !== PresetManager.DEFAULT_PRESET_NAME)
      ? currentPreset.presetName + " Copy"
      : "Motion Design";
    openSaveAsModal(baseSuggestion);
  });

  btnResetDefault.addEventListener("click", function () {
    openConfirmModal(
      t("editor.confirm_reset_title"),
      t("editor.confirm_reset_msg"),
      function () {
        var resetted = presetManager.resetDefaultPreset();
        presetManager.setActivePresetName(resetted.presetName);
        loadSelectedPresetIntoEditor(resetted.presetName);
        setStatus(t("editor.status_reset_done"), "success");
      }
    );
  });

  if (btnRenamePreset) {
    btnRenamePreset.addEventListener("click", function () {
      openRenamePresetModal();
    });
  }

  btnDeletePreset.addEventListener("click", function () {
    if (!currentPreset || currentPreset.presetName === PresetManager.DEFAULT_PRESET_NAME) {
      return;
    }
    var nameToDel = currentPreset.presetName;
    openConfirmModal(
      t("editor.confirm_delete_title"),
      t("editor.confirm_delete_msg", { name: nameToDel }),
      function () {
        try {
          presetManager.deletePreset(nameToDel);
          loadSelectedPresetIntoEditor(PresetManager.DEFAULT_PRESET_NAME);
          setStatus(t("editor.status_deleted", { name: nameToDel }), "warning");
          try {
            if (window.parent && window.parent !== window && typeof window.parent.onPresetBuilderUpdated === "function") {
              window.parent.onPresetBuilderUpdated(PresetManager.DEFAULT_PRESET_NAME);
            }
          } catch (eSync3) { }
        } catch (err) {
          setStatus(t("editor.status_delete_error", { error: err.message }), "error");
        }
      }
    );
  });

  // Exportar e Importar JSON
  btnExportJson.addEventListener("click", function () {
    if (!currentPreset) return;
    var safeFile = currentPreset.presetName.replace(/[^a-z0-9_-]/gi, "_") + ".json";

    if (window.cep && window.cep.fs && typeof window.cep.fs.showSaveDialogEx === "function") {
      var res = window.cep.fs.showSaveDialogEx(
        t("editor.dialog_export_title"),
        presetManager.getPresetsFolderPath() || "",
        ["json"],
        safeFile,
        t("editor.dialog_json_filter")
      );
      if (res && res.data) {
        try {
          presetManager.exportPresetToFile(currentPreset, res.data);
          setStatus(t("editor.status_exported_to", { path: res.data }), "success");
        } catch (e) {
          setStatus(t("editor.status_export_error", { error: e.message }), "error");
        }
      }
      return;
    }

    // Fallback via Download Blob
    var blob = new Blob([JSON.stringify(currentPreset, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = safeFile;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatus(t("editor.status_exported"), "success");
  });

  // Importa um preset de um JSON, pedindo confirmação antes de sobrescrever um
  // preset existente (o arquivo importado pode substituir trabalho do usuário).
  function importPresetJson(raw) {
    var attempt = function (overwrite) {
      try {
        var imported = presetManager.importPresetFromJsonString(raw, { overwrite: overwrite === true });
        loadSelectedPresetIntoEditor(imported.presetName);
        setStatus(t("editor.status_imported", { name: imported.presetName }), "success");
      } catch (e) {
        if (e && e.code === "PRESET_EXISTS") {
          openConfirmModal(
            t("editor.confirm_overwrite_title"),
            t("editor.confirm_overwrite_import", { name: e.presetName }),
            function () {
              attempt(true);
            }
          );
          return;
        }
        setStatus(t("editor.status_import_error", { error: e.message }), "error");
      }
    };
    attempt(false);
  }

  btnImportJson.addEventListener("click", function () {
    if (window.cep && window.cep.fs && typeof window.cep.fs.showOpenDialogEx === "function") {
      var res = window.cep.fs.showOpenDialogEx(
        false,
        false,
        t("editor.dialog_import_title"),
        presetManager.getPresetsFolderPath() || "",
        ["json"],
        t("editor.dialog_json_filter")
      );
      if (res && res.data && res.data.length > 0) {
        var filePath = res.data[0];
        try {
          importPresetJson(presetManager.fs.readFileSync(filePath, "utf8"));
        } catch (e) {
          setStatus(t("editor.status_import_error", { error: e.message }), "error");
        }
      }
      return;
    }

    hiddenFileInput.value = "";
    hiddenFileInput.click();
  });

  hiddenFileInput.addEventListener("change", function () {
    var file = hiddenFileInput.files && hiddenFileInput.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (e) {
      importPresetJson(e.target.result);
    };
    reader.readAsText(file);
  });

  btnOpenPresetsFolder.addEventListener("click", function () {
    var ok = presetManager.openPresetsFolder();
    if (ok) {
      setStatus(t("editor.status_folder_opened"), "success");
    } else {
      var pathStr = presetManager.getPresetsFolderPath();
      setStatus(pathStr ? t("editor.status_folder_path", { path: pathStr }) : t("editor.status_folder_open_error"), "warning");
    }
  });

  // Botão Salvar do rodapé (mesmo comportamento do Salvar da barra superior)
  btnFooterSave.addEventListener("click", function () {
    saveCurrentPresetOrPromptNew();
  });

  // Fechar o editor (iframe pai, popup ou extensão CEP)
  function closeEditorWindow() {
    if (window.parent && window.parent !== window && typeof window.parent.closePresetBuilderModal === "function") {
      window.parent.closePresetBuilderModal();
      return;
    }
    if (window.opener) {
      window.close();
      return;
    }
    try {
      csInterface.closeExtension();
    } catch (e) {
      window.close();
    }
  }

  // Modal de Alterações Não Salvas
  function openUnsavedCloseModal() {
    unsavedCloseModalBackdrop.classList.add("open");
  }

  function closeUnsavedCloseModal() {
    unsavedCloseModalBackdrop.classList.remove("open");
  }

  btnUnsavedCancel.addEventListener("click", closeUnsavedCloseModal);

  btnUnsavedDiscard.addEventListener("click", function () {
    closeUnsavedCloseModal();
    setDirty(false);
    closeEditorWindow();
  });

  btnUnsavedSaveClose.addEventListener("click", function () {
    closeUnsavedCloseModal();
    if (currentPreset && (currentPreset.presetName === PresetManager.DEFAULT_PRESET_NAME || currentPreset.isBuiltIn)) {
      // Default protegido: abre "Salvar Como" e fecha após criar o novo preset
      closeAfterSaveAs = true;
    }
    saveCurrentPresetOrPromptNew(function () {
      closeEditorWindow();
    });
  });

  btnCloseModal.addEventListener("click", function () {
    if (isDirty) {
      openUnsavedCloseModal();
      return;
    }
    closeEditorWindow();
  });

  function loadOrReloadHostScripts(callback) {
    if (window.TidyFlowShared) {
      window.TidyFlowShared.loadOrReloadHostScripts(csInterface, callback);
      return;
    }
    if (typeof callback === "function") callback();
  }

  window.addEventListener("keydown", function (event) {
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

  loadOrReloadHostScripts();

  // Inicialização
  var initialPresetName = presetManager.getActivePresetName();
  loadSelectedPresetIntoEditor(initialPresetName);
  if (i18n) {
    i18n.applyToDOM(document, csInterface);
    i18n.onLanguageChanged(csInterface, function () {
      applyHostEditorTexts();
      syncGroupBySourceToggleState();
      syncAudioSubToggleState();
      renderTree();
      if (editingRulesNodeId) {
        var foundRuleNode = findNodeAndParentById(currentPreset && currentPreset.tree, editingRulesNodeId);
        if (foundRuleNode) {
          rulesModalTitleText.textContent = t("editor.rules_modal_title", { name: foundRuleNode.node.name });
        }
        renderModalCustomExts();
        renderModalNameTags();
      }
    });
  }

  // Espelha a troca de preset feita no Painel Principal
  try {
    csInterface.addEventListener("com.tidyflow.presetsUpdated", function (evt) {
      try {
        var d = evt && evt.data ? (typeof evt.data === "string" ? JSON.parse(evt.data) : evt.data) : null;
        var incoming = d && d.activePreset;
        if (!incoming) return;
        // Outro painel pode ter salvo/excluído presets: descarta o cache antes de ler
        presetManager.invalidatePresetCache();
        if (currentPreset && currentPreset.presetName === incoming) {
          // Edições não salvas têm prioridade sobre o estado do disco
          if (isDirty) return;
          // Mesmo preset: espelha Numeração Sequencial e Pasta de Origem alteradas no Painel Principal
          var stored = presetManager.loadPreset(incoming);
          var changed = false;

          // Espelha Numeração Sequencial (usePrefixNumbering)
          var storedPrefix = Boolean(stored.settings && stored.settings.usePrefixNumbering !== false);
          if (Boolean(currentPreset.settings && currentPreset.settings.usePrefixNumbering !== false) !== storedPrefix) {
            if (!currentPreset.settings) currentPreset.settings = {};
            currentPreset.settings.usePrefixNumbering = storedPrefix;
            if (chkUsePrefixNumbering) {
              chkUsePrefixNumbering.checked = storedPrefix;
            }
            changed = true;
          }

          // Espelha Categorias de Áudio (separateAudioCategories) e Numeração ESP (numberAudioCategories)
          var storedAudioCat = Boolean(stored.settings && stored.settings.separateAudioCategories !== false);
          if (Boolean(currentPreset.settings && currentPreset.settings.separateAudioCategories !== false) !== storedAudioCat) {
            if (!currentPreset.settings) currentPreset.settings = {};
            currentPreset.settings.separateAudioCategories = storedAudioCat;
            if (chkSeparateAudioCategories) {
              chkSeparateAudioCategories.checked = storedAudioCat;
            }
            syncAudioSubToggleState();
            changed = true;
          }
          var storedAudioNum = Boolean(stored.settings && stored.settings.numberAudioCategories !== false);
          if (Boolean(currentPreset.settings && currentPreset.settings.numberAudioCategories !== false) !== storedAudioNum) {
            if (!currentPreset.settings) currentPreset.settings = {};
            currentPreset.settings.numberAudioCategories = storedAudioNum;
            if (chkNumberAudioCategories) {
              chkNumberAudioCategories.checked = storedAudioNum;
            }
            changed = true;
          }
          (function mirror(nodes) {
            for (var i = 0; i < (nodes || []).length; i++) {
              var f = findNodeAndParentById(currentPreset.tree, nodes[i].id);
              if (f && f.node.rules && nodes[i].rules &&
                (f.node.rules.groupBySourceFolder !== nodes[i].rules.groupBySourceFolder ||
                  f.node.rules.sourceFolderMode !== nodes[i].rules.sourceFolderMode)) {
                f.node.rules.sourceFolderMode = nodes[i].rules.sourceFolderMode;
                f.node.rules.groupBySourceFolder = nodes[i].rules.groupBySourceFolder;
                changed = true;
              }
              mirror(nodes[i].children);
            }
          })(stored.tree);
          if (changed) {
            syncGroupBySourceToggleState();
            renderTree();
          }
          return;
        }
        if (isDirty) {
          // Não descartar o trabalho em andamento só porque outro painel trocou o preset
          setStatus(t("editor.status_other_panel_changed"), "warning");
          return;
        }
        presetManager.setActivePresetNameSilent(incoming);
        loadSelectedPresetIntoEditor(incoming);
      } catch (eEvt) { }
    });
  } catch (eListen) { }

  window.addEventListener("focus", function () {
    try {
      // Edições não salvas não podem ser sobrescritas pelo estado do disco
      if (isDirty) return;
      // Re-sincronização leve: mantém a listagem em cache e relê apenas o preset ativo
      presetManager.invalidatePresetObjectCache();
      var activeName = presetManager.getActivePresetName();
      if (currentPreset && currentPreset.presetName === activeName) {
        var stored = presetManager.loadPreset(activeName);
        var changed = false;
        var storedPrefix = Boolean(stored.settings && stored.settings.usePrefixNumbering !== false);
        if (Boolean(currentPreset.settings && currentPreset.settings.usePrefixNumbering !== false) !== storedPrefix) {
          if (!currentPreset.settings) currentPreset.settings = {};
          currentPreset.settings.usePrefixNumbering = storedPrefix;
          if (chkUsePrefixNumbering) {
            chkUsePrefixNumbering.checked = storedPrefix;
          }
          changed = true;
        }
        var storedAudioCat = Boolean(stored.settings && stored.settings.separateAudioCategories !== false);
        if (Boolean(currentPreset.settings && currentPreset.settings.separateAudioCategories !== false) !== storedAudioCat) {
          if (!currentPreset.settings) currentPreset.settings = {};
          currentPreset.settings.separateAudioCategories = storedAudioCat;
          if (chkSeparateAudioCategories) {
            chkSeparateAudioCategories.checked = storedAudioCat;
          }
          syncAudioSubToggleState();
          changed = true;
        }
        var storedAudioNum = Boolean(stored.settings && stored.settings.numberAudioCategories !== false);
        if (Boolean(currentPreset.settings && currentPreset.settings.numberAudioCategories !== false) !== storedAudioNum) {
          if (!currentPreset.settings) currentPreset.settings = {};
          currentPreset.settings.numberAudioCategories = storedAudioNum;
          if (chkNumberAudioCategories) {
            chkNumberAudioCategories.checked = storedAudioNum;
          }
          changed = true;
        }
        (function mirror(nodes) {
          for (var i = 0; i < (nodes || []).length; i++) {
            var f = findNodeAndParentById(currentPreset.tree, nodes[i].id);
            if (f && f.node.rules && nodes[i].rules &&
              (f.node.rules.groupBySourceFolder !== nodes[i].rules.groupBySourceFolder ||
                f.node.rules.sourceFolderMode !== nodes[i].rules.sourceFolderMode)) {
              f.node.rules.sourceFolderMode = nodes[i].rules.sourceFolderMode;
              f.node.rules.groupBySourceFolder = nodes[i].rules.groupBySourceFolder;
              changed = true;
            }
            mirror(nodes[i].children);
          }
        })(stored.tree);
        if (changed) {
          syncGroupBySourceToggleState();
          renderTree();
        }
      }
    } catch (eFocus) { }
  });
})();
