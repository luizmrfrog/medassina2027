function clampPercent(value) {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed)) {
    return 0;
  }
  return Math.min(100, Math.max(0, parsed));
}

function setDisplayedPercent(root, percent) {
  const value = root.querySelector('[data-progress-value]');
  if (value) {
    value.textContent = String(Math.round(percent));
  }
}

function animatePercent(root, target) {
  const duration = 2400;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    setDisplayedPercent(root, target * eased);
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
}

export function initProgress(root = document) {
  const bars = root.querySelectorAll('[data-progress]');
  if (!bars.length) {
    return;
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  bars.forEach((bar) => {
    if (!(bar instanceof HTMLElement)) {
      return;
    }

    const target = clampPercent(bar.dataset.progress);
    bar.style.setProperty('--progress', `${target}%`);
    setDisplayedPercent(bar, target);

    if (reduceMotion || !('IntersectionObserver' in window)) {
      bar.classList.add('is-filled');
      return;
    }

    bar.classList.add('is-animated');
    setDisplayedPercent(bar, 0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          bar.classList.add('is-filled');
          animatePercent(bar, target);
          observer.unobserve(bar);
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(bar);
  });
}
