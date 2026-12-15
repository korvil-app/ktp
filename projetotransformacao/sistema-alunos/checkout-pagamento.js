/* Projeto Transformação — sistema de alunos
   ID, reconhecimento, organizador, acesso ativo/desativado, reativação e checkout.
   Dados bancários nunca são salvos aqui. */
(function(){
'use strict';
var CRONOGRAMA_URL='https://korvil-app.github.io/ktp/projetotransformacao/cronograma-de-alunos/2026/cronograma-de-alunos.json';
var APP_URL='https://korvil-app.github.io/ktp/index.html';
var APRESENTACAO_URL='https://korvil-app.github.io/ktp/projeto-transformacao/apresentacao.html';
var INSCRICAO_URL='https://korvil-app.github.io/ktp/projeto-transformacao/inscricao.html';
var PIX_CHAVE='korvilloja@gmail.com';
var cronograma=null,pagamentoLiberado=false;

function norm(s){return (s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();}
function slug(s){return norm(s).replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();}
function carregarCronograma(){
  if(cronograma)return Promise.resolve(cronograma);
  return fetch(CRONOGRAMA_URL+'?v='+Date.now()).then(function(r){return r.json();}).then(function(d){
    cronograma=d;window.__CRONOGRAMA_ALUNOS=d;
    window.__ALUNOS_NOMES=(d.alunos||[]).map(function(a){return a.nome||'';});
    return d;
  });
}
window.KTP_ALUNOS={
  carregar:carregarCronograma,
  gerarId:function(nome,modalidade){
    return carregarCronograma().then(function(d){
      var partes=slug(nome).split(' ').filter(Boolean);
      var primeiro=partes[0]||'aluno';
      var iniciais=partes.slice(1).map(function(p){return p[0];}).join('');
      var mesmoNome=(d.alunos||[]).filter(function(a){return slug(a.nome).split(' ')[0]===primeiro;}).length;
      var base=mesmoNome>=2?primeiro.slice(0,3)+iniciais:primeiro+iniciais;
      var ultimo=(d.ultimoNumero&&d.ultimoNumero[modalidade])||0;
      return base+(ultimo+1);
    });
  },
  reconhecer:function(email,id){
    return carregarCronograma().then(function(d){
      var e=norm(email),i=norm(id).replace(/\s+/g,'');
      var aluno=(d.alunos||[]).find(function(a){return norm(a.email)===e&&norm(a.id)===i;});
      if(!aluno)return{status:'nao_encontrado'};
      return{status:aluno.status==='ATIVO'?'ativo':'desativado',aluno:aluno};
    });
  },
  pastaDoAluno:function(aluno){return aluno.caminho;},
  modalidadeDoPlano:function(plano){return norm(plano).indexOf('online')>-1?'online':'presencial';}
};

function popup(html){
  fecharPopup();
  var fundo=document.createElement('div');fundo.id='ktp-popup';
  fundo.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.78);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto';
  fundo.innerHTML='<div style="position:relative;width:100%;max-width:560px;background:#0e1115;border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:26px;color:#fff;font-family:system-ui,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.6)">'+html+'</div>';
  document.body.appendChild(fundo);return fundo;
}
function fecharPopup(){var p=document.getElementById('ktp-popup');if(p)p.remove();}
window.KTP_ALUNOS.fecharPopup=fecharPopup;
var btnPrimario='width:100%;padding:15px;border:0;border-radius:14px;background:#00d4f5;color:#000;font-weight:800;font-size:15px;cursor:pointer';
var btnSecundario='width:100%;padding:14px;border:1px solid rgba(0,212,245,.6);border-radius:14px;background:transparent;color:#67e8f9;font-weight:700;font-size:15px;cursor:pointer';

function popupDesativado(aluno){
  popup('<div style="font-size:12px;font-weight:700;letter-spacing:.08em;color:#22d3ee;margin-bottom:6px">PROJETO TRANSFORMAÇÃO</div>'+
  '<h2 style="font-size:24px;margin:0 0 14px">Conta desativada</h2>'+
  '<p style="color:#d4d4d8;line-height:1.6;margin:0 0 22px">Reconhecemos sua última inscrição antiga. Você está com a conta desativada. Se quiser ativar para participar do Projeto Transformação, você pode atualizar seus dados agora.</p>'+
  '<div style="display:grid;gap:12px"><button id="ktp-sair" style="'+btnSecundario+'">SAIR</button>'+
  '<button id="ktp-continuar" style="'+btnPrimario+'">CONTINUAR</button></div>');
  document.getElementById('ktp-sair').onclick=function(){window.location.href=APRESENTACAO_URL;};
  document.getElementById('ktp-continuar').onclick=function(){
    fecharPopup();
    window.location.href=INSCRICAO_URL+'?reativar='+encodeURIComponent(aluno.id)+'&email='+encodeURIComponent(aluno.email);
  };
}

function entrarNoApp(aluno){
  try{localStorage.setItem('ktp_sessao_aluno',JSON.stringify({id:aluno.id,email:aluno.email}));}catch(e){}
  window.location.href=APP_URL+'?aluno='+encodeURIComponent(aluno.id);
}

/* Acesso: intercepta o ENTRAR do popup Acessar projeto */
document.addEventListener('click',function(ev){
  var b=ev.target.closest&&ev.target.closest('button');
  if(!b||b.textContent.trim()!=='ENTRAR')return;
  var caixa=b.closest('div');var inputs=[];
  var el=b;
  for(var i=0;i<6&&el;i++){el=el.parentElement;if(el){inputs=el.querySelectorAll('input[type="email"],input');if(inputs.length>=2)break;}}
  var email='',id='';
  inputs.forEach(function(inp){
    var ph=(inp.placeholder||'').toLowerCase();
    if(inp.type==='email'||ph.indexOf('@')>-1)email=inp.value;
    else if(ph.indexOf('marcos')>-1||ph.indexOf('id')>-1)id=inp.value;
  });
  if(!email||!id)return;
  ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
  b.textContent='CONFERINDO...';
  window.KTP_ALUNOS.reconhecer(email,id).then(function(r){
    b.textContent='ENTRAR';
    if(r.status==='ativo')entrarNoApp(r.aluno);
    else if(r.status==='desativado')popupDesativado(r.aluno);
    else popup('<h2 style="margin:0 0 12px">Não reconhecemos esse acesso</h2><p style="color:#d4d4d8;line-height:1.6">Confira o e-mail e o ID da sua última inscrição antiga, exatamente como foram cadastrados.</p><button onclick="KTP_ALUNOS.fecharPopup()" style="'+btnPrimario+'">VOLTAR</button>');
  }).catch(function(){b.textContent='ENTRAR';});
},true);

/* Pix BR Code (EMV) com CRC16 */
function crc16(str){var crc=0xFFFF;for(var i=0;i<str.length;i++){crc^=str.charCodeAt(i)<<8;for(var j=0;j<8;j++){crc=(crc&0x8000)?((crc<<1)^0x1021):(crc<<1);crc&=0xFFFF;}}return crc.toString(16).toUpperCase().padStart(4,'0');}
function campoPix(id,valor){return id+String(valor.length).padStart(2,'0')+valor;}
function codigoPix(valor){
  var gui=campoPix('00','br.gov.bcb.pix')+campoPix('01',PIX_CHAVE);
  var payload=campoPix('00','01')+campoPix('26',gui)+campoPix('52','0000')+campoPix('53','986')+
    (valor>0?campoPix('54',valor.toFixed(2)):'')+campoPix('58','BR')+campoPix('59','KORVIL')+
    campoPix('60','BERTIOGA')+campoPix('62',campoPix('05','PROJETOTRANSFORMACAO'))+'6304';
  return payload+crc16(payload);
}
window.KTP_ALUNOS.codigoPix=codigoPix;

var BANCOS=[
 ['Nubank','https://nubank.com.br/'],['Itaú','https://www.itau.com.br/'],['Bradesco','https://banco.bradesco/'],
 ['Banco do Brasil','https://www.bb.com.br/'],['Caixa','https://www.caixa.gov.br/'],['Santander','https://www.santander.com.br/'],
 ['Inter','https://inter.co/'],['C6 Bank','https://www.c6bank.com.br/'],['Mercado Pago','https://www.mercadopago.com.br/'],
 ['PicPay','https://picpay.com/'],['PagBank','https://pagbank.com.br/'],['Sicredi','https://www.sicredi.com.br/'],
 ['Sicoob','https://www.sicoob.com.br/'],['BTG Pactual','https://www.btgpactual.com/'],['XP','https://www.xpi.com.br/']
];

function popupCheckout(valor,aoConfirmar){
  var codigo=codigoPix(valor);
  var bancos=BANCOS.map(function(b){
    return '<button data-banco="'+b[0]+'" data-url="'+b[1]+'" style="flex:0 0 auto;padding:11px 16px;border-radius:999px;border:1px solid rgba(0,212,245,.45);background:#151920;color:#fff;font-weight:700;cursor:pointer">'+b[0]+'</button>';
  }).join('');
  popup('<button id="ktp-fechar-checkout" aria-label="Fechar" style="position:absolute;top:14px;right:14px;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.15);background:transparent;color:#fff;cursor:pointer">✕</button>'+
  '<div style="font-size:12px;font-weight:700;letter-spacing:.08em;color:#22d3ee;margin-bottom:6px">PROJETO TRANSFORMAÇÃO</div>'+
  '<h2 style="font-size:24px;margin:0 0 6px">Checkout de pagamento</h2>'+
  '<p style="color:#d4d4d8;margin:0 0 10px">Total: <b style="color:#fff">R$ '+valor.toFixed(2).replace('.',',')+'</b></p>'+
  '<p style="color:#a1a1aa;font-size:13px;line-height:1.55;margin:0 0 18px">Primeiro mês: matrícula + mensalidade. A partir do segundo mês, só a mensalidade. O projeto é de janeiro a dezembro e as matrículas do próximo ano abrem em dezembro, valendo para matricular até novembro: alunos novos e antigos repagam a matrícula em cada ano. Quem entrar em qualquer mês paga primeiro matrícula nova + mensalidade; quem pagar em novembro e quiser continuar no ano seguinte paga de novo em dezembro para participar a partir de janeiro.</p>'+
  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px">'+
  '<button id="ktp-op-pix" style="'+btnPrimario+'">PIX</button>'+
  '<button id="ktp-op-cartao" style="'+btnSecundario+'">DÉBITO / CRÉDITO VIRTUAL</button></div>'+
  '<div id="ktp-area-pix"><label style="font-size:13px;color:#a1a1aa">Código Pix para '+PIX_CHAVE+'</label>'+
  '<textarea id="ktp-codigo-pix" readonly style="width:100%;box-sizing:border-box;margin:8px 0;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:#07080a;color:#a5f3fc;font-size:12px;min-height:76px">'+codigo+'</textarea>'+
  '<button id="ktp-copiar-pix" style="'+btnSecundario+'">COPIAR CÓDIGO PIX</button>'+
  '<label style="display:block;font-size:13px;color:#a1a1aa;margin:18px 0 8px">Digite o nome do banco que você tem conta</label>'+
  '<input id="ktp-banco-nome" placeholder="Ex.: Nubank" style="width:100%;box-sizing:border-box;padding:13px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:#07080a;color:#fff">'+
  '<div style="display:flex;gap:9px;overflow-x:auto;padding:14px 2px;scrollbar-width:thin">'+bancos+'</div>'+
  '<div id="ktp-banco-area"></div></div>'+
  '<div id="ktp-area-cartao" style="display:none"><p style="color:#d4d4d8;line-height:1.6">Pagamento direto personalizado no cartão virtual: use o Pix acima para pagar na hora sem sair da página, ou pague no app do seu banco com o código gerado. Nenhum dado da sua conta ou do cartão é salvo aqui.</p></div>'+
  '<button id="ktp-ja-paguei" style="'+btnPrimario+';margin-top:18px">JÁ PAGUEI</button>');
  function copiar(){var t=document.getElementById('ktp-codigo-pix');t.select();
    if(navigator.clipboard)navigator.clipboard.writeText(codigo).catch(function(){document.execCommand('copy');});
    else document.execCommand('copy');
    var b=document.getElementById('ktp-copiar-pix');b.textContent='CÓDIGO COPIADO ✓';}
  copiar();
  document.getElementById('ktp-copiar-pix').onclick=copiar;
  document.getElementById('ktp-fechar-checkout').onclick=fecharPopup;
  document.getElementById('ktp-op-pix').onclick=function(){document.getElementById('ktp-area-pix').style.display='block';document.getElementById('ktp-area-cartao').style.display='none';};
  document.getElementById('ktp-op-cartao').onclick=function(){document.getElementById('ktp-area-pix').style.display='none';document.getElementById('ktp-area-cartao').style.display='block';};
  document.querySelectorAll('[data-banco]').forEach(function(b){
    b.onclick=function(){
      document.getElementById('ktp-banco-nome').value=b.dataset.banco;
      var area=document.getElementById('ktp-banco-area');
      area.innerHTML='<div style="position:relative;border:1px solid rgba(0,212,245,.4);border-radius:16px;overflow:hidden;background:#fff">'+
      '<button id="ktp-fechar-banco" aria-label="Fechar banco" style="position:absolute;top:10px;right:10px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:#000;color:#fff;cursor:pointer">✕</button>'+
      '<iframe title="'+b.dataset.banco+'" src="'+b.dataset.url+'" style="width:100%;height:440px;border:0;background:#fff"></iframe></div>'+
      '<p style="color:#a1a1aa;font-size:13px;line-height:1.5">Entre na sua conta e pague com o código Pix gerado. Se o banco bloquear a abertura aqui dentro, <a href="'+b.dataset.url+'" target="_blank" rel="noopener" style="color:#67e8f9">abra o site oficial do '+b.dataset.banco+'</a>. Nenhum dado da sua conta é salvo aqui.</p>';
      document.getElementById('ktp-fechar-banco').onclick=function(){area.innerHTML='';confirmacaoPagamento(aoConfirmar);};
    };
  });
  document.getElementById('ktp-ja-paguei').onclick=function(){confirmacaoPagamento(aoConfirmar);};
}
function confirmacaoPagamento(aoConfirmar){
  popup('<div style="font-size:12px;font-weight:700;letter-spacing:.08em;color:#22d3ee;margin-bottom:6px">PROJETO TRANSFORMAÇÃO</div>'+
  '<h2 style="font-size:24px;margin:0 0 12px">Pagamento confirmado</h2>'+
  '<p style="color:#d4d4d8;line-height:1.6;margin:0 0 22px">Recebemos sua confirmação de pagamento. Vamos concluir sua inscrição e abrir o app logado na sua conta.</p>'+
  '<button id="ktp-concluir" style="'+btnPrimario+'">CONCLUIR E ENTRAR NO APP</button>');
  document.getElementById('ktp-concluir').onclick=function(){
    var hoje=new Date();var ano=hoje.getMonth()===11?hoje.getFullYear()+1:hoje.getFullYear();
    try{localStorage.setItem('ktp_pagamento_reconhecido',JSON.stringify({matriculaAno:ano,mensalidadeMes:(hoje.getFullYear()+'-'+String(hoje.getMonth()+1).padStart(2,'0')),proximaMensalidade:'segundo mes em diante: so mensalidade',confirmadoEm:hoje.toISOString()}));}catch(e){}
    fecharPopup();pagamentoLiberado=true;if(aoConfirmar)aoConfirmar();};
}
window.KTP_ALUNOS.checkout=popupCheckout;

/* Inscrição: checkout antes de finalizar */
document.addEventListener('click',function(ev){
  var b=ev.target.closest&&ev.target.closest('button');
  if(!b||b.textContent.trim()!=='FINALIZAR INSCRIÇÃO'||pagamentoLiberado)return;
  ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
  var texto=document.body.innerText||'';
  var m=texto.match(/Total[^\d]*R?\$?\s*([\d.]+,\d{2}|[\d.]+)/i);
  var valor=m?parseFloat(m[1].replace(/\./g,'').replace(',','.')):0;
  popupCheckout(valor,function(){b.click();});
},true);

/* Reativação: pré-preenche a inscrição com os dados antigos */
function preencher(campo,valor){
  if(!valor)return;
  var labels=document.querySelectorAll('label');
  labels.forEach(function(l){
    if(norm(l.textContent).indexOf(norm(campo))===-1)return;
    var caixa=l.parentElement;var inp=caixa&&caixa.querySelector('input,select,textarea');
    if(!inp||inp.value)return;
    var setter=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(inp),'value');
    if(setter&&setter.set)setter.set.call(inp,valor);else inp.value=valor;
    inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));
  });
}
function campoFicha(texto,rotulos){
  for(var i=0;i<rotulos.length;i++){
    var r=new RegExp('^\\*?'+rotulos[i]+'\\*?\\s*:\\s*(.+?)\\*?\\s*$','im');var m=texto.match(r);
    if(m)return m[1].trim();
  }return '';
}
function prePreencher(){
  var params=new URLSearchParams(location.search);
  var id=params.get('reativar');if(!id)return;
  carregarCronograma().then(function(d){
    var aluno=(d.alunos||[]).find(function(a){return norm(a.id)===norm(id);});
    if(!aluno)return;
    var fichaUrl='https://korvil-app.github.io/ktp/'+aluno.ficha;
    return fetch(fichaUrl).then(function(r){return r.text();}).then(function(ficha){
      var dados={
        'Nome Completo':campoFicha(ficha,['Nome'])||aluno.nome,'CPF':campoFicha(ficha,['CPF']),
        'WhatsApp':campoFicha(ficha,['WhatsApp'])||aluno.whatsapp,'Email':campoFicha(ficha,['Email'])||aluno.email,
        'CEP':campoFicha(ficha,['CEP']),'Rua':campoFicha(ficha,['Rua']),'Número':campoFicha(ficha,['Número']),
        'Bairro':campoFicha(ficha,['Bairro']),'Cidade':campoFicha(ficha,['Cidade']),
        'Gênero':campoFicha(ficha,['Gênero'])
      };
      var tentativas=0;
      var timer=setInterval(function(){
        tentativas++;
        Object.keys(dados).forEach(function(k){preencher(k,dados[k]);});
        if(tentativas>20)clearInterval(timer);
      },700);
    });
  }).catch(function(){});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prePreencher);else prePreencher();
carregarCronograma().catch(function(){});
})();
