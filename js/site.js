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
