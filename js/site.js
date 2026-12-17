// Sinaliza que o JavaScript está ativo (a trajetória só começa apagada nesse caso)
document.documentElement.classList.add("js");

// Menu do celular e ano do rodapé
(function () {
  var botao = document.querySelector(".nav-botao");
  var lista = document.getElementById("nav-links");
  if (botao && lista) {
    var fechar = function () {
      lista.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
    };
    botao.addEventListener("click", function () {
      var aberto = lista.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", String(aberto));
    });
    lista.addEventListener("click", function (e) {
      if (e.target.closest("a")) fechar();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") fechar();
    });
  }
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();

// Formulário de contato: monta a mensagem e abre o WhatsApp
(function () {
  var form = document.getElementById("form-contato");
  if (!form) return;
  var erro = document.getElementById("form-erro");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = form.nome, email = form.email;
    var problemas = [];
    [nome, email].forEach(function (c) { c.removeAttribute("aria-invalid"); });
    if (!nome.value.trim()) { problemas.push("informe seu nome"); nome.setAttribute("aria-invalid", "true"); }
    if (!email.value.trim() || !email.checkValidity()) { problemas.push("informe um e-mail válido"); email.setAttribute("aria-invalid", "true"); }
    if (problemas.length) {
      erro.textContent = "Para enviar, " + problemas.join(" e ") + ".";
      erro.hidden = false;
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    erro.hidden = true;
    var texto = "Olá, Marcelo! Vim pelo seu portfólio.\n\nNome: " + nome.value.trim() +
      "\nE-mail: " + email.value.trim();
    var msg = form.mensagem.value.trim();
    if (msg) texto += "\n\n" + msg;
    window.open("https://wa.me/5521981294150?text=" + encodeURIComponent(texto), "_blank", "noopener");
  });
})();

// Trajetória: barra de carregamento que enche ao aparecer na tela
(function () {
  var caixa = document.getElementById("carregamento");
  if (!caixa) return;
  var barra = caixa.querySelector(".carga-preenchimento");
  var trilho = caixa.querySelector(".carga-trilho");
  var itens = [].slice.call(caixa.querySelectorAll(".linha-tempo li"));
  var feitos = itens.filter(function (li) { return li.classList.contains("feito"); });
  var pctEl = document.getElementById("carga-pct");
  var meta = Math.round(feitos.length / itens.length * 100);
  var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var iniciou = false;

  // altura até o marcador do último item concluído
  function alvo() {
    var ultimo = feitos[feitos.length - 1];
    return ultimo.offsetTop + 12 - 3;
  }
  function acender(px) {
    itens.forEach(function (li) {
      if (li.classList.contains("feito") && li.offsetTop + 4 <= px) li.classList.add("aceso");
    });
  }
  function iniciar() {
    if (iniciou) return;
    iniciou = true;
    var fim = alvo();
    if (reduzido) {
      barra.style.transition = "none";
      barra.style.height = fim + "px";
      acender(fim); pctEl.textContent = meta;
      return;
    }
    barra.style.height = fim + "px";
    var t0 = performance.now(), dur = 2200;
    (function passo(t) {
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      pctEl.textContent = Math.round(meta * e);
      acender(barra.getBoundingClientRect().height);
      if (k < 1) requestAnimationFrame(passo); else acender(fim);
    })(t0);
  }
  window.addEventListener("resize", function () {
    if (iniciou) { barra.style.transition = "none"; barra.style.height = alvo() + "px"; }
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (ents, obs) {
      if (ents[0].isIntersecting) { iniciar(); obs.disconnect(); }
    }, { threshold: 0.4 }).observe(caixa);
  } else {
    iniciar();
  }
})();

// Carrossel de imagens dos projetos: setas, pontos, teclado, deslizar e avanço automático
(function () {
  document.querySelectorAll(".galeria").forEach(function (g) {
    var trilho = g.querySelector(".galeria-trilho");
    var slides = g.querySelectorAll(".galeria-slide");
    var pontos = g.querySelectorAll(".galeria-pontos button");
    var atual = 0, timer = null;
    var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var intervalo = parseInt(g.dataset.intervalo, 10) || 4000;

    function ir(i) {
      atual = (i + slides.length) % slides.length;
      trilho.style.transform = "translateX(" + (-100 * atual) + "%)";
      slides.forEach(function (s, k) { s.setAttribute("aria-hidden", k !== atual); s.inert = k !== atual; });
      pontos.forEach(function (p, k) { p.setAttribute("aria-current", k === atual); });
    }
    // A classe "rodando" marca o tempo até a próxima imagem (barra no ponto ativo).
    g.style.setProperty("--ciclo", intervalo + "ms");
    function parar() { clearInterval(timer); timer = null; g.classList.remove("rodando"); }
    function iniciar() {
      parar();
      if (reduzido) return;
      void g.offsetWidth;
      g.classList.add("rodando");
      timer = setInterval(function () {
        ir(atual + 1);
        g.classList.remove("rodando"); void g.offsetWidth; g.classList.add("rodando");
      }, intervalo);
    }
    function mover(i) { ir(i); iniciar(); }

    g.querySelector(".anterior").addEventListener("click", function () { mover(atual - 1); });
    g.querySelector(".proxima").addEventListener("click", function () { mover(atual + 1); });
    pontos.forEach(function (p, k) { p.addEventListener("click", function () { mover(k); }); });
    g.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") mover(atual - 1);
      if (e.key === "ArrowRight") mover(atual + 1);
    });
    g.addEventListener("mouseenter", parar);
    g.addEventListener("mouseleave", iniciar);
    g.addEventListener("focusin", parar);
    g.addEventListener("focusout", iniciar);

    var x0 = null;
    g.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    g.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) mover(atual + (dx < 0 ? 1 : -1));
    });
    document.addEventListener("visibilitychange", function () { document.hidden ? parar() : iniciar(); });

    ir(0);
    iniciar();
  });
})();

