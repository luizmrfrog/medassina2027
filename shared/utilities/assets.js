function getDefaultBase() {
  return import.meta.env?.BASE_URL || '/';
}

export function withBase(path, base = getDefaultBase()) {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${String(path).replace(/^\//, '')}`;
}

export function sharedAssetUrl(relativePath, base = getDefaultBase()) {
  return withBase(`assets/shared/${String(relativePath).replace(/^\//, '')}`, base);
}

export function projectAssetUrl(relativePath, base = getDefaultBase()) {
  return withBase(`assets/${String(relativePath).replace(/^\//, '')}`, base);
}
