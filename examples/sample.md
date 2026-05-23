# md-to-pdf-lib Sample Document

This is a sample Markdown file to demonstrate **md-to-pdf-lib**'s capabilities.

## Features at a Glance

- 🔤 **Rich text formatting** — **bold**, *italic*, ~~strikethrough~~, `inline code`
- 📊 **Tables**
- 🎨 **Code blocks** with syntax highlighting
- 💬 **Blockquotes**
- 🔗 **Links** to [GitHub](https://github.com)

## Code Example

Here's a JavaScript example:

```js
import { markdownToPdf } from 'md-to-pdf-lib';

const result = await markdownToPdf({
  path: './README.md',
  output: './output.pdf',
  theme: 'default',
});

console.log(`Generated: ${result.output}`);
```

And a Python snippet:

```python
def fibonacci(n):
    """Return the nth Fibonacci number."""
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

print(fibonacci(10))  # 55
```

## Table Example

| Feature | Status | Priority |
|---------|--------|----------|
| Markdown parsing | ✅ Done | High |
| Syntax highlighting | ✅ Done | High |
| Custom themes | ✅ Done | Medium |
| Watermark support | 🚧 Planned | Low |
| TOC generation | 🚧 Planned | Low |

## Blockquote

> "Simplicity is the ultimate sophistication."
> — Leonardo da Vinci

## Nested Lists

1. First item
   1. Sub-item A
   2. Sub-item B
2. Second item
   - Bullet point
   - Another bullet
3. Third item

## Horizontal Rule

---

That's all, folks! 🎉
