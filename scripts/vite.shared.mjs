import { copyFileSync, createReadStream, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { defineConfig } from 'vite';
import { getProject, REPO_ROOT, SHARED_ROOT } from './projects.mjs';

const MIME_TYPES = {
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
};

function collectHtmlEntries(directory, root = directory, entries = {}) {
  for (const entryName of readdirSync(directory)) {
    if (entryName === 'node_modules' || entryName === 'dist' || entryName === 'assets') {
      continue;
    }

    const entryPath = join(directory, entryName);
    const stats = statSync(entryPath);

    if (stats.isDirectory()) {
      collectHtmlEntries(entryPath, root, entries);
      continue;
    }

    if (!entryName.endsWith('.html')) {
      continue;
    }

    const entryKey = relative(root, entryPath).replaceAll('\\', '/').replace(/\.html$/, '');
    entries[entryKey] = entryPath;
  }

  return entries;
}

// Arquivos de servidor e de busca que ficam na raiz da saída do projeto.
const PUBLIC_ROOT_FILES = ['.htaccess', 'robots.txt', 'sitemap.xml'];

function listFiles(directory) {
  if (!existsSync(directory)) {
    return [];
  }

  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));
}

// Copia somente os arquivos citados no HTML, CSS ou JavaScript gerado.
function copyReferencedAssets(sourceDir, outDir, publicPrefix) {
  const output = listFiles(outDir)
    .filter((filePath) => ['.html', '.css', '.js'].includes(extname(filePath)))
    .map((filePath) => readFileSync(filePath, 'utf8'))
    .join('\n');

  for (const filePath of listFiles(sourceDir)) {
    const publicPath = `${publicPrefix}/${relative(sourceDir, filePath).replaceAll('\\', '/')}`;

    if (!output.includes(publicPath) && !output.includes(encodeURI(publicPath))) {
      continue;
    }

    const destination = resolve(outDir, publicPath);
    mkdirSync(dirname(destination), { recursive: true });
    copyFileSync(filePath, destination);
  }
}

function copyProjectAssetsPlugin(project) {
  return {
    name: 'medassina-copy-project-assets',
    closeBundle() {
      copyReferencedAssets(resolve(project.root, 'assets'), project.outDir, 'assets');

      for (const fileName of PUBLIC_ROOT_FILES) {
        const source = resolve(project.root, fileName);
        if (existsSync(source)) {
          copyFileSync(source, resolve(project.outDir, fileName));
        }
      }
    },
  };
}

function copySharedAssetsPlugin(project) {
  const sharedAssetsDir = resolve(SHARED_ROOT, 'assets');

  return {
    name: 'medassina-copy-shared-assets',
    configureServer(server) {
      if (!project.copySharedAssets) {
        return;
      }

      server.middlewares.use((request, response, next) => {
        const requestUrl = decodeURIComponent((request.url || '').split('?')[0]);
        const prefixes = [`${project.base}assets/shared/`, '/assets/shared/'];
        const prefix = prefixes.find((item) => requestUrl.startsWith(item));

        if (!prefix) {
          next();
          return;
        }

        const relativePath = requestUrl.slice(prefix.length);
        const filePath = resolve(sharedAssetsDir, relativePath);

        if (
          !filePath.startsWith(sharedAssetsDir) ||
          !existsSync(filePath) ||
          statSync(filePath).isDirectory()
        ) {
          next();
          return;
        }

        response.setHeader('Content-Type', MIME_TYPES[extname(filePath)] || 'application/octet-stream');
        response.setHeader('Cache-Control', 'no-cache');
        createReadStream(filePath).pipe(response);
      });
    },
    closeBundle() {
      if (!project.copySharedAssets) {
        return;
      }

      copyReferencedAssets(sharedAssetsDir, project.outDir, 'assets/shared');
    },
  };
}

export function createProjectConfig(projectId) {
  const project = getProject(projectId);
  const htmlEntries = collectHtmlEntries(project.root);

  if (Object.keys(htmlEntries).length === 0) {
    throw new Error(`Nenhum arquivo HTML encontrado em ${project.root}.`);
  }

  return defineConfig({
    root: project.root,
    base: project.base,
    appType: 'mpa',
    publicDir: false,
    cacheDir: resolve(REPO_ROOT, 'node_modules/.vite', project.id),
    resolve: {
      alias: {
        '@shared': SHARED_ROOT,
      },
    },
    server: {
      port: project.port,
      strictPort: true,
      fs: {
        allow: [REPO_ROOT],
      },
    },
    preview: {
      port: project.port + 100,
      strictPort: true,
    },
    build: {
      outDir: project.outDir,
      emptyOutDir: true,
      rolldownOptions: {
        input: htmlEntries,
      },
    },
    plugins: [copyProjectAssetsPlugin(project), copySharedAssetsPlugin(project)],
  });
}
