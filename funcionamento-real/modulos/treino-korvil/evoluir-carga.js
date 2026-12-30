import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="evoluir-carga",categoria="treino-korvil",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:treino-korvil:evoluir-carga",[]);h.push(registro);salvar("ktp:treino-korvil:evoluir-carga",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"evoluir carga: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:treino-korvil:evoluir-carga",[])}
