import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));

export const REPO_ROOT = resolve(currentDir, '..');
export const SHARED_ROOT = resolve(REPO_ROOT, 'shared');
export const DIST_ROOT = resolve(REPO_ROOT, 'dist');

const congressIds = [
  'conem',
  'cmed',
  'cpmed',
  'cgmed',
  'camed',
  'capmed',
  'cbamed',
  'cbrmed',
  'ccemed',
  'ccmed',
  'cogmed',
  'cpamed',
  'cprmed',
  'cscmed',
  'ctem',
];

function createCongressProject(id, index) {
  return {
    id,
    name: id.toUpperCase(),
    kind: 'congress',
    root: resolve(REPO_ROOT, 'congressos', id),
    configFile: resolve(REPO_ROOT, 'congressos', id, 'vite.config.js'),
    base: `/${id}/`,
    outDir: resolve(DIST_ROOT, id),
    port: 5174 + index,
    copySharedAssets: false,
  };
}

export const PROJECTS = [
  {
    id: 'medassina',
    name: 'Medassina',
    kind: 'institutional',
    root: resolve(REPO_ROOT, 'site', 'medassina'),
    configFile: resolve(REPO_ROOT, 'site', 'medassina', 'vite.config.js'),
    base: '/',
    outDir: resolve(DIST_ROOT, 'medassina'),
    port: 5173,
    copySharedAssets: true,
  },
  ...congressIds.map((id, index) => createCongressProject(id, index)),
];

export const PROJECT_IDS = PROJECTS.map((project) => project.id);

export function getProject(projectId) {
  const project = PROJECTS.find((item) => item.id === projectId);

  if (!project) {
    throw new Error(
      `Projeto desconhecido: ${projectId}. Use um destes identificadores: ${PROJECT_IDS.join(', ')}.`,
    );
  }

  return project;
}

export function resolveProjectSelection(selection) {
  if (!selection) {
    throw new Error('Informe o identificador do projeto ou "all".');
  }

  if (selection === 'all') {
    return PROJECTS;
  }

  return [getProject(selection)];
}
