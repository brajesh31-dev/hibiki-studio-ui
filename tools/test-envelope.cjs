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
        window.__ramps = [];
        const orig = AudioParam.prototype.linearRampToValueAtTime;
        AudioParam.prototype.linearRampToValueAtTime = function (v, t) {
          window.__ramps.push({ v, t });
          return orig.call(this, v, t);
        };
      });
      await page.goto(pathToFileURL(path.resolve(__dirname, '../envelope-shaper/index.html')).href);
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
      assert.equal(await page.locator('#duration').textContent(), '1060 MS TOTAL');
      assert.equal(await page.evaluate(() => window.__ramps.length), 0);
      const shape = await page.locator('#shape').getAttribute('points');
      await page.getByLabel('Attack (ms)', { exact: true }).focus();
      await page.keyboard.press('End');
      await page.getByLabel('Sustain (%)', { exact: true }).focus();
      await page.keyboard.press('End');
      assert.equal(await page.locator('#duration').textContent(), '1980 MS TOTAL');
      assert.notEqual(await page.locator('#shape').getAttribute('points'), shape);
      await page.getByRole('button', { name: 'Play shaped note' }).click();
      await page.waitForFunction(() => window.__ramps.length === 4);
      const ramps = await page.evaluate(() => window.__ramps);
      assert.deepEqual(
        ramps.map((x) => x.v),
        [0.55, 0.55, 0.55, 0]
      );
      assert.ok(Math.abs(ramps[1].t - ramps[0].t - 0.18) < 0.001);
      assert.ok(Math.abs(ramps[2].t - ramps[1].t - 0.5) < 0.001);
      assert.ok(Math.abs(ramps[3].t - ramps[2].t - 0.3) < 0.001);
      assert.equal(await page.locator('#state').textContent(), 'PLAYING');
      await page.getByRole('button', { name: 'Stop sound' }).click();
      assert.equal(await page.locator('#state').textContent(), 'OFF');
      await page.getByRole('button', { name: 'Restore envelope' }).click();
      assert.equal(await page.locator('#shape').getAttribute('points'), shape);
      assert.equal(await page.locator('#duration').textContent(), '1060 MS TOTAL');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/hibiki-envelope-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Tone Envelope pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
