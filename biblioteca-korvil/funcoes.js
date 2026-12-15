// Biblioteca K-TP — funções reais e comandos combinados, sem duplicar nicho.
export const IA = {
  "repo": "ktp",
  "nome": "K-TP",
  "nicho": "Fitness & Performance Total",
  "funcoes": [
    "Projeto Transformação",
    "Treinamento Personalizado",
    "Treino com timer e séries",
    "Cronograma de alunos",
    "Mensalidade e sinalizador de vencimento",
    "Progresso e performance",
    "Dietas e estilo de vida fitness",
    "Canal K-ONVERSA do Projeto",
    "Lembretes de treino",
    "Nunca ignorar dor"
  ]
};
export function pedirPesquisa(assunto) { return { comando: "pesquisa-combinada", de: "ktp", nicho: "Fitness & Performance Total", assunto }; }
export async function executar(comando, dados = {}, config = {}) {
  if (!config.endpoint) return { ok: false, motivo: "pronto para conectar: ligue o endpoint da IA/servidor", comando, dados };
  const r = await fetch(config.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ia: "ktp", comando, dados }) });
  return { ok: r.ok, status: r.status, resultado: r.ok ? await r.json() : null };
}
