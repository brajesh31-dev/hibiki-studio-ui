(() => {
  const root = document.querySelector('#transpose'),
    q = (s) => root.querySelector(s),
    names = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'],
    def = [60, 64, 67, 69, 67, 62, 65, 60],
    notes = [...def];
  let shift = 0,
    audio = null,
    master = null,
    sources = [],
    active = '',
    frame = 0,
    generation = 0;
  const name = (n) => names[n % 12] + (Math.floor(n / 12) - 1),
    freq = (n) => 440 * Math.pow(2, (n - 69) / 12);
  const elements = notes.map((n, i) => {
    let src = document.createElement('div'),
      label = document.createElement('label'),
      sel = document.createElement('select'),
      out = document.createElement('div'),
      num = document.createElement('span'),
      b = document.createElement('b'),
      small = document.createElement('small');
    src.className = out.className = 'note-cell';
    label.textContent = 'NOTE ' + (i + 1);
    sel.setAttribute('aria-label', 'Source note ' + (i + 1));
    for (let v = 48; v <= 84; v++) sel.append(new Option(name(v), v));
    sel.value = n;
    sel.addEventListener('change', () => {
      notes[i] = Number(sel.value);
      render();
    });
    label.append(sel);
    src.append(label);
    q('#source').append(src);
    num.textContent = 'NOTE ' + (i + 1);
    out.append(num, b, small);
    q('#shifted').append(out);
    return { sel, src, out, b, small };
  });
  function render(step = -1) {
    q('#shift-label').value = (shift >= 0 ? '+' : '') + shift;
    q('#shift').value = shift;
    q('#shift').disabled = !!active;
    elements.forEach((el, i) => {
      const n = notes[i] + shift;
      el.b.textContent = name(n);
      el.small.textContent = 'MIDI ' + n;
      el.sel.disabled = !!active;
      el.src.dataset.current = String(active === 'source' && step === i);
      el.out.dataset.current = String(active === 'shifted' && step === i);
    });
    q('#state').textContent = active ? 'PLAYING ' + active.toUpperCase() : 'OFF';
    q('#play-source').disabled = !!active;
    q('#play-shifted').disabled = !!active;
    q('#stop').disabled = !active;
    q('#speech').textContent = shift
      ? '“' + (shift > 0 ? 'Up ' : 'Down ') + Math.abs(shift) + ' semitones.”'
      : '“Let’s try the same melody in another register.”';
    root.dispatchEvent(
      new CustomEvent('hibiki-transpose-change', {
        bubbles: true,
        detail: {
          source: [...notes],
          semitones: shift,
          transposed: notes.map((n) => n + shift),
          playing: active || null,
          step
        }
      })
    );
  }
  function stop(message = 'Sound stopped.') {
    generation++;
    cancelAnimationFrame(frame);
    if (master) master.gain.value = 0;
    for (const { o, g } of sources) {
      try {
        o.stop();
      } catch {}
      try {
        o.disconnect();
        g.disconnect();
      } catch {}
    }
    sources = [];
    active = '';
    render();
    q('#status').textContent = message;
  }
  async function play(which) {
    if (active) return;
    active = which;
    const serial = ++generation;
    render();
    try {
      audio ??= new AudioContext();
      if (!master) {
        master = audio.createGain();
        master.connect(audio.destination);
      }
      await audio.resume();
      if (serial !== generation || !active) return;
      master.gain.value = 0.035;
      const start = audio.currentTime + 0.02,
        step = 0.3,
        seq = notes.map((n) => n + (which === 'shifted' ? shift : 0));
      sources = seq.map((n, i) => {
        const t = start + i * step,
          o = audio.createOscillator(),
          g = audio.createGain();
        o.type = 'triangle';
        o.frequency.value = freq(n);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.55, t + 0.02);
        g.gain.linearRampToValueAtTime(0, t + 0.25);
        o.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + 0.27);
        return { o, g };
      });
      q('#status').textContent = 'Playing ' + which + ' phrase.';
      let lastStep = -1;
      function tick() {
        if (!active || serial !== generation) return;
        const i = Math.floor(Math.max(0, audio.currentTime - start) / step);
        if (i >= seq.length) stop('Phrase complete.');
        else {
          if (i !== lastStep) {
            lastStep = i;
            render(i);
          }
          frame = requestAnimationFrame(tick);
        }
      }
      frame = requestAnimationFrame(tick);
    } catch {
      stop('Audio unavailable.');
    }
  }
  q('#shift').addEventListener('input', (e) => {
    shift = Number(e.target.value);
    render();
  });
  q('#play-source').addEventListener('click', () => play('source'));
  q('#play-shifted').addEventListener('click', () => play('shifted'));
  q('#stop').addEventListener('click', () => stop());
  q('#reset').addEventListener('click', () => {
    stop();
    def.forEach((n, i) => {
      notes[i] = n;
      elements[i].sel.value = n;
    });
    shift = 0;
    render();
    q('#status').textContent = 'Original example phrase restored.';
  });
  window.addEventListener('pagehide', () => {
    stop();
    if (audio) audio.close().catch(() => {});
  });
  render();
  q('#status').textContent = 'Ready. No autoplay.';
})();
