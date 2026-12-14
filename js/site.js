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
