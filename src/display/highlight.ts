import core from 'highlight.js/lib/core';
import xml from 'highlight.js/lib/languages/xml';
import typescript from 'highlight.js/lib/languages/typescript';
import javascript from 'highlight.js/lib/languages/javascript';
import css from 'highlight.js/lib/languages/css';
import bash from 'highlight.js/lib/languages/bash';
import json from 'highlight.js/lib/languages/json';

const syntax = core.newInstance();
for (const [name, grammar] of Object.entries({ xml, javascript, typescript, css, bash, json })) {
  syntax.registerLanguage(name, grammar);
}
syntax.registerAliases('vue', { languageName: 'xml' });

export function highlightedCode(code: string, language?: string) {
  if (!language || !syntax.getLanguage(language)) return null;
  return syntax.highlight(code, { language, ignoreIllegals: true }).value;
}
