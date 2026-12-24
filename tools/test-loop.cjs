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
        window.__buffers = [];
        const orig = AudioContext.prototype.createBufferSource;
        AudioContext.prototype.createBufferSource = function () {
          const n = orig.call(this);
          window.__buffers.push(n);
          return n;
        };
      });
      await page.goto(pathToFileURL(path.resolve(__dirname, '../waveform-loop/index.html')).href);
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
      assert.equal(await page.locator('#duration').textContent(), '2000 ms LOOP');
      assert.equal(await page.evaluate(() => window.__buffers.length), 0);
      await page.locator('#start').focus();
      await page.keyboard.press('Home');
      await page.locator('#end').focus();
      await page.keyboard.press('End');
      assert.equal(await page.locator('#duration').textContent(), '4000 ms LOOP');
      await page.getByRole('button', { name: 'Restore region' }).click();
      await page.getByRole('button', { name: 'Play loop' }).click();
      await page.waitForFunction(() => window.__buffers.length === 1);
      const b = await page.evaluate(() => {
        const s = window.__buffers[0];
        return {
          start: s.loopStart,
          end: s.loopEnd,
          loop: s.loop,
          seconds: s.buffer.duration,
          length: s.buffer.length,
          rate: s.buffer.sampleRate
        };
      });
      assert.deepEqual(b, {
        start: 0.5,
        end: 2.5,
        loop: true,
        seconds: 4,
        length: 88200,
        rate: 22050
      });
      await page.waitForFunction(
        () => document.querySelector('#playhead').getAttribute('opacity') === '1'
      );
      assert.equal(await page.locator('#start').isDisabled(), true);
      await page.getByRole('button', { name: 'Stop sound' }).click();
      assert.equal(await page.locator('#state').textContent(), 'OFF');
      assert.equal(await page.locator('#playhead').getAttribute('opacity'), '0');
      await page.locator('#start').focus();
      await page.keyboard.press('End');
      assert.equal(await page.locator('#duration').textContent(), '100 ms LOOP');
      await page.getByRole('button', { name: 'Restore region' }).click();
      assert.equal(await page.locator('#duration').textContent(), '2000 ms LOOP');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/hibiki-loop-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Tape Loop pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
