---
name: Portfólio · Marcelo Falcão
description: O relatório de um analista de dados, impresso em papel claro e marcado à mão.
colors:
  papel: "#f6f6f3"
  papel-2: "#ecebe6"
  folha: "#ffffff"
  borda: "#d6d5ce"
  borda-forte: "#b9b8b0"
  tinta: "#15171c"
  tinta-2: "#43454d"
  tinta-3: "#63656d"
  azul: "#1d43c4"
  azul-escuro: "#14318f"
  marca: "#ffe14a"
  marca-suave: "#fff3b0"
  verde: "#0f7a52"
typography:
  display:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.7rem, 6.2vw, 5rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.1
  body:
    fontFamily: "Libre Franklin, Franklin Gothic, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, Consolas, monospace"
    fontSize: "12.5px"
    fontWeight: 500
  assinatura:
    fontFamily: "Create your Lifestyle"
    fontSize: "39px"
rounded:
  sm: "3px"
  md: "6px"
components:
  button-primary:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.folha}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  tag:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta-2}"
    rounded: "{rounded.sm}"
    padding: "3px 9px"
---

# DESIGN.md · Portfólio

## Overview

**Estrela-guia: o relatório do analista.** O site se lê como um relatório impresso que alguém marcou com caneta: papel claro, tinta escura, títulos em serifa editorial e um único gesto de cor, o marca-texto amarelo sobre a conclusão que importa. O nome no topo, em letra manuscrita, é a assinatura de quem escreveu o relatório.

Referências: relatórios de jornalismo de dados e cadernos de análise. Antirreferências: landing page de startup em modo escuro, roxo neon, degradês e "glassmorphism".

## Colors

- **Tinta** (`#15171c`): texto, réguas de seção e botão principal. É a cor que dá a autoridade.
- **Papel / Folha**: o fundo da página é papel (`#f6f6f3`); os cartões são folhas brancas por cima. Seções alternadas usam `papel-2`.
- **Marca-texto** (`#ffe14a`): reservado para o número ou a conclusão principal (`.realce`, `.achado strong`) e para o item "carregando" da trajetória. Nunca como fundo de bloco nem em botões. No máximo um destaque por bloco de texto.
- **Azul** (`#1d43c4`): só para links e foco.
- **Verde** (`#0f7a52`): só para o indicador de disponibilidade para vagas.

## Typography

- Títulos (`h1`, `h2` e o título de cada projeto) em **Newsreader**, peso 400 a 500, sem itálico.
- Texto corrido e interface em **Libre Franklin**.
- **IBM Plex Mono** apenas para metadados de dados: fonte e período (`.projeto-fonte`), datas da trajetória e o percentual da barra de carregamento. Nunca como enfeite "técnico".
- Números de indicadores usam `font-variant-numeric: tabular-nums`.

## Layout

Coluna de 1120 px. A abertura é assimétrica (título e texto à esquerda, lista de vagas à direita, alinhada pela base). As seções são separadas por réguas de tinta de 2 px no topo, como num relatório, e não por cartões.

## Elevation & Depth

Plano. A profundidade vem de borda e tom (papel e folha), não de sombra. A única sombra é a da janela de chat, porque ela flutua sobre a página.

## Shapes

Cantos pequenos: 6 px em cartões e botões e 3 px em tags. Pílulas totalmente arredondadas só nos indicadores do carrossel e nas respostas rápidas do chat.

## Components

- **Cartão de projeto**: captura do dashboard de um lado e corpo do outro, alternando o lado. O corpo segue a ordem fonte dos dados em mono, título em serifa, achado com marca-texto, lista do que foi feito, tags e links.
- **Pilha de relatórios (Power BI)**: bloco aberto por um fio de 2px em tinta, com título e texto empilhados e alinhados à esquerda. À esquerda, as capturas dos relatórios são folhas brancas empilhadas, cada uma em repouso num ângulo próprio (entre -3,6° e 3,6°), com sombra curta de papel. À direita, a lista em ordem alfabética com miniatura e nome; o item ativo ganha fundo folha e borda inteira em tinta (nunca uma barra lateral). Passar o mouse num item (após 0,14 s, para não piscar ao atravessar a lista), focar ou tocar leva a folha ao topo: ela desliza, se endireita e mostra o nome no rodapé em mono; as já vistas ficam por baixo na ordem. É o único movimento do bloco. Clicar na pilha, ou de novo no item ativo, abre o projeto no GitHub.
- **Esteira de ferramentas**: no topo, à direita do título e acima das vagas, as logos das ferramentas em cartões brancos com borda correm da direita para a esquerda sem parar (36 s por volta), com as pontas esmaecidas por máscara. Pausa com o mouse em cima; com movimento reduzido vira uma grade parada. A lista é duplicada para o laço não ter emenda, e a cópia fica oculta para leitores de tela.
- **Oficina da Lumi** (em Atendimento): bloco aberto pelo fio de tinta de 2px, título em serifa à esquerda e texto de apoio à direita. Embaixo, um carrossel 16:10 com as capturas do app da Lumi (a recepção na oficina e o pedido confirmado na tela holográfica); o último slide divide a área de rastreio em circuito (esquerda) e o convite "Entre na oficina da Lumi!" (direita), com a lâmpada da Lumi apoiada no botão. No celular a lâmpada sai, porque a captura já mostra a Lumi e ela cobriria o circuito. O ponto ativo se enche no ritmo do avanço automático; a Lumi espia ao entrar no slide. Com movimento reduzido, nada avança sozinho nem anima. O verde-escuro e o cobre ficam só dentro das capturas, que são do produto; a moldura segue o papel e a tinta do site (o fundo da galeria é a parede da oficina só enquanto a imagem carrega).
- **Botões**: o principal é preenchido com tinta; o secundário é contornado em tinta.
- **Trajetória**: barra de carregamento vertical em tinta e marcadores circulares; o próximo passo pisca em amarelo.

## Do's and Don'ts

- Faça: destacar um número real com o marca-texto; usar a régua de tinta para abrir uma seção.
- Não faça: texto em degradê, brilho (`box-shadow` sem deslocamento), faixa colorida na lateral de cartões, rótulo pequeno em maiúsculas acima de títulos, roxo e violeta, emoji no lugar de ícone, itálico em títulos grandes.
