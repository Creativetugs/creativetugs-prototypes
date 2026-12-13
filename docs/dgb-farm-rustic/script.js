const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const farmFilm = document.getElementById('farm-film');
const filmSound = document.querySelector('.film-sound');
if (farmFilm && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  farmFilm.removeAttribute('autoplay');
  farmFilm.pause();
}
filmSound?.addEventListener('click', () => {
  farmFilm.muted = !farmFilm.muted;
  if (!farmFilm.muted) farmFilm.play();
  const on = !farmFilm.muted;
  filmSound.setAttribute('aria-pressed', String(on));
  filmSound.setAttribute('aria-label', on ? 'Turn film sound off' : 'Turn film sound on');
  filmSound.textContent = on ? 'Sound on' : 'Sound off';
});
document.getElementById('inquiry-form')?.addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('form-note').textContent = 'Thank you! This is a design preview; the inquiry form will be connected during development.';
});
