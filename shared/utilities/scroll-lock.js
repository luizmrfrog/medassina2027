const LOCK_ATTRIBUTE = 'data-scroll-lock';

let lockCount = 0;
let previousState = null;

function getScrollbarWidth() {
  return Math.max(0, window.innerWidth - document.documentElement.clientWidth);
}

export function lockScroll() {
  const html = document.documentElement;
  const body = document.body;

  if (lockCount === 0) {
    previousState = {
      htmlOverflow: html.style.overflow,
      htmlPaddingRight: html.style.paddingRight,
      bodyOverflow: body.style.overflow,
      bodyPaddingRight: body.style.paddingRight,
    };

    const scrollbarWidth = getScrollbarWidth();

    html.setAttribute(LOCK_ATTRIBUTE, 'true');
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    if (scrollbarWidth > 0) {
      html.style.paddingRight = `${scrollbarWidth}px`;
    }
  }

  lockCount += 1;
}

export function unlockScroll() {
  if (lockCount === 0) {
    return;
  }

  lockCount -= 1;

  if (lockCount > 0 || !previousState) {
    return;
  }

  const html = document.documentElement;
  const body = document.body;

  html.removeAttribute(LOCK_ATTRIBUTE);
  html.style.overflow = previousState.htmlOverflow;
  html.style.paddingRight = previousState.htmlPaddingRight;
  body.style.overflow = previousState.bodyOverflow;
  body.style.paddingRight = previousState.bodyPaddingRight;
  previousState = null;
}
