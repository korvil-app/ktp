import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="seguranca-treino",categoria="correcao",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:correcao:seguranca-treino",[]);h.push(registro);salvar("ktp:correcao:seguranca-treino",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"seguranca treino: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:correcao:seguranca-treino",[])}
