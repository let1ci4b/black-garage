// 3.1 Abertura — "o carro que se abre": quadros do vídeo conduzidos pela rolagem, com etiquetas numeradas.
import { gsap } from 'gsap';

// Coordenadas das partes, em % do quadro (1600 × 900 no computador, 1080 × 608 no celular), nos quadros-chave d001, d048 e d095.
// Entre dois quadros-chave, interpolação em linha reta. null = a parte ainda não aparece.
// Se trocar o vídeo, medir de novo.
const PARTES = {
  1: [[55, 64], [58, 66], [63, 67]],   // Carroceria e rodas · Lavagem detalhada
  2: [[62, 47], [63, 50], [67, 52]],   // Pintura · Polimento técnico
  3: [[60, 31], [55, 32], [52, 34]],   // Teto · Vitrificação
  4: [[88, 69], [90, 70], [92, 72]],   // Para-choque · Película de proteção
  5: [null, [80, 47], [82, 51]],       // Motor · Limpeza técnica
  6: [null, null, [50, 52]]            // Interior · Higienização
};
// Faixa de progresso (p) em que cada etiqueta aparece e some. A 06 fica até o fim.
// 03/12: uma etiqueta de cada vez, com a mesma fatia para todas (antes se sobrepunham e passavam rápido demais para ler).
const JANELAS = { 1: [0.12, 0.27], 2: [0.27, 0.42], 3: [0.42, 0.57], 4: [0.57, 0.71], 5: [0.71, 0.85], 6: [0.85, 1.0] };
const QUADROS = { desktop: 95, mobile: 64 };

const mistura = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function posicao(n, d) {
  const [a, b, c] = PARTES[n];
  if (d <= 48) return a && b ? mistura(a, b, (d - 1) / 47) : (b || c);
  return b ? mistura(b, c, (d - 48) / 47) : c;
}

