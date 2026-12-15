/* Sinalizador regressivo da mensalidade — conta ADM e conta de cada aluno.
   Amarelo: dias que faltam para vencer, ao lado da data da mensalidade.
   Vermelho: 1 a 7 dias de atraso, com aviso de desativação automática após 7 dias. */
(function(){
'use strict';
function parseData(txt){
  if(!txt)return null;
  var m=String(txt).match(/(\d{4})-(\d{2})-(\d{2})/);
  if(m)return new Date(+m[1],+m[2]-1,+m[3]);
  m=String(txt).match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
  if(m){var ano=+m[3];if(ano<100)ano+=2000;return new Date(ano,+m[2]-1,+m[1]);}
  m=String(txt).match(/(\d{1,2})[\/\-](\d{1,2})(?![\/\-]\d)/);
  if(m){var hoje=new Date();return new Date(hoje.getFullYear(),+m[2]-1,+m[1]);}
  return null;
}
function sinalizador(vencimento){
  var venc=typeof vencimento==='string'?parseData(vencimento):vencimento;
  if(!venc||isNaN(venc))return null;
  var hoje=new Date();hoje.setHours(0,0,0,0);
  var v=new Date(venc);v.setHours(0,0,0,0);
  var dias=Math.round((v-hoje)/86400000);
  if(dias>0)return{cor:'amarelo',dias:dias,texto:'⏳ faltam '+dias+' dia(s) para vencer a mensalidade'};
  if(dias===0)return{cor:'amarelo',dias:0,texto:'⏳ vence hoje a mensalidade'};
  var atraso=Math.abs(dias);
  if(atraso<=7)return{cor:'vermelho',dias:dias,atraso:atraso,texto:'🔴 '+atraso+' dia(s) de atraso — se não pagar até 7 dias, será desativado automaticamente do sistema do projeto'};
  return{cor:'vermelho',dias:dias,atraso:atraso,desativado:true,texto:'🔴 '+atraso+' dias de atraso — conta desativada automaticamente do sistema do projeto'};
}
window.KTP_SINALIZADOR_MENSALIDADE=sinalizador;
function badge(s){
  var span=document.createElement('span');
  span.className='ktp-sinalizador-mensalidade';
  span.textContent=' '+s.texto;
  span.style.cssText=s.cor==='amarelo'
    ?'display:inline-block;margin-left:8px;padding:3px 9px;border-radius:999px;background:rgba(250,204,21,.16);border:1px solid #facc15;color:#fde047;font-weight:800;font-size:12px;line-height:1.35'
    :'display:inline-block;margin-left:8px;padding:3px 9px;border-radius:999px;background:rgba(239,68,68,.16);border:1px solid #ef4444;color:#fca5a5;font-weight:800;font-size:12px;line-height:1.35';
  return span;
}
function aplicar(){
  var elementos=document.querySelectorAll('.dado,.kv > div,tr,li,.card');
  elementos.forEach(function(el){
    if(el.querySelector(':scope > .ktp-sinalizador-mensalidade')||el.querySelector('.ktp-sinalizador-mensalidade'))return;
    var texto=el.innerText||'';
    if(!/vencimento|mensalidade/i.test(texto))return;
    var datas=texto.match(/\d{4}-\d{2}-\d{2}|\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?/g);
    if(!datas||!datas.length)return;
    var s=sinalizador(datas[datas.length-1]);
    if(s)el.appendChild(badge(s));
  });
}
var timer=null;
function agendar(){clearTimeout(timer);timer=setTimeout(aplicar,250);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',aplicar);else aplicar();
new MutationObserver(agendar).observe(document.documentElement,{childList:true,subtree:true});
setInterval(aplicar,60000);
})();
