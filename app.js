'use strict';

const $ = selector => document.querySelector(selector);
const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const media = file => `media/${file}`;
const versionedMedia = file => `${media(file)}?v=4`;
const imageSource = file => window.SOSO_IMAGES?.[file] || versionedMedia(file);
const authorMode = new URLSearchParams(location.search).get('editar') === '1';

const chapters = [
  {
    id: 'seu-dia', label: 'Seu dia', kind: 'photos', theme: 'birthday-portrait',
    title: 'Hoje é o seu dia, Soso!',
    text: 'Feliz aniversário, minha princesa! Tô muito feliz por estar te conhecendo e poder fazer parte desse pedacinho da sua vida. Fiz esse livro pra celebrar seus 19 anos e te lembrar que você é muito especial.',
    doodle: 'feliz vida, minha Soso ♡',
    photos: [{ file: 'soso-azul.jpg', caption: 'a aniversariante mais azul', alt: 'Sophia em um quarto iluminado por luzes azuis' }]
  },
  {
    id: 'azul-video', label: 'Você em azul', kind: 'video', video: 'video-04.mp4',
    title: 'Você em tons de azul.',
    text: 'Seu jeitinho, suas fotos e essa cor que combina tanto com você. Que o seu novo ano seja cheio de coisas lindas, minha princesa.',
    doodle: 'todo azul me lembra você ♡'
  },
  {
    id: 'pequenas-coisas', label: 'Seu jeitinho', kind: 'photos', theme: 'scrapbook-pair',
    title: 'As pequenas coisas.',
    text: 'Gosto desse seu jeitinho, das suas caras e de como qualquer bobeira vira uma lembrança boa. Que seus 19 tenham muito chocolate, dias leves e esse seu sorriso lindo.',
    doodle: 'adoro seu jeito e seu sorriso ♡',
    photos: [
      { file: 'soso-oculos.jpg', caption: 'o teste de óculos', alt: 'Sophia tirando uma selfie com óculos escuros' },
      { file: 'soso-chocolate.jpg', caption: 'pausa pro Kinder', alt: 'Sophia segurando um chocolate Kinder Bueno' }
    ]
  },
  {
    id: 'filtro-video', label: 'O filtro', kind: 'video', video: 'video-01.mp4',
    title: 'Só a gente entende.',
    text: 'Tem algumas coisas que a gente nem precisa explicar. Esse filtro é uma delas. Que nunca faltem motivos pra gente dar risada.',
    doodle: 'que venham mais momentos assim ♡'
  },
  {
    id: 'celular', label: 'A confusão', kind: 'photos', theme: 'phone-story',
    title: 'E o meu celular?!',
    text: 'Você conseguiu levar meu celular pra sua cidade e ainda deixou essa foto de lembrança. KKKK. Que venham muitas outras histórias nossas, princesa (de preferência com meu celular comigo).',
    doodle: 'minha princesa é perigosa',
    photos: [{ file: 'celular.jpg', caption: 'ai gente, que confusão danada', alt: 'Sophia mostrando o celular que levou para a cidade dela' }]
  },
  {
    id: 'juntos', label: 'Momentos juntos', kind: 'photos', theme: 'scrapbook-pair together-pair',
    title: 'Alguns momentos nossos.',
    text: 'A gente ainda tá no começo, mas já tem momentos que eu gosto de lembrar. Gosto muito de estar com você e quero descobrir, com calma, tudo de bonito que ainda podemos viver.',
    doodle: 'gosto tanto da nossa companhia ♡',
    photos: [
      { file: 'juntos.jpg', caption: 'a selfie de milhões', alt: 'Sophia e eu fazendo uma selfie juntos' },
      { file: 'carinho.jpg', caption: 'um instante de carinho', alt: 'Um momento carinhoso entre Sophia e eu no carro', rotation: 90 }
    ]
  },
  {
    id: 'espelho-video', label: 'Nós no espelho', kind: 'video', video: 'video-02.mp4',
    title: 'Nós no espelho.',
    text: 'Gosto desses momentos simples com você, até quando a gente só está fazendo um vídeo bobo. São eles que eu quero guardar.',
    doodle: 'um dia de cada vez, com carinho ♡'
  },
  {
    id: 'chamada', label: 'De longe', kind: 'photos', theme: 'call-story',
    title: 'Até de longe tem graça.',
    text: 'Até de longe você dá um jeito de me fazer rir. Que seus 19 venham com muitas risadas, chamadas bobas e mais oportunidades de estar pertinho. Você tem um jeitinho que eu adoro.',
    doodle: 'perigosa até de longe ♡',
    photos: [{ file: 'chamada.jpg', caption: 'com filtro e tudo', alt: 'Nossa chamada de vídeo com filtros engraçados' }]
  },
  {
    id: 'noite-video', label: 'Mais um momento', kind: 'video', video: 'video-03.mp4',
    title: 'Mais um pedacinho de nós.',
    text: 'Tem momentos que passam rapidinho, mas ficam guardados. Que seus 19 tragam muitos outros momentos bonitos pra gente viver.',
    doodle: 'que venha muita coisa boa ♡'
  },
  {
    id: 'cartinhas', label: 'Três desejos', kind: 'letters', title: 'Três desejos para você.'
  },
  {
    id: 'pedido', label: 'Faça um pedido', kind: 'wish', title: 'Feliz 19, minha princesa!'
  }
];

