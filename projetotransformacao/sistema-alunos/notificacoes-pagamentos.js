/* Notificações de pagamento na conta ADM, direto na tela, com o K-TP falando. */
(function(){
'use strict';
var CRONOGRAMA_URL='https://korvil-app.github.io/ktp/projetotransformacao/cronograma-de-alunos/2026/cronograma-de-alunos.json';
function ehAdm(){
  var texto=(document.body&&document.body.innerText||'').slice(0,4000);
  if(/\bADM\b|administrador|conta adm/i.test(texto))return true;
  try{
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i),v=localStorage.getItem(k)||'';
      if(/adm|admin/i.test(k+' '+v.slice(0,300)))return true;
    }
  }catch(e){}
  return /[?&](adm|admin)=1/i.test(location.search);
}
function painel(){
  var p=document.getElementById('ktp-notificacoes-pagamentos');
  if(p)return p;
  p=document.createElement('div');p.id='ktp-notificacoes-pagamentos';
  p.style.cssText='position:fixed;top:76px;right:14px;z-index:99998;width:min(360px,calc(100vw - 28px));background:rgba(10,12,16,.96);border:1px solid rgba(0,229,255,.55);border-radius:18px;padding:16px;color:#fff;font-family:system-ui,sans-serif;box-shadow:0 18px 44px rgba(0,0,0,.65),0 0 24px rgba(0,229,255,.25)';
  p.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><b style="color:#67e8f9">🔔 Pagamentos</b>'+
  '<button id="ktp-ativar-voz" style="border:1px solid rgba(0,229,255,.6);background:transparent;color:#67e8f9;border-radius:999px;padding:7px 11px;font-weight:800;cursor:pointer">ATIVAR VOZ DO K-TP</button></div>'+
  '<div id="ktp-lista-pagamentos" style="display:grid;gap:10px;margin-top:12px;max-height:46vh;overflow-y:auto"></div>';
  document.body.appendChild(p);
  document.getElementById('ktp-ativar-voz').onclick=function(){falar('K-TP falando. Notificações de pagamento ativadas na sua conta ADM.');};
  return p;
}
function falar(texto){
  try{
    var u=new SpeechSynthesisUtterance(texto);u.lang='pt-BR';u.rate=1;u.pitch=0.9;
    var vozes=speechSynthesis.getVoices();var voz=vozes.find(function(v){return /pt[-_]BR/i.test(v.lang);});
    if(voz)u.voice=voz;
    speechSynthesis.cancel();speechSynthesis.speak(u);
  }catch(e){}
}
function notificar(titulo,mensagem,falarAgora){
  if(!ehAdm())return;
  painel();
  var lista=document.getElementById('ktp-lista-pagamentos');
  var item=document.createElement('div');
  item.style.cssText='background:rgba(34,197,94,.13);border:1px solid rgba(34,197,94,.65);border-radius:14px;padding:12px;line-height:1.45';
  item.innerHTML='<b style="color:#86efac">'+titulo+'</b><div style="color:#e4e4e7;font-size:14px;margin-top:4px">'+mensagem+'</div>'+
  '<div style="color:#a1a1aa;font-size:12px;margin-top:6px">'+new Date().toLocaleString('pt-BR')+'</div>';
  lista.prepend(item);
  /* ktp-notificacoes some sozinha para nao travar na pagina */
  setTimeout(function(){var painelEl=document.getElementById('ktp-notificacoes-pagamentos');if(painelEl)painelEl.remove();},45000);
  while(lista.children.length>12)lista.lastChild.remove();
  if(falarAgora!==false)falar('K-TP falando. '+titulo+'. '+mensagem);
}
window.KTP_NOTIFICAR_PAGAMENTO=notificar;

function assinatura(a){return [a.id,a.status,a.dataPagamentoEntrada||'',a.vencimentoMensalidade||'',a.plano||''].join('|');}
function conferirCronograma(){
  if(!ehAdm())return;
  fetch(CRONOGRAMA_URL+'?v='+Date.now()).then(function(r){return r.json();}).then(function(d){
    var anterior={};
    try{anterior=JSON.parse(localStorage.getItem('ktp_pagamentos_vistos')||'{}');}catch(e){}
    var atual={},primeira=Object.keys(anterior).length===0;
    (d.alunos||[]).forEach(function(a){
      atual[a.id]=assinatura(a);
      if(primeira)return;
      if(anterior[a.id]&&anterior[a.id]!==atual[a.id]&&(a.status==='ATIVO'||a.dataPagamentoEntrada)){
        notificar('Pagamento reconhecido','Quem pagou: '+(a.nome||a.id)+' ('+a.id+'), '+a.modalidade+'. Status '+a.status+(a.vencimentoMensalidade?', próximo vencimento '+a.vencimentoMensalidade:'')+'.');
      }
    });
    try{localStorage.setItem('ktp_pagamentos_vistos',JSON.stringify(atual));}catch(e){}
  }).catch(function(){});
}
function conferirLocal(){
  if(!ehAdm())return;
  try{
    var bruto=localStorage.getItem('ktp_pagamento_reconhecido');
    if(!bruto)return;
    var visto=localStorage.getItem('ktp_pagamento_notificado');
    if(visto===bruto)return;
    localStorage.setItem('ktp_pagamento_notificado',bruto);
    var p=JSON.parse(bruto);
    notificar('Pagamento confirmado','Matrícula do ano '+p.matriculaAno+' e mensalidade de '+p.mensalidadeMes+' confirmadas. A partir do segundo mês, só a mensalidade.');
  }catch(e){}
}
function iniciar(){if(ehAdm()){painel();conferirCronograma();conferirLocal();}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
setInterval(function(){conferirCronograma();conferirLocal();},60000);
new MutationObserver(function(){if(ehAdm()&&!document.getElementById('ktp-notificacoes-pagamentos'))iniciar();})
  .observe(document.documentElement,{childList:true,subtree:true});
})();
