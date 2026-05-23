import { markdownToPdf, listThemes } from '../src/index.js';

// ── Example 1: Convert a file ──
await markdownToPdf({
  path: './examples/sample.md',
  output: './examples/sample-default.pdf',
  theme: 'default',
});
console.log('✅ sample-default.pdf created');

// ── Example 2: Convert a string ──
await markdownToPdf({
  content: '# Hello from md-to-pdf-lib\n\nThis PDF was generated from a **string**!',
  output: './examples/hello.pdf',
});
console.log('✅ hello.pdf created');

// ── Example 3: GitHub theme ──
await markdownToPdf({
  path: './examples/sample.md',
  output: './examples/sample-github.pdf',
  theme: 'github',
});
console.log('✅ sample-github.pdf created');

// ── Example 4: Dark theme ──
await markdownToPdf({
  path: './examples/sample.md',
  output: './examples/sample-dark.pdf',
  theme: 'dark',
});
console.log('✅ sample-dark.pdf created');

// ── List all themes ──
console.log('Available themes:', listThemes());
