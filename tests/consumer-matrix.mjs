// Run after pack:npm. Each consumer installs the same release archive from scratch.
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { preview } from 'vite';
import { chromium } from 'playwright-core';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const archive = resolve(
  process.argv[2] ?? `${pkg.name.replace(/^@/, '').replace('/', '-')}-${pkg.version}.tgz`,
);
const tools = pkg.devDependencies;
const browser = await chromium.launch({ channel: process.env.FANGLY_BROWSER || 'msedge' });
try {
  for (const vue of [tools.vue, '3.5.13', '3.5.47']) {
    const dir = mkdtempSync(join(tmpdir(), 'fangly-release-'));
    const write = (file, content) => writeFileSync(join(dir, file), content);
    try {
      copyFileSync(archive, join(dir, 'release.tgz'));
      write(
        'package.json',
        JSON.stringify({
          name: 'fangly-consumer-test',
          private: true,
          type: 'module',
          scripts: { build: 'vite build', typecheck: 'vue-tsc --noEmit' },
          dependencies: { vue, '@lifarn/fangly-ui': 'file:release.tgz' },
          devDependencies: {
            vite: tools.vite,
            '@vitejs/plugin-vue': tools['@vitejs/plugin-vue'],
            'vue-tsc': tools['vue-tsc'],
            typescript: tools.typescript,
            'unplugin-vue-components': '32.1.0',
          },
        }),
      );
      write(
        'tsconfig.json',
        JSON.stringify({
          compilerOptions: {
            strict: true,
            skipLibCheck: false,
            target: 'ES2022',
            module: 'ESNext',
            moduleResolution: 'Bundler',
            types: ['vite/client'],
          },
          include: ['*.vue', '*.ts'],
        }),
      );
      write(
        'vite.config.mjs',
        `
        import vue from '@vitejs/plugin-vue';
        import Components from 'unplugin-vue-components/vite';
        import { FanglyResolver } from '@lifarn/fangly-ui/resolver';
        export default { plugins: [vue(), Components({types: [], dts: true, resolvers:[FanglyResolver()]})] };
      `,
      );
      write('index.html', '<div id="app"></div><script type="module" src="/main.ts"></script>');
      write(
        'main.ts',
        "import {createApp} from 'vue'; import App from './App.vue'; createApp(App).mount('#app');",
      );
      write(
        'App.vue',
        `<script setup lang="ts">
        import DirectButton from '@lifarn/fangly-ui/controls/Button';
        import { FlForm } from '@lifarn/fangly-ui';
        import { message } from '@lifarn/fangly-ui/feedback';
        function save(data: FormData) { message.success(String(data.get('kind'))); }
        </script><template><FlForm @submit="save"><FlSelect name="kind" model-value="Working" :options="['Working']"/><DirectButton type="submit">Save</DirectButton></FlForm></template>`,
      );
      const run = (cmd) => execSync(cmd, { cwd: dir, stdio: 'inherit' });
      run('npm install --include=dev --no-audit --no-fund --strict-peer-deps');
      run('npm run build');
      run('npm run typecheck');
      const require = createRequire(join(dir, 'package.json'));
      assert.equal(require('vue/package.json').version, vue);
      const server = await preview({ root: dir, configFile: false, preview: { host: '127.0.0.1', port: 0 } });
      try {
        const page = await browser.newPage();
        try {
          await page.goto('http://127.0.0.1:' + server.httpServer.address().port);
          await page.getByRole('button', { name: 'Save' }).click();
          await page.locator('.fl-toast').getByText('Working', { exact: true }).waitFor();
          assert.ok(
            await page
              .locator('.fl-button')
              .evaluate((el) => getComputedStyle(el).getPropertyValue('--fl-ink').trim()),
          );
        } finally {
          await page.close();
        }
      } finally {
        await server.close();
      }
      console.log('Release archive passed on Vue ' + vue);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }
} finally {
  await browser.close();
}
