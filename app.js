'use strict';

const book = document.querySelector('#book');
const page = document.querySelector('#page');
const cover = document.querySelector('#cover');
const toggle = document.querySelector('#toggle');
const illustration = document.querySelector('#illustration');
const hearts = document.querySelector('.hearts');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function showBook(open) {
  book.classList.toggle('open', open);
  cover.inert = open;
  page.inert = !open;
  page.setAttribute('aria-hidden', String(!open));
  cover.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Fechar o livro' : 'Toque para abrir';
  if (open) toggle.focus({ preventScroll: true });
  else hearts.replaceChildren();
}

cover.addEventListener('click', () => showBook(true));
toggle.addEventListener('click', () => showBook(!book.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && book.classList.contains('open')) showBook(false);
});

illustration.addEventListener('click', () => {
  if (reducedMotion.matches) return;
  hearts.replaceChildren();
  for (let i = 0; i < 7; i++) {
    const heart = document.createElement('span');
    heart.textContent = '♥';
    heart.style.setProperty('--drift', (i - 3) * 28 + 'px');
    heart.style.animationDelay = (i % 3) * 80 + 'ms';
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
    hearts.append(heart);
  }
});
