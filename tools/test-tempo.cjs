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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../tempo-tap/index.html')).href);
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
      assert.equal(await page.locator('#sound').isChecked(), false);
      const tap = page.getByRole('button', { name: 'Tap your tempo' });
      await tap.focus();
      await page.keyboard.press('Space');
      await page.waitForTimeout(500);
      await page.keyboard.press('Space');
      const v = Number(await page.locator('#bpm').textContent());
      assert.ok(v >= 95 && v <= 140, v);
      assert.match(await page.locator('#tap-status').textContent(), /1 interval/);
      const slider = page.getByRole('slider');
      await slider.focus();
      await page.keyboard.press('End');
      assert.equal(await page.locator('#bpm').textContent(), '240');
      await page.getByRole('button', { name: 'Start metronome' }).click();
      await page.waitForFunction(() => Number(document.querySelector('#beat').textContent) >= 2);
      assert.equal(await slider.isDisabled(), true);
      await page.getByRole('button', { name: 'Stop', exact: true }).click();
      assert.equal(await page.locator('#beat').textContent(), '—');
      assert.equal(await slider.isDisabled(), false);
      await page.locator('#sound').check();
      await page.getByRole('button', { name: 'Start metronome' }).click();
      await page.waitForTimeout(350);
      await page.getByRole('button', { name: 'Stop', exact: true }).click();
      await page.getByRole('button', { name: 'Reset' }).click();
      assert.equal(await page.locator('#bpm').textContent(), '120');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/hibiki-tempo-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Pulse Mark pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
