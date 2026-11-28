// 3.3 Como trabalhamos — "régua de cotas": em todas as larguras (celular incluído, 28/11), os 4 quadros andam para o lado com a rolagem
// e a régua marca a etapa ativa. Com movimento reduzido, fica tudo em coluna, parado (só CSS).
import { gsap } from 'gsap';

export function iniciarEtapas({ parado }) {
  const secao = document.querySelector('#como-trabalhamos');
  if (!secao || parado) return;
  const mm = gsap.matchMedia();
  mm.add('all', () => {
    const trilha = secao.querySelector('.etapas-trilha');
    const lista = secao.querySelector('.etapas-lista');
    const quadros = [...secao.querySelectorAll('.etapa-quadro')];
    const etapas = [...secao.querySelectorAll('.etapa')];
    const marcas = [...secao.querySelectorAll('.regua-marca')];
    const progresso = secao.querySelector('.regua-progresso');

    // distância: −(largura total − 100vw + 2·lateral), nunca negativa
    const distancia = () => {
      const lateral = parseFloat(getComputedStyle(lista).paddingLeft) || 0;
      const total = quadros.at(-1).offsetLeft + quadros.at(-1).offsetWidth - quadros[0].offsetLeft;
      return Math.max(0, total - document.documentElement.clientWidth + 2 * lateral);
    };
    let ativa = -1;
    const ativar = p => {
      const i = Math.min(3, Math.round(p * 3));
      if (i === ativa) return;
      ativa = i;
      etapas.forEach((el, j) => el.classList.toggle('ativa', j === i));
      marcas.forEach((el, j) => el.classList.toggle('ativa', j === i));
    };
    ativar(0);

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: trilha, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onUpdate: st => ativar(st.progress) }
    });
    // a faixa entra pela direita (começa deslocada 30% da tela) e termina com o último quadro na margem: o movimento fica sempre visível, em qualquer largura
    tl.fromTo(quadros, { x: () => document.documentElement.clientWidth * (innerWidth < 1024 ? 0.12 : 0.3) }, { x: () => -distancia(), duration: 1 }, 0)
      .fromTo(progresso, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);

    return () => { ativa = -1; etapas.forEach(el => el.classList.remove('ativa')); marcas.forEach(el => el.classList.remove('ativa')); etapas[0].classList.add('ativa'); };
  });
}
