const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs/promises'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
function parseMidi(b) {
  assert.equal(b.subarray(0, 4).toString(), 'MThd');
  assert.equal(b.readUInt32BE(4), 6);
  assert.equal(b.readUInt16BE(8), 0);
  assert.equal(b.readUInt16BE(10), 1);
  assert.equal(b.readUInt16BE(12), 480);
  assert.equal(b.subarray(14, 18).toString(), 'MTrk');
  assert.equal(b.readUInt32BE(18), b.length - 22);
  let p = 22,
    t = 0,
    tempo = null,
    done = null,
    events = [];
  function vlq() {
    let x = 0,
      n;
    do {
      n = b[p++];
      x = (x << 7) | (n & 127);
    } while (n & 128);
    return x;
  }
  while (p < b.length) {
    t += vlq();
    const status = b[p++];
    if (status === 255) {
      const kind = b[p++],
        len = vlq();
      if (kind === 81) {
        assert.equal(len, 3);
        tempo = b[p] * 65536 + b[p + 1] * 256 + b[p + 2];
      }
      if (kind === 47) {
        assert.equal(len, 0);
        done = t;
      }
      p += len;
    } else {
      assert.ok(status === 0x90 || status === 0x80);
      events.push([t, status, b[p++], b[p++]]);
    }
  }
  return { events, tempo, done };
}
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference',
        acceptDownloads: true
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(pathToFileURL(path.resolve(__dirname, '../pattern-export/index.html')).href);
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
      assert.equal(await page.locator('.event').count(), 8);
      await page.getByLabel('Event 1 note').selectOption('rest');
      await page.getByLabel('Event 2 note').selectOption('69');
      await page.getByLabel('Event 2 length').selectOption('960');
      await page.getByLabel('Event 2 velocity').fill('99');
      await page.locator('#tempo').focus();
      await page.keyboard.press('End');
      assert.equal(await page.locator('#tempo-out').textContent(), '180 BPM');
      assert.equal(await page.locator('.hole[data-rest=true]').count(), 2);
      const [md] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download MIDI' }).click()
      ]);
      const [jd] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download JSON' }).click()
      ]);
      assert.equal(md.suggestedFilename(), 'hibiki-pattern.mid');
      assert.equal(jd.suggestedFilename(), 'hibiki-pattern.json');
      const midi = parseMidi(await fs.readFile(await md.path())),
        json = JSON.parse(await fs.readFile(await jd.path(), 'utf8'));
      assert.equal(json.events[1].note, 69);
      assert.equal(json.events[1].ticks, 960);
      assert.equal(json.events[1].velocity, 99);
      assert.equal(midi.tempo, Math.round(60000000 / json.bpm));
      let cursor = 0,
        expected = [];
      for (const e of json.events) {
        if (e.note !== null) {
          expected.push([cursor, 0x90, e.note, e.velocity]);
          expected.push([cursor + e.ticks, 0x80, e.note, 0]);
        }
        cursor += e.ticks;
      }
      assert.deepEqual(midi.events, expected);
      assert.equal(midi.done, cursor);
      await page.getByRole('button', { name: 'Restore pattern' }).click();
      assert.equal(await page.locator('#tempo-out').textContent(), '100 BPM');
      assert.equal(await page.getByLabel('Event 1 note').inputValue(), '60');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/hibiki-pattern-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Press to Tape pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
