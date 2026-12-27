{
const $ = i => document.getElementById(i), cv = $("g"), c = cv.getContext("2d", { alpha: false });
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, KEY = "luca-playable-v1";
let touch = matchMedia("(pointer: coarse)").matches; document.body.classList.toggle("touch", touch);

// ---- save
const save = { lit: [], sk: [], sec: [], ch: "producer", x: 0, foes: 0 };
try { Object.assign(save, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const store = () => { save.x = mode === "play" ? Math.round(p.x) : save.x; try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };

// ---- level
const gaps = [], plats = [], foes = [], tokens = [], secrets = [], coffees = [], springs = [], signs = [], W = WORLDS.map(w => ({ ...w }));
const PLAN = [0, 2, 1, 3, 5, 4, 8, 6, 7, 1, 3, 2, 5, 6, 7, 8, 4, 7, 5, 1, 6, 4, 3, 9];
let nSec = 0;
const plat = (x, y, w, o) => plats.push({ x, y, w, ox: x, ...o }), tok = (x, y) => tokens.push({ x, y, i: tokens.length, s: SKILLS[tokens.length] }), sec = (x, y) => secrets.push({ x, y, ...SECRETS[nSec++] });
const enemy = (k, a, b, y = 0) => foes.push({ k, a, b, x: (a + b) / 2, y, y0: y, dir: -1, hp: FOES[k].hp, z: k === "boss" ? 2.1 : 1 });
const SECT = [
  x => { signs.push([x - 330, "RUN THIS WAY", "somebody has to turn the lights on"], [x + 60, "JUMP", "twice, if one is not enough"]); tok(x + 60, -185); plat(x + 270, -108, 150); tok(x + 345, -160); },
  x => { plat(x + 110, -108, 130); plat(x + 300, -205, 140); tok(x + 370, -258); enemy("creep", x + 90, x + 560); },
  x => { gaps.push({ x: x + 230, w: 150 }); sec(x + 90, -185); tok(x + 305, -165); enemy("mail", x + 430, x + 600, -46); },
  x => { springs.push(x + 150); plat(x + 235, -300, 180); sec(x + 325, -345); tok(x + 150, -240); enemy("cable", x + 300, x + 580); },
  x => { gaps.push({ x: x + 130, w: 130 }, { x: x + 370, w: 130 }); tok(x + 315, -118); coffees.push({ x: x + 575, y: -40 }); },
  x => { plat(x + 210, -112, 210); tok(x + 315, -165); enemy("rain", x + 90, x + 560, -46); },
  x => { gaps.push({ x: x + 185, w: 270 }); plat(x + 250, -24, 110, { mv: 78 }); tok(x + 320, -170); },
  x => { plat(x + 80, -98, 115); plat(x + 235, -188, 115); plat(x + 390, -280, 125); sec(x + 452, -328); tok(x + 292, -238); enemy("creep", x + 60, x + 380); },
  x => { plat(x + 180, -112, 130); tok(x + 245, -165); enemy("mail", x + 80, x + 330, -46); enemy("mail", x + 380, x + 600, -60); coffees.push({ x: x + 420, y: -160 }); },
  x => { plat(x + 40, -108, 120); tok(x + 100, -160); enemy("boss", x + 150, x + 590, -36); }
];
let X = 430;
W.forEach((w, i) => { w.x0 = i ? X : -1200; w.gate = i ? X + 210 : 0; X += i ? 420 : 60; SHOWS.filter(s => s.w === i).forEach(s => { const n = SHOWS.indexOf(s); s.n0 = n; SECT[PLAN[n]](X); X += 650; s.x = X + 285; X += 560; s.on = save.lit.includes(s.id); s.L = s.on ? 1 : 0; s.cue = s.x - 222; }); w.x1 = X; });
const END = X + 900; W[4].x1 = END + 2000; tok(X + 260, -120);
tokens.forEach(t => t.got = save.sk.includes(t.s)); secrets.forEach(s => s.got = save.sec.includes(s.id));
SHOWS.forEach(s => { if (s.n) { s.img = new Image(); } });
const loadImg = s => { if (s.img && !s.img.src) s.img.src = `img/${s.id}-t.jpg`; };

// ---- view
let cap = 2, slow = 0, seen = 0, VW = 0, VH = 0, Z = 1, dpr = 1, gy = 0, gyT = 0, H = 0, WW = 0;
function size() {
  WW = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, cap); cv.width = Math.round(WW * dpr); cv.height = Math.round(H * dpr);
  Z = Math.max(H / 660, .5); if (WW / Z < 450) Z = WW / 450; if (H / Z > 1000) Z = H / 1000; VW = WW / Z; VH = H / Z;
  $("ticket").classList.toggle("up", touch || H < 560); $("pad").hidden = !(touch && mode === "play"); tiles.clear(); ground(); if (mode === "play") hud();
}
function ground() { gyT = VH - (mode === "title" ? $("panel").offsetHeight / Z : touch ? (H > WW ? 178 / Z : 92) : 156); if (!gy || calm) gy = gyT; }

// ---- cached parallax
const tiles = new Map();
function layer(w, i) {
  const k = w * 10 + i; let t = tiles.get(k);
  if (!t) { const s = Math.min(Z * dpr, 1.6), e = document.createElement("canvas"); e.width = Math.round(TW * s); e.height = Math.round(TH * s); const q = e.getContext("2d"); q.scale(e.width / TW, e.height / TH); q.beginPath(); q.rect(0, 0, TW, TH); q.clip(); LAYERS[w][i][1](q, rng(91 + k * 17)); t = { e, p: LAYERS[w][i][0] }; tiles.set(k, t); for (const o of tiles.keys()) if (Math.abs((o / 10 | 0) - w) > 1) tiles.delete(o); }
  return t;
}
function backdrop(w, a) {
  const P = PAL[w]; c.globalAlpha = a; const g = c.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, P.sky[0]); g.addColorStop(.6, P.sky[1]); g.addColorStop(1, P.sky[2]); c.fillStyle = g; c.fillRect(0, 0, VW, VH);
  const sx = VW * .74, up = camY * .15;
  if (w === 0) { c.globalAlpha = a * .3; dot(c, sx, gy - 330 + up, 92, "#fff6da"); c.globalAlpha = a; dot(c, sx, gy - 330 + up, 62, "#fff6da"); }
  if (w === 1) { dot(c, VW * .2, gy - 420 + up, 40, "#ffe9c9"); dot(c, VW * .2 + 15, gy - 430 + up, 36, "#43196c"); c.save(); c.globalCompositeOperation = "lighter"; for (let i = 0; i < 3; i++) { const b = Math.sin(T * .35 + i * 2) * .5, x0 = VW * (.15 + i * .35); c.globalAlpha = a * .1; poly(c, [x0 - 8, gy, x0 + 8, gy, x0 + Math.sin(b) * 800 + 70, gy - 760, x0 + Math.sin(b) * 800 - 70, gy - 760], "#ffcfa0"); } c.restore(); }
  if (w === 2) { c.globalAlpha = a * .35; dot(c, VW * .6, gy - 150 + up, 230, "#ffe0ae"); c.globalAlpha = a; dot(c, VW * .6, gy - 150 + up, 170, "#ffefcf"); }
  if (w === 3) { c.strokeStyle = "#cfd0c0"; c.lineWidth = 1; c.beginPath(); const o = -(cam * .08) % 46; for (let x = o; x < VW; x += 46) { c.moveTo(x, 0); c.lineTo(x, gy); } for (let y = gy; y > 0; y -= 46) { c.moveTo(0, y); c.lineTo(VW, y); } c.stroke(); }
  if (w === 4) aurora(c, VW, gy, T, a * (.75 + litIn(4) * .25), cam);
  c.globalAlpha = a; for (let i = 0; i < 3; i++) { const t = layer(w, i), o = -((cam * t.p) % TW + TW) % TW; for (let x = o; x < VW; x += TW) c.drawImage(t.e, x, gy - TH + 2 + camY * t.p, TW + .6, TH); }
  c.globalAlpha = 1;
}
const litIn = w => { const a = SHOWS.filter(s => s.w === w); return a.filter(s => s.on).length / a.length; };
const worldAt = x => { for (let i = 4; i > 0; i--) if (x >= W[i].x0 + 210) return i; return 0; };

// ---- player
let mode = "title", T = 0, cam = 0, camY = 0, paused = false, idle = 0, said = false, startT = 0, finale = 0, curW = -1, near = null, sayT = 0;
const p = { x: 0, y: 0, vx: 0, vy: 0, dir: 1, ph: 0, run: 0, air: false, jumps: 0, coy: 0, buf: 0, inv: 0, boost: 0, float: false };
const STATS = { producer: [395, 830, 0], director: [345, 830, 1], maker: [345, 965, 0] };
const key = {}, parts = [], floats = [];
const inGap = (x, m = 0) => gaps.find(g => x > g.x + m && x < g.x + g.w - m);
function jump() { p.buf = .13; idle = 0; }
function burst(x, y, n, cols, pow = 420) { if (calm) n = n / 4; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = pow * (.35 + Math.random() * .75); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1.1 + Math.random() * 1.3, f: cols[i % cols.length], r: Math.random() * 6, s: 4 + Math.random() * 6 }); } }
function say(s, d) { $("say").textContent = s; $("say").classList.add("on"); sayT = d || 1.6 + s.length * .045; }
const pick = a => a[Math.random() * a.length | 0];
const CONF = [[RED, "#fff6da", "#27b3b0", "#f2b63c"], ["#ffb35c", "#ff6aa8", "#8fe3ff", "#ffffff"], ["#ffffff", "#ffd9ad", RED, "#5b2fb0"], [RED, "#0d0c0b", "#27b3b0", "#f2b63c"], ["#3dffb0", "#ffffff", "#ffd48a", RED]];

