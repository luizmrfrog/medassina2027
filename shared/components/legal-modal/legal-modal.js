import legalMarkdown from '../../content/legal/politicas.md?raw';
import { markdownToHtml } from '../../utilities/markdown.js';
import { createDialog } from '../dialog/dialog.js';
import './legal-modal.css';

export const LEGAL_MODAL_TRIGGER_LABEL = 'Políticas, privacidade, proteção de dados e cancelamento';
export const LEGAL_MODAL_TITLE = 'Políticas, privacidade, proteção de dados e cancelamento';

export function getLegalMarkdown() {
  return legalMarkdown;
}

export function createLegalModal({
  trigger,
  id = 'legal-modal',
} = {}) {
  if (!(trigger instanceof HTMLElement)) {
    throw new Error('O LegalModal exige um elemento de acionamento.');
  }

  const dialog = createDialog({
    id,
    title: LEGAL_MODAL_TITLE,
  });

  dialog.element.classList.add('legal-modal');

  const content = document.createElement('div');
  content.className = 'legal-modal__content';
  content.innerHTML = markdownToHtml(legalMarkdown, { headingOffset: 2 });
  dialog.body.append(content);

  trigger.classList.add('legal-modal__trigger');
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', id);

  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    dialog.open(trigger);
  });

  return dialog;
}

export function mountLegalModal(triggerSelector = '[data-legal-modal-trigger]') {
  const trigger = document.querySelector(triggerSelector);

  if (!trigger) {
    return null;
  }

  return createLegalModal({ trigger });
}
