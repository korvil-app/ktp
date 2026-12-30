import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="avaliar-modelo",categoria="treino-ias",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:treino-ias:avaliar-modelo",[]);h.push(registro);salvar("ktp:treino-ias:avaliar-modelo",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"avaliar modelo: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:treino-ias:avaliar-modelo",[])}
