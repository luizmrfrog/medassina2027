import './site-footer.css';

export const LEGAL_FOOTER_TRIGGER_LABEL = 'Políticas, privacidade, proteção de dados e cancelamento';

export function mountSiteFooter(root = document) {
  const footer = root.querySelector('[data-site-footer]');
  if (!(footer instanceof HTMLElement)) {
    return null;
  }

  footer.querySelectorAll('[data-pending-contact]').forEach((element) => {
    if (!element.textContent.trim()) {
      element.textContent = 'Informação pendente.';
    }
  });

  return footer;
}
