export function initMediaFallback(root = document) {
  root.querySelectorAll('[data-fallback]').forEach((box) => {
    const img = box.querySelector('img');
    if (!img) {
      return;
    }
    const fail = () => box.classList.add('is-missing');
    if (img.complete && img.naturalWidth === 0) {
      fail();
    }
    img.addEventListener('error', fail);
  });
}
