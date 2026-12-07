import assert from 'node:assert/strict';
import { execFileSync, execSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

test('published component entries work at runtime and with strict ESM types', (t) => {
  const consumer = mkdtempSync(resolve('tests', '.consumer-'));
  t.after(() => rmSync(consumer, { recursive: true, force: true }));
  const installed = join(consumer, 'node_modules/@lifarn/fangly-ui');
  mkdirSync(installed, { recursive: true });
  execSync('npm pack --ignore-scripts --silent', {
    encoding: 'utf8',
    env: {
      ...process.env,
      HUSKY: '0',
      npm_config_cache: join(consumer, '.npm-cache'),
      npm_config_pack_destination: consumer,
    },
  });
  const archives = readdirSync(consumer).filter((file) => file.endsWith('.tgz'));
  assert.equal(archives.length, 1);
  const [filename] = archives;
  execFileSync('tar', ['-xzf', join(consumer, filename), '--strip-components=1', '-C', installed]);
  // The consumer has its own package scope and inherits only the installed peer from the workspace.
  writeFileSync(join(consumer, 'package.json'), JSON.stringify({ name: 'consumer', type: 'module' }));

  const readme = readFileSync(join(installed, 'README.md'), 'utf8');
  for (const [, link] of readme.matchAll(/\]\((\.\/[^)#]+)\)/g)) {
    assert.ok(existsSync(join(installed, link)), `Missing packaged README link: ${link}`);
  }
  const license = readFileSync('node_modules/highlight.js/LICENSE', 'utf8').trim().replaceAll('\r\n', '\n');
  assert.ok(
    readFileSync(join(installed, 'THIRD-PARTY-NOTICES.txt'), 'utf8')
      .replaceAll('\r\n', '\n')
      .includes(license),
  );

  const runtime = [
    "import assert from 'node:assert/strict';",
    "import * as api from '@lifarn/fangly-ui';",
    "import { FanglyResolver } from '@lifarn/fangly-ui/resolver';",
    "import { message } from '@lifarn/fangly-ui/feedback';",
    'assert.equal(message, api.message);',
    'const resolveComponent = FanglyResolver();',
  ];
  const types = [
    "import * as api from '@lifarn/fangly-ui';",
    "import { FanglyResolver } from '@lifarn/fangly-ui/resolver';",
    "import { message } from '@lifarn/fangly-ui/feedback';",
    "message.success('OK');",
    "FanglyResolver()('FlButton');",
  ];
  for (const group of ['controls', 'navigation', 'display']) {
    const barrel = readFileSync(resolve('src', group, 'index.ts'), 'utf8');
    const components = [...barrel.matchAll(/default as (\w+)\s*}\s*from ['"]\.\/(\w+)\.vue['"]/g)];
    assert.ok(components.length, `No components found in ${group}`);
    for (const [, name, entry] of components) {
      const specifier = `@lifarn/fangly-ui/${group}/${entry}`;
      runtime.push(
        `assert.equal(resolveComponent('${name}').from, '${specifier}');`,
        `assert.equal((await import('${specifier}')).default, api.${name});`,
      );
      types.push(`import ${name} from '${specifier}';`, `const check${name}: typeof api.${name} = ${name};`);
    }
  }
  for (const entry of ['controls/FieldPopup', 'navigation/Choice', 'display/types', 'controls/index']) {
    runtime.push(
      `await assert.rejects(import('@lifarn/fangly-ui/${entry}'), {code: 'ERR_MODULE_NOT_FOUND'});`,
    );
    types.push(
      '// @ts-expect-error Private entry',
      `import * as hidden${entry.split('/')[1]} from '@lifarn/fangly-ui/${entry}';`,
    );
  }
  writeFileSync(join(consumer, 'runtime.mjs'), runtime.join('\n'));
  execFileSync(process.execPath, ['runtime.mjs'], { cwd: consumer, stdio: 'inherit' });
  writeFileSync(join(consumer, 'consumer.mts'), types.join('\n'));
  const tsc = fileURLToPath(import.meta.resolve('typescript/bin/tsc'));
  for (const [module, resolution] of [
    ['NodeNext', 'NodeNext'],
    ['ESNext', 'Bundler'],
  ]) {
    execFileSync(
      process.execPath,
      [
        tsc,
        '--strict',
        '--noEmit',
        '--target',
        'ES2022',
        '--module',
        module,
        '--moduleResolution',
        resolution,
        'consumer.mts',
      ],
      { cwd: consumer, stdio: 'inherit' },
    );
  }
});
