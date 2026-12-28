import { TOOLCHAIN_SHARED_MARKER } from '@shared/utilities/toolchain.js';
import { mountLegalModal } from '@shared/components/legal-modal/legal-modal.js';

document.documentElement.dataset.toolchain = TOOLCHAIN_SHARED_MARKER;
mountLegalModal();
