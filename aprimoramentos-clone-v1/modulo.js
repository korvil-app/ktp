// KTP - treino e estudo do aluno. Sem camera, sem voz. Nao substitui profissional de saude.
(function(root){
"use strict";
var EXERCICIOS={
 academia:{forca:["Agachamento","Supino","Remada","Levantamento terra","Desenvolvimento"],
  hipertrofia:["Agachamento","Supino inclinado","Puxada alta","Leg press","Rosca direta","Triceps corda"],
  emagrecimento:["Circuito agachamento","Remada","Flexao","Avanco","Prancha"],
  condicionamento:["Agachamento","Flexao","Remada","Avanco","Prancha"]},
 casa:{forca:["Agachamento livre","Flexao","Remada com mochila","Ponte de gluteo"],
  hipertrofia:["Agachamento lento","Flexao diamante","Avanco","Elevação de panturrilha","Prancha"],
  emagrecimento:["Agachamento","Polichinelo","Flexao na parede","Marcha no lugar","Prancha"],
  condicionamento:["Agachamento","Polichinelo","Flexao","Prancha"]},
 halteres:{forca:["Agachamento goblet","Supino com halteres","Remada unilateral","Stiff com halteres"],
  hipertrofia:["Agachamento goblet","Desenvolvimento","Rosca alternada","Triceps frances","Panturrilha"],
  emagrecimento:["Thruster leve","Remada","Avanco com halteres","Marcha com carga"],
  condicionamento:["Agachamento goblet","Remada","Desenvolvimento","Marcha com carga"]}};
var PRESCRICAO={iniciante:{series:2,repeticoes:"10 a 12",descanso:"60s"},
 intermediario:{series:3,repeticoes:"8 a 12",descanso:"60 a 90s"},
 avancado:{series:4,repeticoes:"6 a 10",descanso:"90s"}};
function gerarPlano(op){
  op=op||{};
  var objetivo=EXERCICIOS.academia[op.objetivo]?op.objetivo:"condicionamento";
  var nivel=PRESCRICAO[op.nivel]?op.nivel:"iniciante";
  var equipamento=EXERCICIOS[op.equipamento]?op.equipamento:"casa";
  var dias=Math.max(1,Math.min(6,parseInt(op.dias,10)||3));
  var lista=EXERCICIOS[equipamento][objetivo],p=PRESCRICAO[nivel],plano=[];
  for(var d=0;d<dias;d++){
    var doDia=[];for(var i=0;i<lista.length;i++){if((i+d)%2===0||lista.length<=4)
      doDia.push({exercicio:lista[i],series:p.series,repeticoes:p.repeticoes,descanso:p.descanso});}
    plano.push({dia:"Dia "+(d+1),exercicios:doDia});
  }
  return{objetivo:objetivo,nivel:nivel,equipamento:equipamento,diasPorSemana:dias,plano:plano,
    aviso:"Plano por regras locais. Nao substitui profissional de saude ou educacao fisica. Pare se sentir dor."};
}
function registrarProgresso(registros,registro){
  if(!registro||!registro.exercicio)throw new Error("registro sem exercicio");
  var item={exercicio:String(registro.exercicio),carga:registro.carga||"",repeticoes:registro.repeticoes||"",
    quando:registro.quando||new Date().toISOString()};
  return[item].concat(registros||[]);
}
function cartoesEstudo(planoGerado){
  var vistos={},cartoes=[];
  (planoGerado.plano||[]).forEach(function(d){d.exercicios.forEach(function(e){
    if(!vistos[e.exercicio]){vistos[e.exercicio]=1;
      cartoes.push({pergunta:"Como e a prescricao de "+e.exercicio+" neste plano?",
        resposta:e.series+" series de "+e.repeticoes+" repeticoes, descanso de "+e.descanso+"."});}
  });});
  cartoes.push({pergunta:"O que fazer se sentir dor durante o treino?",
    resposta:"Parar o exercicio e procurar profissional de saude. O plano nao substitui profissional."});
  return cartoes;
}
var api={gerarPlano:gerarPlano,registrarProgresso:registrarProgresso,cartoesEstudo:cartoesEstudo};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.KtpTreino=api;
})(typeof window!=="undefined"?window:globalThis);