export function iniciarAbertura({ parado }) {
  const secao = document.querySelector('#abertura');
  if (!secao) return;
  const carro = secao.querySelector('.carro');
  const canvas = secao.querySelector('.carro-canvas');
  const etiquetas = [...secao.querySelectorAll('.etiqueta')];
  const ehMovel = () => matchMedia('(max-width: 767px)').matches;

  // conexão lenta ou economia de dados: não baixa os quadros e usa a versão parada
  const con = navigator.connection;
  const lenta = !!con && (con.saveData || /(^|-)(2g|3g)$/.test(con.effectiveType || ''));
  if (lenta) document.documentElement.classList.add('abertura-parada');
  const estatica = parado || lenta;

  // pathLength vai pelo script: o validador W3C (SVG 1.1) não aceita esse atributo em <line> no HTML
  etiquetas.forEach(et => et.querySelector('line').setAttribute('pathLength', '1'));

  // posição das etiquetas: o ponto fica sobre a parte; a caixa sai do ponto por (dx, dy) × min(1, largura/1440)
  let W = 0, H = 0;
  function medir() {
    W = carro.clientWidth; H = carro.clientHeight;
    const k = Math.min(1, document.documentElement.clientWidth / 1440);
    etiquetas.forEach(et => {
      const cs = getComputedStyle(et);
      const linha = et.querySelector('line');
      linha.setAttribute('x2', (parseFloat(cs.getPropertyValue('--dx')) * k).toFixed(1));
      linha.setAttribute('y2', (parseFloat(cs.getPropertyValue('--dy')) * k).toFixed(1));
    });
  }
  function posicionar(d) {
    etiquetas.forEach(et => {
      const [x, y] = posicao(+et.dataset.n, d);
      et.style.transform = `translate3d(${(x / 100 * W).toFixed(1)}px,${(y / 100 * H).toFixed(1)}px,0)`;
    });
  }

  if (estatica) {
    // versão parada: carro aberto (d095) com as 6 etiquetas visíveis
    const arrumar = () => { medir(); posicionar(95); };
    arrumar();
    new ResizeObserver(arrumar).observe(carro);
    return;
  }

  // ---------- versão com movimento ----------
  const ctx = canvas.getContext('2d');
  const barra = secao.querySelector('.abertura-carga');
  const cartao = secao.querySelector('.cartao-etiqueta');
  const texto = secao.querySelector('.abertura-texto');
  const final = secao.querySelector('.abertura-final');
  const estado = { p: 0 };
  let conjunto = ehMovel() ? 'mobile' : 'desktop';
  const quadros = { desktop: [], mobile: [] };
  let desenhado = 0;

  function ajustarCanvas() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(carro.clientWidth * dpr);
    canvas.height = Math.round(carro.clientHeight * dpr);
    // mudar o tamanho apaga o estado do contexto: a suavização em alta qualidade volta a cada ajuste
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    desenhado = 0;
  }
  // desenha o quadro pedido ou, se ele ainda não chegou, o mais próximo já carregado
  function pintar(n) {
    const lista = quadros[conjunto];
    let achado = 0;
    for (let i = 0; i < QUADROS[conjunto] && !achado; i++) {
      if (lista[n - i]) achado = n - i; else if (lista[n + i]) achado = n + i;
    }
    if (!achado || achado === desenhado) return;
    ctx.drawImage(lista[achado], 0, 0, canvas.width, canvas.height);
    desenhado = achado;
  }

  const celular = () => matchMedia('(max-width: 767px)').matches;
  // cartão do celular: mostra a etiqueta ativa
  let ativaCartao = 0;
  function trocarCartao(n) {
    if (n === ativaCartao) return;
    ativaCartao = n;
    cartao.classList.add('vazio');
    clearTimeout(trocarCartao.t);
    trocarCartao.t = setTimeout(() => {
      if (!ativaCartao) return;
      const caixa = etiquetas[ativaCartao - 1].querySelector('.etiqueta-caixa');
      cartao.querySelector('.etiqueta-num').textContent = caixa.querySelector('.etiqueta-num').textContent;
      cartao.querySelector('.etiqueta-servico').textContent = caixa.querySelector('.etiqueta-servico').textContent;
      cartao.classList.remove('vazio');
    }, 250);
  }

  function desenhar() {
    const p = estado.p;
    const d = 1 + 94 * p;
    pintar(Math.round(1 + (QUADROS[conjunto] - 1) * p));
    posicionar(d);
    let ativa = 0;
    for (let n = 1; n <= 6; n++) { const [s, e] = JANELAS[n]; if (p >= s && (p < e || n === 6)) ativa = n; }
    // celular: o cartão ocupa o lugar do texto; no fim, sai para o bloco final entrar (sem sobrepor)
    if (celular() && p >= 0.95) ativa = 0;
    trocarCartao(ativa);
  }

  // linha do tempo: a duração 1 é a trilha inteira (p de 0 a 1)
  gsap.set(etiquetas, { opacity: 0 });
  gsap.set(secao.querySelectorAll('.etiqueta-ponto'), { scale: 0 });
  gsap.set(secao.querySelectorAll('.etiqueta-linha line'), { strokeDashoffset: 1 });
  gsap.set(secao.querySelectorAll('.etiqueta-caixa'), { opacity: 0, x: -8 });
  gsap.set(final, { autoAlpha: 0, y: 24 });
  cartao.classList.add('vazio');

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: secao, start: 'top top', end: 'bottom bottom', scrub: 0.5 }
  });
  tl.to(estado, { p: 1, duration: 1, onUpdate: desenhar }, 0);
  tl.to(texto, { autoAlpha: 0, y: -24, duration: 0.06 }, 0.08);
  etiquetas.forEach(et => {
    const [s, e] = JANELAS[et.dataset.n];
    tl.fromTo(et, { opacity: 0 }, { opacity: 1, duration: 0.001, immediateRender: false }, s);
    tl.fromTo(et.querySelector('.etiqueta-ponto'), { scale: 0 }, { scale: 1, duration: 0.02, ease: 'power2.out', immediateRender: false }, s);
    tl.fromTo(et.querySelector('line'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.02, immediateRender: false }, s + 0.02);
    tl.fromTo(et.querySelector('.etiqueta-caixa'), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.02, ease: 'power2.out', immediateRender: false }, s + 0.04);
    if (et.dataset.n !== '6') tl.to(et, { opacity: 0, duration: 0.04 }, e - 0.04);
  });
  tl.to(final, { autoAlpha: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.95);

  // carregamento dos quadros: depois do load, em ordem 1, meio, último e o resto
  const carregando = {};
  function carregar(qual) {
    if (carregando[qual]) return;
    carregando[qual] = true;
    const total = QUADROS[qual];
    const meio = Math.round((total + 1) / 2);
    const ordem = [1, meio, total, ...Array.from({ length: total }, (_, i) => i + 1).filter(i => i !== 1 && i !== meio && i !== total)];
    let prontos = 0, proximo = 0;
    const span = barra.querySelector('span');
    barra.classList.remove('pronta');
    const um = async () => {
      while (proximo < ordem.length) {
        const i = ordem[proximo++];
        const img = new Image();
        img.src = `/quadros/${qual}/${String(i).padStart(3, '0')}.webp`;
        try {
          await img.decode();
          // 03/12: no celular, guarda o quadro já decodificado e no tamanho da tela (ImageBitmap).
          // Assim a rolagem não decodifica a imagem de novo a cada quadro (era o que travava).
          quadros[qual][i] = (qual === 'mobile' && window.createImageBitmap && canvas.width > 0)
            ? await createImageBitmap(img, { resizeWidth: canvas.width, resizeHeight: canvas.height, resizeQuality: 'high' })
            : img;
        } catch { if (img.complete && img.naturalWidth) quadros[qual][i] = img; /* senão usa o vizinho */ }
        prontos++;
        if (qual === conjunto) { span.style.transform = `scaleX(${prontos / total})`; desenhado = 0; desenhar(); }
      }
    };
    Promise.all([um(), um(), um(), um()]).then(() => { if (qual === conjunto) barra.classList.add('pronta'); });
  }

  function aoMudarTamanho() {
    const novo = ehMovel() ? 'mobile' : 'desktop';
    if (novo !== conjunto) { conjunto = novo; if (document.readyState === 'complete') carregar(conjunto); }
    medir(); ajustarCanvas(); desenhar();
  }
  medir(); ajustarCanvas(); desenhar();
  // o tamanho do carro muda com a janela e também com as fontes e o tamanho do texto
  new ResizeObserver(aoMudarTamanho).observe(carro);
  // celular com texto grande: o palco fica mais alto que a tela e é preso pela base
  const palco = secao.querySelector('.abertura-palco');
  new ResizeObserver(() => { palco.style.top = `${Math.min(0, innerHeight - palco.offsetHeight)}px`; }).observe(palco);
  if (document.readyState === 'complete') carregar(conjunto);
  else addEventListener('load', () => carregar(conjunto), { once: true });
}
