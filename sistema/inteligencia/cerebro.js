// Cérebro do K-TP — foco: treinamento personalizado e Projeto Transformação
const FOCO = "treinamento personalizado e Projeto Transformação";
const COMANDOS = ["montar treino", "registrar peso", "ver evolução"];
function pensar(pedido){
  const p = pedido.toLowerCase();
  const cmd = COMANDOS.find(c => p.includes(c.split(' ')[0]));
  return cmd ? {acao: cmd, foco: FOCO} : {acao:'perguntar', pergunta:'Quer que eu faça isso no foco de '+FOCO+'?'};
}
if (typeof module !== 'undefined') module.exports = {pensar, FOCO, COMANDOS};
