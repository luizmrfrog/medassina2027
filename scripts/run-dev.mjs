import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { getProject, REPO_ROOT } from './projects.mjs';

const projectId = process.argv[2];
const project = getProject(projectId);
const viteBin = resolve(REPO_ROOT, 'node_modules', 'vite', 'bin', 'vite.js');

console.log(`Iniciando desenvolvimento de ${project.id} em http://localhost:${project.port}${project.base}`);

const child = spawn(
  process.execPath,
  [viteBin, '--config', project.configFile],
  {
    cwd: REPO_ROOT,
    stdio: 'inherit',
  },
);

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 1);
});
