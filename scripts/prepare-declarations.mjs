import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

// vue-tsc preserves source import spellings. NodeNext requires explicit ESM paths.
const typesRoot = resolve('dist/types');
for (const file of readdirSync(typesRoot, { recursive: true })) {
  if (!file.endsWith('.d.ts')) continue;
  const path = resolve(typesRoot, file);
  const declaration = readFileSync(path, 'utf8').replace(/^import ['"]\.\/style\.css['"];\r?\n/m, '');
  const normalized = declaration.replace(
    /\b(from\s+|import\(\s*)(['"])(\.{1,2}\/[^'"]+)\2/g,
    (original, prefix, quote, specifier) => {
      if (specifier.endsWith('.js')) return original;
      const target = resolve(dirname(path), specifier);
      const modulePath = existsSync(`${target}.d.ts`) ? specifier : `${specifier}/index`;
      if (!existsSync(resolve(dirname(path), `${modulePath}.d.ts`))) {
        throw new Error(`Cannot resolve ${specifier} in ${file}`);
      }
      return `${prefix}${quote}${modulePath}.js${quote}`;
    },
  );
  writeFileSync(path, normalized);
}

// Only shipped runtime entries get an adjacent declaration, keeping private SFCs private.
for (const group of ['controls', 'display', 'navigation']) {
  for (const file of readdirSync(resolve('dist', group))) {
    if (!file.endsWith('.js')) continue;
    const name = file.slice(0, -3);
    writeFileSync(
      resolve('dist', group, `${name}.d.ts`),
      `export { default } from '../types/${group}/${name}.vue.js';\n`,
    );
  }
}
