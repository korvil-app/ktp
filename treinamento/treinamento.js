// treinamento.js — função de treinamento personalizado de K-TP, um arquivo só.
//
// Descrição em texto normal do que é pra fazer: O K-TP é o setor de treinamento personalizado do KORVIL: monta e acompanha o treino de cada pessoa, exercício por exercício, com séries, repetições e carga. Para funcionar, ele usa o konector com as outras IAs e setores: o Kor vê o movimento pela câmera, o K-LONE ouve, a K-ONVERSA fala o treino, a K-ALMA cuida da saúde e beleza, e qualquer outra IA pode entrar se for preciso. Aqui ele calcula o volume do exercício: séries x repetições x carga.
// Todos usam todas as funções de cada um, em qualquer combinação: uma com
// uma, duas, três, quatro, qualquer uma, em conjunto ou individualmente.
// As funções ficam salvas dentro dos repositórios de cada IA/setor, dentro
// de cada pasta de cada um; aqui não se copia conteúdo dos outros, só se
// chama pelo konector, que puxa as informações de cada repositório,
// combina, e faz funcionar. Criado separado, mas funcionando em conjunto.
// Sempre grátis e automático, sem baixar modelo de nada. Escrever em texto
// normal o que é pra fazer e fechar com a linguagem KOD ativa o código
// para todos que precisar:
// K- K-TP konector <nomes das IAs e setores> K-
//
//
// REGRA DO KOD SEMPRE ATIVO: quando ativar o código KOD, colocar a
// descrição e fechar o código, já fica sempre ativo em todos os lugares
// que tiverem essa linguagem ativa, pronto para usar. Se for preciso, usa
// todas as IAs do KORVIL e todos os funcionamentos de todas, só o que for
// preciso para cada função. Deixar sempre ativo, porque a linguagem KOD é
// universal. O que muda é só colocar o konector na frente, que é para
// dizer que vai conectar alguma coisa; aí já é diferente. Se ele não
// quiser conectar todas as funções do código, ele especifica na descrição
// (por exemplo "só o Kor" ou "sem o Kai"); sem especificação contrária,
// todas as IAs e funções ficam disponíveis e são usadas as necessárias.
//
//
// TODAS SABEM DE TUDO, SEMPRE EM STAND-BY: todas as IAs sabem todos os
// conteúdos de todas as coisas que já tiver de tudo em todos os
// repositórios, internamente. Deixar sempre em stand-by para ativar e
// usar com outras IAs. Se já estiver conectado (APIs de fora), usa
// automaticamente. Se não estiver conectado às APIs de fora, continua
// usando todas as configurações dos arquivos que estamos criando,
// internamente: já vai ser tipo uma biblioteca gigantesca de cada um.
//
// PADRÃO para este e os outros arquivos (modelo da K-ONVERSA, voz/voz.js):
// escreve o konector, digita em texto normal o que é pra ser feito, e no
// final fecha a chave com a linguagem KOD (K- no final). Aí ativa a
// função para todos os lugares.
// Exemplo do padrão:
// K- K-TP konector <texto normal do que é pra ser feito, com o nome
// das IAs que precisa conectar> K-
//
// Como usar: colocar UMA linha em qualquer página dele:
// <script src="https://korvil-app.github.io/ktp/treinamento/treinamento.js"></script>
// A tela aparece sozinha, com os botões de baixar o arquivo completo e
// copiar todo o código do arquivo completo sempre visíveis.

