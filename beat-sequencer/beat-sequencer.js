(() => {
  const root = document.querySelector('#beat'),
    q = (s) => root.querySelector(s),
    labels = ['Kick', 'Clap', 'Hat'],
    sample = [
      [0, 8],
      [4, 12],
      [0, 2, 4, 6, 8, 10, 12, 14]
    ],
    patterns = sample.map((x) => new Set(x));
  let active = false,
    step = -1,
    handle = null,
    started = 0,
    tickMs = 150,
    lastTick = -1,
    audio = null,
    master = null;
  const sounds = q('#sound'),
    tempo = q('#tempo');
  const steps = q('#steps');
  steps.append(document.createElement('span'));
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('span');
    s.textContent = i + 1;
    steps.append(s);
  }
  const pads = labels.map((name, j) => {
    const row = document.createElement('div'),
      title = document.createElement('span');
    row.className = 'track';
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', name + ' steps');
    title.className = 'track-title';
    title.textContent = name.toUpperCase();
    row.append(title);
    const list = Array.from({ length: 16 }, (_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pad';
      b.textContent = i + 1;
      b.setAttribute('aria-label', name + ' step ' + (i + 1));
      b.addEventListener('click', () => {
        patterns[j].has(i) ? patterns[j].delete(i) : patterns[j].add(i);
        render();
        event();
      });
      row.append(b);
      return b;
    });
    q('#tracks').append(row);
    return list;
  });
  function enableAudio() {
    if (!sounds.checked) return;
    try {
      if (!audio) {
        audio = new AudioContext();
        master = audio.createGain();
        master.gain.value = 0.045;
        master.connect(audio.destination);
      }
      master.gain.value = 0.045;
      audio.resume().catch(() => {});
    } catch {
      sounds.checked = false;
    }
  }
  function playSound(track) {
    if (!sounds.checked || !audio || audio.state !== 'running' || !master) return;
    try {
      const t = audio.currentTime,
        g = audio.createGain();
      g.connect(master);
      if (track === 0) {
        const o = audio.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(100, t);
        o.frequency.exponentialRampToValueAtTime(40, t + 0.16);
        g.gain.setValueAtTime(0.8, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.23);
      } else {
        const duration = track === 1 ? 0.12 : 0.045,
          buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * duration), audio.sampleRate),
          data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const source = audio.createBufferSource(),
          filter = audio.createBiquadFilter();
        source.buffer = buffer;
        filter.type = 'highpass';
        filter.frequency.value = track === 1 ? 1000 : 5000;
        g.gain.setValueAtTime(track === 1 ? 0.38 : 0.17, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + duration);
        source.connect(filter);
        filter.connect(g);
        source.start(t);
        source.stop(t + duration);
      }
    } catch {}
  }
  function render() {
    pads.forEach((row, j) =>
      row.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(patterns[j].has(i)));
        b.dataset.current = String(active && step === i);
      })
    );
    q('#bpm-label').value = tempo.value + ' BPM';
    q('#step-label').textContent = active ? 'STEP ' + (step + 1) + ' / 16' : 'STOPPED';
    q('#play').disabled = active;
    q('#stop').disabled = !active;
    tempo.disabled = active;
    q('#summary').textContent = labels
      .map((s, i) => s + ': ' + patterns[i].size + ' enabled')
      .join(' · ');
    q('#speech').textContent = active
      ? '“Step ' + (step + 1) + '. Keep the beat going!”'
      : '“Let’s build a four-beat loop.”';
  }
  function event() {
    root.dispatchEvent(
      new CustomEvent('hibiki-beat-change', {
        bubbles: true,
        detail: {
          bpm: Number(tempo.value),
          playing: active,
          step,
          patterns: patterns.map((x) => [...x].sort((a, b) => a - b)),
          activeTracks: active ? labels.filter((_, j) => patterns[j].has(step)) : []
        }
      })
    );
  }
  function tick() {
    if (!active) return;
    const elapsed = Math.max(0, performance.now() - started),
      n = Math.floor(elapsed / tickMs);
    if (n !== lastTick) {
      lastTick = n;
      step = n % 16;
      patterns.forEach((p, j) => {
        if (p.has(step)) playSound(j);
      });
      render();
      event();
    }
    handle = setTimeout(tick, Math.max(5, started + (n + 1) * tickMs - performance.now()));
  }
  q('#play').addEventListener('click', () => {
    if (active) return;
    enableAudio();
    active = true;
    tickMs = 60000 / Number(tempo.value) / 4;
    started = performance.now();
    lastTick = -1;
    q('#status').textContent = 'Playing ' + (sounds.checked ? 'with optional sound.' : 'silently.');
    tick();
  });
  function stop() {
    active = false;
    step = -1;
    lastTick = -1;
    if (master) master.gain.value = 0;
    clearTimeout(handle);
    handle = null;
    render();
    event();
    q('#status').textContent = 'Stopped.';
  }
  q('#stop').addEventListener('click', stop);
  sounds.addEventListener('change', () => {
    if (sounds.checked) enableAudio();
    else if (master) master.gain.value = 0;
    if (sounds.checked && master) master.gain.value = 0.045;
    render();
  });
  tempo.addEventListener('input', () => {
    render();
    event();
  });
  q('#clear').addEventListener('click', () => {
    patterns.forEach((p) => p.clear());
    render();
    event();
  });
  q('#reset').addEventListener('click', () => {
    stop();
    sample.forEach((s, i) => {
      patterns[i].clear();
      s.forEach((v) => patterns[i].add(v));
    });
    tempo.value = 100;
    render();
    event();
    q('#status').textContent = 'Sample pattern restored.';
  });
  window.addEventListener('pagehide', () => {
    stop();
    if (audio) audio.close().catch(() => {});
  });
  render();
  q('#status').textContent = 'Ready. Sound is optional and off.';
})();
