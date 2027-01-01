/* Sons et musique fabriqués par le navigateur : aucun fichier, aucun droit d'auteur. */
const Son = (() => {
  let c = null, on = false, m = null, g = null;
  const init = () => { if (c) return; c = new (window.AudioContext || window.webkitAudioContext)(); g = c.createGain(); g.gain.value = .5; g.connect(c.destination); };
  const bruit = (d, f, v, q = 1, type = 'bandpass') => { if (!on) return; const n = c.sampleRate * d, b = c.createBuffer(1, n, c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n); const s = c.createBufferSource(), fl = c.createBiquadFilter(), k = c.createGain(); s.buffer = b; fl.type = type; fl.frequency.value = f; fl.Q.value = q; k.gain.value = v; s.connect(fl).connect(k).connect(g); s.start(); };
  const corde = (f, v = .16, t = 0) => { const o = c.createOscillator(), o2 = c.createOscillator(), k = c.createGain(), d = c.currentTime + t; o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f * 2.003; k.gain.setValueAtTime(0, d); k.gain.linearRampToValueAtTime(v, d + .008); k.gain.exponentialRampToValueAtTime(.0008, d + 1.9); o.connect(k); o2.connect(k); k.connect(g); o.start(d); o2.start(d); o.stop(d + 2); o2.stop(d + 2); };
  const MODE = [164.8, 174.6, 196, 220, 246.9, 261.6, 293.7, 329.6, 349.2, 392]; let pas = 4;
  const lyre = () => { if (!on) return; const r = Math.random(); pas = Math.max(0, Math.min(9, pas + [-2, -1, -1, 1, 1, 2][Math.floor(r * 6)])); corde(MODE[pas], .07); if (Math.random() < .3) corde(MODE[Math.max(0, pas - 4)] / 2, .05, .02); m = setTimeout(lyre, [420, 420, 840, 1260][Math.floor(Math.random() * 4)]); };
  return {
    get on() { return on; },
    bascule(v) { init(); on = v == null ? !on : v; c.resume(); clearTimeout(m); if (on) lyre(); return on; },
    clic() { if (on) corde(329.6, .09); }, gagne() { if (on) [0, 2, 4, 7].forEach((n, i) => corde(MODE[n + 2], .14, i * .11)); }, perd() { if (on) [5, 3, 0].forEach((n, i) => corde(MODE[n] / 2, .15, i * .2)); },
    foule(v = 1) { bruit(1.5, 520, .5 * v, .7); bruit(1.2, 950, .22 * v, 1.2); }, choc() { bruit(.16, 2600, .7, 3); bruit(.3, 260, .9, 1); }, pas() { bruit(.7, 130, 1, 1); }, eau() { bruit(.5, 1500, .3, 5); }, tesson() { bruit(.09, 3600, .6, 7); bruit(.06, 1900, .5, 7); }
  };
})();
