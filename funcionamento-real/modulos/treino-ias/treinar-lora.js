import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="treinar-lora",categoria="treino-ias",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:treino-ias:treinar-lora",[]);h.push(registro);salvar("ktp:treino-ias:treinar-lora",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"treinar lora: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:treino-ias:treinar-lora",[])}
