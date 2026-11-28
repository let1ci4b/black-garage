// Página principal da Black Garage. Um único teste de movimento no início (parado);
// "Parar animações" no menu recarrega a página, e todos os módulos seguem a nova escolha.
import { parado as estaParado } from './comum.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { iniciarAbertura } from './abertura.js';
import { iniciarServicos } from './servicos.js';
import { iniciarEtapas } from './etapas.js';

const parado = estaParado();
gsap.registerPlugin(ScrollTrigger);

iniciarAbertura({ parado });
iniciarServicos({ parado });
iniciarEtapas({ parado });

if (!parado) {
  // 3.4 A Black Garage: parágrafos e valores sobem; a linha de cada valor cresce
  const revela = gsap.utils.toArray('.revela');
  // revela por recorte (clip-path), não por transparência: o texto nunca fica "apagado", e o WAVE não acusa falso erro de contraste
  gsap.set(revela, { y: 24, clipPath: 'inset(0% 0% 100% 0%)' });
  ScrollTrigger.batch(revela, {
    start: 'top 80%', once: true,
    onEnter: els => gsap.to(els, { y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power3.out', stagger: 0.08, clearProps: 'clipPath' })
  });
  const cotas = gsap.utils.toArray('.valor .cota');
  gsap.set(cotas, { scaleX: 0 });
  ScrollTrigger.batch(cotas, {
    start: 'top 80%', once: true,
    onEnter: els => gsap.to(els, { scaleX: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08 })
  });

  // 3.6 Agende: a foto escala de 1,08 a 1 ao longo da passagem da seção
  gsap.fromTo('.agende-foto img', { scale: 1.08 }, {
    scale: 1, ease: 'none',
    scrollTrigger: { trigger: '#agende', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // 3.7 Rodapé: a palavra sobe quando o rodapé entra
  gsap.fromTo('.rodape-palavra span', { yPercent: 30 }, {
    yPercent: 0, ease: 'none',
    scrollTrigger: { trigger: '.rodape', start: 'top bottom', end: 'top 45%', scrub: true }
  });

  // Lenis: só no computador com mouse, criado depois dos ScrollTriggers. O celular usa a rolagem nativa.
  if (matchMedia('(pointer: fine)').matches) {
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}

// as fontes mudam a altura das seções: recalcula as trilhas quando chegarem
document.fonts?.ready.then(() => ScrollTrigger.refresh());
