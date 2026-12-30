import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="registrar-presenca",categoria="alunos",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:alunos:registrar-presenca",[]);h.push(registro);salvar("ktp:alunos:registrar-presenca",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"registrar presenca: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:alunos:registrar-presenca",[])}