(function () {
  "use strict";

  var NOME = "K-TP";
  var COMANDO_KOD = "K- K-TP konector K-";
  var PLUGIN_URL = "https://korvil-app.github.io/kod/konector/plugin.js";
  var URL_DESTE_ARQUIVO = "https://korvil-app.github.io/ktp/treinamento/treinamento.js";

  var IAS = ["Gênesis", "S.O.K.", "Estrutuário", "ALFA", "Kor", "K-B.D",
    "K-LONE", "K-ONVERSA", "KOD", "Armagedom", "Forja", "K-OMFOME", "Kai",
    "K-EDITOR", "Escrituário", "Apocalipse", "Ômega", "K.L", "K-UANTUS",
    "KORVIL"];
  var SETORES = ["SISTEMA K", "K-TP", "K-AFORTUNADO", "K-ALMA"];
  var FUNCOES = {
    "Gênesis": "espírito, fonte e alma, criação",
    "S.O.K.": "corpo completo, sistematiza todos",
    "Estrutuário": "esqueleto e estrutura",
    "ALFA": "cabeça, cérebro, memória e mentalidade",
    "Kor": "olhos e scanner", "K-B.D": "nariz, lógica e algoritmos",
    "K-LONE": "ouvidos", "K-ONVERSA": "boca e voz",
    "KOD": "língua e linguagem de código",
    "Armagedom": "coração, vigilante e segurança",
    "Forja": "core e núcleo", "K-OMFOME": "estômago e fome",
    "Kai": "braços, Arquiteto", "K-EDITOR": "mãos, edita",
    "Escrituário": "dedos e conexões", "Apocalipse": "pernas",
    "Ômega": "pés, conclusão final", "K.L": "armadura e loja",
    "K-UANTUS": "sangue", "KORVIL": "todas juntas, o completo",
    "SISTEMA K": "serviços e tecnologias",
    "K-TP": "treinamento personalizado",
    "K-AFORTUNADO": "empreendedorismo e finanças",
    "K-ALMA": "saúde e beleza"
  };

  function semAcento(x) {
    return String(x).toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  // Interpreta o texto: reconhece nomes de IAs e setores com ou sem
  // acento, em qualquer combinação, e monta a linha KOD. KOD sempre
  // ativo e universal: por padrão todas ficam disponíveis e são usadas
  // as necessárias. Só limita se especificar "só/apenas X" ou "sem X".
  function interpretar(texto) {
    var alvo = " " + semAcento(texto) + " ";
    var achados = [];
    IAS.concat(SETORES).forEach(function (nome) {
      var i = alvo.indexOf(semAcento(nome));
      if (i >= 0) achados.push({ nome: nome, i: i });
    });
    achados.sort(function (a, b) { return a.i - b.i; });
    var citados = achados.map(function (a) { return a.nome; });
    var disponiveis = IAS.concat(SETORES);
    var especificado = /\b(so|apenas|somente)\b/.test(alvo);
    var excluidos = [];
    var posSem = alvo.indexOf(" sem ");
    if (posSem >= 0) {
      excluidos = achados.filter(function (a) { return a.i > posSem; })
        .map(function (a) { return a.nome; });
    }
    var outros;
    if (especificado && citados.length) {
      outros = citados.filter(function (n) {
        return n !== NOME && excluidos.indexOf(n) < 0;
      });
    } else if (citados.length && !especificado && posSem < 0) {
      outros = citados.filter(function (n) { return n !== NOME; });
      if (!outros.length) {
        outros = disponiveis.filter(function (n) { return n !== NOME; });
      }
    } else {
      outros = disponiveis.filter(function (n) {
        return n !== NOME && excluidos.indexOf(n) < 0;
      });
    }
    var linhaKod = "K- " + NOME + " konector " + outros.join(" ") + " K-";
    return { texto: texto, nomes: [NOME].concat(outros),
             disponiveis: disponiveis, especificado: especificado,
             excluidos: excluidos, sempreAtivo: true, linhaKod: linhaKod };
  }

  // Treino real e simples: volume = séries x repetições x carga.
  var treinos = [];
  function calcular(entrada) {
    var p = String(entrada).split(";");
    var nome = (p[0] || "").trim();
    var series = parseFloat(p[1]), reps = parseFloat(p[2]);
    var carga = parseFloat(String(p[3] || "0").replace(",", "."));
    if (!nome || isNaN(series) || isNaN(reps)) return "Escreva assim: exercício;séries;repetições;carga (ex.: Agachamento;4;12;40).";
    var volume = series * reps * (isNaN(carga) ? 0 : carga);
    treinos.push({ nome: nome, volume: volume });
    var total = treinos.reduce(function (s, t) { return s + t.volume; }, 0);
    return "K-TP: " + nome + " " + series + "x" + reps + " com " + (isNaN(carga) ? 0 : carga) +
      " kg = volume " + volume + " kg. Volume total do treino: " + total + " kg.";
  }

  // Para teste fora do navegador.
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { interpretar: interpretar, calcular: calcular,
                       COMANDO_KOD: COMANDO_KOD, NOME: NOME };
    return;
  }
  if (typeof window === "undefined" || window.KTPTreinamento) return;
  window.KTPTreinamento = { interpretar: interpretar, calcular: calcular,
                        comando: COMANDO_KOD };

  var scriptAtual = document.currentScript;
  var urlDesteArquivo = scriptAtual && scriptAtual.src
    ? scriptAtual.src : URL_DESTE_ARQUIVO;

  // Carrega o plugin do konector e registra a lógica nele.
  function carregarPlugin(pronto) {
    if (window.KonectorPlugin) return pronto();
    var s = document.createElement("script");
    s.src = PLUGIN_URL;
    s.onload = pronto;
    s.onerror = pronto; // sem plugin, continua e avisa na tela
    document.head.appendChild(s);
  }

  function iniciar() {
    var caixa = document.createElement("div");
    caixa.id = "k-tp-treinamento";
    caixa.style.cssText = "position:fixed;inset:auto 8px 8px 8px;" +
      "z-index:2147483646;background:#0a0a0a;color:#eafff1;" +
      "border:2px solid #e5e7eb;border-radius:16px;padding:12px;" +
      "font-family:system-ui,Arial,sans-serif;max-height:70vh;overflow:auto;" +
      "box-shadow:0 0 18px #e5e7eb";
    caixa.innerHTML =
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
      "<strong>K-TP — treinamento personalizado</strong>" +
      '<button id="k-tp-treinamento-baixar" type="button">Baixar arquivo completo</button>' +
      '<button id="k-tp-treinamento-copiar" type="button">Copiar todo o código do arquivo completo</button>' +
      "</div>" +
      '<div id="k-tp-treinamento-comando" style="margin-top:8px"></div>' +
      '<input id="k-tp-treinamento-campo" type="text" style="width:100%;margin-top:8px" ' +
      'placeholder="Exercício: nome;séries;repetições;carga kg — ex.: Agachamento;4;12;40">' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' +
      '<button id="k-tp-treinamento-acao" type="button">Calcular volume do treino</button>' +
      '<button id="k-tp-treinamento-conectar" type="button">Conectar pelo konector</button>' +
      "</div>" +
      '<div id="k-tp-treinamento-resultado" style="margin-top:8px"></div>' +
      '<div id="k-tp-treinamento-estado" style="margin-top:8px"></div>';
    document.body.appendChild(caixa);
    var el = function (id) { return caixa.querySelector("#" + id); };
    el("k-tp-treinamento-comando").textContent = COMANDO_KOD;

    function ativarKonector(linhaKod) {
      var campo = el("k-tp-treinamento-campo");
      var valor = campo.value;
      campo.value = linhaKod;
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      if (window.KonectorPlugin && window.KonectorPlugin.analisar) {
        try { window.KonectorPlugin.analisar(campo); } catch (e) {}
      }
      campo.value = valor;
    }

    function processar() {
      var entrada = el("k-tp-treinamento-campo").value.trim();
      var resultado = calcular(entrada);
      var entendido = interpretar(entrada);
      ativarKonector(entendido.linhaKod);
      el("k-tp-treinamento-comando").textContent = entendido.linhaKod;
      el("k-tp-treinamento-resultado").textContent = resultado +
        " Combinando pelo konector: " + entendido.nomes.map(function (n) {
          return n + (FUNCOES[n] ? " (" + FUNCOES[n] + ")" : "");
        }).join(", ") + ".";
      return resultado;
    }
    el("k-tp-treinamento-acao").onclick = processar;
    el("k-tp-treinamento-conectar").onclick = function () {
      var entendido = interpretar(el("k-tp-treinamento-campo").value);
      ativarKonector(entendido.linhaKod);
      el("k-tp-treinamento-comando").textContent = entendido.linhaKod;
      el("k-tp-treinamento-resultado").textContent = "Konector sempre ativo, em stand-by: " +
        entendido.linhaKod;
    };
    el("k-tp-treinamento-campo").addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") processar();
    });

    // Baixar/copiar o arquivo completo, sempre visíveis.
    function codigoCompleto() {
      return fetch(urlDesteArquivo).then(function (r) { return r.text(); });
    }
    el("k-tp-treinamento-baixar").onclick = function () {
      codigoCompleto().then(function (codigo) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(
          new Blob([codigo], { type: "text/javascript" }));
        a.download = "treinamento.js";
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }).catch(function () { window.open(urlDesteArquivo, "_blank"); });
    };
    el("k-tp-treinamento-copiar").onclick = function () {
      codigoCompleto().then(function (codigo) {
        return navigator.clipboard.writeText(codigo);
      }).then(function () {
        el("k-tp-treinamento-resultado").textContent = "Código completo copiado: treinamento.js";
      }).catch(function () {
        el("k-tp-treinamento-resultado").textContent =
          "Não consegui copiar aqui; use Baixar arquivo completo.";
      });
    };

    carregarPlugin(function () {
      if (window.KonectorPlugin && window.KonectorPlugin.registrarLogica) {
        window.KonectorPlugin.registrarLogica("k-tp-treinamento", function (conexao) {
          el("k-tp-treinamento-estado").textContent =
            "Konector ativado: " + (conexao.linhaKod || COMANDO_KOD);
        });
        el("k-tp-treinamento-estado").textContent =
          "Konector carregado, sempre ativo e em stand-by, chefe.";
      } else {
        el("k-tp-treinamento-estado").textContent =
          "Plugin do konector não carregou (sem internet?); a função " +
          "continua pelas configurações internas e pela biblioteca.";
      }
      ativarKonector(COMANDO_KOD);
    });
    window.KTPTreinamento.processar = processar;
  }

  if (document.body) iniciar();
  else document.addEventListener("DOMContentLoaded", iniciar);
})();