function light(s) {
  if (s.on) return; s.on = true; if (!save.lit.includes(s.id)) save.lit.push(s.id); loadImg(s); Snd.play("lit"); burst(s.x - 160, -330, 34, CONF[s.w]); burst(s.x + 160, -330, 34, CONF[s.w]); hud(); store(); Snd.scene(s.w, SHOWS.filter(q => q.w === s.w && q.on).length);
}
function step(d) {
  const [sp, jv, fl] = STATS[save.ch], boost = p.boost > 0 ? 1.4 : 1, want = (key.r ? 1 : 0) - (key.l ? 1 : 0);
  if (want) { p.dir = want; idle = 0; } const acc = p.air ? 2100 : 3000; if (p.inv < 1.05) p.vx += clamp(want * sp * boost - p.vx, -acc * d, acc * d);
  p.inv = Math.max(0, p.inv - d); p.boost = Math.max(0, p.boost - d); p.coy -= d; p.buf -= d;
  if (p.buf > 0 && (p.coy > 0 || p.jumps < 2)) { const dbl = p.coy <= 0; p.vy = -jv * (dbl ? .9 : 1); p.jumps = dbl ? 2 : 1; p.coy = 0; p.buf = 0; p.air = true; p.on = null; Snd.play(dbl ? "jump2" : "jump"); if (dbl) for (let i = 0; i < 7; i++) parts.push({ x: p.x + (Math.random() - .5) * 30, y: p.y, vx: (Math.random() - .5) * 120, vy: 60 + Math.random() * 60, l: .4, f: "#ffffff", r: 0, s: 5, puff: 1 }); }
  if (!key.j && p.vy < -260 && !p.sprung) p.vy += 3000 * d; if (p.vy >= 0) p.sprung = false;
  p.float = !!fl && p.air && p.vy > 40 && key.j; p.vy = Math.min(p.vy + 2250 * d, p.float ? 105 : 1150);
  const oy = p.y; p.x += p.vx * d; p.y += p.vy * d; p.x = clamp(p.x, -820, END + 330); let land = null;
  for (const q of plats) { if (q.mv) { const nx = q.ox + Math.sin(T * 1.1) * q.mv; if (p.on === q) p.x += (nx - q.x) * (d / Math.max(dtF, d)); } if (p.vy >= 0 && p.x > q.x - 11 && p.x < q.x + q.w + 11 && oy <= q.y + 7 && p.y >= q.y && !key.d) { land = q; p.y = q.y; } }
  const g = inGap(p.x, 7); if (!land && !g && p.y >= 0 && oy <= 26) { land = "g"; p.y = 0; } if (g && p.y > 12) p.x = clamp(p.x, g.x + 14, g.x + g.w - 14);
  if (land) { if (p.air && p.vy > 420) Snd.play("land"); p.vy = 0; p.air = false; p.jumps = 0; p.coy = .1; p.on = land; } else { if (p.y < 0 || g) p.air = true; p.on = null; if (p.coy <= 0 && p.jumps === 0) p.jumps = 1; }
  if (g && p.y > 190) { Snd.play("splash"); burst(g.x + g.w / 2, -4, 16, [PAL[curW].water, "#ffffff"], 380); p.x = g.x + g.w + 46; p.y = -70; p.vx = 0; p.vy = 0; p.inv = 1; say(pick(WET)); }
  p.run += (Math.min(1, Math.abs(p.vx) / 300) - p.run) * Math.min(1, d * 12); p.ph += Math.abs(p.vx) * d * .038;
  for (const x of springs) if (!p.air && Math.abs(p.x - x) < 26 && p.y > -4) { p.vy = -1290; p.air = true; p.jumps = 1; p.coy = 0; p.sprung = true; Snd.play("spring"); springT.set(x, T); }
  for (const t of tokens) if (!t.got && Math.abs(p.x - t.x) < 36 && Math.abs(p.y - 50 - t.y) < 62) { t.got = true; save.sk.push(t.s); floats.push({ x: t.x, y: t.y, s: t.s, l: 1.7 }); Snd.play("skill"); burst(t.x, t.y, 9, [RED, "#ffffff"], 220); }
  for (const s of secrets) if (!s.got && Math.abs(p.x - s.x) < 42 && Math.abs(p.y - 50 - s.y) < 68) { s.got = true; save.sec.push(s.id); Snd.play("secret"); burst(s.x, s.y, 26, ["#ffc93c", "#ffffff"], 330); say(s.s, 5.4); }
  for (const f of coffees) if (!f.got && Math.abs(p.x - f.x) < 34 && Math.abs(p.y - 50 - f.y) < 66) { f.got = true; p.boost = 6; Snd.play("coffee"); say("Coffee. Deadline mode."); }
  for (const f of foes) { if (f.dead) continue; const z = f.z, hw = 24 * z, top = f.y - 40 * z; if (Math.abs(p.x - f.x) < hw + 12 && p.y > top && p.y - 92 < f.y) {
    if (p.boost > 0 || (p.vy > 60 && oy < top + 24 * z)) { f.hp--; p.vy = p.boost > 0 ? p.vy : -620; p.jumps = 1; Snd.play("pop"); burst(f.x, f.y - 20 * z, 14, ["#ffffff", RED, "#8b45d6"], 300); if (f.hp <= 0 || p.boost > 0) { f.dead = true; save.foes++; say(FOES[f.k].win); } else { f.x += p.dir * 30; say(f.hp === 2 ? "\"Just one more thing...\"" : "\"And another tiny thing.\""); } }
    else if (p.inv <= 0) { p.inv = 1.4; p.vx = (p.x < f.x ? -1 : 1) * 330; p.vy = -430; p.air = true; Snd.play("hit"); say(pick(OUCH)); } } }
  for (const s of SHOWS) if (!s.on && (Math.abs(p.x - s.cue) < 34 || Math.abs(p.x - s.x) < 60)) light(s);
  if (!finale && p.x > END - 80) { finale = T; Snd.play("lit"); store(); }
}
const springT = new Map();

