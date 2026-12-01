// 2D painters shared by the page and the photo: backgrounds, the handwritten card, the photo frame.
import { BG, CARD_COLORS } from './data.js';
import { hexA } from './cutout.js';

export function bgDef(cfg) {
  if (cfg.type === 'custom') return cfg;
  if (cfg.type === 'photo') return cfg;
  const list = BG[cfg.type] || BG.dots;
  return { ...cfg, ...(list.find((b) => b.id === cfg.id) || list[0]) };
}

// draw a background into ctx (w×h).  unit = pattern scale in px
export function drawBg(ctx, w, h, cfg, photo, unit = 1) {
  const d = bgDef(cfg);
  ctx.save();
  if (d.type === 'photo' && photo) {
    const s = Math.max(w / photo.width, h / photo.height);
    ctx.drawImage(photo, (w - photo.width * s) / 2, (h - photo.height * s) / 2, photo.width * s, photo.height * s);
  } else if (d.type === 'solid') {
    ctx.fillStyle = d.a; ctx.fillRect(0, 0, w, h);
  } else if (d.type === 'grad') {
    const g = ctx.createLinearGradient(0, 0, w * 0.35, h);
    g.addColorStop(0, d.a); g.addColorStop(1, d.b);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  } else if (d.type === 'stripe') {
    ctx.fillStyle = d.a; ctx.fillRect(0, 0, w, h);
    const sw = 34 * unit;
    ctx.fillStyle = d.b;
    for (let x = -h; x < w + h; x += sw * 2) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + sw, 0); ctx.lineTo(x + sw + h * 0.0, h); ctx.lineTo(x, h); ctx.closePath(); ctx.fill();
    }
  } else { // dots
    ctx.fillStyle = d.a; ctx.fillRect(0, 0, w, h);
    const gap = 46 * unit, r = 9 * unit;
    ctx.fillStyle = d.b;
    for (let y = 0, row = 0; y < h + gap; y += gap * 0.5, row++)
      for (let x = (row % 2) * gap * 0.5; x < w + gap; x += gap) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.restore();
}

export function isDarkBg(cfg) {
  const d = bgDef(cfg);
  if (d.type === 'photo') return false;
  const hex = d.type === 'dots' || d.type === 'stripe' ? d.a : d.type === 'grad' ? d.b : d.a;
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16 & 255) * 0.3 + (n >> 8 & 255) * 0.59 + (n & 255) * 0.11) < 110;
}

