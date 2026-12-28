import { getFocusableElements } from '../../utilities/focus.js';
import './congress-header.css';

export function mountCongressHeader(root = document) {
  const header = root.querySelector('[data-congress-header]');
  if (!(header instanceof HTMLElement)) {
    return null;
  }

  const toggle = header.querySelector('[data-menu-toggle]');
  const panel = header.querySelector('[data-menu-panel]');

  if (!(toggle instanceof HTMLButtonElement) || !(panel instanceof HTMLElement)) {
    return null;
  }

  header.dataset.menuReady = 'true';

  const setOpen = (open) => {
    header.dataset.menuOpen = open ? 'true' : 'false';
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    panel.hidden = desktop ? false : !open;

    if (open) {
      const focusable = getFocusableElements(panel);
      (focusable[0] || panel).focus();
    }
  };

  setOpen(false);

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    setOpen(open);
    if (!open) {
      toggle.focus();
    }
  });

  panel.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement || event.target instanceof HTMLButtonElement) {
      setOpen(false);
    }
  });

  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      setOpen(false);
      toggle.focus();
    }
  });

  const media = window.matchMedia('(min-width: 1024px)');
  const syncDesktop = () => {
    if (media.matches) {
      setOpen(false);
      panel.hidden = false;
    } else if (toggle.getAttribute('aria-expanded') !== 'true') {
      panel.hidden = true;
    }
  };

  media.addEventListener('change', syncDesktop);
  syncDesktop();

  return { setOpen };
}

export function mountCongressistaCta(root = document, href = '') {
  const officialHref = typeof href === 'string' ? href.trim() : '';
  const controls = root.querySelectorAll('[data-congressista-cta]');

  controls.forEach((control) => {
    if (!(control instanceof HTMLElement)) {
      return;
    }

    if (!officialHref) {
      control.setAttribute('aria-disabled', 'true');
      if (control instanceof HTMLButtonElement) {
        control.addEventListener('click', (event) => {
          event.preventDefault();
        });
      }
      return;
    }

    if (control instanceof HTMLAnchorElement) {
      control.href = officialHref;
      control.removeAttribute('aria-disabled');
      control.target = '_blank';
      control.rel = 'noopener noreferrer';
      return;
    }

    if (control instanceof HTMLButtonElement) {
      const link = document.createElement('a');
      link.className = control.className;
      link.href = officialHref;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = control.textContent;
      link.setAttribute('data-congressista-cta', '');
      control.replaceWith(link);
    }
  });
}
