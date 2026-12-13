/* Real-browser responsive overflow audit. Run: npm run test:responsive */
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

// file:// makes this audit independent of Apache/XAMPP routing and exercises the real static bundle.
const baseURL = process.env.BASE_URL || pathToFileURL(`${path.resolve('.')}${path.sep}`).href;
const round = process.env.AUDIT_ROUND || 'round-1';
const allPages = ['index.html', 'services.html', 'blogs.html', 'gallery.html', 'faq.html', 'insurance.html', 'myths-facts.html', 'academic.html', 'testimonials.html', 'contact.html', 'privacy-policy.html', 'terms-and-conditions.html'];
const pages = process.env.AUDIT_ROUTE ? allPages.filter(route => process.env.AUDIT_ROUTE === '__home__' ? route === 'index.html' : route === process.env.AUDIT_ROUTE) : allPages;
const allViewports = [
  { name: '320', width: 320, height: 720 }, { name: '360', width: 360, height: 800 }, { name: '375', width: 375, height: 812 },
  { name: '390', width: 390, height: 844 }, { name: '414', width: 414, height: 896 }, { name: '480', width: 480, height: 900 },
  { name: '600', width: 600, height: 900 }, { name: '768-portrait', width: 768, height: 1024 }, { name: '820-portrait', width: 820, height: 1180 },
  { name: '1024-landscape', width: 1024, height: 768 }, { name: '1280', width: 1280, height: 900 }, { name: '1440', width: 1440, height: 1000 },
  { name: '1920', width: 1920, height: 1080 }, { name: '667x375-landscape', width: 667, height: 375 }, { name: '844x390-landscape', width: 844, height: 390 },
  { name: 'tablet-1024x768', width: 1024, height: 768 }
];
const viewports = process.env.AUDIT_VIEWPORT ? allViewports.filter(viewport => viewport.name === process.env.AUDIT_VIEWPORT) : allViewports;
const outDir = path.resolve('responsive-screenshots', round);
fs.mkdirSync(outDir, { recursive: true });

function safeName(page) { return (page || 'home').replace(/\.html$/, '').replace(/[^a-z0-9]+/gi, '-'); }
async function inspect(page) {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const visible = el => { const s = getComputedStyle(el), r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && s.opacity !== '0' && r.width > 0 && r.height > 0; };
    const selector = el => {
      if (el.id) return `#${CSS.escape(el.id)}`;
      const classes = [...el.classList].slice(0, 2).map(x => `.${CSS.escape(x)}`).join('');
      return `${el.tagName.toLowerCase()}${classes}${el.parentElement?.id ? ` within #${CSS.escape(el.parentElement.id)}` : ''}`;
    };
    const offenders = [...document.querySelectorAll('*')].filter(visible).map(el => {
      const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
      let ancestor = el.parentElement, isClipped = false;
      while (ancestor) { const cs = getComputedStyle(ancestor); if (cs.overflowX === 'hidden' || cs.overflowX === 'clip') { isClipped = true; break; } ancestor = ancestor.parentElement; }
      return { selector: selector(el), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), section: el.closest('section, main, header, footer')?.id || el.closest('section, main, header, footer')?.className || 'document', fixed: s.position === 'fixed', menu: el.closest('.nav')?.classList.contains('open') === false, clipped: isClipped };
    }).filter(item => (item.right > vw + 1 || item.left < -1) && !item.menu && !item.clipped);
    return { viewport: vw, scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, rootOverflow: document.documentElement.scrollWidth > vw, offenders };
  });
}

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const report = { round, baseURL, generatedAt: new Date().toISOString(), checks: [], errors: [] };
  for (const route of pages) {
    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: 1, isMobile: viewport.width <= 480, hasTouch: viewport.width <= 480 });
      const page = await context.newPage();
      try {
        await page.goto(new URL(route, baseURL).href, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForTimeout(route === 'index.html' ? 120 : 40); // capture entrance-animation state
        const midAnimation = await inspect(page);
        await page.waitForTimeout(route === 'index.html' ? 1000 : 80);
        const settled = await inspect(page);
        let mobileMenu = null;
        if (viewport.width <= 600 && await page.locator('.menu-toggle').count()) {
          await page.locator('.menu-toggle').click();
          await page.waitForTimeout(600);
          mobileMenu = await page.evaluate(() => { const nav = document.querySelector('.nav'); const r = nav.getBoundingClientRect(); return { open: nav.classList.contains('open'), bodyLocked: document.body.classList.contains('nav-open'), fits: r.width <= innerWidth + 2 && document.documentElement.scrollWidth <= innerWidth }; });
          await page.locator('.menu-toggle').click();
        }
        const imageFailures = await page.evaluate(() => [...document.images].filter(img => !img.complete || !img.naturalWidth).map(img => img.getAttribute('src')));
        const filename = `${safeName(route)}-${viewport.name}.png`;
        await page.screenshot({ path: path.join(outDir, filename), fullPage: false });
        const failures = [midAnimation, settled].filter(x => x.rootOverflow || x.offenders.length).length;
        if (mobileMenu && (!mobileMenu.open || !mobileMenu.bodyLocked || !mobileMenu.fits)) report.errors.push({ route, viewport, type: 'mobile-menu', mobileMenu });
        if (imageFailures.length) report.errors.push({ route, viewport, type: 'images', imageFailures });
        if (failures) report.errors.push({ route, viewport, type: 'overflow', midAnimation, settled });
        report.checks.push({ route, viewport, midAnimation, settled, mobileMenu, imageFailures, screenshot: filename });
      } catch (error) {
        report.errors.push({ route, viewport, type: 'exception', message: error.message });
      } finally { await context.close(); }
    }
  }
  await browser.close();
  const suffix = process.env.AUDIT_ROUTE ? `-${safeName(process.env.AUDIT_ROUTE === '__home__' ? 'home' : process.env.AUDIT_ROUTE)}` : '';
  fs.writeFileSync(path.resolve('responsive-screenshots', `${round}-report${suffix}.json`), JSON.stringify(report, null, 2));
  console.log(`Responsive audit ${round}: ${report.checks.length} checks, ${report.errors.length} failures`);
  if (report.errors.length) process.exitCode = 1;
})();
