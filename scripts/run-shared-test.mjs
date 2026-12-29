import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { markdownToHtml, markdownToPlainText } from '../shared/utilities/markdown.js';
import { hasOfficialPublicationData, normalizePublication } from '../shared/components/publication-card/publication-data.js';
import { prefersReducedMotion } from '../shared/utilities/motion.js';
import { sharedAssetUrl, withBase } from '../shared/utilities/assets.js';
import { REPO_ROOT, SHARED_ROOT } from './projects.mjs';
import { findHtmlSecurityIssues, findStorageIssues, readContentSecurityPolicy } from './security-check.mjs';

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const legalPath = resolve(SHARED_ROOT, 'content/legal/politicas.md');
const legalMarkdown = readFileSync(legalPath, 'utf8');
const legalHtml = markdownToHtml(legalMarkdown);
const legalText = markdownToPlainText(legalMarkdown);

assert(existsSync(resolve(SHARED_ROOT, 'assets/logos/LOGO_MEDASSINA.webp')), 'A logomarca institucional oficial está ausente.');
assert(legalMarkdown.includes('POLÍTICA DE PRIVACIDADE'), 'O documento jurídico oficial perdeu o título principal.');
assert(legalMarkdown.includes('CNPJ nº 37.789.429/0001-10'), 'O documento jurídico oficial perdeu o CNPJ.');
assert(legalMarkdown.includes('PRIVACIDADE E LGPD  \n📧 adm@medassina.com.br'), 'O documento jurídico oficial perdeu o canal de privacidade.');
assert(legalMarkdown.includes('artigo 49 do Código de Defesa do Consumidor'), 'O documento jurídico oficial perdeu o direito de arrependimento.');
assert((legalMarkdown.match(/[\w.+-]+@[\w.-]+\w/g) ?? []).every((email) => email.endsWith('@medassina.com.br')), 'O documento jurídico só pode citar e-mails da Medassina.');
assert(legalHtml.includes('POLÍTICA DE PRIVACIDADE'), 'A conversão do documento jurídico perdeu o título principal.');
assert(markdownToHtml(legalMarkdown, { headingOffset: 2 }).includes('<h3>POLÍTICA DE PRIVACIDADE</h3>'), 'O LegalModal deve preservar a hierarquia de títulos da página.');
assert(legalHtml.includes('<table>'), 'A conversão do documento jurídico não preservou a tabela de reembolso.');
assert(legalText.includes('Foro da Comarca de Goiânia'), 'A conversão textual do documento jurídico perdeu o foro.');
assert(!legalHtml.includes('<script'), 'A conversão do documento jurídico não pode introduzir script.');

assert(hasOfficialPublicationData({}) === false, 'PublicationCard não pode tratar ausência de dados como publicação oficial.');
assert(normalizePublication({}).title === '', 'PublicationCard não pode inventar título.');
assert(normalizePublication({}).year === '', 'PublicationCard não pode inventar ano.');
assert(normalizePublication({}).fileHref === '', 'PublicationCard não pode inventar link de download.');

assert(withBase('assets/shared/logos/LOGO_MEDASSINA.webp', '/') === '/assets/shared/logos/LOGO_MEDASSINA.webp', 'URL institucional de asset compartilhado incorreta.');
assert(sharedAssetUrl('logos/LOGO_MEDASSINA.webp', '/conem/') === '/conem/assets/shared/logos/LOGO_MEDASSINA.webp', 'URL de asset compartilhado com base de congresso incorreta.');
assert(typeof prefersReducedMotion({ matches: true }) === 'boolean', 'Utilitário de movimento reduzido inválido.');

const policy = readContentSecurityPolicy();
assert(!/script-src[^;]*'unsafe-(?:inline|eval)'/.test(policy), 'A Content-Security-Policy não pode liberar scripts embutidos em geral.');
assert(findHtmlSecurityIssues('<script src="/a.js"></script><a href="https://wa.me/1">x</a>', policy).length === 0, 'A verificação de segurança recusou uma página válida.');
for (const unsafeHtml of [
  '<script src="https://exemplo.com/a.js"></script>',
  '<script>alert(1)</script>',
  '<button onclick="a()">x</button>',
  '<iframe src="https://exemplo.com/"></iframe>',
  '<link rel="stylesheet" href="https://exemplo.com/a.css">',
]) {
  assert(findHtmlSecurityIssues(unsafeHtml, policy).length === 1, `A verificação de segurança deixou passar: ${unsafeHtml}`);
}
assert(findStorageIssues().length === 0, `Gravação no navegador sem autorização: ${findStorageIssues().join(', ')}. Consulte docs/operations/servicos-externos.md.`);

const requiredFiles = [
  'shared/styles/tokens/core.css',
  'shared/styles/tokens/medassina.css',
  'shared/styles/base/foundations.css',
  'shared/components/legal-modal/legal-modal.js',
  'shared/components/publication-card/publication-card.js',
  'shared/components/dialog/dialog.js',
  'shared/components/countdown/countdown.js',
  'shared/components/ticket-status/ticket-status.js',
  'shared/components/site-footer/site-footer.js',
  'shared/components/congress-header/congress-header.js',
];

for (const relativePath of requiredFiles) {
  assert(existsSync(resolve(REPO_ROOT, relativePath)), `Arquivo compartilhado ausente: ${relativePath}`);
}

console.log('Testes dos recursos compartilhados concluídos.');
console.log('Um teste de infraestrutura compartilhada não aprova os sites para publicação.');
