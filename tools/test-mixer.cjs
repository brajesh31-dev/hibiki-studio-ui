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
        window.__audio = { gains: [], pans: [], osc: [], stops: 0 };
        for (const [method, list] of [
          ['createGain', 'gains'],
          ['createStereoPanner', 'pans'],
          ['createOscillator', 'osc']
        ]) {
          const orig = AudioContext.prototype[method];
          AudioContext.prototype[method] = function () {
            const n = orig.call(this);
            window.__audio[list].push(n);
            if (list === 'osc') {
              const stop = n.stop.bind(n);
              n.stop = (...a) => {
                window.__audio.stops++;
                return stop(...a);
              };
            }
            return n;
          };
        }
      });
      await page.goto(pathToFileURL(path.resolve(__dirname, '../synth-mixer/index.html')).href);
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
      assert.equal(await page.evaluate(() => window.__audio.osc.length), 0);
      await page.getByRole('button', { name: 'Play synth mix' }).click();
      assert.equal(await page.locator('#state').textContent(), 'PLAYING');
      assert.equal(await page.evaluate(() => window.__audio.osc.length), 4);
      assert.equal(await page.evaluate(() => window.__audio.pans.length), 4);
      const gain = page.getByLabel('Bass gain');
      await gain.focus();
      await page.keyboard.press('End');
      assert.equal(await gain.inputValue(), '100');
      await page.waitForTimeout(150);
      assert.ok(
        Math.abs((await page.evaluate(() => window.__audio.gains[1].gain.value)) - 0.2) < 0.015
      );
      await page.getByLabel('Bass pan').focus();
      await page.keyboard.press('Home');
      await page.waitForTimeout(150);
      assert.ok(Math.abs((await page.evaluate(() => window.__audio.pans[0].pan.value)) + 1) < 0.05);
      await page.getByRole('button', { name: 'Mute Bass' }).click();
      await page.waitForTimeout(150);
      assert.ok((await page.evaluate(() => window.__audio.gains[1].gain.value)) < 0.015);
      await page.getByRole('button', { name: 'Stop sound' }).click();
      assert.equal(await page.evaluate(() => window.__audio.stops), 4);
      assert.equal(await page.evaluate(() => window.__audio.gains[0].gain.value), 0);
      await page.getByRole('button', { name: 'Restore mix' }).click();
      assert.equal(await gain.inputValue(), '45');
      assert.equal(await page.locator('#state').textContent(), 'OFF');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/hibiki-mixer-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Four Tracks pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
