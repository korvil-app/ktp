import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="tempo-descanso",categoria="correcao",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:correcao:tempo-descanso",[]);h.push(registro);salvar("ktp:correcao:tempo-descanso",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"tempo descanso: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:correcao:tempo-descanso",[])}
