import { Marked } from 'marked';
import { markedHighlight } from 'marked-highlight';
import hljs from 'highlight.js';
import { getTheme } from './themes.js';

/**
 * Convert Markdown string to a styled HTML document.
 *
 * @param {string} markdown  - Raw Markdown content
 * @param {Object} options
 * @param {string} [options.css]    - Custom CSS override
 * @param {string} [options.theme]  - Built-in theme name
 * @returns {string} Full HTML document string
 */
export function convertMarkdown(markdown, options = {}) {
  const { css, theme = 'default' } = options;

  const marked = new Marked(
    markedHighlight({
      emptyLangClass: 'hljs',
      langPrefix: 'hljs language-',
      highlight(code, lang) {
        const language = hljs.getLanguage(lang) ? lang : 'plaintext';
        return hljs.highlight(code, { language }).value;
      },
    })
  );

  marked.setOptions({
    gfm: true,          // GitHub Flavored Markdown
    breaks: true,       // Line breaks as <br>
  });

  const bodyContent = marked.parse(markdown);
  const themeCss = getTheme(theme);
  const customCss = css || '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    ${themeCss}
    ${customCss}
  </style>
</head>
<body>
  <div class="markdown-body">
    ${bodyContent}
  </div>
</body>
</html>`;
}
