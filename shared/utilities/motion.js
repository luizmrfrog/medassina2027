export function prefersReducedMotion(mediaQueryList = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')) {
  return Boolean(mediaQueryList?.matches);
}
