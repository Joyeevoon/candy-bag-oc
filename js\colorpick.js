// In-page colour picker. <input type="color"> opens nothing in many Android WebViews (the Xiaohongshu
// container included), so every custom colour (bag bottom / top, ribbon) goes through this sheet instead.
// The value holders stay as plain inputs: picking writes input.value and fires an 'input' event, so the page
// reacts exactly as it did with the native control. Plain ES2017, pointer events only.
const $ = (s) => document.querySelector(s);
const PRESETS = ['#FFEFA8', '#FFD3DF', '#FFD9C4', '#C9F1DE', '#CBE5FF', '#E0D6FF', '#F5D77A', '#F59AB5', '#8EC5F0', '#B9A2EE', '#C07E3E', '#E2445C'];

let target = null, orig = '', H = 0, S = 1, V = 1;

const hex2rgb = (x) => { const n = parseInt(String(x).slice(1, 7), 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const rgb2hex = (r, g, b) => '#' + [r, g, b].map((q) => Math.max(0, Math.min(255, Math.round(q))).toString(16).padStart(2, '0')).join('').toUpperCase();
function rgb2hsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
  return [h, mx ? d / mx : 0, mx];
}
function hsv2rgb(h, s, v) {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}
const current = () => { const c = hsv2rgb(H, S, V); return rgb2hex(c[0], c[1], c[2]); };

function drawSV() {
  const cv = $('#cpSv'), x = cv.getContext('2d'), w = cv.width, h = cv.height;
  const hue = hsv2rgb(H, 1, 1);
  x.fillStyle = rgb2hex(hue[0], hue[1], hue[2]); x.fillRect(0, 0, w, h);
  const gw = x.createLinearGradient(0, 0, w, 0); gw.addColorStop(0, 'rgba(255,255,255,1)'); gw.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gw; x.fillRect(0, 0, w, h);
  const gb = x.createLinearGradient(0, 0, 0, h); gb.addColorStop(0, 'rgba(0,0,0,0)'); gb.addColorStop(1, 'rgba(0,0,0,1)');
  x.fillStyle = gb; x.fillRect(0, 0, w, h);
}
function drawHue() {
  const cv = $('#cpHue'), x = cv.getContext('2d'), w = cv.width, h = cv.height;
  const g = x.createLinearGradient(0, 0, w, 0);
  ['#FF0000', '#FFFF00', '#00FF00', '#00FFFF', '#0000FF', '#FF00FF', '#FF0000'].forEach((c, i) => g.addColorStop(i / 6, c));
  x.fillStyle = g; x.fillRect(0, 0, w, h);
}
function render(push) {
  drawSV();
  const hex = current();
  $('#cpSvDot').style.left = (S * 100) + '%';
  $('#cpSvDot').style.top = ((1 - V) * 100) + '%';
  $('#cpSvDot').style.background = hex;
  $('#cpHueDot').style.left = (H / 360 * 100) + '%';
  $('#cpPrev').style.background = hex;
  $('#cpHex').textContent = hex;
  if (push && target) { target.value = hex; target.dispatchEvent(new Event('input', { bubbles: true })); refreshColorDots(); }
}
function drag(el, onMove) {
  const at = (e) => { const r = el.getBoundingClientRect(); onMove(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))); };
  let down = false;
  el.addEventListener('pointerdown', (e) => { down = true; try { el.setPointerCapture(e.pointerId); } catch (err) { /* older WebViews */ } at(e); e.preventDefault(); });
  el.addEventListener('pointermove', (e) => { if (down) at(e); });
  const up = () => { down = false; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}

export function openColorPicker(input, title) {
  target = input; orig = input.value || '#FFFFFF';
  const c = rgb2hsv.apply(null, hex2rgb(orig)); H = c[0]; S = c[1]; V = c[2];
  $('#cpTitle').textContent = title || '自定义颜色';
  $('#cpModal').classList.add('on');
  render(false);
}
function close(keep) {
  if (!keep && target && target.value !== orig) { target.value = orig; target.dispatchEvent(new Event('input', { bubbles: true })); refreshColorDots(); }
  target = null;
  $('#cpModal').classList.remove('on');
}

// the little colour dot shown on each custom-colour button
export function refreshColorDots() {
  document.querySelectorAll('.cpick').forEach((b) => {
    const inp = document.getElementById(b.dataset.for), dot = b.querySelector('.cp-dot');
    if (inp && dot) dot.style.background = inp.value;
  });
}

export function initColorPicker() {
  drawHue();
  drag($('#cpSv'), (u, v) => { S = u; V = 1 - v; render(true); });
  drag($('#cpHue'), (u) => { H = Math.min(359.9, u * 360); render(true); });
  const P = $('#cpPresets');
  PRESETS.forEach((hex) => {
    const b = document.createElement('button'); b.type = 'button'; b.style.background = hex;
    b.addEventListener('click', () => { const c = rgb2hsv.apply(null, hex2rgb(hex)); H = c[0]; S = c[1]; V = c[2]; render(true); });
    P.appendChild(b);
  });
  $('#cpOk').addEventListener('click', () => close(true));
  $('#cpCancel').addEventListener('click', () => close(false));
  $('#cpX').addEventListener('click', () => close(false));
  document.querySelectorAll('.cpick').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault();
    const inp = document.getElementById(b.dataset.for);
    if (inp && !b.classList.contains('lock')) openColorPicker(inp, b.dataset.title);
  }));
  refreshColorDots();
}
