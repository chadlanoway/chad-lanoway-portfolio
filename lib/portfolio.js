const hero = document.querySelector('.hero');
const root = document.documentElement;
let pending = false;

function update() {
  if (hero) {
    const scroll = Math.min(Math.max(window.scrollY, 0), hero.offsetHeight);
    const factors = {
      'background-y': 0.12,
      'clouds-y': 0.25,
      'clouds-x': -0.10,
      'foreground-y': 0.48,
      'content-y': 0.18
    };
    for (const [key, factor] of Object.entries(factors)) {
      root.style.setProperty('--' + key, scroll * factor + 'px');
    }
  }
  pending = false;
}

if (hero) {
  window.addEventListener('scroll', () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
if (menu && nav) {
  function close() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
}
