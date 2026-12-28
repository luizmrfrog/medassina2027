import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createProjectConfig } from '../../scripts/vite.shared.mjs';

const config = createProjectConfig('conem');

config.plugins = [
  ...(config.plugins || []),
  {
    name: 'conem-copy-seo-files',
    closeBundle() {
      for (const fileName of ['robots.txt', 'sitemap.xml']) {
        const source = resolve(import.meta.dirname, fileName);
        if (existsSync(source)) {
          copyFileSync(source, resolve(import.meta.dirname, '../../dist/conem', fileName));
        }
      }
    },
  },
];

export default config;
