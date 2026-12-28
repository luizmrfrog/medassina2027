export function initReveal(root = document) {
  const items = root.querySelectorAll('.reveal');
  if (!items.length) {
    return;
  }

  items.forEach((el) => {
    const delay = el.dataset.delay;
    if (delay) {
      el.style.setProperty('--reveal-delay', `${parseInt(delay, 10)}ms`);
    }
  });

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' },
  );

  items.forEach((el) => observer.observe(el));
}
