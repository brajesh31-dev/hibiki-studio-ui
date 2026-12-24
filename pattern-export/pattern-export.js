(() => {
  const root = document.querySelector('#press'),
    q = (s) => root.querySelector(s),
    names = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'],
    name = (n) => (n === null ? 'Rest' : names[n % 12] + (Math.floor(n / 12) - 1)),
    def = [60, 64, 67, null, 65, 62, 69, 60].map((note, i) => ({
      note,
      ticks: i % 3 === 0 ? 480 : 240,
      velocity: 80
    })),
    events = def.map((x) => ({ ...x }));
  let bpm = 100;
  const controls = events.map((e, i) => {
    const row = document.createElement('div'),
      index = document.createElement('b'),
      pitch = document.createElement('select'),
      length = document.createElement('select'),
      velocity = document.createElement('input');
    row.className = 'event';
    index.textContent = String(i + 1).padStart(2, '0');
    pitch.setAttribute('aria-label', 'Event ' + (i + 1) + ' note');
    pitch.append(new Option('Rest', 'rest'));
    for (let n = 48; n <= 84; n++) pitch.append(new Option(name(n), n));
    pitch.value = e.note === null ? 'rest' : e.note;
    length.setAttribute('aria-label', 'Event ' + (i + 1) + ' length');
    length.append(new Option('Eighth', 240), new Option('Quarter', 480), new Option('Half', 960));
    length.value = e.ticks;
    velocity.type = 'number';
    velocity.min = 1;
    velocity.max = 127;
    velocity.step = 1;
    velocity.value = e.velocity;
    velocity.setAttribute('aria-label', 'Event ' + (i + 1) + ' velocity');
    pitch.addEventListener('change', () => {
      e.note = pitch.value === 'rest' ? null : Number(pitch.value);
      render();
    });
    length.addEventListener('change', () => {
      e.ticks = Number(length.value);
      render();
    });
    velocity.addEventListener('input', () => {
      if (velocity.value !== '' && velocity.validity.valid) {
        e.velocity = Number(velocity.value);
        render();
      } else render('Velocity must be a whole number 1–127. Last valid value retained.');
    });
    velocity.addEventListener('blur', () => {
      if (velocity.value === '' || !velocity.validity.valid) {
        velocity.value = e.velocity;
        render();
      }
    });
    row.append(index, pitch, length, velocity);
    q('#events').append(row);
    return { pitch, length, velocity };
  });
  function render(message) {
    q('#tempo-out').value = bpm + ' BPM';
    q('#strip').replaceChildren();
    events.forEach((e, i) => {
      controls[i].pitch.value = e.note === null ? 'rest' : e.note;
      controls[i].length.value = e.ticks;
      controls[i].velocity.disabled = e.note === null;
      const hole = document.createElement('div'),
        dot = document.createElement('i'),
        b = document.createElement('b'),
        small = document.createElement('small');
      hole.className = 'hole';
      hole.dataset.rest = String(e.note === null);
      dot.setAttribute('aria-hidden', 'true');
      b.textContent = name(e.note);
      small.textContent = e.ticks + ' ticks';
      hole.append(dot, b, small);
      q('#strip').append(hole);
    });
    const ticks = events.reduce((a, b) => a + b.ticks, 0),
      count = events.filter((e) => e.note !== null).length;
    q('#duration').value =
      ticks + ' TICKS · ' + Number((((ticks / 480) * 60) / bpm).toFixed(2)) + ' s';
    q('#count').textContent = count + ' NOTES / ' + (events.length - count) + ' RESTS';
    q('#speech').textContent =
      '“' + count + ' notes and ' + (events.length - count) + ' rests, ready for the archive.”';
    q('#status').textContent = message || 'Pattern ready for local export.';
    root.dispatchEvent(
      new CustomEvent('hibiki-pattern-change', {
        bubbles: true,
        detail: {
          bpm,
          ticksPerQuarter: 480,
          events: events.map((e) => ({ ...e })),
          totalTicks: ticks
        }
      })
    );
  }
  function vlq(n) {
    let bytes = [n & 127];
    while ((n >>= 7)) bytes.unshift((n & 127) | 128);
    return bytes;
  }
  const u32 = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  function midi() {
    const us = Math.round(60000000 / bpm),
      track = [0, 255, 81, 3, (us >> 16) & 255, (us >> 8) & 255, us & 255];
    let pending = 0;
    for (const e of events) {
      if (e.note === null) {
        pending += e.ticks;
        continue;
      }
      track.push(...vlq(pending), 0x90, e.note, e.velocity, ...vlq(e.ticks), 0x80, e.note, 0);
      pending = 0;
    }
    track.push(...vlq(pending), 255, 47, 0);
    return new Uint8Array([
      77,
      84,
      104,
      100,
      0,
      0,
      0,
      6,
      0,
      0,
      0,
      1,
      1,
      224,
      77,
      84,
      114,
      107,
      ...u32(track.length),
      ...track
    ]);
  }
  function download(content, type, name) {
    const url = URL.createObjectURL(new Blob([content], { type })),
      a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    q('#status').textContent = name + ' downloaded.';
  }
  q('#tempo').addEventListener('input', (e) => {
    bpm = Number(e.target.value);
    render();
  });
  q('#midi').addEventListener('click', () => download(midi(), 'audio/midi', 'hibiki-pattern.mid'));
  q('#json').addEventListener('click', () =>
    download(
      JSON.stringify(
        {
          format: 'hibiki-pattern-v1',
          bpm,
          ticksPerQuarter: 480,
          events: events.map((e) => ({ ...e }))
        },
        null,
        2
      ) + '\n',
      'application/json',
      'hibiki-pattern.json'
    )
  );
  q('#reset').addEventListener('click', () => {
    bpm = 100;
    q('#tempo').value = bpm;
    def.forEach((e, i) => {
      Object.assign(events[i], e);
      controls[i].velocity.value = e.velocity;
    });
    render('Original pattern restored.');
  });
  render();
})();
