/* Caixa de anúncios do app K-TP: barra de ponta a ponta no topo,
   mostra por 5 minutos, some por 10 minutos e volta com coisas novas.
   Nada fica travado na página atrapalhando o uso do app. */
(function(){
'use strict';
var MOSTRA_MS=5*60*1000, SOME_MS=10*60*1000, TROCA_MS=20000;
var mensagens=[
 'Projeto Transformação: janeiro a fevereiro é OFF SEASON, preparo e adaptação geral do corpo e da mente.',
 'K-TP: execução certa vale mais que carga alta. Ajuste a técnica antes de subir o peso.',
 'KORVIL: a Central mostra setores, serviços e extensões num lugar só para você.',
 'Projeto Transformação: março a maio é BULKING, hipertrofia máxima com dieta limpa e progressão de carga.',
 'K-TP: proteína em todas as refeições ajuda a construir e manter massa magra.',
 'K-ALMA no KORVIL: saúde, terapia holística, massoterapia e beleza no mesmo ecossistema.',
 'Projeto Transformação: junho a agosto é MAINTENANCE, consolidar ganhos e preparar o cutting.',
 'K-TP: sono de qualidade acelera recuperação, força e resultado no treino.',
 'K-AFORTUNADO no KORVIL: empreendedorismo, finanças, investimentos e planilhas.',
 'Projeto Transformação: setembro a novembro é CUTTING, definição total preservando massa muscular.',
 'K-TP: hidratação durante o dia melhora performance, foco e recuperação.',
 'SISTEMA K no KORVIL: serviços gerais, profissionais, advocacia, contabilidade, sites e sistemas.',
 'Projeto Transformação: dezembro é férias estratégicas, treino leve, mobilidade e manutenção.',
 'K-TP: anote seus pesos. Progressão registrada é evolução que você consegue enxergar.',
 'K.L KORVIL Loja: marketplace oficial do ecossistema, com produtos para o seu dia a dia.',
 'Projeto Transformação: matrícula do próximo ano abre em dezembro e vale para matricular até novembro.',
 'K-TP: aquecimento e mobilidade antes do treino protegem articulações e melhoram o movimento.',
 'K-OMFOME no KORVIL: peça comida em segundos pelo delivery do ecossistema.',
 'Projeto Transformação: primeiro mês é matrícula mais mensalidade; do segundo mês, só a mensalidade.',
 'K-TP: constância vence intensidade isolada. Venha nos seus dias e horários fixos.',
 'KORVIL: Desenvolvimento Humano, Cursos e Negócios ficam na Central para sua evolução completa.',
 'Projeto Transformação: objetivo escolhido na inscrição guia seu plano, dieta e acompanhamento.',
 'K-TP: refeição pós-treino com proteína e carboidrato ajuda na regeneração muscular.',
 'K-ONVERSA no KORVIL: canal do Projeto Transformação com feed fitness e direct dentro do app.',
 'Projeto Transformação: pague a mensalidade em dia e mantenha sua conta ativa no sistema do projeto.'
];
function embaralhar(lista){
  var a=lista.slice();
  for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}
  return a;
}
function personalizadas(){
  var extras=[];
  try{
    var sessao=JSON.parse(localStorage.getItem('ktp_sessao_aluno')||'null');
    if(sessao&&sessao.id)extras.push('Sua conta '+sessao.id+' está ativa no Projeto Transformação. Confira seu cronograma e seu próximo vencimento.');
    var pag=JSON.parse(localStorage.getItem('ktp_pagamento_reconhecido')||'null');
    if(pag)extras.push('Pagamento reconhecido: matrícula do ano '+pag.matriculaAno+'. Do segundo mês em diante, só a mensalidade.');
  }catch(e){}
  return extras;
}
var fila=embaralhar(personalizadas().concat(mensagens));
var indice=0, barra=null, trocaTimer=null, cicloTimer=null;
function proxima(){
  if(indice>=fila.length){fila=embaralhar(personalizadas().concat(mensagens));indice=0;}
  return fila[indice++];
}
function mostrar(){
  remover();
  barra=document.createElement('div');barra.id='ktp-barra-anuncios';
  barra.style.cssText='position:fixed;top:64px;left:0;right:0;z-index:99990;background:linear-gradient(90deg,rgba(0,60,80,.96),rgba(0,20,40,.96));border-bottom:1px solid rgba(0,229,255,.65);color:#e0f7ff;font-family:system-ui,sans-serif;padding:9px 44px 9px 16px;text-align:center;font-size:14px;line-height:1.4;box-shadow:0 8px 24px rgba(0,0,0,.45)';
  barra.innerHTML='<span id="ktp-anuncio-texto"></span>'+
  '<button id="ktp-fechar-anuncio" aria-label="Fechar anúncio" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:transparent;color:#fff;cursor:pointer">✕</button>';
  document.body.appendChild(barra);
  document.getElementById('ktp-anuncio-texto').textContent=proxima();
  document.getElementById('ktp-fechar-anuncio').onclick=function(){esconder();};
  trocaTimer=setInterval(function(){
    var el=document.getElementById('ktp-anuncio-texto');
    if(el)el.textContent=proxima();
  },TROCA_MS);
  cicloTimer=setTimeout(esconder,MOSTRA_MS);
}
function remover(){
  if(barra)barra.remove();barra=null;
  if(trocaTimer)clearInterval(trocaTimer);trocaTimer=null;
}
function esconder(){
  remover();
  if(cicloTimer)clearTimeout(cicloTimer);
  cicloTimer=setTimeout(mostrar,SOME_MS);
}
window.KTP_ANUNCIOS={mostrar:mostrar,esconder:esconder};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mostrar);else mostrar();
})();
