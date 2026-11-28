// 3.2 Serviços — "ficha de serviços": a foto do serviço segue o cursor (só com mouse e com movimento).
// No foco do teclado, a foto aparece parada ao lado da linha (só CSS). No celular, cada linha tem a miniatura.
import { gsap } from 'gsap';

export function iniciarServicos({ parado }) {
  // WCAG 1.4.13: a foto que aparece no mouse ou no foco some com Esc, sem mexer o mouse nem o foco
  const raiz = document.documentElement;
  addEventListener('keydown', e => { if (e.key === 'Escape') raiz.classList.add('foto-fechada'); });
  document.querySelectorAll('.servico').forEach(l => {
    l.addEventListener('focus', () => raiz.classList.remove('foto-fechada'));
    l.addEventListener('pointerenter', () => raiz.classList.remove('foto-fechada'));
  });
  const caixa = document.querySelector('.servicos-cursor');
  if (!caixa || parado || !matchMedia('(pointer: fine)').matches) return;
  const img = document.createElement('img');
  img.alt = ''; img.width = 280; img.height = 350; img.decoding = 'async';
  caixa.append(img);

  const LARG = 280, ALT = 350, MARGEM = 12;
  let mx = 0, my = 0, x = 0, y = 0, dentro = false, visivel = false;
  gsap.set(caixa, { opacity: 0, scale: 0.92 });

  const alvo = () => {
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    let ax = mx + 32;
    if (ax + LARG > vw - MARGEM) ax = mx - 32 - LARG; // vira para a esquerda para não sair da tela
    const ay = Math.min(Math.max(my - ALT / 2, MARGEM), vh - ALT - MARGEM);
    return [Math.max(MARGEM, ax), ay];
  };

  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.querySelectorAll('.servico').forEach(linha => {
    linha.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse' || innerWidth < 768) return;
      mx = e.clientX; my = e.clientY;
      if (!visivel) [x, y] = alvo();
      img.src = linha.dataset.foto;
      dentro = visivel = true;
      gsap.to(caixa, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
    });
    linha.addEventListener('pointerleave', () => {
      dentro = false;
      gsap.to(caixa, { opacity: 0, scale: 0.92, duration: 0.3, ease: 'power2.out', overwrite: 'auto', onComplete: () => { if (!dentro) visivel = false; } });
    });
  });
  // acompanha o cursor com interpolação de 0,12 por quadro
  gsap.ticker.add(() => {
    if (!visivel) return;
    const [ax, ay] = alvo();
    x += (ax - x) * 0.12; y += (ay - y) * 0.12;
    gsap.set(caixa, { x, y });
  });
}
