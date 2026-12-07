import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Build a direct entry for each component exposed by the public barrels.
const entries: Record<string, string> = {
  index: 'src/index.ts',
  feedback: 'src/feedback.ts',
  resolver: 'src/resolver.ts',
};
const componentPaths: Record<string, string> = {};
for (const group of ['controls', 'navigation', 'display']) {
  const barrel = readFileSync(new URL(`./src/${group}/index.ts`, import.meta.url), 'utf8');
  for (const [, name] of barrel.matchAll(/from '\.\/(\w+)\.vue'/g)) {
    entries[`${group}/${name}`] = `src/${group}/${name}.vue`;
    componentPaths['Fl' + name] = `@lifarn/fangly-ui/${group}/${name}`;
  }
}
export default defineConfig({
  plugins: [vue()],
  define: { __FANGLY_COMPONENT_PATHS__: JSON.stringify(componentPaths) },
  build: {
    lib: { entry: entries, formats: ['es'], fileName: (_, name) => name + '.js', cssFileName: 'style' },
    rollupOptions: { external: ['vue'] },
  },
});
