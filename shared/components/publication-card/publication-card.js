import './publication-card.css';
import {
  PUBLICATION_FILE_UNAVAILABLE_MESSAGE,
  PUBLICATION_PENDING_MESSAGE,
  hasOfficialPublicationData,
  normalizePublication,
} from './publication-data.js';

export {
  PUBLICATION_FILE_UNAVAILABLE_MESSAGE,
  PUBLICATION_PENDING_MESSAGE,
  hasOfficialPublicationData,
  normalizePublication,
};

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

export function createPublicationCard(publication = {}) {
  const data = normalizePublication(publication);
  const article = document.createElement('article');
  article.className = data.isCurrent ? 'publication-card publication-card--current' : 'publication-card';

  if (!hasOfficialPublicationData(data)) {
    article.append(
      createTextElement('p', 'publication-card__status', PUBLICATION_PENDING_MESSAGE),
    );
    return article;
  }

  if (data.coverSrc) {
    const image = document.createElement('img');
    image.className = 'publication-card__cover';
    image.src = data.coverSrc;
    image.alt = data.coverAlt || data.title || 'Capa da publicação';
    article.append(image);
  }

  if (data.title) {
    article.append(createTextElement('h3', 'publication-card__title', data.title));
  }

  const metaParts = [data.year, data.volume, data.issue].filter(Boolean);
  if (metaParts.length > 0) {
    article.append(createTextElement('p', 'publication-card__meta', metaParts.join(' · ')));
  }

  if (data.description) {
    article.append(createTextElement('p', 'publication-card__description', data.description));
  }

  if (data.fileHref) {
    const download = document.createElement('a');
    download.className = 'publication-card__download';
    download.href = data.fileHref;
    download.textContent = data.fileFormat
      ? `Baixar publicação (${data.fileFormat})`
      : 'Baixar publicação';
    article.append(download);
  } else {
    article.append(
      createTextElement('p', 'publication-card__status', PUBLICATION_FILE_UNAVAILABLE_MESSAGE),
    );
  }

  return article;
}

export function mountPublicationCard(container, publication = {}) {
  if (!(container instanceof HTMLElement)) {
    throw new Error('O PublicationCard exige um contêiner HTML.');
  }

  const card = createPublicationCard(publication);
  container.replaceChildren(card);
  return card;
}
