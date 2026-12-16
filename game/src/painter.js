// Painted scenes for Twin Lanterns. Each scene is drawn twice: once plain and
// once with the level's differences applied, so both panels share every stroke
// except the deliberate changes named in levels.js.

export function makePainter(ctx) {
  const P = {};
  P.rect = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
  P.circle = (x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
  P.ellipse = (x, y, rx, ry, c, rot = 0) => {
    ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
  };
  P.poly = (pts, c) => {
    ctx.fillStyle = c; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath(); ctx.fill();
  };
  P.line = (x1, y1, x2, y2, c, w = 2) => {
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  };
  P.curve = (pts, c, w = 2) => {
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); ctx.stroke();
  };
  P.rrect = (x, y, w, h, r, c) => {
    ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
  };
  P.sky = (stops) => {
    const g = ctx.createLinearGradient(0, 0, 0, 480);
    stops.forEach(([at, c]) => g.addColorStop(at, c));
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 480);
  };
  P.glow = (x, y, r, c) => {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  };
  P.cloud = (x, y, s, c) => {
    P.ellipse(x, y, 46 * s, 15 * s, c); P.ellipse(x - 30 * s, y + 5 * s, 30 * s, 11 * s, c);
    P.ellipse(x + 32 * s, y + 5 * s, 32 * s, 12 * s, c); P.ellipse(x + 2 * s, y - 11 * s, 28 * s, 13 * s, c);
  };
  P.bird = (x, y, s, c) => {
    P.curve([[x - 13 * s, y], [x - 5 * s, y - 7 * s], [x, y]], c, 2.4 * s);
    P.curve([[x, y], [x + 5 * s, y - 7 * s], [x + 13 * s, y]], c, 2.4 * s);
  };
  P.star = (x, y, r, c) => {
    ctx.fillStyle = c; ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
      const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  };
  P.lantern = (x, y, s, body, lit = true) => {
    if (lit) P.glow(x, y, 34 * s, 'rgba(255,190,90,0.55)');
    P.line(x, y - 26 * s, x, y - 13 * s, '#3a2a1c', 2 * s);
    P.ellipse(x, y, 13 * s, 15 * s, body);
    ctx.strokeStyle = 'rgba(90,40,20,0.55)'; ctx.lineWidth = 1.4 * s;
    [-8, -4, 0, 4, 8].forEach(dx => {
      ctx.beginPath(); ctx.ellipse(x, y, Math.max(2, 13 * s - Math.abs(dx) * s), 15 * s, 0, 0, Math.PI * 2); ctx.stroke();
    });
    P.rect(x - 6 * s, y - 17 * s, 12 * s, 4 * s, '#7a4a22');
    P.rect(x - 6 * s, y + 13 * s, 12 * s, 4 * s, '#7a4a22');
    P.line(x, y + 17 * s, x, y + 26 * s, '#c0392b', 2.4 * s);
  };
  P.cat = (x, y, s, fur, tailUp = true) => {
    P.ellipse(x, y, 17 * s, 12 * s, fur);
    P.circle(x + 15 * s, y - 10 * s, 10 * s, fur);
    P.poly([[x + 8 * s, y - 17 * s], [x + 11 * s, y - 26 * s], [x + 15 * s, y - 18 * s]], fur);
    P.poly([[x + 17 * s, y - 18 * s], [x + 22 * s, y - 26 * s], [x + 24 * s, y - 16 * s]], fur);
    if (tailUp) P.curve([[x - 15 * s, y], [x - 27 * s, y - 8 * s], [x - 25 * s, y - 24 * s]], fur, 5 * s);
    else P.curve([[x - 15 * s, y + 4 * s], [x - 28 * s, y + 8 * s], [x - 36 * s, y + 2 * s]], fur, 5 * s);
    P.circle(x + 18 * s, y - 11 * s, 1.7 * s, '#20303a');
    P.line(x + 22 * s, y - 6 * s, x + 29 * s, y - 7 * s, 'rgba(255,255,255,0.7)', 1.1 * s);
  };
  P.tree = (x, y, s, trunk, leaf, leaf2) => {
    P.curve([[x, y], [x + 4 * s, y - 55 * s], [x - 3 * s, y - 105 * s]], trunk, 11 * s);
    P.curve([[x, y - 62 * s], [x - 34 * s, y - 92 * s], [x - 52 * s, y - 118 * s]], trunk, 6 * s);
    P.curve([[x + 2 * s, y - 78 * s], [x + 34 * s, y - 100 * s], [x + 50 * s, y - 126 * s]], trunk, 6 * s);
    [[-48, -128, 34], [0, -148, 42], [48, -134, 36], [-18, -112, 30], [26, -108, 28]].forEach(([dx, dy, r], i) =>
      P.circle(x + dx * s, y + dy * s, r * s, i % 2 ? leaf2 : leaf));
  };
  return P;
}
