/* Canal do Projeto Transformação na versão rede social da K-ONVERSA,
   dentro do app do projeto, sem sair dele. Só o botão do app oficial sai. */
(function(){
'use strict';
var ICONE='https://korvil-app.github.io/konversa/icon.svg';
var APP_OFICIAL='https://korvil-app.github.io/konversa/index.html';
var CANAIS_URL='https://korvil-app.github.io/konversa/konecta/canais/canais.json';
function botao(){
  if(document.getElementById('ktp-botao-konversa'))return;
  var b=document.createElement('button');b.id='ktp-botao-konversa';
  b.style.cssText='position:fixed;left:14px;bottom:86px;z-index:99997;display:flex;align-items:center;gap:10px;padding:9px 15px 9px 9px;border-radius:999px;border:1px solid rgba(0,229,255,.65);background:rgba(8,10,14,.94);color:#fff;font-family:system-ui,sans-serif;font-weight:800;cursor:pointer;box-shadow:0 14px 34px rgba(0,0,0,.6),0 0 20px rgba(0,229,255,.3)';
  b.innerHTML='<img src="'+ICONE+'" alt="K-ONVERSA" style="width:38px;height:38px;border-radius:50%;object-fit:contain;background:#000">'+
  '<span style="text-align:left;line-height:1.15"><span style="display:block;color:#67e8f9;font-size:13px">K-ONVERSA</span>'+
  '<span style="display:block;font-size:12px">Entrar no canal do Projeto Transformação</span></span>';
  b.onclick=abrirCanal;
  document.body.appendChild(b);
}
function abrirCanal(){
  fechar();
  var fundo=document.createElement('div');fundo.id='ktp-canal-konversa';
  fundo.style.cssText='position:fixed;inset:0;z-index:99999;background:#05070a;color:#fff;font-family:system-ui,sans-serif;overflow-y:auto';
  fundo.innerHTML=
  '<div style="position:sticky;top:0;background:rgba(5,7,10,.96);border-bottom:1px solid rgba(0,229,255,.4);padding:14px 16px;display:flex;align-items:center;gap:12px;z-index:2">'+
  '<img src="'+ICONE+'" alt="K-ONVERSA" style="width:46px;height:46px;border-radius:50%;object-fit:contain;background:#000">'+
  '<div style="flex:1;line-height:1.2"><b style="color:#67e8f9">K-ONVERSA</b><div style="font-weight:900;font-size:18px">Canal Projeto Transformação</div>'+
  '<div style="color:#a1a1aa;font-size:13px">Treinamento personalizado, musculação, esporte, treinos, dietas e estilo de vida fitness</div></div>'+
  '<button id="ktp-fechar-canal" aria-label="Fechar canal" style="width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:transparent;color:#fff;cursor:pointer">✕</button></div>'+
  '<div style="max-width:760px;margin:0 auto;padding:18px 16px 110px">'+
  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px">'+
  '<button id="ktp-aba-feed" style="padding:13px;border:0;border-radius:14px;background:#00d4f5;color:#000;font-weight:900;cursor:pointer">FEED</button>'+
  '<button id="ktp-aba-direct" style="padding:13px;border:1px solid rgba(0,212,245,.6);border-radius:14px;background:transparent;color:#67e8f9;font-weight:900;cursor:pointer">DIRECT</button></div>'+
  '<div id="ktp-feed-canal"></div>'+
  '<div id="ktp-direct-canal" style="display:none"><div id="ktp-mensagens" style="display:grid;gap:10px;margin-bottom:14px"></div>'+
  '<div style="display:flex;gap:9px"><input id="ktp-msg" placeholder="Mensagem no canal do Projeto Transformação" style="flex:1;padding:14px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:#0e1115;color:#fff">'+
  '<button id="ktp-enviar-msg" style="padding:0 20px;border:0;border-radius:999px;background:#00d4f5;color:#000;font-weight:900;cursor:pointer">ENVIAR</button></div></div>'+
  '<button id="ktp-app-oficial" style="width:100%;margin-top:26px;padding:15px;border:1px solid rgba(0,212,245,.65);border-radius:14px;background:transparent;color:#67e8f9;font-weight:900;cursor:pointer">ENTRAR NO APP OFICIAL DA K-ONVERSA</button>'+
  '<p style="color:#71717a;font-size:13px;text-align:center">Você está dentro do app do projeto. Só sai dele se clicar no botão do app oficial da K-ONVERSA.</p>'+
  '</div>';
  document.body.appendChild(fundo);
  document.getElementById('ktp-fechar-canal').onclick=fechar;
  document.getElementById('ktp-app-oficial').onclick=function(){window.location.href=APP_OFICIAL;};
  var feed=document.getElementById('ktp-feed-canal'),direct=document.getElementById('ktp-direct-canal');
  document.getElementById('ktp-aba-feed').onclick=function(){feed.style.display='block';direct.style.display='none';};
  document.getElementById('ktp-aba-direct').onclick=function(){feed.style.display='none';direct.style.display='block';};
  var posts=[
    ['K-TP','Treino do dia no Projeto Transformação: execução certa, progressão e constância.'],
    ['Projeto Transformação','Evolução dos alunos, dietas, desafios e resultados ficam neste canal.'],
    ['K-ONVERSA','Canal nichado fitness: musculação, esporte, treinos, dietas e estilo de vida fitness.']
  ];
  try{
    var salvos=JSON.parse(localStorage.getItem('ktp_canal_posts')||'[]');
    posts=salvos.concat(posts);
  }catch(e){}
  feed.innerHTML=posts.map(function(p){
    return '<article style="background:#0e1115;border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:16px;margin-bottom:12px">'+
    '<div style="display:flex;align-items:center;gap:10px;margin-bottom:9px"><img src="'+ICONE+'" alt="K-ONVERSA" style="width:34px;height:34px;border-radius:50%;object-fit:contain;background:#000"><b>'+p[0]+'</b></div>'+
    '<p style="margin:0;color:#e4e4e7;line-height:1.55">'+p[1]+'</p></article>';
  }).join('')+
  '<div style="display:flex;gap:9px;margin-top:16px"><input id="ktp-novo-post" placeholder="Publicar no canal do Projeto Transformação" style="flex:1;padding:14px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:#0e1115;color:#fff">'+
  '<button id="ktp-publicar" style="padding:0 20px;border:0;border-radius:999px;background:#00d4f5;color:#000;font-weight:900;cursor:pointer">PUBLICAR</button></div>';
  document.getElementById('ktp-publicar').onclick=function(){
    var inp=document.getElementById('ktp-novo-post');var txt=inp.value.trim();if(!txt)return;
    try{
      var lista=JSON.parse(localStorage.getItem('ktp_canal_posts')||'[]');
      lista.unshift(['Você',txt.replace(/</g,'&lt;')]);
      localStorage.setItem('ktp_canal_posts',JSON.stringify(lista.slice(0,30)));
    }catch(e){}
    abrirCanal();
  };
  document.getElementById('ktp-enviar-msg').onclick=function(){
    var inp=document.getElementById('ktp-msg');var txt=inp.value.trim();if(!txt)return;
    var caixa=document.getElementById('ktp-mensagens');
    caixa.innerHTML+='<div style="justify-self:end;max-width:82%;background:#075e54;border-radius:16px 16px 4px 16px;padding:11px 14px;line-height:1.45">'+txt.replace(/</g,'&lt;')+'</div>';
    inp.value='';
    setTimeout(function(){
      caixa.innerHTML+='<div style="justify-self:start;max-width:82%;background:#1f2c34;border-radius:16px 16px 16px 4px;padding:11px 14px;line-height:1.45"><b style="color:#67e8f9">K-ONVERSA</b><br>Mensagem recebida no canal do Projeto Transformação, dentro do app do projeto.</div>';
    },500);
  };
  fetch(CANAIS_URL).catch(function(){});
}
function fechar(){var p=document.getElementById('ktp-canal-konversa');if(p)p.remove();}
window.KTP_CANAL_KONVERSA={abrir:abrirCanal,fechar:fechar};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',botao);else botao();
new MutationObserver(function(){botao();}).observe(document.documentElement,{childList:true,subtree:true});
})();
