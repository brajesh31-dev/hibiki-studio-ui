(() => {
  const root = document.querySelector('#mixer'),
    q = (s) => root.querySelector(s),
    defaults = [
      {
        name: 'Bass',
        note: 'C3',
        frequency: 130.8128,
        type: 'sine',
        gain: 45,
        pan: -35,
        mute: false
      },
      {
        name: 'Keys',
        note: 'E3',
        frequency: 164.8138,
        type: 'triangle',
        gain: 35,
        pan: 20,
        mute: false
      },
      { name: 'Pad', note: 'G3', frequency: 195.9977, type: 'sine', gain: 30, pan: 0, mute: false },
      {
        name: 'Lead',
        note: 'C4',
        frequency: 261.6256,
        type: 'triangle',
        gain: 20,
        pan: 35,
        mute: false
      }
    ],
    channels = defaults.map((x) => ({ ...x }));
  let ctx = null,
    master = null,
    nodes = [],
    playing = false;
  const controls = channels.map((c, i) => {
    const el = document.createElement('section');
    el.className = 'channel';
    el.innerHTML =
      '<h2></h2><small></small><label>GAIN<output class="gain-out"></output><div class="fader-area"><input class="fader" type="range" min="0" max="100" step="1"><div class="meter" aria-hidden="true"><span></span></div></div></label><label>PAN<output class="pan-out"></output><input class="pan" type="range" min="-100" max="100" step="1"></label><button type="button" class="mute">Mute</button>';
    el.querySelector('h2').textContent = c.name.toUpperCase();
    el.querySelector('small').textContent = c.note + ' / ' + c.type;
    const gain = el.querySelector('.fader'),
      pan = el.querySelector('.pan'),
      mute = el.querySelector('.mute'),
      meter = el.querySelector('.meter span'),
      gainOut = el.querySelector('.gain-out'),
      panOut = el.querySelector('.pan-out');
    gain.value = c.gain;
    pan.value = c.pan;
    gain.setAttribute('aria-label', c.name + ' gain');
    pan.setAttribute('aria-label', c.name + ' pan');
    mute.setAttribute('aria-label', 'Mute ' + c.name);
    gain.addEventListener('input', () => {
      c.gain = Number(gain.value);
      render();
    });
    pan.addEventListener('input', () => {
      c.pan = Number(pan.value);
      render();
    });
    mute.addEventListener('click', () => {
      c.mute = !c.mute;
      render();
    });
    q('#channels').append(el);
    return { el, gain, pan, mute, meter, gainOut, panOut };
  });
  function render() {
    controls.forEach((x, i) => {
      const c = channels[i],
        effective = c.mute ? 0 : c.gain;
      x.el.dataset.muted = String(c.mute);
      x.gainOut.value = c.gain + '%';
      x.panOut.value = c.pan === 0 ? 'Centre' : Math.abs(c.pan) + (c.pan < 0 ? ' L' : ' R');
      x.mute.setAttribute('aria-pressed', String(c.mute));
      x.mute.textContent = c.mute ? 'Muted' : 'Mute';
      x.meter.style.height = effective + '%';
      if (nodes[i] && ctx) {
        nodes[i].gain.gain.setTargetAtTime((effective / 100) * 0.2, ctx.currentTime, 0.015);
        nodes[i].pan.pan.setTargetAtTime(c.pan / 100, ctx.currentTime, 0.015);
      }
    });
    q('#state').textContent = playing ? 'PLAYING' : 'OFF';
    q('#play').disabled = playing;
    q('#stop').disabled = !playing;
    q('#speech').textContent = playing
      ? '“' + channels.filter((c) => !c.mute && c.gain > 0).length + ' tracks in the mix.”'
      : '“Balance each sound before you listen.”';
    root.dispatchEvent(
      new CustomEvent('hibiki-mixer-change', {
        bubbles: true,
        detail: {
          playing,
          channels: channels.map((c) => ({ ...c, effectiveGain: c.mute ? 0 : c.gain }))
        }
      })
    );
  }
  function stop(message = 'Sound stopped.') {
    if (ctx && master) master.gain.value = 0;
    for (const n of nodes) {
      try {
        n.osc.stop();
        n.osc.disconnect();
        n.gain.disconnect();
        n.pan.disconnect();
      } catch {}
    }
    nodes = [];
    playing = false;
    render();
    q('#status').textContent = message;
  }
  q('#play').addEventListener('click', () => {
    if (playing) return;
    try {
      ctx ??= new AudioContext();
      if (!master) {
        master = ctx.createGain();
        master.connect(ctx.destination);
      }
      master.gain.value = 0.1;
      nodes = channels.map((c) => {
        const osc = ctx.createOscillator(),
          gain = ctx.createGain(),
          pan = ctx.createStereoPanner();
        osc.type = c.type;
        osc.frequency.value = c.frequency;
        gain.gain.value = c.mute ? 0 : (c.gain / 100) * 0.2;
        pan.pan.value = c.pan / 100;
        osc.connect(gain);
        gain.connect(pan);
        pan.connect(master);
        osc.start();
        return { osc, gain, pan };
      });
      playing = true;
      ctx.resume().catch(() => stop('Audio unavailable.'));
      render();
      q('#status').textContent = 'Playing original quiet synth mix.';
    } catch {
      stop('Audio unavailable.');
    }
  });
  q('#stop').addEventListener('click', () => stop());
  q('#reset').addEventListener('click', () => {
    stop();
    defaults.forEach((d, i) => {
      Object.assign(channels[i], d);
      controls[i].gain.value = d.gain;
      controls[i].pan.value = d.pan;
    });
    render();
    q('#status').textContent = 'Mix restored; sound off.';
  });
  window.addEventListener('pagehide', () => {
    stop();
    if (ctx) ctx.close().catch(() => {});
  });
  render();
  q('#status').textContent = 'Ready. No sound until you choose Play.';
})();
