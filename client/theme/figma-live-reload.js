/*
 * Recarrega a janela CEP quando o FigmaBridge ("Sincronizar com TidyFlow") grava
 * figma-overrides.css ou o HTML da pagina atual. Sem Node (navegador comum) nao faz nada.
 */
(function () {
  var req = (window.cep_node && typeof window.cep_node.require === "function") ? window.cep_node.require
    : (typeof window.require === "function" ? window.require : null);
  if (!req) return;
  var fs, path;
  try { fs = req("fs"); path = req("path"); } catch (e) { return; }

  var pagePath;
  try { pagePath = decodeURIComponent(window.location.pathname).replace(/^\/([A-Za-z]:)/, "$1"); } catch (e) { return; }
  var clientDir = path.dirname(pagePath);
  var files = [path.join(clientDir, "theme", "figma-overrides.css"), pagePath];

  function stamp() {
    var s = "";
    for (var i = 0; i < files.length; i++) {
      try { s += fs.statSync(files[i]).mtimeMs + "|"; } catch (e) { s += "x|"; }
    }
    return s;
  }

  var last = stamp();
  var pending = null;
  setInterval(function () {
    var cur = stamp();
    if (cur === last) return;
    last = cur;
    // espera o sync terminar de gravar todos os arquivos antes de recarregar
    if (pending) clearTimeout(pending);
    pending = setTimeout(function () { window.location.reload(); }, 800);
  }, 1500);
})();
