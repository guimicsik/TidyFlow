// Helpers compartilhados entre as janelas CEP (Painel Principal e Preset Builder)
(function (root) {
  function loadOrReloadHostScripts(csInterface, callback) {
    try {
      if (window.__adobe_cep__ && csInterface) {
        var extPath = csInterface.getSystemPath(SystemPath.EXTENSION);
        var hostDir = (extPath + "/host").replace(/\\/g, "/");
        var routerPath = hostDir + "/organizer.jsx";
        var scriptCmd =
          '$.evalFile("' +
          routerPath +
          '"); if ($.global.organizerLoadEngine) { $.global.organizerLoadEngine("' +
          hostDir +
          '"); }';
        csInterface.evalScript(scriptCmd, function (res) {
          if (typeof callback === "function") callback(res);
        });
        return;
      }
    } catch (e) { }
    if (typeof callback === "function") callback();
  }

  function setupNeoSelect(selectEl, designPrefix) {
    if (!selectEl) return;
    if (selectEl.__neoSelect) {
      selectEl.__neoSelect.update();
      return;
    }

    var prefix = designPrefix || "main-preset";

    var existingWrapper = selectEl.closest ? selectEl.closest(".tf-select-wrapper") : null;
    if (existingWrapper) {
      var deadElements = existingWrapper.querySelectorAll(".tf-select-trigger, .tf-select-menu");
      for (var d = 0; d < deadElements.length; d++) {
        if (deadElements[d].parentNode) {
          deadElements[d].parentNode.removeChild(deadElements[d]);
        }
      }
      var parentEl = existingWrapper.parentNode;
      if (parentEl) {
        parentEl.insertBefore(selectEl, existingWrapper);
        parentEl.removeChild(existingWrapper);
      }
      selectEl.style.display = "";
    }

    var wrapper = document.createElement("div");
    wrapper.className = "tf-select-wrapper";
    selectEl.parentNode.insertBefore(wrapper, selectEl);
    wrapper.appendChild(selectEl);

    selectEl.style.display = "none";

    var trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "tf-select-trigger";
    trigger.setAttribute("data-tf-design", prefix + "-trigger");
    trigger.title = selectEl.title || "Selecionar Preset";
    trigger.innerHTML =
      '<span class="tf-select-value"></span>' +
      '<svg class="tf-select-chevron" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M4 6l4 4 4-4"/>' +
      '</svg>';

    var menu = document.createElement("div");
    menu.className = "tf-select-menu";

    wrapper.appendChild(trigger);
    wrapper.appendChild(menu);

    function updateFromSelect() {
      if (selectEl.selectedIndex < 0 && selectEl.options.length > 0) {
        selectEl.selectedIndex = 0;
      }
      var selectedOpt = selectEl.options[selectEl.selectedIndex];
      var valSpan = trigger.querySelector(".tf-select-value");
      if (valSpan) {
        valSpan.textContent = selectedOpt ? selectedOpt.textContent : "";
      }
      trigger.disabled = !!selectEl.disabled;

      menu.innerHTML = "";
      for (var i = 0; i < selectEl.options.length; i++) {
        (function (opt) {
          var item = document.createElement("div");
          item.className = "tf-select-item" + (opt.selected ? " is-selected" : "");
          item.setAttribute("data-tf-design", prefix + "-option");

          var labelSpan = document.createElement("span");
          labelSpan.textContent = opt.textContent;
          item.appendChild(labelSpan);

          if (opt.selected) {
            var checkSpan = document.createElement("span");
            checkSpan.className = "tf-select-item-check";
            checkSpan.textContent = "✓";
            item.appendChild(checkSpan);
          }

          item.addEventListener("click", function (e) {
            e.stopPropagation();
            closeMenu();
            if (selectEl.value !== opt.value) {
              selectEl.value = opt.value;
              var changeEv;
              if (typeof Event === "function") {
                changeEv = new Event("change", { bubbles: true });
              } else {
                changeEv = document.createEvent("Event");
                changeEv.initEvent("change", true, true);
              }
              selectEl.dispatchEvent(changeEv);
            }
            updateFromSelect();
          });
          menu.appendChild(item);
        })(selectEl.options[i]);
      }
    }

    function openMenu() {
      if (selectEl.disabled) return;
      var allOpen = document.querySelectorAll(".tf-select-menu.is-open");
      for (var j = 0; j < allOpen.length; j++) {
        allOpen[j].classList.remove("is-open");
      }
      var allTriggers = document.querySelectorAll(".tf-select-trigger.is-open");
      for (var k = 0; k < allTriggers.length; k++) {
        allTriggers[k].classList.remove("is-open");
      }
      menu.classList.add("is-open");
      trigger.classList.add("is-open");
    }

    function closeMenu() {
      menu.classList.remove("is-open");
      trigger.classList.remove("is-open");
    }

    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      if (selectEl.disabled) return;
      if (menu.classList.contains("is-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    document.addEventListener("click", function (e) {
      if (!wrapper.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" || e.keyCode === 27) {
        closeMenu();
      }
    });

    if (typeof MutationObserver !== "undefined") {
      var observer = new MutationObserver(function () {
        updateFromSelect();
      });
      observer.observe(selectEl, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled"] });
    }

    updateFromSelect();
    selectEl.__neoSelect = { update: updateFromSelect, close: closeMenu };
  }

  root.TidyFlowShared = {
    loadOrReloadHostScripts: loadOrReloadHostScripts,
    setupNeoSelect: setupNeoSelect
  };
})(typeof window !== "undefined" ? window : global);
