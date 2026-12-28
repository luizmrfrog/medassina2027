const VISIBLE_RADIUS = 2;

function wrappedOffset(index, active, total) {
  let offset = index - active;
  const half = Math.floor(total / 2);

  if (offset > half) {
    offset -= total;
  } else if (offset < -half) {
    offset += total;
  }

  return offset;
}

export function initSpeakerCarousel(root = document) {
  const carousel = root.querySelector('[data-speaker-carousel]');
  if (!carousel) {
    return;
  }

  const slides = [...carousel.querySelectorAll('[data-speaker]')];
  const prev = carousel.querySelector('[data-speaker-prev]');
  const next = carousel.querySelector('[data-speaker-next]');
  const status = carousel.querySelector('[data-speaker-status]');
  const bio = carousel.querySelector('[data-speaker-bio]');
  const stage = carousel.querySelector('[data-speaker-stage]');

  if (slides.length === 0) {
    return;
  }

  let active = 0;
  let pointerStartX = null;
  let pointerDeltaX = 0;

  function render() {
    slides.forEach((slide, index) => {
      const offset = wrappedOffset(index, active, slides.length);
      const visible = Math.abs(offset) <= VISIBLE_RADIUS;
      const name = slide.querySelector('.speaker-card__name')?.textContent.trim() || 'Palestrante';
      const instagram = slide.querySelector('.speaker-card__instagram');

      slide.dataset.pos = String(offset);
      slide.classList.toggle('is-visible', visible);
      slide.classList.toggle('is-active', offset === 0);
      slide.setAttribute('aria-hidden', visible ? 'false' : 'true');
      slide.setAttribute('aria-label', `${name}. ${index + 1} de ${slides.length}`);

      if (instagram) {
        instagram.tabIndex = visible && offset === 0 ? 0 : -1;
        instagram.setAttribute('aria-label', `Instagram de ${name}. Perfil ainda não confirmado.`);
      }
    });

    const current = slides[active];
    const currentName = current.querySelector('.speaker-card__name')?.textContent.trim() || 'Palestrante';
    const currentBio = current.querySelector('.speaker-card__bio')?.textContent.trim() || '';
    if (status) {
      status.textContent = `${currentName}. ${active + 1} de ${slides.length}.`;
    }
    if (bio) {
      bio.textContent = currentBio;
    }
  }

  function go(step) {
    active = (active + step + slides.length) % slides.length;
    render();
  }

  prev?.addEventListener('click', () => go(-1));
  next?.addEventListener('click', () => go(1));

  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(-1);
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(1);
    }
  });

  stage?.addEventListener('pointerdown', (event) => {
    pointerStartX = event.clientX;
    pointerDeltaX = 0;
  });

  stage?.addEventListener('pointermove', (event) => {
    if (pointerStartX === null) {
      return;
    }
    pointerDeltaX = event.clientX - pointerStartX;
  });

  stage?.addEventListener('pointerup', () => {
    if (Math.abs(pointerDeltaX) > 40) {
      go(pointerDeltaX < 0 ? 1 : -1);
    }
    pointerStartX = null;
    pointerDeltaX = 0;
  });

  render();
}
