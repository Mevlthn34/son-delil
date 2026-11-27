// Web Audio ile üretilen ses efektleri ve ortam sesleri.

let ac = null,
  rainG = null,
  droneG = null;
function audio() {
  if (ac) return;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = ac.createBufferSource();
    n.buffer = b;
    n.loop = true;
    const f = ac.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1400;
    f.Q.value = 0.6;
    rainG = ac.createGain();
    rainG.gain.value = 0;
    n.connect(f).connect(rainG).connect(ac.destination);
    n.start();
    droneG = ac.createGain();
    droneG.gain.value = 0;
    droneG.connect(ac.destination);
    [55, 82.4, 110.2].forEach(fr => {
      const o = ac.createOscillator();
      o.frequency.value = fr;
      const g = ac.createGain();
      g.gain.value = fr > 100 ? 0.25 : 0.5;
      o.connect(g).connect(droneG);
      o.start();
    });
  } catch (e) {}
}
const ramp = (g, v, t = 1.5) => {
  try {
    g.gain.cancelScheduledValues(ac.currentTime);
    g.gain.linearRampToValueAtTime(v, ac.currentTime + t);
  } catch (e) {}
};
function tone(f, dur = 0.3, type = 'sine', vol = 0.06, slide = 1) {
  try {
    const t = ac.currentTime,
      o = ac.createOscillator(),
      g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (slide !== 1) o.frequency.exponentialRampToValueAtTime(f * slide, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + dur);
  } catch (e) {}
}
const tick = () => tone(1900 + Math.random() * 300, 0.025, 'square', 0.008);
function sting() {
  tone(46, 2.2, 'sine', 0.35, 0.7);
  tone(220, 1.6, 'sawtooth', 0.03);
  tone(233, 1.6, 'sawtooth', 0.03);
  tone(311, 1.4, 'triangle', 0.03);
}
function siren(sec = 4) {
  try {
    const t = ac.currentTime,
      o = ac.createOscillator(),
      g = ac.createGain();
    o.type = 'sawtooth';
    for (let i = 0; i < sec; i++) {
      o.frequency.setValueAtTime(620, t + i);
      o.frequency.linearRampToValueAtTime(880, t + i + 0.5);
      o.frequency.linearRampToValueAtTime(620, t + i + 1);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.018, t + 0.6);
    g.gain.linearRampToValueAtTime(0.0001, t + sec);
    const f = ac.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1600;
    o.connect(f).connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + sec);
  } catch (e) {}
}
const chime = () => {
  tone(880, 0.5, 'sine', 0.06);
  setTimeout(() => tone(1320, 0.6, 'sine', 0.05), 90);
};
