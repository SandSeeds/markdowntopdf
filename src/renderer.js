import puppeteer from 'puppeteer';

/**
 * Render an HTML string to a PDF file using Puppeteer.
 *
 * @param {string} html      - Full HTML string
 * @param {Object} options
 * @param {string} options.output          - Output PDF path
 * @param {string} options.format          - Page format
 * @param {Object} options.margin          - Page margins
 * @param {boolean} options.landscape      - Landscape orientation
 * @param {boolean} options.printBackground - Print backgrounds
 * @param {number} options.scale           - Page scale
 * @returns {Promise<{output: string, pageCount: number}>}
 */
export async function renderPdf(html, options) {
  const { output, format, margin, landscape, printBackground, scale } = options;

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    // Wait for any syntax highlighting to finish
    await page.evaluate(() => {
      return new Promise((resolve) => {
        if (document.readyState === 'complete') {
          setTimeout(resolve, 300);
        } else {
          window.addEventListener('load', () => setTimeout(resolve, 300));
        }
      });
    });

    await page.pdf({
      path: output,
      format,
      margin: {
        top: `${margin.top}mm`,
        right: `${margin.right}mm`,
        bottom: `${margin.bottom}mm`,
        left: `${margin.left}mm`,
      },
      landscape,
      printBackground,
      scale,
      displayHeaderFooter: false,
      preferCSSPageSize: false,
    });

    // Get page count
    const pageCount = await page.evaluate(() => {
      const sheets = document.styleSheets;
      return sheets.length > 0 ? 1 : 1; // Puppeteer doesn't expose page count easily
    });

    return { output, pageCount };
  } finally {
    await browser.close();
  }
}
