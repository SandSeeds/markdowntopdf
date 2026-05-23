# 📄 md-to-pdf-lib

> Convert Markdown files to beautiful PDFs with a simple JavaScript API.

[![npm version](https://img.shields.io/npm/v/md-to-pdf-lib.svg)](https://www.npmjs.com/package/md-to-pdf-lib)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Features

- 🚀 **Simple API** — One function call: `markdownToPdf()`
- 🎨 **4 Built-in Themes** — `default`, `github`, `minimal`, `dark`
- 🖍️ **Syntax Highlighting** — Automatic code highlighting via highlight.js
- 📐 **Full Page Control** — Custom margins, format (A4/Letter/Legal), landscape, scale
- 🎯 **GFM Support** — Tables, task lists, strikethrough, footnotes
- 🖨️ **Print-Optimized** — Smart page breaks, print-friendly CSS

## Install

```bash
npm install md-to-pdf-lib
```

> **Note:** This library uses Puppeteer under the hood, which downloads a Chromium binary (~300MB) on first install. Set `PUPPETEER_SKIP_DOWNLOAD=true` if you want to use an existing Chrome installation with `puppeteer-core` instead.

## Quick Start

```js
import { markdownToPdf } from 'md-to-pdf-lib';

// Convert a Markdown file
await markdownToPdf({
  path: './README.md',
  output: './README.pdf',
});
```

## API

### `markdownToPdf(options)`

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `path` | `string` | — | Path to a Markdown file (use this OR `content`) |
| `content` | `string` | — | Markdown string directly |
| `output` | `string` | `'./output.pdf'` | Output PDF file path |
| `theme` | `string` | `'default'` | Built-in theme: `default`, `github`, `minimal`, `dark` |
| `css` | `string` | — | Custom CSS to inject (overrides theme) |
| `format` | `string` | `'A4'` | Page format: `A4`, `Letter`, `Legal`, `Tabloid`, etc. |
| `margin` | `object` | `{ top: 20, right: 20, bottom: 20, left: 20 }` | Page margins in mm |
| `landscape` | `boolean` | `false` | Landscape orientation |
| `scale` | `number` | `1` | Page scale factor (e.g., `0.8` for smaller content) |
| `printBackground` | `boolean` | `true` | Print background graphics |

**Returns:** `Promise<{ output: string, pageCount: number }>`

## Examples

### Convert a file

```js
import { markdownToPdf } from 'md-to-pdf-lib';

const result = await markdownToPdf({
  path: './docs/report.md',
  output: './report.pdf',
});

console.log(`PDF saved to: ${result.output}`);
```

### Convert a string

```js
const result = await markdownToPdf({
  content: '# Hello World\n\nThis is **bold** and *italic*.',
  output: './hello.pdf',
});
```

### Use a different theme

```js
await markdownToPdf({
  path: './README.md',
  output: './github-style.pdf',
  theme: 'github', // GitHub-flavored rendering
});
```

Available themes:
- `default` — Clean, modern with red accents
- `github` — GitHub-flavored, familiar look
- `minimal` — Serif font, maximum readability
- `dark` — Dark background, light text

### Custom CSS

```js
await markdownToPdf({
  path: './README.md',
  output: './custom.pdf',
  css: `
    body { font-family: 'Courier New', monospace; color: #333; }
    h1 { color: #007acc; border-bottom: 3px solid #007acc; }
    pre { background: #002b36; color: #839496; }
  `,
});
```

### Custom page format

```js
await markdownToPdf({
  path: './README.md',
  output: './landscape.pdf',
  format: 'Letter',
  landscape: true,
  margin: { top: 15, right: 15, bottom: 15, left: 15 },
});
```

### List available themes

```js
import { listThemes } from 'md-to-pdf-lib';

console.log(listThemes()); // ['default', 'github', 'minimal', 'dark']
```

## How It Works

```
Markdown ──[marked]──▶ HTML ──[highlight.js]──▶ Styled HTML ──[Puppeteer]──▶ PDF
```

1. **Markdown → HTML** — Uses [marked](https://github.com/markedjs/marked) with GFM support
2. **Syntax Highlighting** — [highlight.js](https://highlightjs.org/) auto-detects and highlights code blocks
3. **Theming** — Applies built-in or custom CSS
4. **HTML → PDF** — [Puppeteer](https://pptr.dev/) renders to a print-quality PDF

## Requirements

- **Node.js** ≥ 18.0.0
- Chromium (auto-downloaded by Puppeteer, or use your own with `puppeteer-core`)

## License

MIT
