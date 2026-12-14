// Visão do K-TP: quem comanda câmeras e visual é o K-O.R; aqui só chama
// Uso neste foco: analisar pose e postura pela câmera (via K-O.R)
async function abrirCamera(video){
  const stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});
  video.srcObject = stream; return stream;
}
