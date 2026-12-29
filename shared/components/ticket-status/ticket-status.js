import './ticket-status.css';

export const TICKET_STATUSES = ['coming-soon', 'available', 'last-batch', 'sold-out', 'closed'];

const SELLABLE_STATUSES = ['available', 'last-batch'];

export const TICKET_COPY = {
  available: {
    navLabel: 'Ingresso',
    eyebrow: 'Inscrições',
    title: 'Inscrições disponíveis',
    message: 'O link oficial de inscrição ainda não foi confirmado.',
    ctaLabel: 'Ver ingressos',
    ctaEnabled: true,
  },
  'last-batch': {
    navLabel: 'Ingresso',
    eyebrow: 'Inscrições',
    title: 'Último lote',
    message: 'O link oficial de inscrição ainda não foi confirmado.',
    ctaLabel: 'Ver ingressos',
    ctaEnabled: true,
  },
  'sold-out': {
    navLabel: 'Ingresso',
    eyebrow: 'Inscrições',
    title: 'Ingressos esgotados',
    message: 'Os ingressos desta edição estão esgotados.',
    ctaLabel: 'Ingressos esgotados',
    ctaEnabled: false,
  },
  closed: {
    navLabel: 'Ingresso',
    eyebrow: 'Inscrições',
    title: 'Inscrições encerradas',
    message: 'As inscrições desta edição foram encerradas.',
    ctaLabel: 'Inscrições encerradas',
    ctaEnabled: false,
  },
  'coming-soon': {
    navLabel: 'Ingresso',
    eyebrow: 'Inscrições',
    title: 'Inscrições em breve',
    message: 'As inscrições serão abertas em breve.',
    ctaLabel: 'Inscrições em breve',
    ctaEnabled: false,
  },
};

export function normalizeTicketStatus(status) {
  return TICKET_STATUSES.includes(status) ? status : 'available';
}

export function getTicketPresentation(registration = {}) {
  const status = normalizeTicketStatus(registration.status);
  const copy = TICKET_COPY[status];
  const href = typeof registration.href === 'string' ? registration.href.trim() : '';
  const pageHref = typeof registration.pageHref === 'string' ? registration.pageHref.trim() : '';
  const isSellable = SELLABLE_STATUSES.includes(status);
  const hasOfficialLink = isSellable && href.length > 0;

  return {
    status,
    ...copy,
    href: hasOfficialLink ? href : pageHref,
    hasOfficialLink,
    message: hasOfficialLink
      ? (status === 'last-batch' ? 'As inscrições do último lote estão disponíveis.' : 'As inscrições estão disponíveis.')
      : copy.message,
    ctaLabel: hasOfficialLink ? 'Inscrever-se' : copy.ctaLabel,
  };
}

export function applyTicketStatus(root, registration = {}) {
  if (!(root instanceof HTMLElement) && root !== document) {
    return getTicketPresentation(registration);
  }

  const scope = root === document ? document : root;
  const presentation = getTicketPresentation(registration);

  scope.querySelectorAll('[data-ticket-status]').forEach((element) => {
    element.dataset.ticketStatus = presentation.status;
  });

  scope.querySelectorAll('[data-ticket-title]').forEach((element) => {
    element.textContent = presentation.title;
  });

  scope.querySelectorAll('[data-ticket-message]').forEach((element) => {
    element.textContent = presentation.message;
  });

  scope.querySelectorAll('[data-ticket-cta]:not([data-ticket-nav])').forEach((element) => {
    element.textContent = presentation.ctaLabel;
    element.dataset.ticketStatus = presentation.status;

    if (element instanceof HTMLAnchorElement) {
      if (presentation.ctaEnabled && presentation.href) {
        element.href = presentation.href;
        element.removeAttribute('aria-disabled');
        if (presentation.hasOfficialLink) {
          element.target = '_blank';
          element.rel = 'noopener noreferrer';
        } else {
          element.removeAttribute('target');
          element.removeAttribute('rel');
        }
      } else {
        element.removeAttribute('href');
        element.setAttribute('aria-disabled', 'true');
        element.removeAttribute('target');
        element.removeAttribute('rel');
      }
    }
  });

  return presentation;
}
