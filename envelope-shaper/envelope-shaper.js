(() => {
  const root = document.querySelector('#envelope'),
    q = (s) => root.querySelector(s),
    defaults = { attack: 80, decay: 180, sustain: 45, release: 300 },
    state = { ...defaults },
    configs = [
      ['attack', 'Attack (ms)', 10, 1000, 10],
      ['decay', 'Decay (ms)', 10, 1000, 10],
      ['sustain', 'Sustain (%)', 0, 100, 1],
      ['release', 'Release (ms)', 10, 1000, 10]
    ],
    controls = [];
  const hold = 500;
  let audio = null,
    master = null,
    osc = null,
    gain = null,
    frame = 0,
    playing = false,
    generation = 0;
  for (const [id, label, min, max, step] of configs) {
    const box = document.createElement('div'),
      l = document.createElement('label'),
      out = document.createElement('output'),
      input = document.createElement('input');
    box.className = 'control';
    l.textContent = label;
    input.type = 'range';
    input.min = min;
    input.max = max;
    input.step = step;
    input.value = state[id];
    input.setAttribute('aria-label', label);
    input.addEventListener('input', () => {
      state[id] = Number(input.value);
      render();
    });
    l.append(out, input);
    box.append(l);
    q('#controls').append(box);
    controls.push({ id, input, out });
  }
  function points() {
    let a = state.attack,
      d = state.decay,
      s = state.sustain / 100,
      r = state.release,
      total = a + d + hold + r;
    return {
      total,
      points: [
        [0, 0],
        [a, 1],
        [a + d, s],
        [a + d + hold, s],
        [total, 0]
      ]
    };
  }
  function render() {
    const p = points(),
      coords = p.points.map(([t, v]) => [32 + (t / p.total) * 369, 165 - v * 145]);
    q('#shape').setAttribute('points', coords.map((v) => v.join(',')).join(' '));
    q('#fill').setAttribute('d', 'M' + coords.map((v) => v.join(' ')).join(' L') + 'Z');
    q('#points').replaceChildren();
    coords.forEach(([x, y]) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      Object.entries({ cx: x, cy: y, r: 4, fill: '#e1b86c' }).forEach(([k, v]) =>
        el.setAttribute(k, v)
      );
      q('#points').append(el);
    });
    controls.forEach(({ id, input, out }) => {
      out.value = state[id] + (id === 'sustain' ? '%' : ' ms');
      input.disabled = playing;
    });
    q('#duration').value = p.total + ' MS TOTAL';
    q('#end-label').textContent = p.total + ' ms';
    q('#curve-desc').textContent =
      'Attack ' +
      state.attack +
      ' ms, decay ' +
      state.decay +
      ' ms, sustain ' +
      state.sustain +
      ' percent, hold 500 ms, release ' +
      state.release +
      ' ms.';
    q('#state').textContent = playing ? 'PLAYING' : 'OFF';
    q('#play').disabled = playing;
    q('#stop').disabled = !playing;
    q('#speech').textContent =
      '“' +
      state.attack +
      ' ms rise, ' +
      state.decay +
      ' ms decay, ' +
      state.sustain +
      '% sustain.”';
    root.dispatchEvent(
      new CustomEvent('hibiki-envelope-change', {
        bubbles: true,
        detail: { ...state, hold, total: p.total, playing }
      })
    );
  }
  function stop(message = 'Sound stopped.') {
    generation++;
    playing = false;
    cancelAnimationFrame(frame);
    if (master) master.gain.value = 0;
    if (osc) {
      try {
        osc.stop();
      } catch {}
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {}
    }
    osc = gain = null;
    q('#playhead').setAttribute('opacity', '0');
    render();
    q('#status').textContent = message;
  }
  q('#play').addEventListener('click', async () => {
    if (playing) return;
    playing = true;
    const serial = ++generation;
    render();
    try {
      audio ??= new AudioContext();
      if (!master) {
        master = audio.createGain();
        master.connect(audio.destination);
      }
      await audio.resume();
      if (serial !== generation || !playing) return;
      master.gain.value = 0.045;
      const time = audio.currentTime + 0.02,
        p = points();
      osc = audio.createOscillator();
      gain = audio.createGain();
      osc.type = 'triangle';
      osc.frequency.value = 220;
      osc.connect(gain);
      gain.connect(master);
      gain.gain.setValueAtTime(0, time);
      p.points
        .slice(1)
        .forEach(([ms, v]) => gain.gain.linearRampToValueAtTime(v * 0.55, time + ms / 1000));
      osc.start(time);
      osc.stop(time + p.total / 1000 + 0.02);
      q('#status').textContent = 'Playing original envelope-shaped note.';
      const step = () => {
        if (!playing || serial !== generation) return;
        let frac = Math.max(0, Math.min(1, (audio.currentTime - time) / (p.total / 1000)));
        const x = 32 + frac * 369;
        q('#playhead').setAttribute('x1', x);
        q('#playhead').setAttribute('x2', x);
        q('#playhead').setAttribute('opacity', '1');
        if (frac >= 1) stop('Note complete.');
        else frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    } catch {
      stop('Audio unavailable.');
    }
  });
  q('#stop').addEventListener('click', () => stop());
  q('#reset').addEventListener('click', () => {
    stop();
    Object.assign(state, defaults);
    controls.forEach(({ id, input }) => (input.value = state[id]));
    render();
    q('#status').textContent = 'Default envelope restored.';
  });
  window.addEventListener('pagehide', () => {
    stop();
    if (audio) audio.close().catch(() => {});
  });
  render();
  q('#status').textContent = 'Ready. No autoplay.';
})();
