// K-TP interna — professor da conversa. Passa assunto, avalia, corrige,
// compacta e passa para o cerebro do ALFA estudar e guardar.
// Nao guarda memoria aqui: memoria e do ALFA. Aqui so treina.
(function (raiz, fabrica) {
  var api = fabrica();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.KorvilTreinoConversa = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  // Aulas por assunto: professor passa uma, cerebro estuda, proxima aula.
  var AULAS = [
    { assunto:"audicao", objetivo:"ouvir nome e comando sem cortar", verbos:["ouvir","escutar"], chaves:["konversa","nome","comando"] },
    { assunto:"interpretacao", objetivo:"entender intencao e mestres KOD", verbos:["interpretar","entender"], chaves:["intencao","mestre","kod"] },
    { assunto:"resposta", objetivo:"responder direto, sem generico, confirmar e executar", verbos:["responder","confirmar","executar"], chaves:["resposta","voz","boca"] },
    { assunto:"memoria", objetivo:"guardar conhecimento e recordar na conversa", verbos:["lembrar","recordar"], chaves:["memoria","alfa","cerebro"] }
  ];
  function avaliarPar(p) {
    var nota = 0;
    if (p.pergunta) nota += 0.3;
    if (p.resposta && p.resposta.length > 3) nota += 0.4;
    if (p.mestres && p.mestres.length) nota += 0.2;
    if (p.intencoes && p.intencoes.length) nota += 0.1;
    return Math.round(nota * 100) / 100;
  }
  // Um ciclo de aula: recebe logica do K-B.D, treina, passa ao ALFA.
  function aula(pacote, cerebroAlfa, indice) {
    var pares = (pacote && pacote.pares) || [];
    var avaliados = pares.map(function(p){ return Object.assign({}, p, { nota: avaliarPar(p) }); });
    var bons = avaliados.filter(function(p){ return p.nota >= 0.7; });
    var licao = AULAS[(indice || 0) % AULAS.length];
    var evolucao = { de:"ktp", para:"alfa", papel:"professor", aula: licao,
      pares: pares.length, aprovados: bons.length, offline: true,
      em: new Date().toISOString() };
    if (cerebroAlfa && cerebroAlfa.estudar) cerebroAlfa.estudar(bons, licao);
    return evolucao;
  }
  // Automatico offline: aulas em ciclo, sem ele falar.
  function automatico(obterPacote, cerebroAlfa, intervaloMs) {
    var i = 0;
    var timer = setInterval(function(){ aula(obterPacote(), cerebroAlfa, i++); }, intervaloMs || 180000);
    return { parar: function(){ clearInterval(timer); } };
  }
  return { aulas: AULAS, avaliarPar: avaliarPar, aula: aula, automatico: automatico };
});
