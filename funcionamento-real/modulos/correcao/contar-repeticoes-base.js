import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="contar-repeticoes-base",categoria="correcao",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:correcao:contar-repeticoes-base",[]);h.push(registro);salvar("ktp:correcao:contar-repeticoes-base",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"contar repeticoes base: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:correcao:contar-repeticoes-base",[])}
