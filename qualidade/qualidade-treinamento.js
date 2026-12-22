// Qualidade: treinamento — ktp. setores são as qualidades do corpo todo; ktp é a qualidade treinamento.
// Compactado por fora, extenso por dentro, tudo ligado pelo konector.
(function (global) {
  "use strict";
  var modo = { ia: "ktp", nome: "Qualidade: treinamento", descricao: "setores são as qualidades do corpo todo; ktp é a qualidade treinamento",
    passos: ["treinar o corpo todo", "medir evolução"], ligaCom: ["sok", "kalma"] };
  function executar(entrada) {
    return { modo: modo, entrada: entrada || {}, feito: true };
  }
  var api = { modo: modo, executar: executar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilParte = global.KorvilParte || {};
  global.KorvilParte["ktp/qualidade-treinamento"] = api;
})(typeof window !== "undefined" ? window : globalThis);
