import { TOOLCHAIN_SHARED_MARKER } from '@shared/utilities/toolchain.js';
import { mountLegalModal } from '@shared/components/legal-modal/legal-modal.js';
import { mountPublicationCard } from '@shared/components/publication-card/publication-card.js';

document.documentElement.dataset.toolchain = TOOLCHAIN_SHARED_MARKER;
mountLegalModal();

const publicationRoot = document.querySelector('[data-publication-card]');
if (publicationRoot) {
  mountPublicationCard(publicationRoot);
}
