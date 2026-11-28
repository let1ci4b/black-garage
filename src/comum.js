// Comportamento de todas as páginas (veio do js/principal.js do site-modelo).
// O número e a mensagem do WhatsApp ficam no <body> (data-whats e data-msg).
import { iniciarAcessibilidade } from './acessibilidade.js';

iniciarAcessibilidade();

const d = document.documentElement;
export const parado = () => d.classList.contains('reduzido') || matchMedia('(prefers-reduced-motion: reduce)').matches;

// WhatsApp: todo link com a classe js-whats usa o número do <body>.
// As linhas de Serviços levam o nome do serviço na mensagem (data-servico).
const num = document.body.dataset.whats;
const msgPadrao = document.body.dataset.msg || '';
document.querySelectorAll('.js-whats').forEach(a => {
  const msg = a.dataset.servico ? `Quero agendar: ${a.dataset.servico}` : msgPadrao;
  a.href = `https://wa.me/${num}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
});

// Barra do topo: transparente durante a abertura, sólida depois; some ao descer e volta ao subir.
// Com movimento reduzido, fica parada e sempre visível.
const topo = document.querySelector('.topo');
const abertura = document.querySelector('#abertura');
if (topo) {
  let ultimo = scrollY;
  const atualizar = () => {
    const y = scrollY;
    // na versão parada a abertura rola por baixo da barra: aí ela fica sólida logo no começo
    const solida = !abertura || (parado() && y > 4) || abertura.getBoundingClientRect().bottom <= topo.offsetHeight + 1;
    topo.classList.toggle('solida', solida);
    if (parado()) return;
    if (Math.abs(y - ultimo) > 8) {
      topo.classList.toggle('escondido', y > ultimo && y > topo.offsetHeight);
      ultimo = y;
    }
  };
  addEventListener('scroll', atualizar, { passive: true });
  addEventListener('resize', atualizar);
  atualizar();
}

// Se o aparelho mudar a preferência de movimento, recarrega para todos os módulos seguirem a nova escolha
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => location.reload());

// Ano do rodapé
document.querySelectorAll('.js-ano').forEach(e => { e.textContent = new Date().getFullYear(); });
