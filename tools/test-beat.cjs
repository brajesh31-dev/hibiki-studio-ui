const assert = require('node:assert/strict'),
  path = require('node:path'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference'
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(pathToFileURL(path.resolve(__dirname, '../beat-sequencer/index.html')).href);
      assert.equal(
        await page.locator('img').evaluate(async (i) => {
          await i.decode();
          return i.naturalWidth > 0;
        }),
        true
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true
      );
      assert.equal(await page.locator('.pad').count(), 48);
      assert.equal(await page.locator('.pad[aria-pressed=true]').count(), 12);
      assert.equal(await page.locator('#sound').isChecked(), false);
      const b = page.getByRole('button', { name: 'Kick step 2', exact: true });
      await b.focus();
      await page.keyboard.press('Space');
      assert.equal(await b.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('.pad[aria-pressed=true]').count(), 13);
      await page.locator('#tempo').focus();
      await page.keyboard.press('End');
      assert.equal(await page.locator('#bpm-label').textContent(), '160 BPM');
      await page.getByRole('button', { name: 'Play pattern' }).click();
      await page.waitForFunction(
        () => document.querySelector('#step-label').textContent !== 'STEP 1 / 16'
      );
      assert.equal(await page.locator('.pad[data-current=true]').count(), 3);
      assert.equal(await page.locator('#tempo').isDisabled(), true);
      await page.getByRole('button', { name: 'Stop', exact: true }).click();
      assert.equal(await page.locator('.pad[data-current=true]').count(), 0);
      assert.equal(await page.locator('#step-label').textContent(), 'STOPPED');
      await page.locator('#sound').check();
      await page.getByRole('button', { name: 'Play pattern' }).click();
      await page.waitForTimeout(250);
      await page.getByRole('button', { name: 'Stop', exact: true }).click();
      await page.getByRole('button', { name: 'Clear pattern' }).click();
      assert.equal(await page.locator('.pad[aria-pressed=true]').count(), 0);
      await page.getByRole('button', { name: 'Restore sample pattern' }).click();
      assert.equal(await page.locator('.pad[aria-pressed=true]').count(), 12);
      assert.equal(await page.locator('#bpm-label').textContent(), '100 BPM');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/hibiki-beat-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Beat Tape pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
