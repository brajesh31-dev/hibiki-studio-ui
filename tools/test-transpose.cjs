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
      await page.addInitScript(() => {
        window.__osc = [];
        const orig = AudioContext.prototype.createOscillator;
        AudioContext.prototype.createOscillator = function () {
          const n = orig.call(this);
          window.__osc.push(n);
          return n;
        };
      });
      await page.goto(
        pathToFileURL(path.resolve(__dirname, '../melody-transpose/index.html')).href
      );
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
      assert.equal(await page.locator('#source select').count(), 8);
      assert.equal(await page.locator('#shifted small').first().textContent(), 'MIDI 60');
      assert.equal(await page.evaluate(() => window.__osc.length), 0);
      await page.getByLabel('Source note 1').selectOption('69');
      await page.locator('#shift').focus();
      await page.keyboard.press('End');
      assert.equal(await page.locator('#shifted small').first().textContent(), 'MIDI 81');
      await page.getByRole('button', { name: 'Play shifted' }).click();
      await page.waitForFunction(() => window.__osc.length === 8);
      const freq = await page.evaluate(() => window.__osc[0].frequency.value);
      assert.ok(Math.abs(freq - 880) < 0.01);
      await page.getByRole('button', { name: 'Stop sound' }).click();
      assert.equal(await page.locator('#state').textContent(), 'OFF');
      await page.locator('#shift').focus();
      await page.keyboard.press('Home');
      assert.equal(await page.locator('#shifted small').first().textContent(), 'MIDI 57');
      await page.getByRole('button', { name: 'Restore phrase' }).click();
      assert.equal(await page.getByLabel('Source note 1').inputValue(), '60');
      assert.equal(await page.locator('#shifted small').first().textContent(), 'MIDI 60');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/hibiki-transpose-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Key Shift pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