// ---- drawing the level
let dtF = 1 / 60;
function drawGround(w, x0, x1) {
  const P = PAL[w], bot = VH; let segs = [[x0, x1]];
  for (const g of gaps) { if (g.x > x1 || g.x + g.w < x0) continue; const l = segs.pop(); if (g.x > l[0]) segs.push([l[0], g.x]); segs.push([Math.max(g.x + g.w, x0), l[1]]);
    if (w === 3) { c.save(); c.beginPath(); c.rect(g.x, 14, g.w, bot); c.clip(); for (let a = 0; a < g.w; a += 18) for (let b = 14; b < 330; b += 18) box(c, g.x + a, b, 18, 18, ((a + b - 14) / 18) % 2 ? "#ffffff" : "#c9cabb"); c.restore(); }
    else { box(c, g.x, 40, g.w, bot, P.water); c.fillStyle = mix(P.water, "#ffffff", .3); c.beginPath(); c.moveTo(g.x, 60); for (let a = 0; a <= g.w; a += 10) c.lineTo(g.x + a, 40 + Math.sin(a * .07 + T * 3) * 5); c.lineTo(g.x + g.w, 54); c.fill(); } }
  for (const [a, b] of segs) { if (b <= a) continue; const n = b - a; box(c, a, 0, n, bot, P.ground);
    if (w === 0) { const f = "#1f4a4d"; for (let y = 30, k = 0; y < 330; y += 26, k++) for (let x = Math.floor(a / 52) * 52 + (k % 2) * 26; x < b; x += 52) { const q = Math.max(x, a), e = Math.min(x + 46, b); if (e > q) box(c, q, y, e - q, 20, f, 5); } }
    if (w === 1) for (let x = Math.ceil(a / 44) * 44; x < b - 8; x += 44) { box(c, x, 22, 10, 6, "#ffcf87", 3); if (!calm || 1) { c.globalAlpha = .14; dot(c, x + 5, 25, 13, "#ffcf87"); c.globalAlpha = 1; } }
    if (w === 2) { const f = "#541610"; for (let y = 24, k = 0; y < 330; y += 22, k++) for (let x = Math.floor(a / 60) * 60 + (k % 2) * 30; x < b; x += 60) { const q = Math.max(x, a), e = Math.min(x + 56, b); if (e > q) box(c, q, y, e - q, 18, f); } }
    if (w === 3) { c.strokeStyle = "#a9ab9a"; c.lineWidth = 1.2; c.beginPath(); for (let x = Math.ceil(a / 46) * 46; x < b; x += 46) { c.moveTo(x, 0); c.lineTo(x, 330); } for (let y = 46; y < 330; y += 46) { c.moveTo(a, y); c.lineTo(b, y); } c.stroke(); }
    if (w === 4) { for (let x = Math.ceil(a / 90) * 90; x < b - 40; x += 90) { const j = (x * 7 % 50 + 50) % 50; dot(c, x + 20, 70 + j, 24, "#123141", 11); dot(c, x + 16, 66 + j, 16, "#1a4153", 6); } }
    if (w === 4) { c.fillStyle = P.top; c.beginPath(); c.moveTo(a, -3); c.lineTo(b, -3); c.lineTo(b, 12); for (let x = b; x > a; x -= 14) c.quadraticCurveTo(x - 7, 25 + Math.sin(x) * 5, Math.max(a, x - 14), 12); c.fill(); }
    else { box(c, a, 0, n, 9, P.top); box(c, a, 9, n, 4, P.edge); } }
}
function thread(x0, x1) { // the red thread behind Luca
  const e = Math.min(p.x - 8 * p.dir, x1); if (e < x0) return; c.strokeStyle = curW === 2 ? BONE : RED; c.lineWidth = 3.4; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath();
  const Y = x => { const g = inGap(x), b = 19 + Math.sin(x * .021) * 4 + Math.sin(x * .053) * 2.4; return g ? b + Math.sin((x - g.x) / g.w * Math.PI) * 17 : b; }; let s = Math.max(x0, -420); s = Math.floor(s / 12) * 12; c.moveTo(s, Y(s));
  for (let x = s; x < e - 46; x += 12) c.lineTo(x, Y(x)); c.quadraticCurveTo(e - 28, Y(e - 40) + (p.air ? 6 : 2), e - 6, p.y - 46); c.stroke();
  for (const s of SHOWS) if (s.on && s.cue > x0 - 40 && s.cue < x1 + 40 && s.cue < e) { c.beginPath(); c.ellipse(s.cue - 9, 13, 10, 6, .5, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(s.cue + 9, 13, 10, 6, -.5, 0, TAU); c.stroke(); }
}
function drawPlat(q, w) {
  const P = PAL[w]; c.save(); c.translate(q.x, q.y); const n = q.w;
  if (w === 0) { box(c, 0, 0, n, 24, P.plat, 4); box(c, 0, 0, n, 7, P.platTop, 3); for (const x of [7, n - 17]) box(c, x, 10, 10, 10, "#8d3319", 2); }
  if (w === 1) { box(c, 0, 0, n, 7, P.platTop, 3); for (let x = 4; x < n - 10; x += 22) line(c, [x, 24, x + 11, 8, x + 22, 24], "#b48af0", 3); box(c, 0, 23, n, 5, P.plat, 2); }
  if (w === 2) { for (let x = 0; x < n; x += 20) box(c, x, 5, Math.min(20, n - x), 21, x % 40 ? "#fff3df" : RED, [0, 0, 9, 9]); box(c, -3, 0, n + 6, 8, "#3b0d0a", 3); }
  if (w === 3) { box(c, 0, 0, n, 24, "#ffffff"); c.strokeStyle = RED; c.lineWidth = 2; c.strokeRect(0, 0, n, 24); for (const [a, b] of [[0, 0], [n, 0], [0, 24], [n, 24], [n / 2, 0], [n / 2, 24]]) { box(c, a - 4, b - 4, 8, 8, "#ffffff"); c.strokeRect(a - 4, b - 4, 8, 8); } }
  if (w === 4) { box(c, 0, 4, n, 16, "#8f2c1b", 2); for (let x = 16; x < n; x += 26) box(c, x, 6, 2, 13, "#5e1a0e"); c.fillStyle = P.platTop; c.beginPath(); c.moveTo(-5, 5); c.quadraticCurveTo(-4, -4, 8, -3); c.lineTo(n - 8, -3); c.quadraticCurveTo(n + 5, -4, n + 5, 5); for (let x = n + 5; x > 0; x -= 20) c.quadraticCurveTo(x - 10, 14, x - 20, 5); c.fill(); if (q.mv) for (const x of [16, n - 16]) line(c, [x, 20, x, 26], "#5e1a0e", 6); }
  c.restore();
}
function gate(i) {
  const w = W[i], P = PAL[i], x = w.gate; c.save(); c.translate(x, 0); for (const q of [-150, 134]) { box(c, q, -250, 16, 250, i === 3 ? INK : "#17161a"); box(c, q - 8, -8, 32, 8, "#17161a"); } box(c, -172, -300, 344, 78, i === 2 ? INK : RED, 4); let z = 54; c.font = z + "px Anton"; z = Math.min(z, z * 312 / c.measureText(w.name.toUpperCase()).width); label(c, w.name.toUpperCase(), 0, -261 + z * .37, z, i === 2 ? RED : i === 3 ? INK : "#fff6e4"); for (let k = 0; k < 15; k++) dot(c, -161 + k * 23, -229, 3.2, (k + (T * 4 | 0)) % 3 ? "#ffd9a0" : "#ffffff"); c.restore();
}
function world() {
  const x0 = cam, x1 = cam + VW, cw = worldAt(cam + VW * .5); let a = 0, w2 = -1;
  for (let i = 1; i < 5; i++) { const m = W[i].x0 + 210, d = (cam + VW * .5 - m) / 360 + .5; if (d > 0 && d < 1) { a = d; w2 = i; } }
  if (w2 > 0) { backdrop(w2 - 1, 1); backdrop(w2, a); } else backdrop(cw, 1);
  c.save(); c.translate(-cam, gy + camY); const see = (x, m) => x > x0 - m && x < x1 + m, edge = W.findIndex((w, i) => i && w.x0 + 210 > x0 && w.x0 + 210 < x1), wx = x => worldAt(x);
  if (mode !== "title") for (const [x, h, s] of signs) if (see(x, 200)) { line(c, [x, 0, x, -80], "#5a3b1d", 7); box(c, x - 86, -128, 172, 60, BONE, 3); label(c, touch && h === "JUMP" ? "TAP JUMP" : h, 0 + x, -96, 27, "#c42f00"); c.font = "600 12.5px Inter, sans-serif"; const ws = s.split(" "); let l = "", ls = []; ws.forEach(q => { if (c.measureText(l + q).width > 160) { ls.push(l); l = ""; } l += q + " "; }); ls.push(l); if (ls.length < 2) label(c, s, x, -78, 12.5, INK, "Inter"); else { c.fillStyle = BONE; c.fillRect(x - 86, -72, 172, 20); ls.forEach((q, i) => label(c, q.trim(), x, -79 + i * 15, 12.5, INK, "Inter")); } }
  for (let i = 1; i < 5; i++) if (see(W[i].gate, 260)) gate(i);
  for (const s of SHOWS) { if (Math.abs(s.x - cam - VW / 2) < VW + 900) loadImg(s); if (!see(s.x, 420)) continue; const L = mode === "title" ? 1 : s.L; c.save(); c.translate(s.x, 0); stage(c, s, L, T, s.img); if (L > .25) for (let i = 0; i < 9; i++) { const l = clamp((L - .25) * 2.4 - i * .1, 0, 1), px = i < 4 ? -318 + i * 25 : 196 + (i - 4) * 25; if (l) person(c, px, 5, .98 * l, f => f, { i: i + s.n0, arm: .5 + .5 * Math.sin(T * 6 + i * 1.7), hop: Math.abs(Math.sin(T * 5.4 + i)) * 9, skirt: i % 3 === 0 }); } c.restore(); if (mode !== "title") cueBox(c, s.cue, s.on, T); }
  if (see(END + 160, 700)) { c.save(); c.translate(END + 190, 0); lighthouse(c, finale ? clamp((T - finale) / 1.2, 0, 1) : 0, T); c.restore(); }
  // ground, split where two worlds meet
  if (edge > 0) { const m = W[edge].x0 + 210; c.save(); c.beginPath(); c.rect(x0, -40, m - x0, VH + 60); c.clip(); drawGround(edge - 1, x0 - 5, m + 5); c.restore(); c.save(); c.beginPath(); c.rect(m, -40, x1 - m, VH + 60); c.clip(); drawGround(edge, m - 5, x1 + 5); c.restore(); } else drawGround(wx(x0), x0 - 5, x1 + 5);
  if (mode === "title") { c.restore(); return; }
  thread(x0, x1);
  for (const x of springs) if (see(x, 60)) { const q = T - (springT.get(x) || -9), k = q < .35 ? Math.sin(q * 30) * (1 - q / .35) * 8 : 0; box(c, x - 26, -13 - k, 52, 9, RED, 4); line(c, [x - 16, 0, x + 14, -4 - k * .5, x - 14, -9 - k * .8, x + 16, -12 - k], "#17161a", 3); label(c, "BOUNCE", x, -30, 15, curW === 3 || curW === 0 ? INK : BONE); }
  for (const q of plats) if (see(q.x + q.w / 2, 200)) drawPlat(q, wx(q.x));
  for (const t of tokens) if (!t.got && see(t.x, 40)) { c.save(); c.translate(t.x, t.y + Math.sin(T * 3 + t.i) * 5); const k = Math.abs(Math.cos(T * 2 + t.i)) * .75 + .25; c.scale(k, 1); poly(c, [0, -20, 18, 0, 0, 20, -18, 0], INK); poly(c, [0, -16, 14, 0, 0, 16, -14, 0], RED); poly(c, [0, -16, 14, 0, 0, 0], "#ff9166"); c.restore(); }
  for (const s of secrets) if (!s.got && see(s.x, 60)) { c.save(); c.translate(s.x, s.y); secret(c, s.id, T); c.restore(); }
  for (const f of coffees) if (!f.got && see(f.x, 40)) { c.save(); c.translate(f.x, f.y + Math.sin(T * 3) * 4); poly(c, [-13, -16, 13, -16, 10, 18, -10, 18], "#fff6e4"); box(c, -15, -21, 30, 7, "#17161a", 2); box(c, -12, -6, 24, 11, RED); curve(c, "M-4 -26 q5 -6 0 -12 M5 -26 q5 -6 0 -12", 0, "#ffffff", 2.4); c.restore(); }
  for (const f of foes) if (!f.dead && see(f.x, 90)) { foe(c, f, T); const n = FOES[f.k].name; c.font = "700 14px Inter, sans-serif"; const m = c.measureText(n).width / 2 + 8, y = f.y - (f.k === "boss" ? 104 : f.k === "rain" ? 66 : 58); box(c, f.x - m, y - 15, m * 2, 21, INK, 10); label(c, n, f.x, y, 14, "#ffffff", "Inter"); }
  // Luca
  if (p.boost > 0) for (let i = 1; i < 4; i++) { c.globalAlpha = .2 / i; c.save(); c.translate(p.x - p.vx * .035 * i, p.y); luca(c, { ch: save.ch, dir: p.dir, ph: p.ph - i * .5, run: p.run, air: p.air, vy: p.vy, t: T }); c.restore(); c.globalAlpha = 1; }
  if (!p.air) { c.globalAlpha = .22; dot(c, p.x, p.y + 1, 22, "#000000", 4); c.globalAlpha = 1; }
  if (p.inv <= 0 || p.inv > 1.2 || T * 14 % 2 < 1.3) { c.save(); c.translate(p.x, p.y); luca(c, { ch: save.ch, dir: p.dir, ph: p.ph, run: p.run, air: p.air, vy: p.vy, t: T, blink: T % 3.4 < .12, float: p.float, wave: finale && T - finale > .5 && p.run < .1 }); c.restore(); }
  for (const q of parts) { c.save(); c.globalAlpha = clamp(q.l * 2, 0, 1); c.translate(q.x, q.y); if (q.puff) dot(c, 0, 0, q.s, q.f); else { c.rotate(q.r); box(c, -q.s / 2, -q.s / 3, q.s, q.s * .66, q.f); } c.restore(); }
  for (const f of floats) { c.globalAlpha = clamp(f.l * 2, 0, 1); c.font = "700 17px Inter, sans-serif"; const m = c.measureText("+ " + f.s).width / 2 + 12; box(c, f.x - m, f.y - 20, m * 2, 29, INK, 14); label(c, "+ " + f.s, f.x, f.y, 17, "#ffffff", "Inter"); c.globalAlpha = 1; }
  c.restore();
  if (wx(cam + VW * .5) === 4) { c.fillStyle = "#ffffff"; for (let i = 0; i < 70; i++) { const z = .4 + (i % 5) * .22, sx = ((i * 137.5 - cam * z * .6 + Math.sin(T + i) * 14) % VW + VW) % VW, sy = ((i * 91.7 + T * 46 * z) % (gy + 20)); c.globalAlpha = .35 + z * .4; c.beginPath(); c.arc(sx, sy, 1.1 + z * 1.5, 0, TAU); c.fill(); } c.globalAlpha = 1; }
}

// ---- loop
let last = 0, castT = 0;
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min((now - last) / 1000 || 0, .05); last = now; if (paused || document.hidden) return;
  if (cap > 1.2 && ++seen > 40) { slow += dt > .026 ? 1 : -1; if (slow < 0) slow = 0; if (slow > 50) { slow = 0; seen = 0; cap = cap > 1.5 ? 1.5 : 1; size(); } } // slower phones get a lighter picture
  tickGame(dt);
}
function tickGame(dt) {
  T += dt; dtF = dt || 1 / 60; gy += (gyT - gy) * Math.min(1, dt * 6);
  if (mode === "title") { if (!calm) titleX += dt * 95; cam = titleX - VW / 2; camY = 0; if (titleX > SHOWS[23].x + 400) titleX = SHOWS[0].x; drawCast(); }
  else {
    for (let r = dt; r > 0; r -= 1 / 120) step(Math.min(r, 1 / 120));
    for (const q of plats) if (q.mv) q.x = q.ox + Math.sin(T * 1.1) * q.mv;
    for (const f of foes) { if (f.dead) continue; f.x += f.dir * (f.k === "creep" ? 46 : f.k === "boss" ? 74 : 62) * dt; if (f.x < f.a) f.dir = 1; if (f.x > f.b) f.dir = -1; if (f.k === "mail") f.y = f.y0 + Math.sin(T * 2.4 + f.a) * 20; if (f.k === "boss") f.y = f.y0 + Math.abs(Math.sin(T * 2)) * -34; }
    for (const s of SHOWS) if (s.on && s.L < 1) s.L = Math.min(1, s.L + dt / 1.1);
    for (const q of parts) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += (q.puff ? 0 : 520) * dt; q.vx *= 1 - dt * 1.4; q.r += dt * 5; q.l -= dt; } for (let i = parts.length; i--;) if (parts[i].l <= 0 || parts[i].y > 40) parts.splice(i, 1);
    for (const f of floats) { f.y -= 46 * dt; f.l -= dt; } if (floats.length && floats[0].l <= 0) floats.shift();
    let tx = p.x - VW * (VW < 620 ? .4 : .38) + p.dir * VW * .05; if (near && VW < 620) tx = lerp(tx, near.x - VW / 2, .7 * clamp((250 - Math.abs(p.x - near.x)) / 90, 0, 1)); cam += (tx - cam) * Math.min(1, dt * 7); cam = clamp(cam, -1000, END + 420 - VW * .55); const ty = Math.max(0, -p.y - (gy - 285)); camY += (ty - camY) * Math.min(1, dt * 5);
    const w = worldAt(p.x); if (w !== curW) { curW = w; banner(w); Snd.scene(w, SHOWS.filter(s => s.w === w && s.on).length); }
    const n = SHOWS.find(s => s.on && s.L > .55 && Math.abs(p.x - s.x) < 300) || null; if (n !== near) { near = n; if (n) { $("ticket").querySelector("h3").textContent = n.t; $("ticket").querySelector("p").textContent = n.line; } $("ticket").classList.toggle("on", !!n); if (n) $("banner").classList.remove("on"); }
    idle += dt; if (idle > 14 && !said && !finale) { said = true; say("Take your time. I bill by the project."); }
    if (sayT > 0) { sayT -= dt; const e = $("say"), sx = (p.x - cam) * Z, sy = (gy + camY + p.y - 128) * Z, hw = e.offsetWidth / 2; e.style.transform = `translate(${clamp(sx - hw, 8, WW - hw * 2 - 8)}px,${Math.max(62, sy - e.offsetHeight)}px)`; if (sayT <= 0) e.classList.remove("on"); }
    if (finale) { const f = T - finale; if (!calm && f < 9 && Math.random() < dt * 5) { const x = cam + Math.random() * VW; Snd.play("boom"); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, v = 210 + Math.random() * 60; parts.push({ x, y: -330 - (i ? 0 : 0) - (x * 7 % 130), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, l: 1.2, f: CONF[4][(x | 0) % 4], r: a, s: 5, puff: 1 }); } } if (f > 3 && !finale.shown && !shownEnd) { shownEnd = true; endScreen(); } }
    trackPos(); if ((castT += dt) > 4) { castT = 0; store(); }
  }
  c.setTransform(Z * dpr, 0, 0, Z * dpr, 0, 0); world();
}
let titleX = SHOWS[7].x - 60, shownEnd = false;