const videos = [
  { file: 'video-01.mp4', poster: 'video-01-poster.png', title: 'O filtro do frango', duration: '0:06' },
  { file: 'video-02.mp4', poster: 'video-02-poster.png', title: 'Nós no espelho', duration: '0:11' },
  { file: 'video-03.mp4', poster: 'video-03-poster.png', title: 'Momentos à noite', duration: '0:05' },
  { file: 'video-04.mp4', poster: 'video-04-poster.png', title: 'Em tons de azul', duration: '0:03' }
];

const letters = [
  { title: 'Para o seu dia', text: 'Minha princesa,\n\nHoje é seu dia, e eu queria te lembrar do quanto você merece ser feliz. É muito bom estar te conhecendo, descobrir seu jeitinho e guardar esses pequenos momentos com você.\n\nEspero que seus 19 anos comecem com um sorriso lindo e sejam tão especiais quanto você. Feliz aniversário, Soso!' },
  { title: 'Para os seus sonhos', text: 'Princesa,\n\nEu torço muito por você. Que esse novo ciclo traga saúde, paz, oportunidades e coragem pra correr atrás de tudo que você deseja, do seu jeito e no seu tempo.\n\nEspero poder estar por perto pra comemorar muitas das suas conquistas e ver você feliz.' },
  { title: 'Para o que ainda vem', text: 'Soso,\n\nA gente tá começando uma história, e eu gosto muito de como estamos nos conhecendo. Espero que venham mais encontros, conversas, risadas e até umas confusões pra gente lembrar depois.\n\nQue seja um ano lindo pra você. Feliz aniversário, minha princesa. Que alegria poder te desejar isso hoje. 💙' }
];

// The shared birthday experience reads the files above. Local edits are available
// only in the author's preview, so they never override the recipient's album.
const draft = { chapters: {}, photos: {} };
if (authorMode) {
  try {
    const stored = JSON.parse(localStorage.getItem('soso-birthday-author-v2') || '{}');
    draft.chapters = stored.chapters || {};
    draft.photos = stored.photos || {};
  } catch {}
}

let currentPage = 0;
let isOpen = false;
let busy = false;
let photoTarget = null;
let toastTimer;
let wishTimer;
let wishMade = false;
let gestureLearned = false;
let activeTurn = null;
let videoSession = null;
const bookStage = $('#book-stage');

function setHeartText(node, text) {
  const parts = text.split(/(♡|💙)/u);
  if (parts.length === 1) { node.textContent = text; return; }
  node.replaceChildren();
  parts.forEach((part, index) => {
    if (!part) return;
    if (index % 2 === 0) node.append(part);
    else {
      const heart = document.createElement('span');
      heart.className = 'heart';
      heart.textContent = '♥';
      node.append(heart);
    }
  });
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) setHeartText(node, text);
  return node;
}

function toast(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 4200);
}

function chapterContent(chapter) {
  const saved = draft.chapters[chapter.id] || {};
  return {
    title: typeof saved.title === 'string' ? saved.title : chapter.title,
    text: typeof saved.text === 'string' ? saved.text : chapter.text,
    caption: typeof saved.caption === 'string' ? saved.caption : chapter.photos?.[0]?.caption
  };
}

function saveDraft() {
  try {
    localStorage.setItem('soso-birthday-author-v2', JSON.stringify(draft));
    return true;
  } catch {
    toast('Sem espaço para salvar. Esta edição ficará somente nesta sessão.');
    return false;
  }
}

function photoSource(photo) {
  const replacement = draft.photos[photo.file];
  return typeof replacement === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(replacement)
    ? replacement : imageSource(photo.file);
}

function setPicture(image, file, alt, source = imageSource(file)) {
  const fallback = versionedMedia(file);
  image.alt = alt;
  image.loading = 'eager';
  image.decoding = 'sync';
  image.onerror = () => {
    image.onerror = null;
    if (source !== fallback) image.src = fallback;
  };
  image.src = source;
}

// Keep the original stills decoded while reading, including on mobile webviews.
const preparedPictures = [];
function preparePictures() {
  const files = new Set(chapters.flatMap(chapter => (chapter.photos || []).map(photo => photo.file)));
  videos.forEach(video => files.add(video.poster));
  for (const file of files) {
    const image = new Image();
    setPicture(image, file, '');
    if (image.decode) image.decode().catch(() => {});
    preparedPictures.push(image);
  }
  const cover = $('.cover-portrait img');
  if (cover) setPicture(cover, 'soso-azul.jpg', '');
}

