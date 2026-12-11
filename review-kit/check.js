// Usage: node review-kit/check.js courses/<slug>/index.html [--shots dir]
// Opens every chapter, counts KaTeX errors and unrendered "$", and reports per chapter.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const file = path.resolve(process.argv[2]);
  const shotDir = process.argv[3] === '--shots' ? process.argv[4] : null;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto('file://' + file);
  await page.waitForFunction(() => document.querySelector('.katex'), null, { timeout: 20000 });
  const ids = await page.$$eval('.chapter', a => a.map(x => x.id));
  let bad = 0;
  for (const id of ids) {
    await page.evaluate(i => { location.hash = i; }, id);
    await page.waitForTimeout(100);
    const r = await page.$eval('#' + id, el => ({
      title: el.querySelector('h2').textContent,
      katex: el.querySelectorAll('.katex').length,
      errors: [...el.querySelectorAll('.katex-error')].map(e => e.getAttribute('title') || e.textContent).slice(0, 5),
      stray: (() => { const c = el.cloneNode(true); c.querySelectorAll('.katex').forEach(k => k.remove()); return (c.textContent.match(/\$/g) || []).length; })(),  // includes hidden answers
      items: el.querySelectorAll('.item').length,
      quiz: el.querySelectorAll('.q').length,
    }));
    bad += r.errors.length + r.stray;
    console.log(`${id}\t${r.title}\titems=${r.items} quiz=${r.quiz} katex=${r.katex} errors=${r.errors.length} stray$=${r.stray}` + (r.errors.length ? '\n   ' + r.errors.join('\n   ') : ''));
    if (shotDir) await page.screenshot({ path: path.join(shotDir, id + '.png'), fullPage: true });
  }
  if (errs.length) console.log('page errors:', errs);
  await browser.close();
  process.exit(bad || errs.length ? 1 : 0);
})();
