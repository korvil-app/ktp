import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="relatorio-aluno",categoria="alunos",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:alunos:relatorio-aluno",[]);h.push(registro);salvar("ktp:alunos:relatorio-aluno",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"relatorio aluno: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:alunos:relatorio-aluno",[])}
