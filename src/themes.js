// ── Default theme — clean, modern, print-friendly ──
const defaultTheme = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@400;600&display=swap');

  * { box-sizing: border-box; }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 11pt;
    line-height: 1.7;
    color: #1a1a2e;
    background: #fff;
    margin: 0;
    padding: 0;
  }

  .markdown-body {
    max-width: 100%;
    padding: 0;
  }

  h1 { font-size: 2em; font-weight: 700; margin: 0 0 0.5em; color: #16213e; border-bottom: 2px solid #e94560; padding-bottom: 0.3em; }
  h2 { font-size: 1.5em; font-weight: 700; margin: 1.5em 0 0.5em; color: #0f3460; border-bottom: 1px solid #e0e0e0; padding-bottom: 0.2em; }
  h3 { font-size: 1.25em; font-weight: 600; margin: 1.2em 0 0.4em; color: #16213e; }
  h4 { font-size: 1.1em; font-weight: 600; margin: 1em 0 0.3em; color: #1a1a2e; }

  p { margin: 0 0 0.8em; }
  a { color: #e94560; text-decoration: none; }
  strong { font-weight: 700; }
  em { font-style: italic; }

  ul, ol { margin: 0.5em 0; padding-left: 1.5em; }
  li { margin: 0.2em 0; }
  li > p { margin: 0.2em 0; }

  blockquote {
    margin: 1em 0;
    padding: 0.6em 1em;
    border-left: 4px solid #e94560;
    background: #f8f9fa;
    color: #555;
    border-radius: 0 4px 4px 0;
  }
  blockquote p { margin: 0; }

  code {
    font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
    font-size: 0.9em;
    background: #f0f0f0;
    padding: 0.15em 0.4em;
    border-radius: 3px;
    color: #e94560;
  }

  pre {
    margin: 1em 0;
    padding: 1em;
    background: #1a1a2e;
    color: #e0e0e0;
    border-radius: 6px;
    overflow-x: auto;
    font-size: 0.85em;
    line-height: 1.5;
  }
  pre code {
    background: transparent;
    padding: 0;
    color: inherit;
    font-size: inherit;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 1em 0;
    font-size: 0.95em;
  }
  th {
    background: #16213e;
    color: #fff;
    padding: 0.6em 0.8em;
    text-align: left;
    font-weight: 600;
  }
  td {
    padding: 0.5em 0.8em;
    border-bottom: 1px solid #e0e0e0;
  }
  tr:nth-child(even) td { background: #f8f9fa; }

  hr {
    border: none;
    height: 1px;
    background: linear-gradient(to right, transparent, #ccc, transparent);
    margin: 2em 0;
  }

  img {
    max-width: 100%;
    border-radius: 4px;
    margin: 0.5em 0;
  }

  /* Print optimizations */
  @page {
    size: A4;
    margin: 20mm;
  }

  @media print {
    body { font-size: 10pt; line-height: 1.6; }
    h1 { page-break-before: always; }
    h1:first-child { page-break-before: avoid; }
    h1, h2, h3, h4 { page-break-after: avoid; }
    pre, blockquote, table { page-break-inside: avoid; }
    a { color: inherit; text-decoration: underline; }
  }

  /* Highlight.js theme override — GitHub Dark style */
  .hljs { color: #e0e0e0; background: #1a1a2e; }
  .hljs-keyword, .hljs-selector-tag, .hljs-literal, .hljs-section, .hljs-link { color: #c678dd; }
  .hljs-string, .hljs-title, .hljs-name, .hljs-type, .hljs-attribute, .hljs-symbol, .hljs-bullet, .hljs-addition, .hljs-variable, .hljs-template-tag, .hljs-template-variable { color: #98c379; }
  .hljs-comment, .hljs-quote, .hljs-deletion, .hljs-meta { color: #5c6370; font-style: italic; }
  .hljs-number, .hljs-regexp, .hljs-literal, .hljs-built_in, .hljs-builtin-name { color: #d19a66; }
  .hljs-attr, .hljs-params { color: #e5c07b; }
  .hljs-function .hljs-title, .hljs-class .hljs-title { color: #61afef; }
`;

// ── GitHub theme — familiar GitHub-flavored rendering ──
const githubTheme = `
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
    font-size: 16px;
    line-height: 1.5;
    color: #24292f;
    background: #fff;
    margin: 0;
    padding: 0;
  }
  h1 { font-size: 2em; font-weight: 600; margin: 24px 0 16px; padding-bottom: 0.3em; border-bottom: 1px solid #d0d7de; }
  h2 { font-size: 1.5em; font-weight: 600; margin: 24px 0 16px; padding-bottom: 0.3em; border-bottom: 1px solid #d0d7de; }
  h3 { font-size: 1.25em; font-weight: 600; margin: 24px 0 16px; }
  h4 { font-size: 1em; font-weight: 600; margin: 24px 0 16px; }
  p { margin: 0 0 16px; }
  a { color: #0969da; }
  code { font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace; font-size: 0.85em; background: rgba(175, 184, 193, 0.2); padding: 0.2em 0.4em; border-radius: 6px; }
  pre { background: #f6f8fa; padding: 16px; border-radius: 6px; font-size: 0.85em; overflow-x: auto; }
  pre code { background: transparent; padding: 0; }
  blockquote { margin: 0 0 16px; padding: 0 1em; border-left: 0.25em solid #d0d7de; color: #656d76; }
  table { border-collapse: collapse; width: 100%; margin: 0 0 16px; }
  th, td { padding: 6px 13px; border: 1px solid #d0d7de; }
  th { font-weight: 600; background: #f6f8fa; }
  tr:nth-child(even) { background: #f6f8fa; }
  img { max-width: 100%; }
  hr { border: 0; height: 0.25em; background: #d0d7de; margin: 24px 0; }
  @page { size: A4; margin: 20mm; }
`;

// ── Minimal theme — clean, minimal, maximum readability ──
const minimalTheme = `
  body {
    font-family: 'Georgia', 'Times New Roman', serif;
    font-size: 12pt;
    line-height: 1.8;
    color: #222;
    max-width: 100%;
    margin: 0;
    padding: 0;
  }
  h1 { font-size: 1.8em; margin: 1em 0 0.5em; }
  h2 { font-size: 1.4em; margin: 1em 0 0.5em; }
  h3 { font-size: 1.2em; margin: 0.8em 0 0.4em; }
  p { margin: 0 0 0.7em; }
  code { font-family: 'Courier New', monospace; font-size: 0.9em; background: #f5f5f5; padding: 0.1em 0.3em; }
  pre { background: #f5f5f5; padding: 1em; font-size: 0.85em; border: 1px solid #ddd; }
  pre code { background: transparent; padding: 0; }
  blockquote { margin: 0.5em 0; padding: 0.5em 1em; border-left: 3px solid #999; color: #555; font-style: italic; }
  table { border-collapse: collapse; width: 100%; margin: 1em 0; }
  th, td { padding: 0.4em 0.8em; border: 1px solid #ccc; }
  th { background: #eee; }
  img { max-width: 100%; }
  a { color: #333; }
  @page { size: A4; margin: 25mm; }
`;

// ── Dark theme — dark background, light text ──
const darkTheme = `
  body {
    font-family: 'Inter', -apple-system, sans-serif;
    font-size: 11pt;
    line-height: 1.7;
    color: #e0e0e0;
    background: #1a1a2e;
    margin: 0;
    padding: 0;
  }
  h1 { color: #e94560; border-bottom: 2px solid #e94560; padding-bottom: 0.3em; }
  h2 { color: #c678dd; border-bottom: 1px solid #333; padding-bottom: 0.2em; }
  h3 { color: #61afef; }
  h4 { color: #98c379; }
  a { color: #61afef; }
  code { background: #2d2d44; color: #e94560; padding: 0.15em 0.4em; border-radius: 3px; }
  pre { background: #0d0d1a; border: 1px solid #333; }
  pre code { background: transparent; }
  blockquote { background: #16213e; border-left: 4px solid #e94560; color: #aaa; border-radius: 0 4px 4px 0; }
  th { background: #e94560; color: #fff; }
  td { border-bottom: 1px solid #333; }
  tr:nth-child(even) td { background: #16213e; }
  hr { background: linear-gradient(to right, transparent, #444, transparent); }
  @page { size: A4; margin: 20mm; background: #1a1a2e; }
`;

/** @type {Record<string, string>} */
const themes = {
  default: defaultTheme,
  github: githubTheme,
  minimal: minimalTheme,
  dark: darkTheme,
};

/**
 * Get CSS for a built-in theme.
 * @param {string} name - Theme name
 * @returns {string} CSS string
 */
export function getTheme(name = 'default') {
  if (!themes[name]) {
    console.warn(`Theme "${name}" not found. Falling back to "default".`);
    return themes.default;
  }
  return themes[name];
}

/**
 * List all available theme names.
 * @returns {string[]}
 */
export function listThemes() {
  return Object.keys(themes);
}