function photoCard(photo, caption) {
  const card = element('button', 'polaroid');
  card.setAttribute('aria-label', `Ampliar foto: ${caption}`);
  const surface = element('span', `photo-surface${photo.rotation ? ' rotated-photo' : ''}`);
  const image = element('img');
  setPicture(image, photo.file, photo.alt, photoSource(photo));
  surface.append(image);
  card.append(element('span', 'tape'), surface, element('span', 'photo-caption', caption));
  card.addEventListener('click', () => openPhoto(photo, caption));
  return card;
}

function makePhotoPage(chapter, index) {
  const page = element('article', `book-page memory-page ${chapter.theme}`);
  const content = chapterContent(chapter);
  page.append(element('p', 'eyebrow', `MEMÓRIA ${String(index + 1).padStart(2, '0')}`), element('h2', '', content.title));
  const gallery = element('div', chapter.photos.length > 1 ? 'photo-gallery collage' : 'photo-gallery');
  chapter.photos.forEach((photo, photoIndex) => gallery.append(photoCard(photo, photoIndex === 0 ? content.caption : photo.caption)));
  page.append(gallery, element('p', 'page-text', content.text), element('p', 'handwritten photo-doodle', chapter.doodle));
  return page;
}

function makeVideoPage(chapter, index) {
  const page = element('article', 'book-page videos-page');
  const video = videos.find(item => item.file === chapter.video);
  page.append(element('p', 'eyebrow', `MEMÓRIA ${String(index + 1).padStart(2, '0')} · VÍDEO`), element('h2', '', chapter.title));
  const gallery = element('div', 'video-gallery');
  const button = element('button', `video-card${video.file === 'video-04.mp4' ? ' square-video' : ''}`);
  button.setAttribute('aria-label', `Assistir ${video.title}`);
  const preview = element('span', 'video-preview');
  const image = element('img');
  setPicture(image, video.poster, '');
  const play = element('span', 'video-play', '▶');
  play.setAttribute('aria-hidden', 'true');
  preview.append(image, play, element('span', 'video-duration', video.duration));
  button.append(preview, element('span', 'video-caption', 'Toque para assistir'));
  button.addEventListener('click', () => openVideo(video));
  gallery.append(button);
  page.append(gallery, element('p', 'page-text', chapter.text), element('p', 'handwritten photo-doodle', chapter.doodle));
  return page;
}

function makeLetterPage(chapter) {
  const page = element('article', 'book-page letters-page');
  page.append(element('span', 'letter-illustration', '✉'), element('h2', '', chapter.title));
  const list = element('div', 'letters-list');
  letters.forEach((letter, i) => {
    const button = element('button', 'letter-button');
    const envelope = element('span', 'mini-envelope');
    envelope.setAttribute('aria-hidden', 'true');
    envelope.append(element('span', 'envelope-paper'), element('span', 'envelope-flap'), element('span', 'envelope-heart', ['♡', '✳', '✧'][i]));
    const label = element('span');
    label.append(element('strong', '', letter.title), element('small', '', 'Toque para abrir'));
    button.append(envelope, label, element('span', 'arrow', '↗'));
    button.addEventListener('click', () => revealLetter(button, letter));
    list.append(button);
  });
  page.append(list);
  return page;
}

function birthdayCake() {
  const cake = element('button', 'birthday-cake');
  cake.setAttribute('aria-label', 'Apagar a vela de aniversário');
  const illustration = element('span', 'cake-illustration');
  illustration.setAttribute('aria-hidden', 'true');
  const candle = element('span', 'cake-candle');
  candle.append(element('span', 'candle-flame'), element('span', 'candle-wick'), element('span', 'candle-smoke'));
  const top = element('span', 'cake-layer cake-layer-top');
  top.append(element('span', 'cake-number', '19'));
  const base = element('span', 'cake-layer cake-layer-base');
  for (let i = 0; i < 5; i++) base.append(element('span', 'cake-pearl'));
  illustration.append(candle, top, base, element('span', 'cake-plate'));
  cake.append(illustration);
  cake.disabled = wishMade;
  if (wishMade) cake.classList.add('wish-made');
  cake.addEventListener('click', celebrate);
  return cake;
}

const finalMessage = 'Que seus desejos se realizem, minha princesa. Feliz 19! 💙';

function makeWishPage(chapter) {
  const page = element('article', 'book-page wish-page');
  page.append(element('p', 'eyebrow', '20 DE DEZEMBRO'), element('h2', '', chapter.title), birthdayCake(), element('p', 'page-text', 'Fecha os olhos, minha princesa. Faz um pedido e apaga a velinha. Espero que seus 19 sejam cheios de tudo de bonito que você merece!'));
  const button = element('button', 'primary-button wish-action', wishMade ? 'Pedido feito. Feliz 19! ♡' : 'Apagar a vela e fazer um pedido');
  button.id = 'wish-button';
  button.disabled = wishMade;
  button.addEventListener('click', celebrate);
  const result = element('p', '', wishMade ? finalMessage : '');
  result.id = 'wish-result';
  result.setAttribute('role', 'status');
  page.append(button, result);
  return page;
}