// ---- title cast
CHARS.forEach(q => { const b = document.createElement("button"); b.setAttribute("role", "radio"); b.dataset.c = q.id; b.setAttribute("aria-label", q.name + ". " + q.perk); b.append(document.createElement("canvas")); b.onclick = () => choose(q.id); $("cast").append(b); });
function choose(id) { save.ch = id; const q = CHARS.find(a => a.id === id); $("cname").textContent = q.name; $("cperk").textContent = q.perk; document.querySelectorAll("#cast button").forEach(b => b.setAttribute("aria-checked", b.dataset.c === id)); store(); if (mode === "title") ground(); }
$("cast").addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (CHARS.findIndex(q => q.id === save.ch) + d + 3) % 3; choose(CHARS[i].id); $("cast").children[i].focus(); });
function drawCast() { document.querySelectorAll("#cast canvas").forEach((e, i) => { const w = Math.round(e.clientWidth), h = Math.round(e.clientHeight), q = e.getContext("2d"), on = CHARS[i].id === save.ch; if (e.width !== Math.round(w * dpr)) { e.width = Math.round(w * dpr); e.height = Math.round(h * dpr); } const s = w / 130 * dpr * (on ? 1.06 : .74); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, e.width, e.height); q.translate(e.width / 2, e.height - 6 * dpr); q.scale(s, s); if (on) poly(q, [-7, -141, 7, -141, 0, -130], "#ffffff"); q.globalAlpha = .25; dot(q, 0, 1, 25, "#000000", 4); q.globalAlpha = 1; luca(q, { ch: CHARS[i].id, ph: T * 8.6 + i * 1.3, run: calm ? 0 : on ? 1 : .72, t: T + i, blink: (T + i) % 3.4 < .12 }); }); }

