/**
 * md-to-pdf-lib — Convert Markdown to PDF
 *
 * @example
 *   import { markdownToPdf } from 'md-to-pdf-lib';
 *   await markdownToPdf({ path: './README.md', output: './README.pdf' });
 */

import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { convertMarkdown } from './converter.js';
import { renderPdf } from './renderer.js';
export { listThemes } from './themes.js';

/**
 * Convert a Markdown file or string to a PDF.
 *
 * @param {Object}        options
 * @param {string}        [options.path]      - Path to a Markdown file
 * @param {string}        [options.content]   - Markdown string (used when `path` is omitted)
 * @param {string}        [options.output]    - Output PDF path (default: `./output.pdf`)
 * @param {string}        [options.css]       - Custom CSS string to inject
 * @param {string}        [options.format]    - Page format: 'A4' (default), 'Letter', 'Legal', etc.
 * @param {Object}        [options.margin]    - Page margins in mm
 * @param {number}        [options.margin.top]     - Top margin (default: 20)
 * @param {number}        [options.margin.right]   - Right margin (default: 20)
 * @param {number}        [options.margin.bottom]  - Bottom margin (default: 20)
 * @param {number}        [options.margin.left]    - Left margin (default: 20)
 * @param {boolean}       [options.landscape] - Landscape orientation (default: false)
 * @param {string}        [options.theme]     - Built-in theme: 'default' | 'github' | 'minimal' | 'dark'
 * @param {boolean}       [options.printBackground] - Print background graphics (default: true)
 * @param {number}        [options.scale]     - Page scale factor (default: 1)
 * @returns {Promise<{output: string, pageCount: number}>}
 */
export async function markdownToPdf(options = {}) {
  const {
    path,
    content,
    output = './output.pdf',
    css,
    format = 'A4',
    margin = { top: 20, right: 20, bottom: 20, left: 20 },
    landscape = false,
    theme = 'default',
    printBackground = true,
    scale = 1,
  } = options;

  // Resolve input
  let markdown;
  if (path) {
    markdown = await readFile(resolve(path), 'utf-8');
  } else if (content) {
    markdown = content;
  } else {
    throw new Error('Either `path` or `content` must be provided.');
  }

  // Convert Markdown → HTML
  const html = convertMarkdown(markdown, { css, theme });

  // Render HTML → PDF
  const result = await renderPdf(html, {
    output: resolve(output),
    format,
    margin,
    landscape,
    printBackground,
    scale,
  });

  return result;
}
