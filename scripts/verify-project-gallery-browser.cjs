const {serve, root, chromium, executablePath} = require('./verify-portfolio.cjs');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const output = process.env.PORTFOLIO_QA_OUTPUT || path.join(root, 'shots', 'project-media');
const projects = JSON.parse(fs.readFileSync(path.join(root, 'docs/portfolio_md/project-media-manifest.json'), 'utf8')).projects;
(async () => {
  fs.mkdirSync(output, {recursive:true});
  const server = await serve();
  let browser;
  try {
    browser = await chromium.launch({...(executablePath ? {executablePath} : {}), headless:true});
    const context = await browser.newContext({viewport:{width:1440,height:1000}, reducedMotion:'reduce'});
    await context.route(/https?:\/\/(?!127\.0\.0\.1)/, route => route.abort());
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const origin = 'http://127.0.0.1:' + server.address().port;
    const checks = [];
    for (const width of [1440,768,390,320]) for (const theme of ['light','dark']) {
      await page.setViewportSize({width,height:1000});
      for (const file of ['index.html', ...projects.map(p => p.route)]) {
        await page.goto(origin + '/' + file);
        await page.evaluate(theme => window.portfolioTheme.setTheme(theme), theme);
        // Include lazy images outside the viewport in the broken-image check.
        const images = await page.evaluate(async () => {
          const images = [...document.images];
          for (const image of images) image.loading = 'eager';
          await Promise.all(images.map(image => image.decode().catch(() => {})));
          return images.filter(image => !image.naturalWidth || !image.alt.trim()).map(image => image.getAttribute('src'));
        });
        assert.deepEqual(images, [], file + ': all images decode and have alt text');
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), file + ': fits ' + width);
        checks.push({file,width,theme,images:await page.locator('img').count()});
        if ((width === 1440 || width === 390) && theme === 'light') {
          const target = file === 'index.html' ? page.locator('#featured-projects') : page.locator('.steam-showcase-card');
          await target.screenshot({path:path.join(output, path.basename(file,'.html') + '-' + width + '.png')});
        }
      }
    }
    // Each thumbnail must select the matching image, caption and counter; arrows wrap.
    for (const {route,gallery} of projects) {
      await page.goto(origin + '/' + route);
      if (!gallery.length) {
        assert.equal(await page.locator('.steam-stage-empty').count(), 1, route + ': honest empty gallery');
        assert.equal(await page.locator('[data-steam-next]').count(), 0, route + ': no inactive gallery buttons');
        continue;
      }
      const thumbs = page.locator('.steam-thumb');
      for (let i = 0; i < gallery.length; i++) {
        await thumbs.nth(i).click();
        assert.equal(await page.locator('.steam-stage img').getAttribute('src'), '../' + gallery[i].src);
        assert.equal(await page.locator('.steam-stage img').getAttribute('alt'), gallery[i].alt);
        assert.equal(await page.locator('.steam-counter').textContent(), `${i+1} / ${gallery.length}`);
        assert.equal(await page.locator('.steam-thumb[aria-pressed="true"]').count(), 1);
        assert.equal(await page.locator('.steam-caption-text').textContent(), gallery[i].caption.replace(/&amp;/g,'&').replace(/&quot;/g,'"'));
      }
      await page.locator('[data-steam-next]').click();
      assert.equal(await page.locator('.steam-counter').textContent(), `1 / ${gallery.length}`);
      await page.locator('[data-steam-prev]').click();
      assert.equal(await page.locator('.steam-counter').textContent(), `${gallery.length} / ${gallery.length}`);
    }
    await page.goto(origin + '/index.html');
    const galleries = page.locator('.project-gallery');
    for (let i = 0; i < 4; i++) {
      const gallery = galleries.nth(i);
      const count = projects[i].gallery.length;
      assert.equal(await gallery.getAttribute('data-gallery-count'), String(count));
      if (count > 1) {
        await gallery.locator('[data-gallery-next]').click();
        assert.equal(await gallery.locator('.gallery-status').textContent(), `2 / ${count}`);
        await gallery.locator('.gallery-viewport').focus();
        await page.keyboard.press('End');
        assert.equal(await gallery.locator('.gallery-status').textContent(), `${count} / ${count}`);
        await page.keyboard.press('Home');
        assert.equal(await gallery.locator('.gallery-status').textContent(), `1 / ${count}`);
      } else assert(await gallery.locator('[data-gallery-next]').isDisabled());
    }
    await page.setViewportSize({width:1440,height:1000});
    await page.evaluate(() => window.portfolioTheme.setTheme('dark'));
    await page.locator('#other-projects').screenshot({path:path.join(output,'home-subprojects-dark.png')});
    assert.deepEqual(errors, []);
    const report = {date:'2026-12-09',pageChecks:checks.length,viewports:[1440,768,390,320],themes:['light','dark'],checks,errors,detailGalleryNavigation:true,homeGalleryKeyboard:true,brokenImages:0};
    fs.writeFileSync(path.join(root,'docs/portfolio_md/project-media-browser-results.json'), JSON.stringify(report,null,2) + '\n');
    console.log('PASS: ' + checks.length + ' page/viewport/theme checks; images decode; all 11 populated detail galleries and 3 home galleries navigate.');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(e => {console.error(e);process.exitCode=1;});