// ---- interface
function hud() { $("nlit").textContent = save.lit.length; const e = $("track"); if (e.clientWidth < 80) return; const n = e.clientWidth, at = x => 10 + (n - 20) * clamp(x / END, 0, 1); let d = `M10 22`; for (let x = 10; x <= n - 10; x += 6) d += ` L${x} ${(22 + Math.sin(x * .09) * 4).toFixed(1)}`; e.innerHTML = `<svg><path d="${d}" fill="none" stroke="#0d0c0b" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e6e7d8" stroke-width="3" stroke-linecap="round"/>${SHOWS.map(s => `<circle cx="${at(s.x)}" cy="${22 + Math.sin(at(s.x) * .09) * 4}" r="${s.on ? 7.5 : 5}" fill="${s.on ? RED : "#0d0c0b"}" stroke="#e6e7d8" stroke-width="2"/>`).join("")}<path id="me" d="M-8 -12H8L0 0Z" fill="#fff" stroke="#0d0c0b" stroke-width="2"/></svg>`; hud.at = at; }
function trackPos() { const m = $("me"); if (m) { const x = hud.at(p.x); m.setAttribute("transform", `translate(${x} ${12 + Math.sin(x * .09) * 4})`); } }
let bt; function banner(w) { const e = $("banner"), q = W[w]; e.dataset.w = w; e.children[0].textContent = q.name; e.children[1].textContent = q.script; e.children[2].textContent = q.sub; e.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => e.classList.remove("on"), 2300); }
function start(x, snd) {
  if (snd != null) sound(snd); mode = "play"; $("title").hidden = true; $("hud").hidden = false; $("pad").hidden = !touch; startT = startT || Date.now(); finale = 0; Object.assign(p, { x: x == null ? (save.x > 700 && save.x < END - 300 ? save.x : 0) : x, y: 0, vx: 0, vy: 0, dir: 1, inv: 1 }); while (inGap(p.x)) p.x += 40; if (Math.abs(p.x - cam) > VW * 1.5) cam = p.x - VW * .4; curW = x == null ? -1 : worldAt(p.x); ground(); hud(); near = null; $("ticket").classList.remove("on"); Snd.scene(worldAt(p.x), 1); if (document.activeElement) document.activeElement.blur();
}
function sound(v) { Snd.set(v); $("snd").setAttribute("aria-pressed", Snd.on); $("snw").setAttribute("d", Snd.on ? "M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12" : "M17 9.5l5 5M22 9.5l-5 5"); }
$("play").onclick = () => start(null, true); $("mute").onclick = () => start(null, false); $("skip").onclick = () => open("work"); $("snd").onclick = e => { sound(!Snd.on); e.currentTarget.blur(); };
$("bwork").onclick = () => open("work"); $("babout").onclick = () => open("about"); $("topen").onclick = () => near && show(near.id);
$("reset").onclick = () => { try { localStorage.removeItem(KEY); } catch (e) {} mode = "gone"; location.hash = ""; location.reload(); };

