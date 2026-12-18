// Chat de demonstração da Lumi (Nexo Eletrônicos) e da Cake (Ferdi Cakes).
// Não há IA conectada: as respostas seguem o roteiro real de cada assistente,
// com regras simples, para o visitante sentir como é o atendimento.
(function () {
  "use strict";
  var dialogo = document.getElementById("chat");
  if (!dialogo || typeof dialogo.showModal !== "function") return;

  var msgs = document.getElementById("chat-msgs");
  var rapidas = document.getElementById("chat-rapidas");
  var form = document.getElementById("chat-form");
  var campo = document.getElementById("chat-texto");
  var reiniciarBtn = document.getElementById("chat-reiniciar");
  // Uma conversa por assistente. Fechar o chat, clicar fora ou trocar de assistente
  // deixa a conversa em standby; ela só recomeça pelo botão "Reiniciar" (ou "Recomeçar")
  // ou quando o pedido é concluído.
  var conversas = {};
  var qualAtual = null;
  var atual = null; // assistente (roteiro) da conversa aberta
  var espera = 0;

  function semAcento(t) {
    return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  }
  function brl(v) {
    return "R$ " + v.toFixed(2).replace(".", ",");
  }

  function bolha(texto, quem) {
    var b = document.createElement("div");
    b.className = "chat-bolha " + quem;
    b.textContent = texto;
    msgs.appendChild(b);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function opcoes(lista) {
    rapidas.textContent = "";
    (lista || []).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = o;
      b.addEventListener("click", function () { enviar(o); });
      rapidas.appendChild(b);
    });
  }

  // ---------- Estado das conversas (guardado na aba do navegador) ----------
  function chave(qual) { return "chat-demo-" + qual; }
  function guardar(qual) {
    var c = conversas[qual];
    try {
      sessionStorage.setItem(chave(qual), JSON.stringify({ log: c.log, opcoes: c.opcoes, estado: c.bot.estado ? c.bot.estado() : null }));
    } catch (e) { /* navegação privada sem storage: fica só na memória */ }
  }
  function novaConversa(qual) {
    var c = { bot: ASSISTENTES[qual](), log: [], opcoes: [] };
    conversas[qual] = c;
    return c.bot.inicio(); // quem chama responde com isto
  }
  function recuperar(qual) {
    if (conversas[qual]) return conversas[qual];
    try {
      var salvo = JSON.parse(sessionStorage.getItem(chave(qual)) || "null");
      if (salvo && salvo.log && salvo.log.length) {
        var c = { bot: ASSISTENTES[qual](), log: salvo.log, opcoes: salvo.opcoes || [] };
        if (c.bot.restaurar && salvo.estado) c.bot.restaurar(salvo.estado);
        conversas[qual] = c;
        return c;
      }
    } catch (e) { /* estado inválido: começa de novo */ }
    return null;
  }
  // Guarda as respostas na conversa na hora; a animação é só a apresentação
  function registrar(c, respostas) {
    var lista = Array.isArray(respostas) ? respostas : [respostas];
    lista.forEach(function (r) { c.log.push({ texto: r.texto, quem: "bot" }); });
    c.opcoes = lista[lista.length - 1].opcoes || [];
    return lista;
  }

  function desenhar(c) {
    clearTimeout(espera);
    msgs.textContent = "";
    c.log.forEach(function (m) { bolha(m.texto, m.quem); });
    opcoes(c.opcoes);
  }

  // Responde com um pequeno atraso e o indicador "digitando"
  function responder(respostas) {
    var lista = registrar(conversas[qualAtual], respostas);
    guardar(qualAtual);
    clearTimeout(espera);
    opcoes([]);
    var digitando = document.createElement("div");
    digitando.className = "chat-bolha bot digitando";
    digitando.setAttribute("aria-label", "digitando");
    digitando.innerHTML = "<span></span><span></span><span></span>";
    msgs.appendChild(digitando);
    msgs.scrollTop = msgs.scrollHeight;
    var i = 0;
    (function proxima() {
      espera = setTimeout(function () {
        var r = lista[i++];
        if (i === lista.length) digitando.remove();
        bolha(r.texto, "bot");
        if (i < lista.length) { msgs.appendChild(digitando); proxima(); }
        else opcoes(r.opcoes);
      }, 550);
    })();
  }

  function reiniciar() {
    if (!qualAtual) return;
    clearTimeout(espera);
    msgs.textContent = "";
    opcoes([]);
    var inicio = novaConversa(qualAtual);
    atual = conversas[qualAtual].bot;
    responder(inicio);
    campo.focus();
  }

  function enviar(texto) {
    texto = String(texto || "").trim();
    if (!texto || !atual) return;
    campo.value = "";
    if (semAcento(texto) === "recomecar") { reiniciar(); return; }
    bolha(texto, "cliente");
    conversas[qualAtual].log.push({ texto: texto, quem: "cliente" });
    responder(atual.responder(texto));
  }

  // ------------------------------------------------------------------ Lumi
  function criarLumi() {
    var PRODUTOS = [
      ["Smartphone Nexo X12 128 GB", 1899.9, "celular smartphone"],
      ["Fone Bluetooth Pulse ANC", 349.9, "fone headphone bluetooth audio"],
      ["Notebook Vertex 15 i5 16 GB", 4299.0, "notebook computador laptop"],
      ["Smart TV 50\" 4K Lumen", 2499.0, "tv televisao smart"],
      ["Console Nebula One 1 TB", 3999.0, "console game videogame jogo"],
    ];
    var MENU = ["Rastrear pedido", "Frete", "Formas de pagamento", "Trocas", "Falar com atendente"];
    return {
      nome: "Lumi",
      sub: "assistente virtual · Nexo Eletrônicos",
      inicio: function () {
        return {
          texto: "Olá! Sou a Lumi, assistente virtual da Nexo. Posso ajudar com produtos, frete, pagamento, trocas ou o status do seu pedido.",
          opcoes: MENU,
        };
      },
      responder: function (msg) {
        var t = semAcento(msg);
        var cod = msg.toUpperCase().match(/\bPED-?([A-Z0-9]{6})\b/);
        if (cod) {
          var codigo = "PED-" + cod[1];
          return [
            { texto: "Encontrei o pedido " + codigo + ": pagamento aprovado e pedido em transporte. 🚚" },
            { texto: "Previsão de entrega: em até 3 dias úteis. Código de rastreio: NX" + cod[1] + "BR. Quer ajuda com mais alguma coisa?", opcoes: MENU },
          ];
        }
        if (/rastre|pedido|entreg|chega/.test(t)) {
          return { texto: "Me manda o código do pedido no formato PED-XXXXXX que eu vejo pra você. Pode testar com PED-4F7K2Q.", opcoes: ["PED-4F7K2Q"] };
        }
        if (/frete|envio/.test(t)) {
          return { texto: "Frete grátis em compras a partir de R$ 499,00. Abaixo disso: RJ R$ 19,90; SP, MG e ES R$ 24,90; demais estados R$ 39,90. O prazo é de até 7 dias úteis.", opcoes: MENU };
        }
        if (/pix|pag|parcel|cartao|boleto/.test(t)) {
          return { texto: "Aceitamos Pix com 5% de desconto, cartão em até 10x sem juros e boleto.", opcoes: MENU };
        }
        if (/troca|devol|garantia|defeito|arrepend/.test(t)) {
          return { texto: "Você pode trocar ou devolver em até 7 dias após receber, e todos os produtos têm 12 meses de garantia do fabricante.", opcoes: MENU };
        }
        if (/humano|atendente|pessoa|horario/.test(t)) {
          return { texto: "Nosso time atende de segunda a sábado, das 9h às 18h, pelo WhatsApp da loja. Posso ajudar com mais alguma coisa enquanto isso?", opcoes: MENU };
        }
        var achados = PRODUTOS.filter(function (p) {
          return t.split(/[^a-z0-9]+/).some(function (w) { return w.length > 2 && (p[2].indexOf(w) >= 0 || semAcento(p[0]).indexOf(w) >= 0); });
        });
        if (achados.length) {
          return {
            texto: "Encontrei estas opções:\n" + achados.map(function (p) { return "• " + p[0] + " · " + brl(p[1]) + " · em estoque"; }).join("\n") + "\nQuer saber mais sobre alguma?",
            opcoes: MENU,
          };
        }
        if (/\b(oi|ola|bom dia|boa tarde|boa noite|e ai)\b/.test(t)) return this.inicio();
        return { texto: "Não entendi bem. Posso ajudar com produtos (ex.: \"fone\" ou \"notebook\"), frete, pagamento, trocas ou o status do pedido.", opcoes: MENU };
      },
    };
  }

  // ------------------------------------------------------------------ Cake
  function criarCake() {
    var PRODUTOS = {
      "Bolo PP (5 fatias)": { preco: 80, tipo: "bolo", tam: "PP" },
      "Bolo P (10 fatias)": { preco: 160, tipo: "bolo", tam: "P" },
      "Bolo M (28 fatias)": { preco: 200, tipo: "bolo", tam: "M" },
      "Bento Cake": { preco: 50, tipo: "bento" },
      "Docinhos (cento)": { preco: 150, tipo: "docinho" },
    };
    var MASSAS = ["Chocolate", "Baunilha"];
    var RECHEIOS = ["Brigadeiro meio amargo", "Ninho", "Beijinho", "Moranguinho", "Maracujá", "Doce de leite"];
    var DOCINHOS = ["Brigadeiro", "Cajuzinho", "Ninho", "Beijinho", "Bicho de pé"];
    var TURBINAR = { PP: 10, P: 20, M: 30, bento: 5 };
    var PALAVROES = /\b(porra|caralho|merda|bosta|puta|fdp|vsf|cacete)\b/;
    var s;

    function escolher(msg, lista) {
      var t = semAcento(msg);
      for (var i = 0; i < lista.length; i++) if (t === semAcento(lista[i])) return lista[i];
      for (var j = 0; j < lista.length; j++) {
        var o = semAcento(lista[j]);
        if (t.indexOf(o) >= 0 || (t.length > 3 && o.indexOf(t) >= 0)) return lista[j];
      }
      return null;
    }
    function sim(msg) {
      var t = semAcento(msg);
      if (/^(sim|s|quero|claro|pode|isso|ok|bora|aceito)\b/.test(t) || t.indexOf("sim") === 0) return true;
      if (/^(nao|n|dispenso|segue|pode seguir)\b/.test(t) || t.indexOf("nao") === 0) return false;
      return null;
    }
    function resumo() {
      var p = PRODUTOS[s.produto];
      var linhas = ["1x " + s.produto + " · " + brl(p.preco)];
      if (s.massa) linhas.push("Massa: " + s.massa);
      if (s.recheios.length) linhas.push((p.tipo === "docinho" ? "Sabores: " : "Recheio: ") + s.recheios.join(" e "));
      if (s.turbinar) linhas.push("Turbinar com " + s.turbinar + " · " + brl(s.precoTurbinar));
      linhas.push("Total: " + brl(p.preco + (s.precoTurbinar || 0)));
      return linhas.join("\n");
    }
    function perguntarProduto() {
      s.passo = "produto";
      return { texto: "Qual delícia vai ser hoje, " + s.nome + "? 🎂", opcoes: Object.keys(PRODUTOS) };
    }
    function proximoPasso() {
      var p = PRODUTOS[s.produto];
      if (p.tipo === "bolo" && !s.massa) { s.passo = "massa"; return { texto: "Massa de chocolate ou baunilha?", opcoes: MASSAS }; }
      if (p.tipo === "docinho") {
        if (s.recheios.length < 2) { s.passo = "sabor"; return { texto: s.recheios.length ? "E o segundo sabor?" : "Pode escolher até 4 sabores. Qual o primeiro?", opcoes: DOCINHOS.filter(function (d) { return s.recheios.indexOf(d) < 0; }) }; }
      } else if (!s.recheios.length) {
        s.passo = "recheio"; return { texto: "Agora o recheio:", opcoes: RECHEIOS };
      } else if (s.turbinar === undefined) {
        var preco = TURBINAR[p.tipo === "bento" ? "bento" : p.tam];
        s.passo = "turbinar";
        return { texto: "Quer turbinar o recheio? Fica " + brl(preco) + " a mais.", opcoes: ["Nutella", "Geleia de morango", "Sem turbinar"] };
      }
      s.passo = "confirmar";
      return [{ texto: "Anotei tudo! Olha só como ficou:\n" + resumo() }, { texto: "Posso confirmar o pedido?", opcoes: ["Confirmar pedido", "Recomeçar"] }];
    }

    return {
      nome: "Cake",
      sub: "ajudante da Ferdi Cakes",
      estado: function () { return s; },
      restaurar: function (e) { s = e; },
      // Pedido concluído (ou repassado à confeiteira): o próximo atendimento começa do zero
      finalizado: function () { return !!s && s.passo === "fim"; },
      inicio: function () {
        s = { passo: "especial", recheios: [] };
        return [
          { texto: "Oi! Aqui é a Cake, a ajudante da Ferdi Cakes. Vou te acompanhar do primeiro \"oi\" até o bolo chegar na sua mão." },
          { texto: "Antes da gente começar: você quer um atendimento especial com a confeiteira? 💜", opcoes: ["Sim, quero", "Não, pode seguir"] },
        ];
      },
      responder: function (msg) {
        var t = semAcento(msg);
        if (PALAVROES.test(t)) {
          s.passo = "pausa";
          return { texto: "Opa! Por aqui a gente conversa com carinho. Vou pausar o atendimento agora, tá? Quando quiser recomeçar, é só me chamar de boa.", opcoes: ["Recomeçar"] };
        }
        if (t === "recomecar") return this.inicio();
        switch (s.passo) {
          case "especial":
            var r = sim(msg);
            if (r === null) return { texto: "Só pra eu saber: quer um atendimento especial com a confeiteira? Responde sim ou não 😊", opcoes: ["Sim, quero", "Não, pode seguir"] };
            s.especial = r;
            s.passo = "nome";
            return r
              ? { texto: "Oba! Vou chamar a confeiteira pra te dar uma atenção especial 💜 Pra ela saber com quem vai falar, como posso te chamar?" }
              : [{ texto: "Tranquilo! Eu mesma te ajudo então 😊" }, { texto: "Pra começar, como posso te chamar? 😊" }];
          case "nome":
            var nome = msg.replace(/^(meu nome e|meu nome é|sou a|sou o|sou|me chamo|eu sou)\s+/i, "").trim().split(/\s+/)[0] || "";
            s.nome = nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
            if (s.especial) {
              s.passo = "fim";
              return { texto: "Prontinho, " + s.nome + "! Avisei a confeiteira e ela já vem falar com você por aqui. (Na demonstração a conversa para neste ponto.)", opcoes: ["Recomeçar"] };
            }
            s.passo = "tipo";
            return { texto: "Prazer, " + s.nome + "! Você quer uma encomenda personalizada ou prefere ver o cardápio?", opcoes: ["Encomenda personalizada", "Ver cardápio"] };
          case "tipo":
            if (/cardapio/.test(t)) {
              return [
                { texto: "Cardápio da Ferdi Cakes:\n• Bolo PP (5 fatias) · R$ 80,00\n• Bolo P (10 fatias) · R$ 160,00\n• Bolo M (28 fatias) · R$ 200,00\n• Bento Cake · R$ 50,00\n• Cupcake recheado · R$ 7,50\n• Docinhos, cento · R$ 150,00" },
                perguntarProduto(),
              ];
            }
            return perguntarProduto();
          case "produto":
            var prod = Object.keys(PRODUTOS).filter(function (k) { return semAcento(k) === t; })[0];
            if (!prod) {
              if (/bento/.test(t)) prod = "Bento Cake";
              else if (/doc/.test(t)) prod = "Docinhos (cento)";
              else if (/\bpp\b|pequenininho/.test(t)) prod = "Bolo PP (5 fatias)";
              else if (/\bm\b|medio/.test(t)) prod = "Bolo M (28 fatias)";
              else if (/bolo|\bp\b|pequeno/.test(t)) prod = "Bolo P (10 fatias)";
            }
            if (!prod) return { texto: "Hmm, não achei esse no cardápio 😅 Escolhe uma das opções:", opcoes: Object.keys(PRODUTOS) };
            s.produto = prod;
            return proximoPasso();
          case "massa":
            var m = escolher(msg, MASSAS);
            if (!m) return { texto: "Temos massa de chocolate ou baunilha. Qual prefere?", opcoes: MASSAS };
            s.massa = m;
            return proximoPasso();
          case "recheio":
          case "sabor":
            var lista = s.passo === "sabor" ? DOCINHOS : RECHEIOS;
            var rec = escolher(msg, lista);
            if (!rec) return { texto: "Esse eu não tenho 😅 Escolhe um destes:", opcoes: lista };
            s.recheios.push(rec);
            return proximoPasso();
          case "turbinar":
            var p = PRODUTOS[s.produto];
            var tb = escolher(msg, ["Nutella", "Geleia de morango"]);
            s.turbinar = tb || null;
            s.precoTurbinar = tb ? TURBINAR[p.tipo === "bento" ? "bento" : p.tam] : 0;
            return proximoPasso();
          case "confirmar":
            if (sim(msg) === false) return this.inicio();
            s.passo = "entrega";
            return { texto: "Pedido confirmado! Agora me conta como prefere receber: entrega por 99Entregas ou Uber Flash, ou retirada na confeitaria?", opcoes: ["Entrega", "Retirada"] };
          case "entrega":
            s.passo = "fim";
            var modo = /retir/.test(t) ? "retirada" : "entrega";
            return [
              { texto: modo === "retirada" ? "Combinado! Você retira na confeitaria; o endereço vai junto com a confirmação." : "Combinado! O frete por aplicativo é calculado na hora do envio e pago na entrega." },
              { texto: "Já deixei o seu pedido anotado na agenda da confeiteira. 🎂 Obrigada, " + s.nome + "! (Fim da demonstração.)", opcoes: ["Recomeçar"] },
            ];
          default:
            return { texto: "Se quiser, a gente começa de novo 😊", opcoes: ["Recomeçar"] };
        }
      },
    };
  }

  var ASSISTENTES = { lumi: criarLumi, cake: criarCake };

  function abrir(qual) {
    var c = recuperar(qual);
    if (c && c.bot.finalizado && c.bot.finalizado()) c = null; // pedido já concluído: novo atendimento
    var mesmaNaTela = c && qualAtual === qual && dialogo.dataset.assistente === qual;
    qualAtual = qual;
    dialogo.dataset.assistente = qual;
    if (c) {
      atual = c.bot;
      if (!mesmaNaTela) desenhar(c); // retoma a conversa em standby
    } else {
      var inicio = novaConversa(qual);
      atual = conversas[qual].bot;
      msgs.textContent = "";
      opcoes([]);
      clearTimeout(espera);
      responder(inicio);
    }
    document.getElementById("chat-avatar").textContent = atual.nome.charAt(0);
    document.getElementById("chat-nome").textContent = atual.nome;
    document.getElementById("chat-sub").textContent = atual.sub;
    if (!dialogo.open) dialogo.showModal();
    msgs.scrollTop = msgs.scrollHeight;
    campo.focus();
  }

  document.querySelectorAll("[data-assistente]").forEach(function (b) {
    if (b === dialogo) return;
    b.addEventListener("click", function () { abrir(b.dataset.assistente); });
  });
  form.addEventListener("submit", function (e) { e.preventDefault(); enviar(campo.value); });
  if (reiniciarBtn) reiniciarBtn.addEventListener("click", reiniciar);
  dialogo.querySelector(".chat-fechar").addEventListener("click", function () { dialogo.close(); });
  dialogo.addEventListener("click", function (e) { if (e.target === dialogo) dialogo.close(); });
  // Fechar só minimiza: se a assistente estava "digitando", as respostas já estão na conversa
  dialogo.addEventListener("close", function () { if (conversas[qualAtual]) desenhar(conversas[qualAtual]); });
})();
