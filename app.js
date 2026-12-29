'use strict';

const book = document.querySelector('#book');
const cover = document.querySelector('#cover');
const toggle = document.querySelector('#toggle');
const pages = book.querySelectorAll('.page');

function showBook(open) {
  book.classList.toggle('open', open);
  cover.inert = open;
  for (const page of pages) page.inert = !open;
  cover.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Fechar o livro' : 'Toque para abrir';
  if (open) toggle.focus({ preventScroll: true });
}

showBook(false);
cover.addEventListener('click', () => showBook(true));
toggle.addEventListener('click', () => showBook(!book.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && book.classList.contains('open')) showBook(false);
});
