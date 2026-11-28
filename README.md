<!-- README no padrão de 02_PADROES\SITES\padrao-readme.md -->
<div align="center">

<img src="public/compartilhar.jpg" alt="Logo da Black Garage, monograma BG em champanhe, ao lado de um carro preto num estúdio escuro." width="720">

# Black Garage

Site cinematográfico de uma página para um estúdio de estética automotiva: o carro se abre conforme a rolagem, e cada parte ganha uma etiqueta com o serviço que cuida dela.

[Ver o site](https://black-garage.pages.dev/) · [Declaração de acessibilidade](https://black-garage.pages.dev/acessibilidade) · [Privacidade](https://black-garage.pages.dev/privacidade)

![Status: no ar](https://img.shields.io/badge/status-no%20ar-C9B38A)
![WCAG 2.2 AA: axe e WAVE sem erros](https://img.shields.io/badge/WCAG%202.2%20AA-axe%20e%20WAVE%20sem%20erros-1C1D20)
![PageSpeed celular: 99](https://img.shields.io/badge/PageSpeed%20celular-99-2E3035)
![Vite, GSAP e Lenis](https://img.shields.io/badge/Vite%20%C2%B7%20GSAP%20%C2%B7%20Lenis-n%C3%ADvel%203-2E3035)

</div>

> [!NOTE]
> **Exemplo fictício de portfólio.** A Black Garage não existe: nome, história, preços, endereço e horário são inventados. **Todas as imagens são ilustrativas, geradas por IA** (e retocadas para apagar emblemas e logos). O botão do WhatsApp leva à Letícia Beatriz, autora do site.

## Vitrine

<img src="docs/vitrine-parada.webp" alt="O site no computador e no celular, na versão sem animação: carro preto de portas e capô abertos no estúdio escuro, com seis marcadores numerados, e à esquerda o título A diferença está nos detalhes e o botão Agendar pelo WhatsApp.">

<img src="docs/vitrine.webp" alt="O site no computador e no celular, com animação, no meio da rolagem: o carro com o capô aberto e as etiquetas 03 Teto, Vitrificação, e 04 Para-choque, Película de proteção, ligadas ao carro por linhas finas.">

Em cima, a versão com movimento reduzido. Embaixo, a mesma tela com animação, no meio da rolagem.

## Sobre o projeto

| | |
|---|---|
| **Cliente** | Black Garage (fictícia), São José (SC) |
| **Tipo** | Site Cinematográfico, uma página (nível 3) |
| **Público** | Donos de carro que procuram polimento, vitrificação, película de proteção e higienização |
| **Versão** | 1.1 · novembro de 2026 |
| **Feito por** | [Letícia Beatriz](https://portfolio-85x.pages.dev/) |

## Destaques

- **O carro que se abre:** 95 quadros de vídeo conduzidos pela rolagem (64 no celular). O carro gira, abre o capô e as portas, e seis etiquetas com linha de cota mostram o serviço de cada parte.
- **Versão sem animação tão cuidada quanto a animada:** com movimento reduzido (ou "Parar animações"), a primeira tela mostra o carro aberto com seis marcadores numerados, seguida de uma ficha técnica com as seis partes.
- **Ficha de serviços:** número, nome, tempo e "a partir de R$" na mesma linha; a foto do serviço segue o cursor e, com o teclado, aparece parada ao lado da linha.
- **Régua de cotas:** em "Como trabalhamos", quatro quadros andam para o lado e a régua marca a etapa ativa.
- **Menu de acessibilidade:** tamanho do texto até 160%, alto contraste, parar animações, fonte mais legível, mais espaço entre linhas e links destacados.
- **Card de compartilhamento e ícone:** o link aparece com imagem e título no WhatsApp e nas redes, e a aba mostra o monograma BG.
- **Rodapé padrão:** contato, onde e quando, links e acessibilidade, igual em todas as páginas.

| | |
|---|---|
| <img src="docs/servicos.webp" alt="Seção Serviços no computador: lista com miniatura, número, nome, tempo e preço a partir de, como Lavagem detalhada, 3 h, a partir de R$ 180."> | <img src="docs/etapas.webp" alt="Seção Como trabalhamos no computador: quatro fotos lado a lado e, embaixo, a frase da etapa 03 sobre uma régua com as marcas 01 a 04."> |
| Serviços: a ficha com tempo e preço de partida. | Como trabalhamos: a faixa de fotos com a régua de etapas. |

## Qualidade

Testes da etapa de entrega, em 28/11/2026: no site gerado pelo `npm run build` e no endereço publicado.

| Teste | Resultado |
|---|---|
| PageSpeed Insights no celular (site no ar) | Desempenho 99 · Acessibilidade 100 · Boas práticas 100 · SEO 69* (LCP 1,7 s, TBT 0 ms, CLS 0) |
| PageSpeed Insights no computador (site no ar) | 100 · 100 · 100 · 69* (LCP 0,5 s, CLS 0) |
| WAVE (site no ar) | 0 erros e 0 erros de contraste nas 3 páginas (início, Declaração, Privacidade) |
| Validador W3C (Nu/vnu) e html-validate | 0 erros nas 4 páginas |
| axe-core (WCAG 2.2 AA) | 0 violações nas 4 páginas, em 390 e 1440 px, com e sem movimento reduzido |
| Contraste do texto sobre o carro | 7,1:1 no pior quadro (o mais claro), em 390, 1280, 1440 e 1920 px |
| Peso | primeira carga 0,29 MB; os quadros da abertura chegam depois: 2,0 MB no celular, 5,1 MB no computador |
| Texto em 160% e zoom de 200% | nada sai da tela em 320, 390 e 1440 px |
| Teclado | o primeiro foco é "Pular a abertura", que leva ao conteúdo; foco sempre visível, nunca atrás da barra |
| Celulares de verdade | Android e iPhone: abertura, WhatsApp e menu Acessibilidade conferidos |
| Movimento reduzido | pelo aparelho e pelo menu ("Parar animações"): nenhuma animação rodando |

\* SEO 69 só porque as páginas estão com `noindex` (fora do Google) enquanto o exemplo está em revisão. Sem o `noindex`, o item que falha some.

## Tecnologias

| | |
|---|---|
| **Base** | HTML, CSS (Grid) e JavaScript, montados com Vite |
| **Animações** | GSAP 3.15.1 + ScrollTrigger e Lenis 1.3.29 (versões fixas) |
| **Conteúdo** | Direto no `index.html` (uma página) |
| **Fontes** | Michroma (títulos e números) e Montserrat (texto), arquivos locais, licença OFL |
| **Hospedagem** | Cloudflare Pages |
| **Métricas** | Cloudflare Web Analytics (sem cookies) |

## Rodar no computador

1. Instale o [Node 22](https://nodejs.org/).
2. Baixe o repositório (botão **Code → Download ZIP**) e descompacte.
3. Abra um terminal na pasta e rode `npm install`.
4. Rode `npm run dev` e abra o endereço que aparecer (por exemplo, `http://localhost:5173`).
5. Para ver a versão final: `npm run build` e depois `npm run preview`.

## O que muda e onde

| O quê | Arquivo | Precisa de material novo? |
|---|---|---|
| Textos, preços, tempos, dúvidas, endereço, horário | `index.html` | Não |
| Número e mensagem do WhatsApp | `index.html` (`data-whats` e `data-msg` no `<body>`) | Não |
| Endereço do site (card, canonical, sitemap) | `src/site.json` | Não |
| Cores e fontes | `src/estilo.css` (bloco `:root`) | Não |
| Etiquetas da abertura: texto | `index.html` (as 6 `.etiqueta` + a lista da ficha técnica) | Não |
| Etiquetas da abertura: posição | `src/abertura.js` (tabela de coordenadas d001/d048/d095) | Se trocar o vídeo, medir de novo |
| Quadros da abertura | `public/quadros/desktop/` e `mobile/` (mesmos nomes e quantidade) | Sim: vídeo novo cortado em 95 + 64 quadros |
| Fotos de serviços e etapas | `public/img/*.webp` (mesmo nome) | Sim |
| Card de compartilhamento | `public/compartilhar.jpg` (1200 × 630) | Sim |
| Logo e ícones | `public/img/logo*.svg` e `simbolo*.svg`; `public/favicon.*`, `apple-touch-icon.png`, `icon-*.png` | Sim |
| Declaração de acessibilidade, Privacidade | `acessibilidade.html`, `privacidade.html` | Atualizar a data |

## Estrutura

```
index.html             página principal
acessibilidade.html    Declaração de acessibilidade
privacidade.html       Privacidade (LGPD)
404.html               página de erro
src/estilo.css         visual (marca no começo do arquivo)
src/main.js            página principal: módulos, Lenis e movimentos pequenos
src/comum.js           WhatsApp, barra do topo e ano do rodapé (todas as páginas)
src/abertura.js        o carro que se abre (quadros e etiquetas)
src/servicos.js        foto que segue o cursor
src/etapas.js          faixa horizontal com régua
src/acessibilidade.js  menu de acessibilidade (padrão)
src/site.json          endereço do site
public/img/            logo, símbolo e fotos (WebP em 2 larguras)
public/quadros/        quadros da abertura (computador e celular)
public/fontes/         Michroma e Montserrat (woff2)
public/                ícones, card, _headers, robots.txt, sitemap.xml, manifesto
docs/                  imagens deste README
```

## Publicar

No Cloudflare Pages, com **Connect to Git** ligado a este repositório:

| Campo | Valor |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Variável de ambiente | `NODE_VERSION` = `22` |

Cada mudança enviada para o GitHub vai para o ar sozinha. Enquanto o exemplo estiver em revisão, as páginas ficam com `noindex`.

## Créditos

Design, código e conteúdo: Letícia Beatriz. Fontes Michroma e Montserrat, ambas com a SIL Open Font License. Imagens e vídeo da abertura gerados por IA pela Letícia e retocados (emblemas e logos apagados): são ilustrativos, não mostram um carro ou trabalho real.

<div align="center"><sub>Exemplo fictício de portfólio · Feito com acessibilidade desde o começo · <a href="https://portfolio-85x.pages.dev/">Letícia Beatriz</a></sub></div>
