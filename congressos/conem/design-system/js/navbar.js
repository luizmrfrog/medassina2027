const SCROLL_THRESHOLD = 60;
const DESKTOP = window.matchMedia('(min-width: 1024px)');

export function initNavbar(nav = document.querySelector('[data-navbar]')) {
  if (!nav) {
    return;
  }

  const toggle = nav.querySelector('[data-nav-toggle]');
  const menu = nav.querySelector('[data-nav-menu]');

  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > SCROLL_THRESHOLD);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (!toggle || !menu) {
    return;
  }

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.toggleAttribute('inert', !open);
  };

  setOpen(false);

  toggle.addEventListener('click', () => {
    setOpen(!nav.classList.contains('is-open'));
  });

  menu.querySelectorAll('a, button').forEach((control) => {
    control.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  DESKTOP.addEventListener('change', (event) => {
    if (event.matches) {
      setOpen(false);
    }
  });
}