function makePage(index) {
  const chapter = chapters[index];
  switch (chapter.kind) {
    case 'photos': return makePhotoPage(chapter, index);
    case 'video': return makeVideoPage(chapter, index);
    case 'letters': return makeLetterPage(chapter);
    case 'wish': return makeWishPage(chapter);
  }
}

function updateControls() {
  const chapter = chapters[currentPage];
  $('#close-book').disabled = busy;
  $('#corner-back').hidden = currentPage === 0;
  $('#corner-next').hidden = currentPage === chapters.length - 1;
  $('#corner-back').setAttribute('aria-disabled', String(busy));
  $('#corner-next').setAttribute('aria-disabled', String(busy));
  $('#edit-page').hidden = !authorMode || chapter.kind !== 'photos';
  $('#edit-page').disabled = busy;
  $('.reading-name').hidden = authorMode && chapter.kind === 'photos';
  $('#chapter-label').textContent = `${currentPage + 1} / ${chapters.length} · ${chapter.label}`;
  $('#gesture-guide').hidden = !isOpen || busy || gestureLearned || currentPage !== 0;
  $('#reading-hint').textContent = !gestureLearned && currentPage === 0
    ? 'Arraste a estrelinha para a esquerda ou toque nela.'
    : currentPage === chapters.length - 1
      ? 'Deslize para a direita ou toque na ponta para voltar.'
      : 'Deslize a folha ou toque na estrelinha.';
  $('#reading-hint').classList.toggle('first-hint', !gestureLearned && currentPage === 0);
  const dots = chapters.map((item, index) => {
    const dot = element('span', index === currentPage ? 'active' : '');
    return dot;
  });
  $('#page-dots').replaceChildren(...dots);
}

function render() {
  $('#spread').replaceChildren(makePage(currentPage));
  updateControls();
  fitBook();
}

function fitPage(page) {
  if (!page || !page.clientHeight) return false;
  page.classList.remove('dense', 'allow-overflow');
  const gallery = page.querySelector('.photo-gallery, .video-gallery');
  if (page.scrollHeight > page.clientHeight + 2 || (gallery && gallery.clientHeight < 100)) {
    page.classList.add('dense');
  }
  const overflowing = page.scrollHeight > page.clientHeight + 2;
  page.classList.toggle('allow-overflow', overflowing);
  const cake = page.querySelector('.birthday-cake');
  if (cake) cake.style.setProperty('--cake-scale', Math.min(1, cake.clientHeight / 170));
  return overflowing;
}

function fitBook() {
  if (!isOpen || !bookStage.clientHeight) return;
  bookStage.classList.toggle('compact', bookStage.clientHeight < 495);
  const displayed = activeTurn?.forward && !activeTurn.reduced ? activeTurn.newPage : $('#spread').firstElementChild;
  bookStage.classList.toggle('has-overflow', fitPage(displayed));
  if (activeTurn) fitPage($('.leaf-front').firstElementChild);
}

let resizeFrame = 0;
function scheduleFit() {
  if (resizeFrame) return;
  resizeFrame = requestAnimationFrame(() => {
    resizeFrame = 0;
    const viewport = window.visualViewport;
    if (!viewport || Math.abs(viewport.scale - 1) < .02) {
      $('#experience').style.setProperty('--available-height', `${Math.floor(viewport?.height || window.innerHeight)}px`);
    }
    fitBook();
  });
}
window.addEventListener('resize', scheduleFit);
window.visualViewport?.addEventListener('resize', scheduleFit);
if (typeof ResizeObserver === 'function') new ResizeObserver(scheduleFit).observe(bookStage);
document.fonts?.ready.then(scheduleFit);
scheduleFit();

function openBook() {
  if (busy || isOpen) return;
  busy = true;
  $('#open-book').disabled = true;
  $('#open-invitation').disabled = true;
  $('#cover-scene').classList.add('opening');
  setTimeout(() => {
    isOpen = true;
    currentPage = 0;
    wishMade = false;
    gestureLearned = false;
    $('#cover-scene').hidden = true;
    $('#reading-scene').hidden = false;
    $('#reading-scene').inert = false;
    busy = false;
    render();
    $('#corner-next').focus({ preventScroll: true });
  }, prefersReducedMotion() ? 1700 : 2800);
}

function closeBook() {
  if (busy || !isOpen) return;
  isOpen = false;
  $('#reading-scene').hidden = true;
  $('#reading-scene').inert = true;
  $('#cover-scene').hidden = false;
  $('#cover-scene').classList.remove('opening');
  $('#cover-scene').classList.add('closing');
  $('#open-book').disabled = false;
  $('#open-invitation').disabled = false;
  $('#open-book').focus({ preventScroll: true });
  $('#page-sparkles').replaceChildren();
  setTimeout(() => $('#cover-scene').classList.remove('closing'), 450);
}

