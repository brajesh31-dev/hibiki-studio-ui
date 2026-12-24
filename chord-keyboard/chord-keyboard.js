(() => {
  const root = document.querySelector('#chords'),
    q = (s) => root.querySelector(s),
    names = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'],
    white = [0, 2, 4, 5, 7, 9, 11],
    black = [
      [1, 1],
      [3, 2],
      [6, 4],
      [8, 5],
      [10, 6]
    ],
    intervals = { major: [0, 4, 7], minor: [0, 3, 7], diminished: [0, 3, 6], augmented: [0, 4, 8] };
  let ctx = null,
    master = null,
    osc = [],
    timer = null,
    playing = false,
    notes = [];
  names.forEach((n, i) => q('#root').append(new Option(n, i)));
  const keys = [];
  function key(i, position) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'key' + (position !== undefined ? ' black' : '');
    b.textContent = names[i];
    b.setAttribute('aria-label', 'Select root ' + names[i]);
    if (position !== undefined) b.style.setProperty('--left', (position / 7) * 100);
    b.addEventListener('click', () => {
      q('#root').value = i;
      change();
    });
    q('#keyboard').append(b);
    keys.push({ i, b });
  }
  white.forEach((i) => key(i));
  black.forEach(([i, p]) => key(i, p));
  const noteName = (n) => names[n % 12] + (Math.floor(n / 12) - 1),
    frequency = (n) => 440 * Math.pow(2, (n - 69) / 12);
  function render() {
    const pc = Number(q('#root').value),
      quality = q('#quality').value,
      inversion = Number(q('#inversion').value);
    notes = intervals[quality].map((x) => 60 + pc + x);
    for (let i = 0; i < inversion; i++) notes.push(notes.shift() + 12);
    const classes = new Set(notes.map((n) => n % 12));
    keys.forEach(({ i, b }) => {
      b.dataset.note = String(classes.has(i));
      b.setAttribute('aria-pressed', String(pc === i));
    });
    q('#chord-name').textContent = names[pc] + ' ' + quality;
    q('#notes').replaceChildren();
    notes.forEach((n) => {
      const b = document.createElement('b'),
        small = document.createElement('small');
      b.textContent = noteName(n);
      small.textContent = 'MIDI ' + n;
      b.append(small);
      q('#notes').append(b);
    });
    q('#state').textContent = playing ? 'PLAYING' : 'OFF';
    q('#stop').disabled = !playing;
    q('#speech').textContent =
      '“' + notes.map(noteName).join(', ') + '. Listen to the harmony when you’re ready.”';
    root.dispatchEvent(
      new CustomEvent('hibiki-chord-change', {
        bubbles: true,
        detail: {
          root: pc,
          quality,
          inversion,
          notes: [...notes],
          names: notes.map(noteName),
          frequencies: notes.map(frequency),
          playing
        }
      })
    );
  }
  function stop(message = 'Sound stopped.') {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    if (master) master.gain.value = 0;
    for (const { o, g } of osc) {
      try {
        o.stop();
      } catch {}
      try {
        o.disconnect();
        g.disconnect();
      } catch {}
    }
    osc = [];
    playing = false;
    render();
    q('#status').textContent = message;
  }
  function change() {
    if (playing) stop('Voicing changed. Press Play to hear it.');
    else {
      render();
      q('#status').textContent = 'Ready. No automatic sound.';
    }
  }
  ['#root', '#quality', '#inversion'].forEach((s) => q(s).addEventListener('change', change));
  q('#play').addEventListener('click', () => {
    if (playing) stop();
    try {
      ctx ??= new AudioContext();
      if (!master) {
        master = ctx.createGain();
        master.connect(ctx.destination);
      }
      master.gain.value = 0.04;
      const t = ctx.currentTime;
      osc = notes.map((n) => {
        const o = ctx.createOscillator(),
          g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.value = frequency(n);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.22, t + 0.025);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
        o.connect(g);
        g.connect(master);
        o.start();
        o.stop(t + 0.68);
        return { o, g };
      });
      playing = true;
      ctx.resume().catch(() => stop('Audio unavailable.'));
      render();
      q('#status').textContent = 'Playing original local chord.';
      timer = setTimeout(() => stop('Chord complete.'), 720);
    } catch {
      stop('Audio unavailable.');
    }
  });
  q('#stop').addEventListener('click', () => stop());
  q('#reset').addEventListener('click', () => {
    stop();
    q('#root').value = '0';
    q('#quality').value = 'major';
    q('#inversion').value = '0';
    render();
    q('#status').textContent = 'Default voicing restored.';
  });
  window.addEventListener('pagehide', () => {
    stop();
    if (ctx) ctx.close().catch(() => {});
  });
  render();
  q('#status').textContent = 'Ready. No automatic sound.';
})();