// Melhoria — parte interna e externa, ícone sempre, todos melhorar:
// Interna: painel e configurações só para o KORVIL, com as APIs das IAs,
// diferente da visão para clientes. Externa: visão para clientes, o app
// da IA para clientes. Exemplo K-ONVERSA: interno abre painel e
// configurações, sistema dele; externo abre rede social. Kai página
// inicial é clone do Gemini junto com Meta, ChatGPT e todas as coisas
// nele; K-B.D era do Supabase. Mesmo padrão para todos, sem mudar nada
// e sem mexer nos index originais. Nas duas versões o ícone sempre aparece, padrão no canto direito inferior, o ícone de cada IA, tocando alterna interna/externa.
(function(){"use strict";if(typeof window==="undefined"||typeof document==="undefined")return;
 var REPO="ktp",ICONE="https://korvil-app.github.io/"+REPO+"/icon.svg";
 function modo(){var q=new URLSearchParams(location.search);if(q.has("externo"))return"externa";if(q.has("interno"))return"interna";return localStorage.getItem("korvil-modo-"+REPO)||"interna";}
 function mostrar(){if(document.getElementById("korvil-icone-"+REPO))return;
  var m=modo(),b=document.createElement("button");b.id="korvil-icone-"+REPO;
  b.title=REPO+" — versão "+m+(m==="interna"?" (só para você)":" (clientes)");
  b.style.cssText="position:fixed;right:14px;bottom:14px;z-index:2147483647;width:46px;height:46px;border-radius:50%;border:2px solid #19b7ff;background:#050b14;padding:2px;cursor:pointer";
  b.innerHTML='<img src="'+ICONE+'" alt="'+REPO+'" style="width:100%;height:100%;border-radius:50%" onerror="this.outerHTML=\'<span style=&quot;color:#19b7ff;font-weight:bold&quot;>K</span>\'">';
  b.onclick=function(){localStorage.setItem("korvil-modo-"+REPO,m==="interna"?"externa":"interna");location.reload();};
  document.body.appendChild(b);
  window.KORVIL_INTERNA_EXTERNA=window.KORVIL_INTERNA_EXTERNA||{};window.KORVIL_INTERNA_EXTERNA[REPO]={modo:m,icone:ICONE,interna:"página interna só para o KORVIL: acesso total, sistema, configurações, tudo geral, com as APIs das IAs",externa:"para clientes: nada privado, nada de comandos, só conteúdos relacionados aos clientes mesmos"};}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mostrar);else mostrar();})();