const DLG = ["card", "work", "about", "contact"];
function open(id) { DLG.forEach(d => { if (d !== id && $(d).open) $(d).close(); }); if (id === "work") work(); if (id === "about") about(); if (id === "contact" && !shownEnd) $("score").hidden = true; for (const k in key) key[k] = 0; const e = $(id); if (!e.open) e.showModal(); e.scrollTop = 0; paused = true; Snd.duck(1); if (id !== "card") hash(id); }
function hash(h) { if (location.hash.slice(1) !== h) try { history.replaceState(null, "", h ? "#" + h : location.pathname + location.search); } catch (e) {} }
DLG.forEach(d => { $(d).addEventListener("close", () => { if (!DLG.some(q => $(q).open)) { paused = false; last = performance.now(); idle = 0; Snd.duck(0); hash(""); if (mode !== "title") hud(); } }); const shut = e => { if (d === "card" && backTo) { e.preventDefault(); const b = backTo; backTo = null; open(b); $(b).scrollTop = wy; } else $(d).close(); }; $(d).querySelector("[data-x]").onclick = shut; $(d).addEventListener("cancel", shut); });
document.addEventListener("click", e => { const g = e.target.closest("[data-go]"); if (!g) return; if (g.dataset.go === "play") { DLG.forEach(d => $(d).open && $(d).close()); if (mode === "title") start(null, null); } else open(g.dataset.go); });
let backTo = null, wy = 0;
const ff = `<svg class="ff" viewBox="0 0 24 15" aria-hidden="true"><path d="M0 0l11 7.5L0 15zM12 0l11 7.5L12 15z"/></svg>`;
function poster(s, w, h) { const e = document.createElement("canvas"); e.width = w; e.height = h; const q = e.getContext("2d"), P = PAL[s.w], z = h / 440; q.scale(z, z); const vw = w / z, g = q.createLinearGradient(0, 0, 0, 410); g.addColorStop(0, P.sky[0]); g.addColorStop(.6, P.sky[1]); g.addColorStop(1, P.sky[2]); q.fillStyle = g; q.fillRect(0, 0, vw, 440); LAYERS[s.w].forEach(([, f], i) => { q.save(); q.translate(-(s.n0 * 97 + i * 160) % 600, 412 - TH); q.beginPath(); q.rect(0, 0, TW, TH); q.clip(); f(q, rng(91 + (s.w * 10 + i) * 17)); q.restore(); }); if (s.w === 4) aurora(q, vw, 412, 3, 1, s.n0 * 300); q.translate(vw / 2, 412); stage(q, { ...s, t: "" }, 1, 1.3, null); for (let i = 0; i < 10; i++) person(q, (i < 5 ? -330 + i * 27 : 205 + (i - 5) * 27), 6, 1, f => f, { i: i + s.n0, arm: i % 3 / 2, hop: i % 3 * 6, skirt: i % 3 === 0 }); box(q, -vw / 2, 0, vw, 30, P.ground); box(q, -vw / 2, 0, vw, 7, P.top); e.setAttribute("role", "img"); e.setAttribute("aria-label", "Illustration of " + s.t); return e; }
function show(id, from) {
  const s = SHOWS.find(q => q.id === id); if (!s) return; backTo = from || null; if ($("work").open) wy = $("work").scrollTop; $("ct").textContent = s.t; $("cs").textContent = s.script; $("cr").textContent = s.role; $("cq").textContent = s.line; $("cb").textContent = s.body;
  $("cf").innerHTML = s.facts.map(f => `<li>${ff}<span>${f}</span></li>`).join(""); const ph = $("cph"); ph.className = "ph n" + s.n; ph.innerHTML = "";
  if (s.n) for (let i = 1; i <= s.n; i++) { const f = document.createElement("figure"); f.innerHTML = `<img src="img/${s.id}-${i}.jpg" alt="${s.cap[i - 1]}, ${s.t}" width="800" height="533" style="object-position:${(s.pos || [])[i - 1] || "50% 50%"}"><figcaption>${s.cap[i - 1]}</figcaption>`; ph.append(f); } else { const f = document.createElement("figure"); f.append(poster(s, 1120, 630)); ph.append(f); }
  const i = SHOWS.indexOf(s), nx = SHOWS[(i + 1) % 24], A = $("ca"); A.innerHTML = [s.link, s.link2].filter(Boolean).map(([t, u], j) => `<a class="btn ${j ? "o" : "r"}" href="${u}" target="_blank" rel="noopener">${t}</a>`).join("") + (from ? `<button id="cgo">Take me there in the game</button><button class="o" id="cnx">Next: ${nx.t}</button>` : `<button id="cbk">Back to the game</button>`);
  if (from) { $("cgo").onclick = () => { backTo = null; $("card").close(); start(s.x - 420, null); }; $("cnx").onclick = () => show(nx.id, from); } else $("cbk").onclick = () => $("card").close(); open("card"); hash(s.id);
}
function work() {
  if (!$("tiles").children.length) { $("tiles").innerHTML = W.map((w, i) => `<section class="grp"><h3>${w.name}</h3><p>${w.sub}</p><div class="tiles">${SHOWS.filter(s => s.w === i).map(s => `<button class="tile" data-s="${s.id}">${s.n ? `<img src="img/${s.id}-t.jpg" alt="" loading="lazy" width="440" height="248">` : ""}<b>${s.t}</b><span>${s.role}</span></button>`).join("")}</div></section>`).join(""); document.querySelectorAll(".tile").forEach(b => { const s = SHOWS.find(q => q.id === b.dataset.s); if (!s.n) b.prepend(poster(s, 440, 248)); b.onclick = () => show(s.id, "work"); }); }
  document.querySelectorAll(".tile").forEach(b => { const on = save.lit.includes(b.dataset.s); let q = b.querySelector("i"); if (on && !q) { q = document.createElement("i"); q.textContent = "Lit"; b.append(q); } });
}
const row = (a, b, d, e) => `<div><time>${a}</time><b>${b}</b><p>${[d, e].filter(Boolean).join(". ")}</p></div>`, chip = a => a.map(s => `<li>${s}</li>`).join("");
function about() {
  $("key").innerHTML = CV.key.map(j => row(j[0], j[1], j[2], j[3])).join(""); $("ai").innerHTML = CV.ai.map(a => `<div><b><a href="${a[2]}" target="_blank" rel="noopener">${a[0]}</a></b><p>${a[1]}</p></div>`).join(""); $("jobs").innerHTML = CV.jobs.map(j => row(j[0], j[1], j[2], j[3])).join(""); $("edu").innerHTML = CV.edu.map(j => row(j[0], j[1], j[2])).join(""); $("langs").innerHTML = CV.langs.map(l => `<div><b>${l[0]}</b><p>${l[1]}</p></div>`).join(""); $("tools").innerHTML = chip(CV.tools); $("fields").innerHTML = chip(CV.fields); $("certs").innerHTML = chip(CV.certs); $("skills").innerHTML = SKILLS.map(s => `<li class="${save.sk.includes(s) ? "got" : ""}">${s}</li>`).join("");
  $("roles").innerHTML = CAST.map(s => `<div><canvas width="640" height="480" data-i="${s.id}"></canvas><b>${s.t}</b><p>${s.s}</p></div>`).join(""); document.querySelectorAll("#roles canvas").forEach((e, i) => { const q = e.getContext("2d"), f = CAST[i].bg; box(q, 0, 0, 640, 480, f); q.globalAlpha = .28; poly(q, [290, 0, 350, 0, 520, 480, 120, 480], "#ffffff"); q.globalAlpha = 1; box(q, 0, 424, 640, 56, mix(f, "#0d0c0b", .35)); q.translate(312, 432); q.scale(2.75, 2.75); player(q, e.dataset.i, i === 3 ? .6 : 1.2); });
  $("off").innerHTML = SECRETS.filter(s => ["drive", "chess", "camino"].includes(s.id)).map(s => `<div><canvas width="116" height="116" data-i="${s.id}"></canvas><div style="display:block;padding:0"><b>${s.t}</b><p>${s.s}</p></div></div>`).join(""); document.querySelectorAll("#off canvas").forEach(e => { const q = e.getContext("2d"); q.translate(58, 58); q.scale(2.1, 2.1); secret(q, e.dataset.i, 0); });
}
function endScreen() { const m = Math.max(1, Math.round((Date.now() - startT) / 60000)); $("score").hidden = false; $("score").innerHTML = `<div><b>${save.lit.length}/24</b>shows lit</div><div><b>${save.sk.length}/${SKILLS.length}</b>skills collected</div><div><b>${save.sec.length}/${SECRETS.length}</b>off duty secrets</div><div><b>${save.foes}</b>problems solved in ${m} min</div>`; $("ll").textContent = save.lit.length === 24 ? "Every show is lit and nobody asked where the toilets are. Imagine what we could do with a real brief." : "You made it to the lighthouse. Got an event, a campaign or an impossible Tuesday? Good. I like those."; open("contact"); }
$("cmail").onclick = () => window.open("https://www.linkedin.com/in/urbanluca/", "_blank", "noopener");

