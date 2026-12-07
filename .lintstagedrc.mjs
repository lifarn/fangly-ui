export default {
  '*.{ts,tsx,vue,js,mjs,cjs,json}': ['biome lint --write --no-errors-on-unmatched', 'prettier --write'],
  '*.{md,html,css,scss,yml,yaml}': 'prettier --write',
};
