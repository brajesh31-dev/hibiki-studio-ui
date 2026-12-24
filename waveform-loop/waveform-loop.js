(() => {
  const root = document.querySelector('#loop'),
    q = (s) => root.querySelector(s),
    sampleRate = 22050,
    duration = 4,
    signal = new Float32Array(sampleRate * duration),
    notes = [220, 261.6256, 329.6276, 293.6648, 246.9417, 329.6276, 261.6256, 196];
  for (let i = 0; i < signal.length; i++) {
    let t = i / sampleRate,
      n = Math.min(7, Math.floor(t / 0.5)),
      phase = t - n * 0.5,
      env = Math.min(1, phase / 0.035) * Math.max(0, Math.min(1, (0.5 - phase) / 0.14));
    signal[i] =
      (0.55 *
        env *
        (Math.sin(2 * Math.PI * notes[n] * phase) +
          0.2 * Math.sin(4 * Math.PI * notes[n] * phase))) /
      1.2;
  }
  let d = '';
  for (let x = 0; x < 400; x++) {
    const a = Math.floor((x * signal.length) / 400),
      b = Math.floor(((x + 1) * signal.length) / 400);
    let lo = 1,
      hi = -1;
    for (let i = a; i < b; i++) {
      lo = Math.min(lo, signal[i]);
      hi = Math.max(hi, signal[i]);
    }
    d += 'M' + (10 + x) + ' ' + (72 - hi * 110) + 'V' + (72 - lo * 110) + ' ';
  }
  q('#waveform').setAttribute('d', d);
  let start = 500,
    end = 2500,
    audio = null,
    buffer = null,
    source = null,
    master = null,
    playing = false,
    frame = 0,
    generation = 0;
  const x = (ms) => 10 + (ms / 4000) * 400;
  function render() {
    q('#start').value = start;
    q('#end').value = end;
    q('#start').max = end - 100;
    q('#end').min = start + 100;
    q('#start').disabled = playing;
    q('#end').disabled = playing;
    q('#start-label').value = start + ' ms';
    q('#end-label').value = end + ' ms';
    q('#duration').value = end - start + ' ms LOOP';
    q('#region').setAttribute('x', x(start));
    q('#region').setAttribute('width', x(end) - x(start));
    for (const [id, ms] of [
      ['#start-line', start],
      ['#end-line', end]
    ]) {
      q(id).setAttribute('x1', x(ms));
      q(id).setAttribute('x2', x(ms));
    }
    q('#wave-desc').textContent =
      'Four-second original synthetic waveform; selection from ' +
      start +
      ' to ' +
      end +
      ' milliseconds.';
    q('.console').dataset.playing = String(playing);
    q('#state').textContent = playing ? 'PLAYING' : 'OFF';
    q('#play').disabled = playing;
    q('#stop').disabled = !playing;
    q('#speech').textContent = '“Loop ' + start + ' to ' + end + ' milliseconds.”';
    root.dispatchEvent(
      new CustomEvent('hibiki-loop-change', {
        bubbles: true,
        detail: { startMs: start, endMs: end, durationMs: end - start, playing, sampleRate }
      })
    );
  }
  function stop(message = 'Sound stopped.') {
    generation++;
    playing = false;
    cancelAnimationFrame(frame);
    if (master) master.gain.value = 0;
    if (source) {
      try {
        source.stop();
        source.disconnect();
      } catch {}
      source = null;
    }
    q('#playhead').setAttribute('opacity', '0');
    render();
    q('#status').textContent = message;
  }
  q('#start').addEventListener('input', () => {
    start = Math.min(end - 100, Number(q('#start').value));
    render();
  });
  q('#end').addEventListener('input', () => {
    end = Math.max(start + 100, Number(q('#end').value));
    render();
  });
  q('#play').addEventListener('click', async () => {
    if (playing) return;
    playing = true;
    const serial = ++generation;
    render();
    try {
      audio ??= new AudioContext();
      if (!buffer) {
        buffer = audio.createBuffer(1, signal.length, sampleRate);
        buffer.copyToChannel(signal, 0);
      }
      if (!master) {
        master = audio.createGain();
        master.connect(audio.destination);
      }
      await audio.resume();
      if (serial !== generation || !playing) return;
      master.gain.value = 0.08;
      source = audio.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.loopStart = start / 1000;
      source.loopEnd = end / 1000;
      source.connect(master);
      const t = audio.currentTime + 0.02;
      source.start(t, start / 1000);
      q('#status').textContent = 'Playing the selected original signal loop.';
      function animate() {
        if (!playing || serial !== generation) return;
        const offset = Math.max(0, audio.currentTime - t) * 1000,
          position = start + (offset % (end - start));
        q('#playhead').setAttribute('opacity', '1');
        q('#playhead').setAttribute('x1', x(position));
        q('#playhead').setAttribute('x2', x(position));
        frame = requestAnimationFrame(animate);
      }
      frame = requestAnimationFrame(animate);
    } catch {
      stop('Audio unavailable.');
    }
  });
  q('#stop').addEventListener('click', () => stop());
  q('#reset').addEventListener('click', () => {
    stop();
    start = 500;
    end = 2500;
    render();
    q('#status').textContent = 'Original region restored.';
  });
  window.addEventListener('pagehide', () => {
    stop();
    if (audio) audio.close().catch(() => {});
  });
  render();
  q('#status').textContent = 'Ready. No autoplay.';
})();
