// All sound is synthesised here. Each lit show adds a layer to the world's tune.
const Snd = (() => {
  let ac, out, mus, on = false, timer, step = 0, next = 0, world = 0, layers = 1, nz;
  const T = [ // root midi, chords (semitones from root), tempo, lead wave
    { r: 48, ch: [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]], bpm: 112, w: "triangle" },
    { r: 45, ch: [[0, 3, 7], [8, 12, 15], [3, 7, 10], [10, 14, 17]], bpm: 122, w: "sawtooth" },
    { r: 50, ch: [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]], bpm: 126, w: "square" },
    { r: 43, ch: [[0, 7, 12], [3, 10, 15], [5, 12, 17], [-2, 5, 10]], bpm: 100, w: "square" },
    { r: 45, ch: [[0, 7, 10], [-4, 3, 8], [3, 10, 14], [-2, 5, 10]], bpm: 92, w: "triangle" }
  ];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function tone(f, t, d, type, v, to, dest) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g).connect(dest || out); o.start(t); o.stop(t + d + .03); }
  function noise(t, d, v, fr, q, type = "bandpass", dest) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nz; s.loop = true; f.type = type; f.frequency.value = fr; f.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0004, t + d); s.connect(f).connect(g).connect(dest || out); s.start(t, Math.random()); s.stop(t + d + .03); return g; }
  function tick() {
    if (!on || ac.state !== "running") return; if (next < ac.currentTime) next = ac.currentTime + .05;
    while (next < ac.currentTime + .14) {
      const S = T[world], c = S.ch[(step / 16 | 0) % 4], i = step % 16, d = 60 / S.bpm / 4, t = next;
      if (i % 4 === 0) tone(hz(S.r - 12 + c[0] + (i === 12 ? 7 : 0)), t, d * 3.4, "triangle", .2, 0, mus);
      if (i === 0) c.forEach(n => tone(hz(S.r + 12 + n), t, d * 15, "triangle", .028, 0, mus));
      if (layers > 0 && [0, 3, 6, 8, 11, 14].includes(i)) tone(hz(S.r + 24 + c[(step * 5 / 3 | 0) % 3]), t, d * 1.8, S.w, S.w === "triangle" ? .07 : .024, 0, mus);
      if (layers > 1) { if (i % 8 === 0) tone(130, t, .13, "sine", .34, 42, mus); if (i % 4 === 2) noise(t, .035, .05, 8200, .8, "highpass", mus); }
      if (layers > 2 && i % 8 === 4) noise(t, .11, .11, 1900, .7, "bandpass", mus);
      if (layers > 3 && i % 2) tone(hz(S.r + 36 + c[(step / 2 | 0) % 3]), t, d * .9, "square", .011, 0, mus);
      next += d; step++;
    }
  }
  const fx = {
    jump: t => tone(300, t, .16, "square", .05, 640), jump2: t => tone(420, t, .18, "square", .05, 980), land: t => noise(t, .05, .08, 500, .6),
    skill: t => [76, 81, 88].forEach((m, i) => tone(hz(m), t + i * .06, .17, "triangle", .15)), secret: t => [72, 76, 79, 84, 88].forEach((m, i) => tone(hz(m), t + i * .08, .32, "triangle", .15)),
    pop: t => { tone(240, t, .17, "square", .1, 60); noise(t, .1, .14, 1300, .8); }, hit: t => tone(200, t, .3, "sawtooth", .1, 55), spring: t => tone(170, t, .32, "sine", .26, 900), splash: t => noise(t, .5, .26, 900, .5), coffee: t => [67, 72, 79, 84].forEach((m, i) => tone(hz(m), t + i * .05, .2, "sawtooth", .05)),
    lit: t => { tone(70, t, .5, "sine", .4, 34); [60, 64, 67, 72, 76].forEach((m, i) => tone(hz(m), t + .1 + i * .045, .9, "sawtooth", .04)); for (let i = 0; i < 3; i++) { const g = noise(t + .16, 1.7, .001, 1000 + i * 700, .9); g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(.001, t + .16); g.gain.linearRampToValueAtTime(.065, t + .42); g.gain.exponentialRampToValueAtTime(.0004, t + 1.85); } for (let i = 0; i < 26; i++) noise(t + .25 + Math.random() * 1.3, .03, .07, 1200 + Math.random() * 1400, 2); },
    boom: t => { tone(120, t, .5, "sine", .22, 34); noise(t, .5, .13, 700, .5); }
  };
  return {
    get on() { return on; },
    set(v) { try { if (v && !ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .75; const cmp = ac.createDynamicsCompressor(); out.connect(cmp).connect(ac.destination); mus = ac.createGain(); mus.gain.value = .55; mus.connect(out); nz = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const b = nz.getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1; } on = v; if (ac) { v ? ac.resume() : ac.suspend(); } clearInterval(timer); if (v) timer = setInterval(tick, 30); } catch (e) { on = false; } },
    play(n) { if (on && ac && ac.state === "running") fx[n](ac.currentTime); },
    scene(w, l) { world = w; layers = l; },
    duck(q) { if (mus) mus.gain.setTargetAtTime(q ? .2 : .55, ac.currentTime, .2); }
  };
})();
