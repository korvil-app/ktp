# KTP — aprimoramentos clone v1

Nicho dono: treino. Cada coisa só no repo da IA dona; combinado por eventos `korvil:*`.
Pronúncia sem ponto nem traço. Código nosso, recriado: sem copiar código fechado, logo ou texto literal de terceiros.
Demo dark neon nova em `index.html`; lógica real em `modulo.js` (funciona no navegador e no Node).

## O que funciona
- Gerador de plano por objetivo/nível/dias/equipamento, por regras locais testáveis.
- Registro de progresso persistido em localStorage.
- Modo estudo do treino: cartões pergunta/resposta gerados do plano.

## Limites honestos
- Não substitui profissional de saúde ou educação física; parar se sentir dor.
- Sem câmera/voz: só usa evento `korvil:treino-sugerido` se outra IA mandar.
- Conta, chave ou servidor externo: pronto para conectar, avisando — sem fingir conexão.
- Sem voz e sem câmera neste pacote (voz só konversa; câmera só kor), salvo receber eventos de outra IA.

## Arquivos
- `index.html` demo · `modulo.js` lógica · `fontes.json` fontes oficiais conferidas · `interligacao.json` mapa das 16 IAs.