// ---- input
const MAP = { ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", ArrowDown: "d", KeyS: "d", ArrowUp: "j", KeyW: "j", Space: "j" };
addEventListener("keydown", e => { if (paused || mode !== "play" || e.metaKey || e.ctrlKey) return; const k = MAP[e.code]; if (k) { if (e.code === "Space" && document.activeElement?.closest?.("button")) return; e.preventDefault(); if (k === "j" && !e.repeat) jump(); key[k] = 1; } else if ((e.code === "KeyE" || e.code === "Enter") && near && !document.activeElement?.closest?.("button")) { e.preventDefault(); show(near.id); } });
addEventListener("keyup", e => { const k = MAP[e.code]; if (k) key[k] = 0; }); addEventListener("blur", () => { for (const k in key) key[k] = 0; });
// touch: slide a thumb between left and right, any finger on the right side of the screen jumps
const held = new Map(); function pads() { key.l = key.r = key.j = 0; for (const v of held.values()) key[v] = 1; $("bl").classList.toggle("dn", !!key.l); $("br").classList.toggle("dn", !!key.r); $("bj").classList.toggle("dn", !!key.j); }
const zone = e => { const a = $("br").getBoundingClientRect(), b = $("bl").getBoundingClientRect(); return e.clientX < a.right + 46 && e.clientY > b.top - 70 ? (e.clientX < (b.right + a.left) / 2 ? "l" : "r") : "j"; };
function down(e) { if (e.pointerType === "mouse" || mode !== "play") return; e.preventDefault(); if (!touch) { touch = true; document.body.classList.add("touch"); size(); } const k = zone(e); held.set(e.pointerId, k); if (k === "j") jump(); pads(); }
for (const e of [cv, $("pad")]) e.addEventListener("pointerdown", down); addEventListener("pointermove", e => { const k = held.get(e.pointerId); if (k && k !== "j") { const z = zone(e); if (z !== "j" && z !== k) { held.set(e.pointerId, z); pads(); } } });
for (const n of ["pointerup", "pointercancel"]) addEventListener(n, e => { if (held.delete(e.pointerId)) pads(); }); $("pad").addEventListener("contextmenu", e => e.preventDefault());
for (const [b, k] of [["bl", "l"], ["br", "r"], ["bj", "j"]]) $(b).addEventListener("click", e => { if (e.detail) return; if (k === "j") jump(); else { key[k] = 1; setTimeout(() => key[k] = 0, 400); } });

// ---- boot
addEventListener("resize", size); addEventListener("pagehide", store);
const route = () => { const h = location.hash.slice(1); if (DLG.includes(h) && h !== "card") open(h); else if (SHOWS.some(s => s.id === h)) show(h, "work"); };
if (touch) $("how").textContent = "Choose your Luca. Run with your left thumb, jump with your right."; if (save.x > 700) { $("play").textContent = "Continue with sound"; $("mute").textContent = "Continue muted"; }
choose(save.ch); size(); addEventListener("hashchange", route); route();
(document.fonts ? Promise.race([Promise.all(["48px Anton", "700 16px Inter"].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve()).finally(() => { size(); requestAnimationFrame(frame); });
window.__g = { p, key, SHOWS, save, jump, start, show, open, tick: tickGame, W, END, gaps, foes, secrets, tokens, get mode() { return mode; }, get near() { return near; }, pause: v => paused = v }; // for testing
}