/* ---------------- handwritten card ---------------- */
export async function drawCard(cfg) {
  const W = 1024, H = 726;
  const col = CARD_COLORS.find((c) => c.id === cfg.color) || CARD_COLORS[0];
  try { await Promise.race([Promise.all([document.fonts.load(`64px "${cfg.font}"`, cfg.text || '甜'), document.fonts.load(`64px "${cfg.font}"`, cfg.author || 'a')]), new Promise((r) => setTimeout(r, 2500))]); } catch {}
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = col.c; x.fillRect(0, 0, W, H);
  // paper grain
  for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '120,90,60'},${Math.random() * 0.05})`; x.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
  // double frame
  x.strokeStyle = col.line; x.lineWidth = 6; rr(x, 34, 34, W - 68, H - 68, 26); x.stroke();
  x.setLineDash([4, 12]); x.lineWidth = 3; x.strokeStyle = hexA(col.ink, 0.4); rr(x, 52, 52, W - 104, H - 104, 18); x.stroke(); x.setLineDash([]);
  // writing lines
  x.strokeStyle = col.line; x.lineWidth = 2;
  for (let y = 250; y < H - 150; y += 78) { x.beginPath(); x.moveTo(110, y); x.lineTo(W - 110, y); x.stroke(); }
  // little ornaments: corner stars & a tiny pudding
  x.fillStyle = hexA(col.ink, 0.67);
  star(x, 92, 92, 14); star(x, W - 92, 92, 14); star(x, 92, H - 92, 10); star(x, W - 92, H - 92, 10);
  pudding(x, W / 2, 112, col);
  // body text
  const font = cfg.font || 'Ma Shan Zheng';
  const txt = (cfg.text || '愿你每天都甜甜的').slice(0, 80);
  x.fillStyle = col.ink; x.textBaseline = 'alphabetic'; x.textAlign = 'center';
  let size = 74, lines;
  for (; size > 30; size -= 4) {
    x.font = `${size}px "${font}", "Ma Shan Zheng", cursive`;
    lines = wrap(x, txt, W - 240);
    if (lines.length * size * 1.15 < H - 380) break;
  }
  const lh = size * 1.15, y0 = 160 + (H - 330 - lines.length * lh) / 2 + lh * 0.8;
  lines.forEach((l, i) => x.fillText(l, W / 2, y0 + i * lh));
  // signature
  if (cfg.author) {
    x.textAlign = 'right';
    x.font = `${46}px "${font}", "Ma Shan Zheng", cursive`;
    x.fillText('—— ' + cfg.author.slice(0, 16), W - 120, H - 104);
  }
  return c;
}
function wrap(x, text, max) {
  const out = [];
  for (const para of text.split(/\n/)) {
    let line = '';
    const units = /[\u3400-\u9fff]/.test(para) ? [...para] : para.split(/(\s+)/);
    for (const u of units) {
      if (x.measureText(line + u).width > max && line) { out.push(line.trim()); line = u.replace(/^\s+/, ''); /* trimStart is newer than the oldest supported WebView */ } else line += u;
    }
    out.push(line.trim());
  }
  return out.filter((l, i) => l || i < out.length - 1);
}
function rr(x, a, b, w, h, r) {
  x.beginPath();
  if (x.roundRect) { x.roundRect(a, b, w, h, r); return; }
  // older WebViews: same rounded rectangle with arcTo
  x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath();
}
function star(x, cx, cy, r) {
  x.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; x.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); }
  x.closePath(); x.fill();
}
function pudding(x, cx, cy, col) {
  x.save(); x.translate(cx, cy);
  x.fillStyle = '#F7D774'; x.strokeStyle = col.ink; x.lineWidth = 3;
  x.beginPath(); x.moveTo(-36, 26); x.lineTo(-26, -12); x.quadraticCurveTo(0, -20, 26, -12); x.lineTo(36, 26); x.quadraticCurveTo(0, 34, -36, 26); x.fill(); x.stroke();
  x.fillStyle = '#8A4E24'; x.beginPath(); x.moveTo(-26, -12); x.quadraticCurveTo(0, -24, 26, -12); x.lineTo(24, -2); x.quadraticCurveTo(14, 6, 10, -2); x.quadraticCurveTo(0, 8, -8, 0); x.quadraticCurveTo(-18, 6, -24, -2); x.closePath(); x.fill();
  x.fillStyle = '#E2445C'; x.beginPath(); x.arc(0, -26, 9, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#6b3f25'; x.beginPath(); x.moveTo(0, -34); x.quadraticCurveTo(4, -46, 12, -50); x.stroke();
  x.restore();
}

/* ---------------- photo frame ---------------- */
export async function composePhoto({ stageCanvas, glUrl, bg, bgPhoto, name, sub }) {
  const W = stageCanvas.width, H = stageCanvas.height;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  drawBg(x, W, H, bg, bgPhoto, W / 520);
  const im = await new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = glUrl; });
  x.drawImage(im, 0, 0, W, H);
  const dark = isDarkBg(bg);
  const gold = x.createLinearGradient(0, 0, W, 0);
  gold.addColorStop(0, '#b9853f'); gold.addColorStop(0.5, '#f3d595'); gold.addColorStop(1, '#b9853f');
  try { await Promise.race([Promise.all([document.fonts.load(`80px "Ma Shan Zheng"`, name || '甜'), document.fonts.load(`60px "Great Vibes"`, 'Sweet')]), new Promise((r) => setTimeout(r, 2500))]); } catch {}
  x.textAlign = 'center';
  const u = W / 520;
  if (name) {
    x.font = `${30 * u}px "Great Vibes", cursive`;
    x.fillStyle = dark ? 'rgba(243,213,149,.55)' : 'rgba(185,133,63,.45)';
    x.fillText(sub || 'Sweet Candy Bag', W / 2, 54 * u);
    x.font = `${40 * u}px "Ma Shan Zheng", "Noto Serif SC", serif`;
    x.shadowColor = dark ? 'rgba(0,0,0,.5)' : 'rgba(255,255,255,.9)'; x.shadowBlur = 12 * u;
    x.fillStyle = dark ? '#f6dfa5' : '#7a4a22';
    x.fillText(name, W / 2, 70 * u);
    x.shadowBlur = 0;
    x.strokeStyle = gold; x.lineWidth = 1.2 * u;
    const tw = Math.min(W * 0.6, x.measureText(name).width + 90 * u);
    x.beginPath(); x.moveTo(W / 2 - tw / 2, 84 * u); x.lineTo(W / 2 + tw / 2, 84 * u); x.stroke();
    x.fillStyle = gold; diamond(x, W / 2 - tw / 2, 84 * u, 3.5 * u); diamond(x, W / 2 + tw / 2, 84 * u, 3.5 * u); diamond(x, W / 2, 84 * u, 4.5 * u);
  }
  x.font = `${14 * u}px "Great Vibes", cursive`;
  x.fillStyle = dark ? 'rgba(243,213,149,.7)' : 'rgba(122,74,34,.55)';
  x.textAlign = 'right';
  x.fillText('Pudding Candy Atelier ✦', W - 14 * u, H - 14 * u);
  return c;
}
function diamond(x, cx, cy, r) { x.beginPath(); x.moveTo(cx, cy - r); x.lineTo(cx + r, cy); x.lineTo(cx, cy + r); x.lineTo(cx - r, cy); x.closePath(); x.fill(); }