function clamp(value, low = 0, high = 1) {
  return Math.max(low, Math.min(high, value));
}

function moveMagicLight(x, y) {
  const light = $('#page-magic-light');
  light.style.setProperty('--magic-x', `${x}px`);
  light.style.setProperty('--magic-y', `${y}px`);
  light.classList.add('active');
}

function pageSparkles(x, y, count) {
  if (prefersReducedMotion()) return;
  const layer = $('#page-sparkles');
  const colors = ['#a47e39', '#749cbe', '#dfbc70'];
  const symbols = ['✦', '✧', '⋆'];
  for (let i = 0; i < count; i++) {
    if (layer.childElementCount >= 30) layer.firstElementChild.remove();
    const sparkle = element('span', 'page-sparkle', symbols[i % symbols.length]);
    const angle = Math.random() * Math.PI * 2;
    const distance = 18 + Math.random() * 53;
    sparkle.style.setProperty('--spark-x', `${x + (Math.random() - .5) * 15}px`);
    sparkle.style.setProperty('--spark-y', `${y + (Math.random() - .5) * 15}px`);
    sparkle.style.setProperty('--spark-dx', `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty('--spark-dy', `${Math.sin(angle) * distance - 20}px`);
    sparkle.style.setProperty('--spark-size', `${11 + Math.random() * 13}px`);
    sparkle.style.setProperty('--spark-color', colors[i % colors.length]);
    sparkle.style.setProperty('--spark-life', `${540 + Math.random() * 330}ms`);
    sparkle.addEventListener('animationend', () => sparkle.remove(), { once: true });
    layer.append(sparkle);
  }
}

function beginTurn(index) {
  if (!isOpen || busy || index < 0 || index >= chapters.length || index === currentPage) return null;
  const spread = $('#spread');
  const forward = index > currentPage;
  const oldPage = spread.firstElementChild;
  const newPage = makePage(index);
  const state = {
    index, forward, oldPage, newPage, progress: 0,
    scrollPosition: oldPage.scrollTop,
    reduced: prefersReducedMotion(), settling: false, tilt: 0
  };
  activeTurn = state;
  busy = true;
  updateControls();
  spread.setAttribute('aria-busy', 'true');
  bookStage.classList.add('turning');
  if (state.reduced) return state;

  const leaf = $('#turn-leaf');
  const front = $('.leaf-front');
  const source = forward ? oldPage : newPage;
  const copy = source.cloneNode(true);
  copy.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
  front.replaceChildren(copy);
  leaf.hidden = false;
  copy.scrollTop = source.scrollTop;
  if (forward) {
    // Keep the touched element connected until the gesture ends on iOS.
    oldPage.classList.add('turn-source');
    oldPage.setAttribute('aria-hidden', 'true');
    spread.append(newPage);
  }
  fitPage(forward ? newPage : oldPage);
  fitPage(copy);
  paintTurn(state, 0);
  return state;
}

function paintTurn(state, progress, point) {
  state.progress = clamp(progress);
  if (state.reduced) return;
  const leaf = $('#turn-leaf');
  const angle = state.forward ? -180 * state.progress : -180 * (1 - state.progress);
  const bend = Math.sin(Math.PI * state.progress);
  leaf.style.setProperty('--turn-angle', `${angle}deg`);
  leaf.style.setProperty('--turn-tilt', `${(state.tilt || 1) * bend}deg`);
  leaf.style.setProperty('--fold-width', `${12 + bend * 37}%`);
  leaf.style.setProperty('--fold-opacity', `${bend * .95}`);
  $('#spread').style.setProperty('--cast-shadow', `${bend * .65}`);

  const width = bookStage.clientWidth;
  const height = bookStage.clientHeight;
  const x = point ? point.x : width * (state.forward ? 1 - state.progress : state.progress);
  const y = point ? point.y : height * .84;
  moveMagicLight(clamp(x, 0, width), clamp(y, 0, height));
}

function finishTurn(state, commit) {
  if (activeTurn !== state) return;
  const spread = $('#spread');
  const target = commit ? state.newPage : state.oldPage;
  state.oldPage.classList.remove('turn-source');
  state.oldPage.removeAttribute('aria-hidden');
  if (spread.firstElementChild !== target || spread.childElementCount > 1) spread.replaceChildren(target);
  if (commit) {
    currentPage = state.index;
    gestureLearned = true;
  }
  else target.scrollTop = state.scrollPosition;

  $('#turn-leaf').hidden = true;
  $('.leaf-front').replaceChildren();
  spread.style.removeProperty('--cast-shadow');
  spread.removeAttribute('aria-busy');
  bookStage.classList.remove('turning');
  $('#page-magic-light').classList.remove('active');
  if (commit && !state.reduced) {
    const x = bookStage.clientWidth * (state.forward ? .18 : .82);
    pageSparkles(x, bookStage.clientHeight * .8, 9);
  }
  activeTurn = null;
  busy = false;
  updateControls();
  fitBook();
}

function settleTurn(state, commit) {
  if (state.settling || state !== activeTurn) return;
  state.settling = true;
  if (state.reduced || prefersReducedMotion()) {
    finishTurn(state, commit);
    return;
  }
  const from = state.progress;
  const to = commit ? 1 : 0;
  const distance = Math.abs(to - from);
  const duration = 170 + distance * 450;
  const started = performance.now();
  const animate = time => {
    if (activeTurn !== state) return;
    const elapsed = clamp((time - started) / duration);
    const eased = elapsed * elapsed * (3 - 2 * elapsed);
    paintTurn(state, from + (to - from) * eased);
    if (elapsed < 1) requestAnimationFrame(animate);
    else finishTurn(state, commit);
  };
  requestAnimationFrame(animate);
}

function turnPage(index) {
  const state = beginTurn(index);
  if (state) settleTurn(state, true);
}

function openPhoto(photo, caption) {
  if (busy) return;
  photoTarget = photo;
  const image = $('#full-photo');
  setPicture(image, photo.file, photo.alt, photoSource(photo));
  $('#full-photo-frame').classList.toggle('rotated-photo', Boolean(photo.rotation));
  $('#full-caption').textContent = caption;
  $('#replace-photo').hidden = !authorMode;
  $('#photo-dialog').showModal();
}

function openVideo(video) {
  if (busy) return;
  const player = $('#memory-video');
  const session = { video, controller: new AbortController(), retried: false, objectUrl: null, timer: null };
  videoSession = session;
  $('#video-title').textContent = video.title;
  $('#video-error').hidden = true;
  $('#video-link').href = versionedMedia(video.file);
  setVideoStatus('Carregando o vídeo…');
  player.poster = imageSource(video.poster);
  player.src = versionedMedia(video.file);
  $('#video-dialog').showModal();
  player.load();
  playVideo(session);
  session.timer = setTimeout(() => {
    if (videoSession === session && player.readyState < 2) retryVideo(session);
  }, 7500);
}

function setVideoStatus(message = '') {
  $('#video-status').textContent = message;
  $('#video-status').hidden = !message;
}

function playVideo(session) {
  const player = $('#memory-video');
  const playback = player.play();
  if (playback) playback.catch(() => {
    if (videoSession === session && !player.error && player.readyState >= 1) {
      setVideoStatus('Toque no play para assistir.');
    }
  });
}

async function retryVideo(session) {
  if (videoSession !== session) return;
  if (session.retried) {
    if (session.objectUrl) { setVideoStatus(); $('#video-error').hidden = false; }
    return;
  }
  session.retried = true;
  clearTimeout(session.timer);
  setVideoStatus('Preparando o vídeo para o seu celular…');
  try {
    const response = await fetch(versionedMedia(session.video.file), { signal: session.controller.signal });
    if (!response.ok) throw new Error('Não foi possível baixar o vídeo.');
    const blob = await response.blob();
    if (videoSession !== session) return;
    const player = $('#memory-video');
    if (player.readyState >= 2 && !player.error) return;
    session.objectUrl = URL.createObjectURL(blob);
    player.src = session.objectUrl;
    player.load();
    playVideo(session);
  } catch {
    if (videoSession === session) { setVideoStatus(); $('#video-error').hidden = false; }
  }
}

$('#memory-video').addEventListener('error', () => {
  if (videoSession && $('#video-dialog').open) retryVideo(videoSession);
});
$('#memory-video').addEventListener('loadeddata', () => {
  if (videoSession) { clearTimeout(videoSession.timer); setVideoStatus(); }
});
$('#memory-video').addEventListener('playing', () => setVideoStatus());
$('#video-dialog').addEventListener('close', () => {
  const player = $('#memory-video');
  const session = videoSession;
  videoSession = null;
  if (session) {
    clearTimeout(session.timer);
    session.controller.abort();
  }
  player.pause();
  player.removeAttribute('src');
  player.removeAttribute('poster');
  player.load();
  if (session?.objectUrl) URL.revokeObjectURL(session.objectUrl);
});

function revealLetter(button, letter) {
  if (busy || button.classList.contains('opening-envelope')) return;
  button.classList.add('opening-envelope');
  const open = () => {
    button.classList.remove('opening-envelope');
    if (!button.isConnected || busy || !isOpen || document.querySelector('dialog[open]')) return;
    $('#letter-title').textContent = letter.title;
    setHeartText($('#letter-content'), letter.text);
    $('#letter-dialog').showModal();
  };
  if (prefersReducedMotion()) open();
  else setTimeout(open, 330);
}

function celebrate() {
  if (wishMade || busy) return;
  const cake = $('#spread .birthday-cake');
  if (!cake) return;
  wishMade = true;
  cake.classList.add('wish-made');
  cake.disabled = true;
  setHeartText($('#wish-result'), finalMessage);
  setHeartText($('#wish-button'), 'Pedido feito. Feliz 19! ♡');
  $('#wish-button').disabled = true;
  fitBook();
  clearTimeout(wishTimer);
  $('#confetti').replaceChildren();
  if (prefersReducedMotion()) return;

  const colors = ['#719dc6', '#b8ccdf', '#326398', '#d8bd83', '#fffdf6'];
  for (let i = 0; i < 75; i++) {
    const piece = element('span', 'confetti');
    Object.assign(piece.style, {
      left: `${Math.random() * 100}%`,
      width: `${5 + Math.random() * 5}px`,
      height: `${7 + Math.random() * 8}px`,
      background: colors[i % colors.length],
      animationDelay: `${Math.random() * .6}s`,
      borderRadius: i % 3 === 0 ? '50%' : '1px'
    });
    piece.style.setProperty('--drift', `${(Math.random() - .5) * 220}px`);
    $('#confetti').append(piece);
  }
  wishTimer = setTimeout(() => $('#confetti').replaceChildren(), 4000);
}

$('#open-book').addEventListener('click', openBook);
$('#open-invitation').addEventListener('click', openBook);
$('#close-book').addEventListener('click', closeBook);
$('#corner-back').addEventListener('click', () => turnPage(currentPage - 1));
$('#corner-next').addEventListener('click', () => turnPage(currentPage + 1));

document.addEventListener('keydown', event => {
  if (!isOpen || document.querySelector('dialog[open]') || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  if (event.key === 'ArrowRight') { event.preventDefault(); turnPage(currentPage + 1); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); turnPage(currentPage - 1); }
  if (event.key === 'Escape') closeBook();
});

let pageGesture = null;
let suppressTapUntil = 0;

function gestureDistance(gesture, x, y) {
  const horizontal = (gesture.startX - x) * gesture.direction;
  // Pulling a bottom corner diagonally upward is also a natural page turn.
  const upward = gesture.corner ? Math.max(0, gesture.startY - y) * .55 : 0;
  return Math.max(0, horizontal + upward);
}

function gestureProgress(gesture, x, y) {
  return clamp(gestureDistance(gesture, x, y) / Math.max(1, gesture.width * .65));
}

function startGesture(id, x, y, target, input) {
  if (busy || !isOpen || pageGesture) return false;
  const corner = target.closest('.page-corner');
  const bounds = bookStage.getBoundingClientRect();
  pageGesture = {
    id, input, corner: Boolean(corner),
    startX: x, startY: y,
    lastDistance: 0, lastTime: performance.now(), speed: 0,
    lastSpark: null, direction: corner ? Number(corner.dataset.direction) : 0,
    width: bounds.width, height: bounds.height, left: bounds.left, top: bounds.top,
    turn: null, moved: false
  };
  return Boolean(corner);
}

function moveGesture(id, x, y) {
  const gesture = pageGesture;
  if (!gesture || id !== gesture.id) return false;
  const dx = x - gesture.startX;
  const dy = y - gesture.startY;
  if (Math.hypot(dx, dy) > 8) gesture.moved = true;
  if (!gesture.turn) {
    if (!gesture.corner) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * .65) return false;
      gesture.direction = dx < 0 ? 1 : -1;
    } else if (dx * gesture.direction > 14 || gestureDistance(gesture, x, y) < 6) {
      return true;
    }
    const destination = currentPage + gesture.direction;
    if (destination < 0 || destination >= chapters.length) {
      suppressTapUntil = performance.now() + 350;
      return false;
    }
    if (gesture.input === 'pointer') {
      try { bookStage.setPointerCapture(id); } catch {}
    }
    gesture.turn = beginTurn(destination);
    if (!gesture.turn) return false;
  }

  const now = performance.now();
  const distance = gestureDistance(gesture, x, y);
  const speed = (distance - gesture.lastDistance) / Math.max(1, now - gesture.lastTime);
  gesture.speed = .35 * gesture.speed + .65 * speed;
  gesture.lastDistance = distance;
  gesture.lastTime = now;
  gesture.turn.tilt = clamp(dy / gesture.height * 5, -2.5, 2.5);
  const point = {
    x: clamp(x - gesture.left, 0, gesture.width),
    y: clamp(y - gesture.top, 0, gesture.height)
  };
  paintTurn(gesture.turn, gestureProgress(gesture, x, y), point);
  if (!gesture.lastSpark || Math.hypot(point.x - gesture.lastSpark.x, point.y - gesture.lastSpark.y) > 25) {
    pageSparkles(point.x, point.y, 2);
    gesture.lastSpark = point;
  }
  return true;
}

function endGesture(id, x, y, cancelled = false) {
  const gesture = pageGesture;
  if (!gesture || id !== gesture.id) return false;
  pageGesture = null;
  if (gesture.input === 'pointer' && bookStage.hasPointerCapture(id)) bookStage.releasePointerCapture(id);

  if (!gesture.turn) {
    if (!cancelled && gesture.corner && !gesture.moved && gesture.input === 'touch') {
      suppressTapUntil = performance.now() + 400;
      turnPage(currentPage + gesture.direction);
      return true;
    }
    if (gesture.moved) suppressTapUntil = performance.now() + 350;
    return gesture.corner || gesture.moved;
  }
  suppressTapUntil = performance.now() + 400;
  if (cancelled) {
    settleTurn(gesture.turn, false);
    return true;
  }
  const distance = gestureDistance(gesture, x, y);
  const speed = performance.now() - gesture.lastTime < 120 ? gesture.speed : 0;
  const threshold = gesture.corner ? Math.min(38, gesture.width * .11) : Math.min(54, gesture.width * .16);
  const commit = distance >= threshold || (distance >= 22 && speed > .28);
  paintTurn(gesture.turn, gestureProgress(gesture, x, y));
  settleTurn(gesture.turn, commit);
  return true;
}

bookStage.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch' || !event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
  startGesture(event.pointerId, event.clientX, event.clientY, event.target, 'pointer');
});
document.addEventListener('pointermove', event => {
  if (pageGesture?.input === 'pointer' && moveGesture(event.pointerId, event.clientX, event.clientY) && event.cancelable) event.preventDefault();
});
document.addEventListener('pointerup', event => {
  if (pageGesture?.input === 'pointer') endGesture(event.pointerId, event.clientX, event.clientY);
});
document.addEventListener('pointercancel', event => {
  if (pageGesture?.input === 'pointer') endGesture(event.pointerId, event.clientX, event.clientY, true);
});
bookStage.addEventListener('lostpointercapture', event => {
  if (pageGesture?.input === 'pointer') endGesture(event.pointerId, event.clientX, event.clientY, true);
});

// Native touch events keep the gesture active in Safari even when the folded
// corner is hidden or the finger moves beyond the edge of the paper.
bookStage.addEventListener('touchstart', event => {
  if (event.touches.length !== 1) {
    if (pageGesture?.input === 'touch') endGesture(pageGesture.id, pageGesture.startX, pageGesture.startY, true);
    return;
  }
  const touch = event.changedTouches[0];
  if (startGesture(touch.identifier, touch.clientX, touch.clientY, event.target, 'touch') && event.cancelable) event.preventDefault();
}, { passive: false });
document.addEventListener('touchmove', event => {
  if (pageGesture?.input !== 'touch') return;
  const touch = Array.from(event.changedTouches).find(item => item.identifier === pageGesture.id);
  if (touch && moveGesture(touch.identifier, touch.clientX, touch.clientY) && event.cancelable) event.preventDefault();
}, { passive: false });
function finishTouch(event, cancelled = false) {
  if (pageGesture?.input !== 'touch') return;
  const touch = Array.from(event.changedTouches).find(item => item.identifier === pageGesture.id);
  if (!touch) return;
  if (endGesture(touch.identifier, touch.clientX, touch.clientY, cancelled) && event.cancelable) event.preventDefault();
}
document.addEventListener('touchend', event => finishTouch(event), { passive: false });
document.addEventListener('touchcancel', event => finishTouch(event, true), { passive: false });
bookStage.addEventListener('dragstart', event => event.preventDefault());
bookStage.addEventListener('click', event => {
  if (!busy && performance.now() >= suppressTapUntil) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

if (authorMode) {
  $('#edit-page').addEventListener('click', () => {
    const chapter = chapters[currentPage];
    if (busy || chapter.kind !== 'photos') return;
    const content = chapterContent(chapter);
    $('#edit-title').value = content.title;
    $('#edit-text').value = content.text;
    $('#edit-caption').value = content.caption;
    $('#edit-dialog').showModal();
  });

  $('#edit-form').addEventListener('submit', event => {
    event.preventDefault();
    const title = $('#edit-title').value.trim();
    const text = $('#edit-text').value.trim();
    const caption = $('#edit-caption').value.trim();
    if (!title || !text || !caption) return;
    draft.chapters[chapters[currentPage].id] = { title, text, caption };
    const saved = saveDraft();
    render();
    $('#edit-dialog').close();
    if (saved) toast('Lembrança salva na prévia.');
  });

  $('#replace-photo').addEventListener('click', () => {
    $('#photo-dialog').close();
    $('#photo-input').value = '';
    $('#photo-input').click();
  });

  $('#photo-input').addEventListener('change', async event => {
    const file = event.target.files[0];
    const target = photoTarget;
    if (!file || !target) return;
    if (!file.type.startsWith('image/')) { toast('Escolha uma imagem JPG, PNG ou WebP.'); return; }
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d');
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      draft.photos[target.file] = canvas.toDataURL('image/jpeg', .82);
      const saved = saveDraft();
      if (!busy) render();
      if (saved) toast('Foto salva na prévia.');
    } catch { toast('Não consegui abrir essa foto. Tente uma imagem JPG, PNG ou WebP.'); }
  });
}

preparePictures();
render();
