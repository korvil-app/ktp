import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="avaliar-progresso",categoria="treino-korvil",dona="K-TP";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("ktp:treino-korvil:avaliar-progresso",[]);h.push(registro);salvar("ktp:treino-korvil:avaliar-progresso",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"avaliar progresso: "+(texto||"pronto"),registro}}
export function historico(){return ler("ktp:treino-korvil:avaliar-progresso",[])}
