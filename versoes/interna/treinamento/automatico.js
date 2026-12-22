// K-TP interna — treinamento ja fazendo evolucao, automacao e inteligencia offline.
// Treina dados/logica e passa para o cerebro do ALFA. Pesos reais: modelo base + GPU.
(function (raiz, fabrica) {
  var api = fabrica();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.KorvilTreinamentoAutomatico = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  function avaliar(pares) {
    var bons = pares.filter(function (p) { return p.pergunta && p.resposta && p.nome; });
    return { total: pares.length, bons: bons.length,
      aproveitamento: pares.length ? bons.length / pares.length : 0 };
  }
  // Um ciclo offline: recebe logica do K-B.D, treina, avalia, evolui, passa ao ALFA.
  function ciclo(pacote, memoriaAlfa) {
    var pares = (pacote && pacote.pares) || [];
    var nota = avaliar(pares);
    var evolucao = { de: "ktp", para: "alfa", forma: "codigo binario cerebro",
      pares: pares.length, aproveitamento: nota.aproveitamento,
      em: new Date().toISOString(), offline: true };
    if (memoriaAlfa) {
      pares.forEach(function (p) { memoriaAlfa.lembrar(p.pergunta + " => " + p.resposta, "ktp-treino"); });
      memoriaAlfa.registrarEvolucao("treino automatico offline: " + pares.length + " pares, aproveitamento " + nota.aproveitamento);
    }
    return evolucao;
  }
  // Automatico: roda sozinho no intervalo, sem ele falar. Parar quando mandar.
  function automatico(obterPacote, memoriaAlfa, intervaloMs) {
    var timer = setInterval(function () { ciclo(obterPacote(), memoriaAlfa); }, intervaloMs || 180000);
    return { parar: function () { clearInterval(timer); } };
  }
  return { avaliar: avaliar, ciclo: ciclo, automatico: automatico };
});
