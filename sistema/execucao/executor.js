// Executor do K-TP: transforma comando em ação no foco (treinamento personalizado e Projeto Transformação)
const TAREFAS = ["montar treino", "registrar peso", "ver evolução"];
async function executar(comando, dados = {}){
  if (!TAREFAS.includes(comando)) return {ok:false, motivo:'comando fora do foco; chamar a IA dona'};
  return {ok:true, comando, dados, quando:new Date().toISOString()};
}
if (typeof module !== 'undefined') module.exports = {executar, TAREFAS};
