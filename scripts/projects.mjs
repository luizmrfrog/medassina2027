import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));

export const REPO_ROOT = resolve(currentDir, '..');
export const SHARED_ROOT = resolve(REPO_ROOT, 'shared');
export const DIST_ROOT = resolve(REPO_ROOT, 'dist');

// Nomes oficiais informados pelo responsável em 2026-12-28. Ver docs/projetos.md.
const CONGRESSES = [
  { id: 'conem', officialName: 'Congresso Nordestino de Estudantes de Medicina' },
  { id: 'cmed', officialName: 'Congresso Mineiro de Estudantes de Medicina' },
  { id: 'cpmed', officialName: 'Congresso Paulista de Estudantes de Medicina' },
  { id: 'cgmed', officialName: 'Congresso Gaúcho de Estudantes de Medicina' },
  { id: 'camed', officialName: 'Congresso Amazonense de Estudantes de Medicina' },
  { id: 'capmed', officialName: 'Congresso Capixaba de Estudantes de Medicina' },
  { id: 'cbamed', officialName: 'Congresso Baiano de Estudantes de Medicina' },
  { id: 'cbrmed', officialName: 'Congresso Brasiliense de Estudantes de Medicina' },
  { id: 'ccemed', officialName: 'Congresso Cearense de Estudantes de Medicina' },
  { id: 'ccmed', officialName: 'Congresso Carioca de Estudantes de Medicina' },
  { id: 'cogmed', officialName: 'Congresso Goiano de Estudantes de Medicina' },
  { id: 'cpamed', officialName: 'Congresso Paraense de Estudantes de Medicina' },
  { id: 'cprmed', officialName: 'Congresso Paranaense de Estudantes de Medicina' },
  { id: 'cscmed', officialName: 'Congresso Catarinense de Estudantes de Medicina' },
  { id: 'ctem', officialName: 'Congresso Tocantinense das Escolas Médicas' },
];

function createCongressProject({ id, officialName }, index) {
  return {
    id,
    name: id.toUpperCase(),
    officialName,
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
    officialName: 'Medassina',
    kind: 'institutional',
    root: resolve(REPO_ROOT, 'site', 'medassina'),
    configFile: resolve(REPO_ROOT, 'site', 'medassina', 'vite.config.js'),
    base: '/',
    outDir: resolve(DIST_ROOT, 'medassina'),
    port: 5173,
    copySharedAssets: true,
  },
  ...CONGRESSES.map(createCongressProject),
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
