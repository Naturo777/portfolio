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
