import { build } from 'vite';
import { resolveProjectSelection } from './projects.mjs';

const selection = process.argv[2];
const projects = resolveProjectSelection(selection);
const failures = [];

for (const project of projects) {
  console.log(`\nBuild de ${project.id}`);

  try {
    await build({
      configFile: project.configFile,
    });
    console.log(`Build concluído: ${project.id} -> ${project.outDir}`);
  } catch (error) {
    failures.push(project.id);
    console.error(`Falha no build de ${project.id}.`);
    console.error(error);
  }
}

if (failures.length > 0) {
  console.error(`\nBuilds com falha: ${failures.join(', ')}`);
  process.exit(1);
}

console.log(`\nBuilds concluídos: ${projects.map((project) => project.id).join(', ')}`);
