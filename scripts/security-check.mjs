import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { REPO_ROOT } from './projects.mjs';

// Regras de docs/operations/servicos-externos.md.
// Os 16 sites dividem o mesmo domínio: um script inseguro em um alcança todos.

const SITE_ORIGIN = 'https://medassina.com.br';
const HTACCESS = resolve(REPO_ROOT, 'site/medassina/.htaccess');
const SOURCE_DIRS = ['site', 'congressos', 'shared'];

// Arquivos autorizados a gravar dados no navegador, com nome próprio por site.
const APPROVED_STORAGE_FILES = [];
const STORAGE_PATTERN = /\b(?:localStorage|sessionStorage|indexedDB|cookieStore)\b|\bdocument\.cookie\b/;

export function readContentSecurityPolicy(htaccess = readFileSync(HTACCESS, 'utf8')) {
  const policies = [...htaccess.matchAll(/^\s*Header always set Content-Security-Policy "([^"]+)"/gm)];

  if (policies.length === 0) {
    throw new Error('O .htaccess deve definir a Content-Security-Policy.');
  }

  return policies.map(([, policy]) => policy).join('; ');
}

export function findHtmlSecurityIssues(html, policy) {
  const issues = [];
  const markup = html.replace(/<!--[\s\S]*?-->/g, '');

  for (const [, attributes, body] of markup.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\ssrc\s*=/i.test(attributes) || /type\s*=\s*["']?application\/(?:ld\+)?json/i.test(attributes)) {
      continue;
    }

    const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`;
    if (!policy.includes(hash)) {
      issues.push(`script embutido não autorizado. Mova para um arquivo .js ou inclua ${hash} no .htaccess`);
    }
  }

  // Remove o conteúdo dos scripts para examinar somente as tags.
  const tags = markup.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1');

  for (const [tag, name] of tags.matchAll(/<([a-z][\w-]*)\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi)) {
    if (/\son[a-z]+\s*=/i.test(tag.replace(/"[^"]*"|'[^']*'/g, '""'))) {
      issues.push(`evento embutido em <${name}>. Use addEventListener`);
    }

    const element = name.toLowerCase();
    const isLoadedLink = element === 'link' && !/rel\s*=\s*["']?(?:canonical|alternate)/i.test(tag);
    const isResource = ['script', 'img', 'iframe', 'source', 'video', 'audio', 'embed', 'object', 'form'].includes(element);

    if (!isLoadedLink && !isResource) {
      continue;
    }

    for (const [, value] of tag.matchAll(/\s(?:src|href|data|action|poster)\s*=\s*["']([^"']*)["']/gi)) {
      if (value.startsWith('data:')) {
        continue;
      }

      const { origin } = new URL(value, SITE_ORIGIN);
      if (origin !== SITE_ORIGIN && !policy.includes(origin)) {
        issues.push(`<${name}> usa serviço externo não autorizado: ${origin}`);
      }
    }
  }

  return issues;
}

export function findStorageIssues() {
  return SOURCE_DIRS.flatMap((directory) => readdirSync(resolve(REPO_ROOT, directory), { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile() && ['.js', '.mjs', '.html'].includes(extname(entry.name)))
    .map((entry) => join(entry.parentPath, entry.name))
    .filter((filePath) => !filePath.includes('node_modules'))
    .filter((filePath) => STORAGE_PATTERN.test(readFileSync(filePath, 'utf8')))
    .map((filePath) => relative(REPO_ROOT, filePath).replaceAll('\\', '/'))
    .filter((filePath) => !APPROVED_STORAGE_FILES.includes(filePath));
}
