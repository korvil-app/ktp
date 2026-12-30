import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="limpar-exemplos",categoria="treino-ias",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:treino-ias:limpar-exemplos",[]);h.push(registro);salvar("ktp:treino-ias:limpar-exemplos",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"limpar exemplos: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:treino-ias:limpar-exemplos",[])}
