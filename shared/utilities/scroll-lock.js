const LOCK_ATTRIBUTE = 'data-scroll-lock';

export function lockScroll(root = document.documentElement) {
  const scrollBarWidth = window.innerWidth - root.clientWidth;
  root.setAttribute(LOCK_ATTRIBUTE, 'true');
  root.style.overflow = 'hidden';

  if (scrollBarWidth > 0) {
    root.style.paddingRight = `${scrollBarWidth}px`;
  }
}

export function unlockScroll(root = document.documentElement) {
  root.removeAttribute(LOCK_ATTRIBUTE);
  root.style.overflow = '';
  root.style.paddingRight = '';
}