// Relatórios em Power BI: o relatório sob o mouse (ou com foco) é projetado na vitrine
(function () {
  var vitrine = document.getElementById("pbi-monitor");
  if (!vitrine) return;
  var tela = vitrine.querySelector("[data-tela]");
  var imgs = tela.querySelectorAll("img");
  var folhas = tela.querySelectorAll(".folha");
  var camada = folhas.length;
  folhas.forEach(function (f) { if (f.hasAttribute("data-ativa")) f.style.zIndex = ++camada; });
  var nome = vitrine.querySelector(".monitor-nome");
  var link = vitrine.querySelector(".monitor-link");
  var opcoes = document.querySelectorAll(".pbi-opcao");
  var reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var espera, troca;

  function mostrar(opcao) {
    if (opcao.getAttribute("aria-current") === "true") return;
    opcoes.forEach(function (o) { o.removeAttribute("aria-current"); });
    opcao.setAttribute("aria-current", "true");
    var titulo = opcao.dataset.nome;
    var src = opcao.dataset.img;
    tela.href = link.href = opcao.href;
    tela.setAttribute("aria-label", "Abrir " + titulo + " no GitHub");
    nome.textContent = titulo;
    function trocar() {
      imgs.forEach(function (im) { im.src = src; });
      imgs[0].alt = "Página inicial do relatório " + titulo + " no Power BI";
    }
    if (folhas.length) {
      // Pilha: a folha escolhida sobe por cima das outras e as já vistas ficam por baixo, na ordem
      folhas.forEach(function (f) {
        var esta = f.dataset.img === src;
        f.toggleAttribute("data-ativa", esta);
        f.querySelector("img").alt = esta ? "Página inicial do relatório " + titulo + " no Power BI" : "";
        if (esta) f.style.zIndex = ++camada;
      });
      return;
    }
    clearTimeout(troca);
    if (reduzir) { trocar(); return; }
    tela.classList.add("trocando");
    troca = setTimeout(function () {
      trocar();
      var revelar = function () { tela.classList.remove("trocando"); };
      if (imgs[0].complete) requestAnimationFrame(revelar);
      else imgs[0].addEventListener("load", revelar, { once: true });
    }, 260);
  }

  opcoes.forEach(function (opcao) {
    // Pré-carrega a imagem grande para a projeção não esperar a rede
    var pre = function () { if (!opcao._pre) { opcao._pre = new Image(); opcao._pre.src = opcao.dataset.img; } };
    opcao.addEventListener("pointerenter", function (e) {
      pre();
      if (e.pointerType !== "mouse") return;
      clearTimeout(espera);
      espera = setTimeout(function () { mostrar(opcao); }, 140); // evita piscar ao atravessar a lista
    });
    opcao.addEventListener("pointerleave", function () { clearTimeout(espera); });
    opcao.addEventListener("focus", function () { pre(); mostrar(opcao); });
    opcao.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      // Já projetado pelo mouse: o clique abre o projeto no GitHub
      if (e.pointerType === "mouse" && opcao.getAttribute("aria-current") === "true") return;
      if (opcao.getAttribute("aria-current") === "true" && e.detail === 0) return; // Enter no item ativo abre
      e.preventDefault();
      mostrar(opcao);
      var caixa = vitrine.getBoundingClientRect();
      if (caixa.bottom < 140 || caixa.top > window.innerHeight - 140) {
        vitrine.scrollIntoView({ behavior: reduzir ? "auto" : "smooth", block: "start" });
      }
    });
  });
})();
