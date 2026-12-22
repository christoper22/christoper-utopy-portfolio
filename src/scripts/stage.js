// Intro (a paper plane hits a terminal, the debris becomes the portrait) and the scroll sweep.
const doc = document.documentElement;
const hero = document.querySelector('.hero');
const cv = document.querySelector('.intro-canvas');
const g = cv.getContext('2d');
const fig = hero.querySelector('.sys .figure');
const seam = hero.querySelector('.seam');
const ROWS = [...fig.querySelectorAll('text')].map((node) => node.textContent);
const still = !doc.classList.contains('motion');
const narrow = matchMedia('(max-width: 800px)');

const cl = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const rnd = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
const rest = () => (narrow.matches ? 50 : 73);
const setP = (v) => { hero.style.setProperty('--p', v / 100); seam.value = v; };
const HIT = 1700;
const END = 3950;
let W, H, parts, term, ix, iy, size;
let raf = 0, guard = 0, settle = 0, touched = false;

function setup() {
  W = window.innerWidth; H = window.innerHeight;
  const d = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  const box = fig.getBoundingClientRect();
  const s = box.width / 849;
  size = 14.6 * s; parts = [];
  let i = 0;
  ROWS.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === ' ') continue;
      i++;
      const a = rnd(i) * Math.PI * 2, sp = 60 + rnd(i + 0.5) * Math.max(W, H) * 0.46;
      parts.push({ ch: row[c], tx: box.left + c * (849 / 104) * s, ty: box.top + (r + 0.8) * (951 / ROWS.length) * s, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.72, d: rnd(i + 0.25) * 420 });
    }
  });
  const w = Math.min(W * 0.78, 520), h = w * 0.56;
  term = { x: (W - w) / 2 + (W > 800 ? W * 0.08 : 14), y: (H - h) / 2, w, h };
  ix = term.x + 8; iy = term.y + term.h * 0.52;
}

const bez = (a, b, c, e, u) => { const v = 1 - u; return [0, 1].map((k) => v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * e[k]); };
function path(u) {
  const mid = [W * .3, H * .24];
  return u < .5 ? bez([-60, H * .7], [W * .22, H * .98], [W * .52, H * .22], mid, u * 2)
    : bez(mid, [W * .06, H * .27], [W * .02, H * .66], [ix, iy], (u - .5) * 2);
}
function plane(x, y, a, k) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k);
  g.fillStyle = '#f3f4f1'; g.beginPath(); g.moveTo(34, 0); g.lineTo(-30, -24); g.lineTo(-16, 0); g.closePath(); g.fill();
  g.fillStyle = '#b9c4cd'; g.beginPath(); g.moveTo(34, 0); g.lineTo(-16, 0); g.lineTo(-30, 18); g.closePath(); g.fill();
  g.restore();
}
function screen(t) {
  const { x, y, w, h } = term;
  g.fillStyle = '#05080c'; g.fillRect(x, y, w, h);
  g.strokeStyle = '#2b3947'; g.lineWidth = 1.5; g.strokeRect(x, y, w, h);
  g.beginPath(); g.moveTo(x, y + 34); g.lineTo(x + w, y + 34); g.stroke();
  ['#ff5b14', '#5b6875', '#5b6875'].forEach((c, k) => { g.fillStyle = c; g.beginPath(); g.arc(x + 18 + k * 18, y + 17, 5, 0, 7); g.fill(); });
  g.fillStyle = '#93c9ff'; g.font = '500 17px "IBM Plex Mono", monospace'; g.fillText('christoper:~$', x + 22, y + 70);
  if (Math.floor(t / 420) % 2 === 0) g.fillRect(x + 22 + g.measureText('christoper:~$ ').width, y + 55, 10, 19);
}
function render(t) {
  g.clearRect(0, 0, W, H);
  g.globalAlpha = 1 - cl((t - 3450) / 500);
  g.fillStyle = '#0a0d11'; g.fillRect(0, 0, W, H);
  const hit = t - HIT;
  if (hit < 0) {
    screen(t);
    const u = Math.pow(cl(t / HIT), 1.2);
    g.save(); g.strokeStyle = 'rgba(255,91,20,.75)'; g.lineWidth = 2; g.setLineDash([7, 10]); g.beginPath();
    for (let k = 0; k <= 40; k++) { const p = path(Math.max(0, u - .42) + Math.min(u, .42) * k / 40); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }
    g.stroke(); g.restore();
    const a = path(u), b = path(Math.min(1, u + .006)), prev = path(Math.max(0, u - .006));
    plane(a[0], a[1], u > .99 ? Math.atan2(a[1] - prev[1], a[0] - prev[0]) : Math.atan2(b[1] - a[1], b[0] - a[0]), W > 800 ? 1.5 : 1);
  } else {
    const { x, y, w, h } = term, k = cl(hit / 900);
    const rim = [[x, y], [x + w * .5, y], [x + w, y], [x + w, y + h * .5], [x + w, y + h], [x + w * .5, y + h], [x, y + h]];
    for (let s = 0; s < rim.length; s++) {
      const a = rim[s], b = rim[(s + 1) % rim.length];
      const mx = (a[0] + b[0] + ix) / 3, my = (a[1] + b[1] + iy) / 3;
      g.save(); g.globalAlpha *= 1 - k;
      g.translate(mx + (mx - ix) * k * .9, my + (my - iy) * k * .9 + k * k * 160); g.rotate((rnd(s + 3) - .5) * k * 1.6); g.translate(-mx, -my);
      g.beginPath(); g.moveTo(ix, iy); g.lineTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.closePath(); g.clip(); screen(t); g.restore();
    }
    if (hit < 320) { g.save(); g.globalAlpha *= 1 - hit / 320; g.strokeStyle = '#ff5b14'; g.lineWidth = 5; g.beginPath(); g.arc(ix, iy, 14 + hit * .7, 0, 7); g.stroke(); g.restore(); }
    const burst = 1 - Math.exp(-hit / 230);
    g.fillStyle = '#a9d2f7'; g.font = '500 ' + size + 'px "IBM Plex Mono", monospace';
    for (const p of parts) {
      const e = ease(cl((hit - 380 - p.d) / 900));
      const bx = ix + p.vx * burst, by = iy + p.vy * burst + hit * hit * .00003;
      g.fillText(p.ch, bx + (p.tx - bx) * e, by + (p.ty - by) * e);
    }
    if (hit < 1100) { g.save(); g.globalAlpha *= 1 - cl((hit - 600) / 500); plane(ix - 26 - hit * .09, iy + hit * hit * .00045, hit * .006, (W > 800 ? 1.4 : 1) * (1 - cl(hit / 1100) * .4)); g.restore(); }
  }
  g.globalAlpha = 1;
}
function sweep() {
  const from = 100, to = rest(), start = performance.now();
  const frame = (now) => { const k = cl((now - start) / 1100); setP(from + (to - from) * ease(k)); if (k < 1) raf = requestAnimationFrame(frame); };
  raf = requestAnimationFrame(frame);
}

