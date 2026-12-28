export const PUBLICATION_PENDING_MESSAGE = 'Publicação ainda não disponível.';
export const PUBLICATION_FILE_UNAVAILABLE_MESSAGE = 'Arquivo de download ainda não disponível.';

export function normalizePublication(publication = {}) {
  return {
    coverSrc: publication.coverSrc || '',
    coverAlt: publication.coverAlt || '',
    title: publication.title || '',
    year: publication.year || '',
    volume: publication.volume || '',
    issue: publication.issue || '',
    description: publication.description || '',
    fileHref: publication.fileHref || '',
    fileFormat: publication.fileFormat || '',
    isCurrent: Boolean(publication.isCurrent),
  };
}

export function hasOfficialPublicationData(publication) {
  const data = normalizePublication(publication);
  return Boolean(data.title || data.year || data.coverSrc || data.fileHref);
}
