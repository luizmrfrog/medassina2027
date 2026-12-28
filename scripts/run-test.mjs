import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { build } from 'vite';
import { DIST_ROOT, PROJECTS, resolveProjectSelection } from './projects.mjs';

const SHARED_MARKER = 'medassina-shared-toolchain';

function listFiles(directory, files = []) {
  if (!existsSync(directory)) {
    return files;
  }

  for (const entryName of readdirSync(directory)) {
    const entryPath = join(directory, entryName);
    const stats = statSync(entryPath);

    if (stats.isDirectory()) {
      listFiles(entryPath, files);
      continue;
    }

    files.push(entryPath);
  }

  return files;
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function collectHtmlFiles(directory) {
  return listFiles(directory).filter((filePath) => filePath.endsWith('.html'));
}

function collectJsFiles(directory) {
  return listFiles(directory).filter((filePath) => filePath.endsWith('.js'));
}

const FORBIDDEN_CONGRESS_DIRS = [
  'visao',
  'local',
  'minicursos',
  'cientifico',
  'hotel',
  'ingresso',
  'area-do-congressista',
];

const FORBIDDEN_CONGRESS_PATHS = [
  '/visao/',
  '/local/',
  '/minicursos/',
  '/cientifico/',
  '/hotel/',
  '/ingresso/',
  '/area-do-congressista/',
];

function validateProjectStructure(project) {
  assert(existsSync(project.root), `Diretório ausente: ${project.root}`);
  assert(existsSync(project.configFile), `Configuração Vite ausente: ${project.configFile}`);
  assert(existsSync(join(project.root, 'index.html')), `HTML de entrada ausente em ${project.id}`);
  assert(existsSync(join(project.root, 'styles', 'main.css')), `CSS local ausente em ${project.id}`);
  assert(existsSync(join(project.root, 'scripts', 'main.js')), `JavaScript local ausente em ${project.id}`);

  if (project.kind !== 'congress') {
    return;
  }

  for (const directoryName of FORBIDDEN_CONGRESS_DIRS) {
    assert(
      !existsSync(join(project.root, directoryName)),
      `${project.id} não pode ter a pasta ${directoryName}/. Essas áreas são seções da landing ou, no caso da Área do Congressista, apenas um botão.`,
    );
  }

  const yearDirs = readdirSync(project.root).filter((entryName) => /^\d{4}$/.test(entryName));
  assert(yearDirs.length === 0, `${project.id} não pode ter diretório por ano: ${yearDirs.join(', ')}`);

  if (project.id === 'conem') {
    assert(existsSync(join(project.root, 'anais', 'index.html')), 'O CONEM deve possuir anais/index.html.');
  }
}

function validateHtml(project, htmlPath) {
  const html = readFileSync(htmlPath, 'utf8');
  const relativePath = relative(project.outDir, htmlPath);

  assert(html.includes('<html lang="pt-BR">'), `${project.id}/${relativePath} deve declarar lang="pt-BR".`);
  assert(html.includes('<main'), `${project.id}/${relativePath} deve conter um elemento main.`);
  assert(html.includes('<h1'), `${project.id}/${relativePath} deve conter um título principal.`);
  assert(html.includes('skip-link'), `${project.id}/${relativePath} deve conter o atalho para o conteúdo principal.`);
  assert(html.includes('data-legal-modal-trigger'), `${project.id}/${relativePath} deve conter o acionamento do LegalModal.`);
  assert(!html.includes('/Users/'), `${project.id}/${relativePath} não pode expor caminho local absoluto.`);
  assert(!html.includes('@shared/'), `${project.id}/${relativePath} não pode depender de @shared em tempo de execução.`);
  assert(!html.includes('../../shared/'), `${project.id}/${relativePath} não pode depender do diretório shared/ em tempo de execução.`);
  assert(!html.includes('"/shared/'), `${project.id}/${relativePath} não pode depender de /shared/ em tempo de execução.`);

  if (project.kind === 'congress') {
    assert(
      html.includes(`/${project.id}/`) || html.includes('./') || html.includes('assets/'),
      `${project.id}/${relativePath} deve respeitar o caminho permanente do congresso.`,
    );

    for (const forbiddenPath of FORBIDDEN_CONGRESS_PATHS) {
      assert(
        !html.includes(`/${project.id}${forbiddenPath}`),
        `${project.id}/${relativePath} não pode apontar para ${forbiddenPath}.`,
      );
    }

    assert(
      !html.includes(`/${project.id}/2026/`) && !html.includes(`/${project.id}/2027/`),
      `${project.id}/${relativePath} não pode usar URL por ano.`,
    );
  }
}

function validateCongressLanding(project) {
  if (project.kind !== 'congress' || project.id !== 'conem') {
    return;
  }

  const landingHtml = readFileSync(join(project.outDir, 'index.html'), 'utf8');
  const anaisHtml = readFileSync(join(project.outDir, 'anais', 'index.html'), 'utf8');
  const htmlFiles = collectHtmlFiles(project.outDir).map((filePath) => relative(project.outDir, filePath));

  assert(existsSync(join(project.outDir, 'anais', 'index.html')), 'O build do CONEM deve gerar anais/index.html.');
  assert(
    htmlFiles.every((filePath) => filePath === 'index.html' || filePath === join('anais', 'index.html')),
    `O CONEM gerou HTML além da landing e de Anais: ${htmlFiles.join(', ')}`,
  );

  for (const sectionId of ['visao', 'local', 'minicursos', 'cientifico', 'hotel', 'ingresso']) {
    assert(landingHtml.includes(`id="${sectionId}"`), `A landing do CONEM deve conter a seção #${sectionId}.`);
  }

  assert(!landingHtml.includes('id="area-do-congressista"'), 'A Área do Congressista não deve ser seção da landing.');
  assert(landingHtml.includes('data-congressista-cta'), 'A landing do CONEM deve expor o botão da Área do Congressista.');
  assert(anaisHtml.includes('data-congressista-cta'), 'A página de Anais do CONEM deve expor o botão da Área do Congressista.');
  assert(!landingHtml.includes('href="/conem/area-do-congressista/"'), 'A Área do Congressista não pode ter URL própria.');
  assert(landingHtml.includes('href="/conem/#ingresso"') || landingHtml.includes('href="#ingresso"'), 'Os CTAs de ingresso devem apontar para a seção da landing.');

  if (existsSync(join(project.outDir, 'sitemap.xml'))) {
    const sitemap = readFileSync(join(project.outDir, 'sitemap.xml'), 'utf8');
    assert(sitemap.includes('https://medassina.com.br/conem/'), 'O sitemap do CONEM deve incluir a landing.');
    assert(sitemap.includes('https://medassina.com.br/conem/anais/'), 'O sitemap do CONEM deve incluir Anais.');
    for (const forbiddenPath of FORBIDDEN_CONGRESS_PATHS) {
      assert(!sitemap.includes(`https://medassina.com.br/conem${forbiddenPath}`), `O sitemap do CONEM não pode incluir ${forbiddenPath}.`);
    }
  }
}

function validateBuildOutput(project, otherProjectIds) {
  assert(existsSync(project.outDir), `Saída ausente para ${project.id}: ${project.outDir}`);
  assert(existsSync(join(project.outDir, 'index.html')), `index.html não foi gerado para ${project.id}`);

  const htmlFiles = collectHtmlFiles(project.outDir);
  assert(htmlFiles.length > 0, `Nenhum HTML gerado para ${project.id}`);

  for (const htmlPath of htmlFiles) {
    validateHtml(project, htmlPath);
  }

  const jsFiles = collectJsFiles(project.outDir);
  assert(jsFiles.length > 0, `Nenhum JavaScript gerado para ${project.id}`);
  const bundledJs = jsFiles.map((filePath) => readFileSync(filePath, 'utf8')).join('\n');
  assert(
    bundledJs.includes(SHARED_MARKER),
    `O build de ${project.id} não incorporou o recurso compartilhado de toolchain.`,
  );
  assert(
    bundledJs.includes('POLÍTICA DE PRIVACIDADE') && bundledJs.includes('CNPJ nº 37.789.429/0001-10'),
    `O build de ${project.id} não incorporou o conteúdo jurídico oficial.`,
  );

  if (project.kind === 'institutional') {
    assert(
      existsSync(join(project.outDir, 'assets', 'shared', 'logos', 'LOGO_MEDASSINA.webp')),
      'O build institucional não incorporou a logomarca compartilhada.',
    );
  } else {
    assert(
      bundledJs.includes('Publicação ainda não disponível.'),
      `O build de ${project.id} não incorporou o PublicationCard.`,
    );
    assert(
      !existsSync(join(project.outDir, 'assets', 'shared', 'logos', 'LOGO_MEDASSINA.webp')),
      `O build de ${project.id} não deve copiar a logomarca institucional compartilhada.`,
    );
  }

  const outputFiles = listFiles(project.outDir);
  for (const filePath of outputFiles) {
    const contents = readFileSync(filePath);
    if (contents.includes(Buffer.from(REPO_PATH_FRAGMENT))) {
      throw new Error(`${project.id} gerou arquivo com caminho local: ${relative(project.outDir, filePath)}`);
    }
  }

  const outputEntries = readdirSync(project.outDir);
  for (const otherId of otherProjectIds) {
    assert(
      !outputEntries.includes(otherId),
      `A saída de ${project.id} contém o diretório de ${otherId}.`,
    );
  }
}

const REPO_PATH_FRAGMENT = 'MEDASSINA2027';

async function testProject(project, { isolateOutput }) {
  const startedAt = Date.now();
  const otherProjectIds = PROJECTS.map((item) => item.id).filter((id) => id !== project.id);
  const previousOutputs = new Map(
    otherProjectIds.map((id) => {
      const outDir = join(DIST_ROOT, id);
      return [id, existsSync(outDir) ? statSync(outDir).mtimeMs : null];
    }),
  );

  validateProjectStructure(project);

  await build({
    configFile: project.configFile,
  });

  validateBuildOutput(project, isolateOutput ? otherProjectIds : []);
  validateCongressLanding(project);

  if (isolateOutput) {
    for (const otherId of otherProjectIds) {
      const outDir = join(DIST_ROOT, otherId);
      const previousMtime = previousOutputs.get(otherId);
      const currentMtime = existsSync(outDir) ? statSync(outDir).mtimeMs : null;
      assert(
        previousMtime === currentMtime,
        `O teste de ${project.id} alterou a saída de ${otherId}.`,
      );
    }
  }

  return {
    id: project.id,
    durationMs: Date.now() - startedAt,
  };
}

const selection = process.argv[2];
const projects = resolveProjectSelection(selection);
const isolateOutput = selection !== 'all';
const results = [];
const failures = [];

for (const project of projects) {
  console.log(`\nTeste de ${project.id}`);

  try {
    const result = await testProject(project, { isolateOutput });
    results.push(result);
    console.log(`Teste concluído: ${project.id} (${result.durationMs} ms)`);
  } catch (error) {
    failures.push(project.id);
    console.error(`Falha no teste de ${project.id}.`);
    console.error(error);
  }
}

if (failures.length > 0) {
  console.error(`\nTestes com falha: ${failures.join(', ')}`);
  process.exit(1);
}

console.log(`\nTestes concluídos: ${results.map((result) => result.id).join(', ')}`);
console.log('Um build ou teste de infraestrutura bem-sucedido não aprova o site para publicação.');
