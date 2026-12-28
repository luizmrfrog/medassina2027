export function ensureSkipLink({
  href = '#conteudo-principal',
  label = 'Ir para o conteúdo principal',
} = {}) {
  const existing = document.querySelector('.skip-link');

  if (existing) {
    return existing;
  }

  const link = document.createElement('a');
  link.className = 'skip-link';
  link.href = href;
  link.textContent = label;
  document.body.prepend(link);
  return link;
}
