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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../chord-keyboard/index.html')).href);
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
      assert.equal(await page.locator('.key').count(), 12);
      assert.deepEqual(await page.locator('#notes small').allTextContents(), [
        'MIDI 60',
        'MIDI 64',
        'MIDI 67'
      ]);
      assert.equal(await page.evaluate(() => window.__osc.length), 0);
      await page.getByRole('button', { name: 'Select root D♯', exact: true }).focus();
      await page.keyboard.press('Enter');
      await page.locator('#quality').selectOption('minor');
      await page.locator('#inversion').selectOption('2');
      assert.deepEqual(await page.locator('#notes small').allTextContents(), [
        'MIDI 70',
        'MIDI 75',
        'MIDI 78'
      ]);
      assert.equal(await page.locator('.key[data-note=true]').count(), 3);
      await page.getByRole('button', { name: 'Play chord' }).click();
      assert.equal(await page.evaluate(() => window.__osc.length), 3);
      const freqs = await page.evaluate(() => window.__osc.map((o) => o.frequency.value));
      [70, 75, 78].forEach((n, i) =>
        assert.ok(Math.abs(freqs[i] - 440 * Math.pow(2, (n - 69) / 12)) < 0.01)
      );
      await page.getByRole('button', { name: 'Stop sound' }).click();
      assert.equal(await page.locator('#state').textContent(), 'OFF');
      await page.getByRole('button', { name: 'Restore chord' }).click();
      assert.deepEqual(await page.locator('#notes small').allTextContents(), [
        'MIDI 60',
        'MIDI 64',
        'MIDI 67'
      ]);
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/hibiki-chords-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Chord Room pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
