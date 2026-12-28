import { getFocusableElements, trapFocus } from '../../utilities/focus.js';
import { lockScroll, unlockScroll } from '../../utilities/scroll-lock.js';
import './dialog.css';

export function createDialog({
  id,
  title,
  labelledBy,
  closeLabel = 'Fechar',
} = {}) {
  if (!id || !title) {
    throw new Error('O diálogo compartilhado exige id e title.');
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'shared-dialog';
  dialog.id = id;
  dialog.setAttribute('aria-labelledby', labelledBy || `${id}-title`);

  const header = document.createElement('div');
  header.className = 'shared-dialog__header';

  const heading = document.createElement('h2');
  heading.className = 'shared-dialog__title';
  heading.id = labelledBy || `${id}-title`;
  heading.textContent = title;

  const closeButton = document.createElement('button');
  closeButton.className = 'shared-dialog__close';
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', closeLabel);
  closeButton.textContent = closeLabel;

  const body = document.createElement('div');
  body.className = 'shared-dialog__body';

  header.append(heading, closeButton);
  dialog.append(header, body);

  let lastTrigger = null;

  const close = () => {
    if (dialog.open) {
      dialog.close();
    }
  };

  closeButton.addEventListener('click', close);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      close();
    }
  });

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    trapFocus(dialog, event);
  });

  dialog.addEventListener('close', () => {
    unlockScroll();
    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus();
    }
  });

  return {
    element: dialog,
    body,
    open(trigger) {
      lastTrigger = trigger instanceof HTMLElement ? trigger : document.activeElement;
      if (!dialog.isConnected) {
        document.body.append(dialog);
      }
      lockScroll();
      dialog.showModal();
      const focusable = getFocusableElements(dialog);
      (focusable[0] || dialog).focus();
    },
    close,
  };
}
