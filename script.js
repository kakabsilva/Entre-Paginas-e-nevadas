/* =========================================================
   ENTRE PÁGINAS E NEVADAS — script principal
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Menu hambúrguer (mobile) ---------- */
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      hamburger.classList.toggle('is-open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        hamburger.classList.remove('is-open');
      });
    });
  }

  /* ---------- Neve discreta ---------- */
  const snowLayer = document.querySelector('.snowfall');
  if (snowLayer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const count = window.innerWidth < 600 ? 14 : 26;
    for (let i = 0; i < count; i++) {
      const flake = document.createElement('span');
      const size = 3 + Math.random() * 4;
      flake.style.left = Math.random() * 100 + 'vw';
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.animationDuration = (10 + Math.random() * 14) + 's';
      flake.style.animationDelay = (Math.random() * 12) + 's';
      flake.style.opacity = (0.25 + Math.random() * 0.4).toFixed(2);
      snowLayer.appendChild(flake);
    }
  }

  /* ---------- Livro interativo (Home) ---------- */
  const book = document.querySelector('.book');
  if (book) {
    const openTriggers = book.querySelectorAll('[data-open-leaf]');
    const closeTriggers = book.querySelectorAll('[data-close-leaf]');
    openTriggers.forEach(btn => {
      btn.addEventListener('click', () => book.classList.add('flip-right'));
    });
    closeTriggers.forEach(btn => {
      btn.addEventListener('click', () => book.classList.remove('flip-right'));
    });
  }

  /* ---------- Cartões de obra (abrem como página de livro) ---------- */
  document.querySelectorAll('.work-card').forEach(card => {
    const toggle = () => card.classList.toggle('is-open');
    card.addEventListener('click', (e) => {
      // evita duplo toggle quando o clique já veio de dentro do próprio card
      toggle();
    });
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-pressed', 'false');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

});
