// Fonte única de versão, direitos autorais e endpoints de atualização do TidyFlow.
// Quando o site estiver no ar, preencha apenas `websiteUrl` e `updateManifestUrl`.
(function (root) {
  var AppMeta = {
    productName: "TidyFlow",
    version: "1.0.0",
    copyright: "© 2026 GUIMICSIK",
    copyrightNotice: "© 2026 GUIMICSIK. Todos os direitos reservados.",
    credits: "Obrigado por usar o TidyFlow!",
    // Substitua pela URL pública do seu site quando finalizar
    websiteUrl: "https://guimicsik.com",
    // Preencha com a URL pública do latest.json (ex: "https://guimicsik.com/tidyflow/latest.json")
    updateManifestUrl: ""
  };

  root.AppMeta = AppMeta;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = AppMeta;
  }
})(typeof window !== "undefined" ? window : global);
