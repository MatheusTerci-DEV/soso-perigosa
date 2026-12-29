'use strict';

const book = document.querySelector('#book');
const toggle = document.querySelector('#toggle');
const pages = book.querySelectorAll('.page');

function showBook(open) {
  book.classList.toggle('open', open);
  book.querySelector('.front').inert = open;
  for (const page of pages) page.inert = !open;
  toggle.hidden = false;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Fechar o livro' : 'Abrir novamente';
}

for (const page of pages) page.inert = true;
setTimeout(() => showBook(true), 3000);
toggle.addEventListener('click', () => showBook(!book.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && book.classList.contains('open')) showBook(false);
});
