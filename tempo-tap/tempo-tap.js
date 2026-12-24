(() => {
  const root = document.querySelector('#pulse'),
    q = (s) => root.querySelector(s),
    tempo = q('#tempo'),
    sound = q('#sound');
  let last = null,
    gaps = [],
    active = false,
    count = 0,
    start = 0,
    period = 500,
    handle = null,
    lastIndex = -1,
    audio = null,
    master = null;
  for (let i = 0; i < 9; i++) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    Object.entries({
      x1: 70 - i * 2,
      x2: 110 + i * 2,
      y1: 48 + i * 14,
      y2: 48 + i * 14,
      stroke: '#705735',
      'stroke-width': 1
    }).forEach(([k, v]) => el.setAttribute(k, v));
    q('#ticks').append(el);
  }
  function audioReady() {
    if (!sound.checked) return;
    try {
      if (!audio) {
        audio = new AudioContext();
        master = audio.createGain();
        master.connect(audio.destination);
      }
      master.gain.value = 0.035;
      audio.resume().catch(() => {});
    } catch {
      sound.checked = false;
    }
  }
  function click() {
    if (!sound.checked || !audio || audio.state !== 'running' || !master) return;
    try {
      let o = audio.createOscillator(),
        g = audio.createGain(),
        t = audio.currentTime;
      o.type = 'sine';
      o.frequency.value = count % 4 === 1 ? 780 : 520;
      g.gain.setValueAtTime(0.5, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + 0.075);
    } catch {}
  }
  function render() {
    q('#bpm').value = tempo.value;
    q('#beat').value = active ? String(count) : '—';
    q('#run-state').textContent = active ? 'RUNNING' : 'STOPPED';
    q('#pendulum').style.transform = 'rotate(' + (active ? (count % 2 ? 22 : -22) : 0) + 'deg)';
    q('#play').disabled = active;
    q('#stop').disabled = !active;
    tempo.disabled = active;
    q('#tap').disabled = active;
    q('#speech').textContent = active
      ? '“' + tempo.value + ' BPM. Stay with the beat.”'
      : '“Take it one beat at a time.”';
  }
  function event() {
    root.dispatchEvent(
      new CustomEvent('hibiki-tempo-change', {
        bubbles: true,
        detail: { bpm: Number(tempo.value), running: active, beat: count, intervals: [...gaps] }
      })
    );
  }
  function tick() {
    if (!active) return;
    const n = Math.floor(Math.max(0, performance.now() - start) / period);
    if (n !== lastIndex) {
      lastIndex = n;
      count = n + 1;
      render();
      event();
      click();
    }
    handle = setTimeout(tick, Math.max(5, start + (n + 1) * period - performance.now()));
  }
  q('#tap').addEventListener('click', () => {
    const now = performance.now();
    if (last === null || now - last > 2000) {
      gaps = [];
      last = now;
      q('#tap-status').textContent = 'First tap recorded. Tap again.';
      event();
      return;
    }
    const d = now - last;
    last = now;
    if (d < 250 || d > 1500) {
      gaps = [];
      q('#tap-status').textContent = 'Tap interval outside 40–240 BPM. Start again from this tap.';
      event();
      return;
    }
    gaps.push(d);
    if (gaps.length > 5) gaps.shift();
    const bpm = Math.round(60000 / (gaps.reduce((a, b) => a + b, 0) / gaps.length));
    tempo.value = Math.max(40, Math.min(240, bpm));
    q('#tap-status').textContent =
      tempo.value +
      ' BPM estimated from ' +
      gaps.length +
      ' ' +
      (gaps.length === 1 ? 'interval' : 'intervals') +
      '.';
    render();
    event();
  });
  tempo.addEventListener('input', () => {
    last = null;
    gaps = [];
    q('#tap-status').textContent = 'Manual tempo. Tap twice for a new estimate.';
    render();
    event();
  });
  q('#play').addEventListener('click', () => {
    if (active) return;
    audioReady();
    active = true;
    count = 0;
    lastIndex = -1;
    period = 60000 / Number(tempo.value);
    start = performance.now();
    q('#status').textContent = 'Metronome running.';
    tick();
  });
  function stop() {
    clearTimeout(handle);
    handle = null;
    active = false;
    count = 0;
    lastIndex = -1;
    if (master) master.gain.value = 0;
    render();
    event();
    q('#status').textContent = 'Metronome stopped.';
  }
  q('#stop').addEventListener('click', stop);
  q('#reset').addEventListener('click', () => {
    stop();
    tempo.value = 120;
    last = null;
    gaps = [];
    q('#tap-status').textContent = 'Tap twice to estimate tempo.';
    q('#status').textContent = 'Ready.';
    render();
    event();
  });
  sound.addEventListener('change', () => {
    if (sound.checked) audioReady();
    else if (master) master.gain.value = 0;
  });
  window.addEventListener('pagehide', () => {
    stop();
    if (audio) audio.close().catch(() => {});
  });
  render();
  q('#status').textContent = 'Ready.';
})();
