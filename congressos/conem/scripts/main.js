import { TOOLCHAIN_SHARED_MARKER } from '@shared/utilities/toolchain.js';
import { createLegalModal } from '@shared/components/legal-modal/legal-modal.js';
import { mountPublicationCard } from '@shared/components/publication-card/publication-card.js';
import { mountCongressistaCta } from '@shared/components/congress-header/congress-header.js';
import { mountCountdown } from '@shared/components/countdown/countdown.js';
import { applyTicketStatus } from '@shared/components/ticket-status/ticket-status.js';
import { congress } from '../config/congress.js';
import { initIcons } from '../design-system/js/icons.js';
import { initNavbar } from '../design-system/js/navbar.js';
import { initReveal } from '../design-system/js/reveal.js';
import { initMediaFallback } from '../design-system/js/media-fallback.js';
import { initSpeakerCarousel } from '../design-system/js/speakers.js';
import { initProgress } from '../design-system/js/progress.js';
import '../styles/overrides.css';

document.documentElement.dataset.toolchain = TOOLCHAIN_SHARED_MARKER;
document.documentElement.classList.add('js');

initIcons();
initNavbar();
initReveal();
initMediaFallback();
initSpeakerCarousel();
initProgress();
mountCongressistaCta(document, congress.congressista.href);
document.querySelectorAll('[data-legal-modal-trigger]').forEach((trigger, index) => {
  createLegalModal({ trigger, id: `legal-modal-${index + 1}` });
});
applyTicketStatus(document, congress.registration);

const countdownRoot = document.querySelector('[data-countdown]');
if (countdownRoot) {
  mountCountdown(countdownRoot, {
    startsAt: congress.startsAt,
    endsAt: congress.endsAt,
    timeZone: congress.timezone,
  });
}

const publicationRoot = document.querySelector('[data-publication-card]');
if (publicationRoot) {
  mountPublicationCard(publicationRoot);
}
