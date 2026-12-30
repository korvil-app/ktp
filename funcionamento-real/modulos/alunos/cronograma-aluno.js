import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="cronograma-aluno",categoria="alunos",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:alunos:cronograma-aluno",[]);h.push(registro);salvar("ktp:alunos:cronograma-aluno",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"cronograma aluno: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:alunos:cronograma-aluno",[])}