function stop() { cancelAnimationFrame(raf); clearTimeout(guard); clearTimeout(settle); }

function finish() {
  if (!doc.classList.contains('intro')) return;
  stop(); doc.classList.remove('intro'); sweep();
  // A browser that pauses frames must still leave the page at rest.
  settle = setTimeout(() => { cancelAnimationFrame(raf); setP(rest()); }, 1500);
}

function play() {
  stop();
  window.scrollTo({ top: 0, behavior: 'instant' });
  doc.classList.add('intro'); cv.style.background = 'transparent';
  setP(100); setup();
  guard = setTimeout(finish, END + 600);
  const start = performance.now();
  const frame = (now) => { const t = now - start; render(t); if (t < END) raf = requestAnimationFrame(frame); else finish(); };
  raf = requestAnimationFrame(frame);
}

seam.addEventListener('input', () => { touched = true; stop(); setP(seam.value); });
cv.addEventListener('click', finish);
document.querySelector('.skip').addEventListener('click', finish);
hero.querySelector('.replay').addEventListener('click', play);
window.addEventListener('wheel', finish, { passive: true });
window.addEventListener('touchmove', finish, { passive: true });
window.addEventListener('keydown', (event) => { if (event.key === 'Escape') finish(); });

const cases = [...document.querySelectorAll('.case')];
const route = document.querySelector('.route');
const fly = document.querySelector('.fly');
const fills = [...document.querySelectorAll('.fill')];

// On a phone the logbook sits above the app so the picture stays readable.
if (route) {
  const svg = route.closest('svg'), handset = svg.querySelector('.handset');
  const wide = { view: svg.getAttribute('viewBox'), d: route.getAttribute('d') };
  const layout = () => {
    svg.setAttribute('viewBox', narrow.matches ? '14 96 292 670' : wide.view);
    route.setAttribute('d', narrow.matches ? 'M236 300C330 340 300 430 220 420C130 408 170 340 230 372C290 404 220 440 156 462' : wide.d);
    if (narrow.matches) handset.setAttribute('transform', 'translate(-614 380)'); else handset.removeAttribute('transform');
    if (still) fly.setAttribute('transform', narrow.matches ? 'translate(156 462) rotate(160)' : 'translate(694 214) rotate(60)');
  };
  narrow.addEventListener('change', () => { layout(); scrolled(); });
  layout();
}

function scrolled() {
  if (still) return;
  cases.forEach((section) => {
    const box = section.getBoundingClientRect();
    const view = section.querySelector('.stage').offsetHeight;
    const p = cl(-box.top / (box.height - view));
    const k = ease(cl((p - 0.42) / 0.45));
    section.style.setProperty('--x', 100 - 100 * k + '%');
    section.classList.toggle('moving', k > 0.002 && k < 0.998);
    if (route && section.contains(route)) {
      const u = cl(p / 0.34), len = route.getTotalLength();
      const a = route.getPointAtLength(u * len), b = route.getPointAtLength(Math.min(len, u * len + 2)), z = route.getPointAtLength(Math.max(0, u * len - 2));
      const q = u > 0.99 ? [a.x - z.x, a.y - z.y] : [b.x - a.x, b.y - a.y];
      fly.setAttribute('transform', 'translate(' + a.x + ' ' + a.y + ') rotate(' + (Math.atan2(q[1], q[0]) * 180) / Math.PI + ')');
      fills.forEach((node, i) => node.classList.toggle('on', u > 0.55 + i * 0.09));
    }
  });
}

function resized() {
  hero.style.setProperty('--h', hero.clientHeight + 'px');
  if (!touched && !doc.classList.contains('intro')) setP(rest());
  scrolled();
}

window.addEventListener('scroll', scrolled, { passive: true });
window.addEventListener('resize', () => { finish(); resized(); });
resized();
if (doc.classList.contains('intro')) document.fonts.load('500 14px "IBM Plex Mono"').then(play, play);
