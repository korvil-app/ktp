// K-TP — treinamento e teste da IA.
// Compara a resposta do modelo com a resposta certa dos dados do kbd.
// Errou: marca para ajustar. Acertou: segue. O ajuste real dos pesos
// roda fora da pagina, com GPU/dados; aqui fica a logica e o teste.
// A versao treinada vai para o alfa guardar.
(function (raiz) {
  "use strict";
  function normalizar(texto) {
    return String(texto || "").toLowerCase().replace(/\s+/g, " ").trim();
  }
  function testar(par, respostaDoModelo) {
    var esperado = normalizar(par && par.resposta);
    var obtido = normalizar(respostaDoModelo);
    return {
      acertou: !!esperado && esperado === obtido,
      esperado: (par && par.resposta) || null,
      obtido: respostaDoModelo || null
    };
  }
  function plano(config) {
    config = config || {};
    return {
      modeloBase: config.modeloBase || null,
      dados: config.dados || "kbd/versoes/interna/logica",
      destino: "alfa/cerebro",
      epocas: config.epocas || null,
      velocidade: config.velocidade || null,
      lote: config.lote || null,
      pronto: !!config.modeloBase,
      motivo: config.modeloBase ? null : "falta escolher/baixar o modelo base"
    };
  }
  var api = { testar: testar, plano: plano };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.KorvilTreinamentoKtp = api;
})(typeof window !== "undefined" ? window : globalThis);
