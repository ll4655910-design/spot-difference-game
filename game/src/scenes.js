// The three painted scenes. `alt` is the set of difference ids switched on
// for the twin panel; the original panel is drawn with an empty set.
import { makePainter } from './painter.js';

function harbor(ctx, alt) {
  const P = makePainter(ctx);
  P.sky([[0, '#2c4a7c'], [0.45, '#7d9cc4'], [0.72, '#f2c184'], [1, '#f7d9a8']]);
  P.glow(492, 118, 120, 'rgba(255,214,140,0.8)');
  P.circle(492, 118, 34, '#ffe3a3'); P.circle(492, 118, 27, '#fff3cf');
  P.cloud(120, 66, 1, 'rgba(255,240,220,0.92)');
  if (!alt.has('cloud')) P.cloud(318, 44, 0.72, 'rgba(255,244,228,0.85)');
  P.cloud(560, 196, 0.6, 'rgba(255,226,200,0.75)');
  P.bird(180, 118, 1, '#33465e'); P.bird(226, 96, 0.8, '#33465e'); P.bird(150, 142, 0.7, '#40597a');
  if (!alt.has('gull')) P.bird(392, 84, 0.9, '#33465e');
  // far hills
  P.poly([[0, 262], [90, 196], [190, 248], [300, 208], [430, 262]], '#5d7ba3');
  P.poly([[330, 262], [470, 190], [580, 238], [640, 214], [640, 262]], '#4c6a94');
  // sea
  const sea = ctx.createLinearGradient(0, 258, 0, 480);
  sea.addColorStop(0, '#e8b478'); sea.addColorStop(0.25, '#7fa6c4'); sea.addColorStop(1, '#2e5d84');
  ctx.fillStyle = sea; ctx.fillRect(0, 258, 640, 222);
  for (let i = 0; i < 46; i++) {
    const y = 272 + (i * 37) % 196, x = (i * 83) % 620, w = 18 + (i * 29) % 44;
    P.line(x, y, x + w, y, i % 3 ? 'rgba(255,255,255,0.35)' : 'rgba(255,205,140,0.65)', 2.4);
  }
  // sun path on the water
  for (let i = 0; i < 12; i++) P.line(452 + (i % 3) * 14, 282 + i * 15, 512 - (i % 4) * 9, 282 + i * 15, 'rgba(255,220,150,0.8)', 3.4);
  // lighthouse on the left rocks
  P.poly([[18, 330], [74, 282], [142, 330], [150, 356], [10, 356]], '#46586e');
  P.poly([[58, 292], [70, 168], [96, 168], [108, 292]], '#f4ede0');
  P.poly([[63, 252], [65, 222], [101, 222], [103, 252]], alt.has('stripe') ? '#2e8b8b' : '#d84f4f');
  P.poly([[67, 196], [68, 178], [98, 178], [99, 196]], alt.has('stripe') ? '#2e8b8b' : '#d84f4f');
  P.rect(64, 150, 38, 20, '#33465e'); P.rect(72, 154, 22, 13, '#ffe9a8');
  P.poly([[58, 150], [83, 128], [108, 150]], '#b03a3a');
  P.glow(83, 160, 46, 'rgba(255,233,168,0.75)');
  P.rrect(76, 262, 15, 28, 6, '#5a4030');
  // harbour houses
  const house = (x, y, w, h, wall, roof, litWindow) => {
    P.rect(x, y, w, h, wall);
    P.poly([[x - 5, y], [x + w / 2, y - 24], [x + w + 5, y]], roof);
    P.rect(x + 9, y + 14, 15, 18, litWindow ? '#ffd76a' : '#47617e');
    P.rect(x + w - 24, y + 14, 15, 18, '#ffd76a');
    P.rrect(x + w / 2 - 8, y + h - 30, 16, 30, 7, '#5a4030');
  };
  house(168, 252, 74, 66, '#f0dcc0', '#a34a3c', !alt.has('window'));
  house(252, 238, 64, 80, '#dfe8dd', '#3f6d6d', true);
  house(540, 246, 76, 72, '#f3e2c8', '#7a4a6d', true);
  // big sailboat centre-right
  P.line(408, 168, 408, 322, '#5a4030', 5);
  P.poly([[414, 178], [414, 312], [486, 312]], '#fdf6e8');
  P.poly([[414, 232], [414, 268], [462, 268]], alt.has('sail') ? '#39b5a8' : '#e2604f');
  P.poly([[402, 196], [402, 312], [344, 312]], '#f6e7cd');
  P.poly([[408, 168], [408, 186], [440, 177]], alt.has('flag') ? '#7d5fd0' : '#ffb347');
  P.poly([[326, 322], [500, 322], [468, 354], [352, 354]], '#8a4b32');
  P.rect(326, 316, 174, 9, '#a35c3d');
  P.circle(382, 338, 7, '#f4ede0'); P.circle(414, 338, 7, '#f4ede0'); P.circle(446, 338, 7, '#f4ede0');
  // small boat left of it
  P.line(238, 258, 238, 330, '#5a4030', 4);
  P.poly([[243, 266], [243, 326], [286, 326]], '#fdf6e8');
  P.poly([[200, 332], [292, 332], [272, 352], [216, 352]], '#3f6d8e');
  // buoy
  P.ellipse(560, 392, 26, 8, 'rgba(20,50,80,0.35)');
  P.poly([[544, 392], [576, 392], [566, 362], [554, 362]], alt.has('buoy') ? '#f2b134' : '#e2604f');
  P.rect(548, 376, 24, 7, '#fdf6e8'); P.circle(560, 356, 6, '#ffe9a8');
  // dock in the foreground
  P.poly([[0, 480], [0, 408], [360, 388], [470, 480]], '#7a5a40');
  for (let i = 0; i < 7; i++) P.line(8 + i * 58, 412 - i * 2, 70 + i * 58, 480, 'rgba(60,38,22,0.55)', 3);
  P.line(0, 424, 392, 402, 'rgba(60,38,22,0.6)', 3);
  [40, 150, 262].forEach(x => { P.rect(x, 392 - x / 18, 13, 58, '#5f4430'); P.circle(x + 6, 392 - x / 18, 8, '#6d4f37'); });
  // crates, rope coil, lanterns on posts
  P.rrect(96, 398, 52, 40, 4, '#a9764c'); P.line(96, 418, 148, 418, '#7c552f', 3); P.line(122, 398, 122, 438, '#7c552f', 3);
  P.rrect(112, 366, 40, 34, 4, '#bd8757'); P.line(112, 383, 152, 383, '#8a6238', 3);
  ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 5;
  [16, 11, 6].forEach(r => { ctx.beginPath(); ctx.ellipse(212, 428, r + 8, r, 0, 0, Math.PI * 2); ctx.stroke(); });
  P.lantern(46, 356, 0.95, '#e2604f');
  if (!alt.has('lantern')) P.lantern(268, 344, 0.9, '#f2b134');
  // the harbour cat, tail up or down
  P.cat(316, 414, 1.05, '#33465e', !alt.has('cat'));
  P.star(84, 452, 13, '#f08a5d'); P.circle(84, 452, 3.4, '#ffd0a8');
}

function garden(ctx, alt) {
  const P = makePainter(ctx);
  P.sky([[0, '#a8d8e8'], [0.55, '#d8efdc'], [1, '#f4efcf']]);
  P.glow(96, 74, 92, 'rgba(255,240,190,0.85)'); P.circle(96, 74, 27, '#fff3cf');
  P.cloud(300, 58, 0.85, 'rgba(255,255,255,0.92)');
  P.cloud(540, 92, 0.65, 'rgba(255,255,255,0.85)');
  P.bird(430, 66, 0.85, '#4a6a72'); P.bird(472, 88, 0.65, '#4a6a72');
  // distant bamboo grove
  for (let i = 0; i < 15; i++) {
    const x = 14 + i * 44, h = 150 + (i * 53) % 90;
    P.line(x, 300, x + 6, 300 - h, i % 2 ? '#5d9471' : '#4a7f5e', 7);
    for (let j = 0; j < 4; j++) P.ellipse(x + 12, 286 - h + j * 34, 17, 5, '#6fae82', -0.5);
  }
  P.rect(0, 292, 640, 188, '#8fbf7d');
  P.ellipse(320, 470, 360, 66, '#7db06c');
  // pond
  P.ellipse(330, 402, 252, 66, '#7fc4c9');
  P.ellipse(330, 396, 232, 56, '#9fd8dc');
  for (let i = 0; i < 22; i++) P.line(140 + (i * 67) % 400, 368 + (i * 29) % 62, 168 + (i * 67) % 400, 368 + (i * 29) % 62, 'rgba(255,255,255,0.5)', 2.4);
  // lily pads and lotus
  const pad = (x, y, r) => { P.ellipse(x, y, r, r * 0.42, '#4e9a5f'); P.poly([[x, y], [x + r, y - 3], [x + r * 0.7, y + r * 0.34]], '#9fd8dc'); };
  pad(168, 392, 26); pad(486, 420, 30); pad(402, 372, 20);
  P.ellipse(486, 404, 9, 13, '#f49ac1'); P.ellipse(474, 410, 8, 10, '#f7b8d0', -0.5); P.ellipse(498, 410, 8, 10, '#f7b8d0', 0.5);
  // koi
  const koi = (x, y, c, flip = 1) => {
    P.ellipse(x, y, 24, 9, c, 0.25 * flip);
    P.poly([[x - 22 * flip, y - 4], [x - 38 * flip, y - 13], [x - 36 * flip, y + 8]], c);
    P.circle(x + 15 * flip, y - 3, 2.4, '#20303a');
    P.ellipse(x + 2, y - 1, 8, 5, 'rgba(255,255,255,0.75)', 0.25 * flip);
  };
  koi(250, 414, '#f2762e'); koi(392, 428, alt.has('koi') ? '#7d5fd0' : '#f4f0e6', -1);
  if (!alt.has('koi2')) koi(300, 378, '#e84f6d');
  // arched bridge over the pond
  ctx.strokeStyle = '#b03a3a'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(330, 428, 150, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
  ctx.strokeStyle = '#8e2f2f'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(330, 404, 150, Math.PI * 1.14, Math.PI * 1.86); ctx.stroke();
  for (let i = 0; i <= 6; i++) {
    if (alt.has('rail') && i === 5) continue;
    const a = Math.PI * (1.16 + i * 0.113);
    const x = 330 + Math.cos(a) * 150, y = 404 + Math.sin(a) * 150;
    P.line(x, y, x, y + 24, '#8e2f2f', 5); P.circle(x, y - 3, 4.6, '#e8b45a');
  }
  // pagoda left
  const roof = (x, y, w, c) => { P.poly([[x - w / 2 - 14, y], [x, y - 30], [x + w / 2 + 14, y], [x + w / 2 - 8, y + 8], [x - w / 2 + 8, y + 8]], c); };
  P.rect(74, 252, 96, 76, '#f2e3c8'); roof(122, 254, 104, '#3f6d6d');
  P.rect(86, 186, 72, 58, '#f7ecd4'); roof(122, 188, 82, '#47807c');
  P.rect(98, 132, 48, 44, '#f2e3c8'); roof(122, 134, 58, '#3f6d6d');
  P.line(122, 104, 122, 82, '#8a6238', 4); P.circle(122, 78, 6, '#e8b45a');
  P.rrect(108, 282, 28, 46, 12, '#7a4a32');
  P.rect(88, 200, 18, 24, '#ffd76a'); P.rect(138, 200, 18, 24, alt.has('pagoda') ? '#47617e' : '#ffd76a');
  P.rect(112, 146, 20, 20, '#ffd76a');
  P.lantern(66, 268, 0.85, '#e84f6d'); P.lantern(178, 268, 0.85, '#e84f6d', !alt.has('lantern'));
  // cherry tree right, blossom cluster may vanish
  P.tree(548, 344, 1.05, '#5a4030', '#f2a7c3', '#f7c3d6');
  if (!alt.has('blossom')) { P.circle(486, 196, 25, '#f49ac1'); P.circle(508, 214, 19, '#f7b8d0'); }
  for (let i = 0; i < 16; i++) P.ellipse(452 + (i * 47) % 170, 250 + (i * 31) % 110, 5, 3.4, 'rgba(244,154,193,0.85)', i);
  // tea table with pot and cups, steam curls
  P.ellipse(150, 442, 76, 15, 'rgba(60,90,50,0.35)');
  P.rrect(92, 404, 116, 13, 5, '#7a4a32');
  P.line(104, 417, 98, 448, '#5f3a26', 7); P.line(196, 417, 202, 448, '#5f3a26', 7);
  P.ellipse(140, 392, 27, 19, '#3f6d8e'); P.circle(140, 374, 7, '#3f6d8e');
  P.curve([[164, 388], [184, 382], [188, 394]], '#3f6d8e', 7);
  P.curve([[118, 390], [104, 384], [106, 398]], '#3f6d8e', 6);
  P.ellipse(140, 380, 13, 5, '#5d8fae');
  P.rrect(180, 392, 20, 13, 4, '#fdf6e8'); P.ellipse(190, 392, 10, 3.6, '#b5763a');
  if (!alt.has('steam')) {
    P.curve([[186, 384], [180, 368], [188, 354], [183, 340]], 'rgba(255,255,255,0.9)', 3.4);
    P.curve([[140, 362], [134, 348], [142, 336]], 'rgba(255,255,255,0.8)', 3);
  }
  // frog on a stone, stone lantern, stepping stones
  P.ellipse(560, 446, 44, 17, '#8b98a3'); P.ellipse(548, 436, 30, 13, '#a3b0ba');
  if (!alt.has('frog')) {
    P.ellipse(552, 424, 17, 12, '#5da85f'); P.circle(540, 414, 7, '#5da85f'); P.circle(562, 414, 7, '#5da85f');
    P.circle(540, 413, 3.4, '#fff'); P.circle(562, 413, 3.4, '#fff');
    P.circle(540, 413, 1.8, '#20303a'); P.circle(562, 413, 1.8, '#20303a');
    P.curve([[544, 428], [552, 432], [560, 428]], '#2f6d3a', 2.2);
  }
  P.rect(238, 330, 12, 42, '#8b98a3'); P.rrect(224, 302, 40, 30, 5, '#a3b0ba');
  P.rect(234, 310, 20, 15, '#ffd76a'); P.poly([[218, 302], [244, 284], [270, 302]], '#7c8a94');
  P.ellipse(300, 462, 34, 10, '#b9c4bc'); P.ellipse(384, 468, 38, 11, '#aebbb2'); P.ellipse(472, 460, 32, 10, '#b9c4bc');
  // grass tufts and flowers
  for (let i = 0; i < 26; i++) {
    const x = 16 + (i * 97) % 610, y = 316 + (i * 41) % 140;
    P.curve([[x, y], [x - 4, y - 13], [x - 8, y - 17]], '#5d9a5f', 2.4);
    P.curve([[x, y], [x + 3, y - 15], [x + 7, y - 19]], '#6fae6d', 2.4);
    if (i % 4 === 0) P.circle(x + 12, y - 6, 4, ['#f49ac1', '#ffd76a', '#ffffff'][i % 3]);
  }
}

function market(ctx, alt) {
  const P = makePainter(ctx);
  P.sky([[0, '#141b38'], [0.55, '#2c2a52'], [1, '#4a2c50']]);
  for (let i = 0; i < 70; i++) {
    const x = (i * 89) % 640, y = (i * 47) % 210;
    if (alt.has('star') && i === 23) continue;
    P.circle(x, y, i % 5 ? 1.5 : 2.6, 'rgba(255,246,220,0.9)');
  }
  // moon, full or crescent
  P.glow(556, 76, 84, 'rgba(255,240,200,0.5)');
  P.circle(556, 76, 31, '#f7ead0');
  if (alt.has('moon')) P.circle(572, 66, 27, '#1d2347');
  else { P.circle(544, 66, 6, '#e6d5b4'); P.circle(564, 88, 4.4, '#e6d5b4'); }
  P.cloud(150, 62, 0.8, 'rgba(70,70,120,0.8)'); P.cloud(380, 40, 0.6, 'rgba(70,70,120,0.7)');
  // rooftops silhouette
  P.poly([[0, 210], [0, 150], [70, 118], [140, 150], [210, 128], [300, 158], [380, 120], [470, 152], [560, 130], [640, 160], [640, 210]], '#1c1a36');
  [[52, 168], [118, 182], [258, 176], [342, 164], [428, 180], [512, 170], [596, 186]].forEach(([x, y], i) =>
    P.rect(x, y, 17, 21, i % 2 ? '#ffd76a' : '#ffb347'));
  P.rect(0, 408, 640, 72, '#2a2140');
  for (let i = 0; i < 12; i++) P.line(i * 58, 480, i * 58 + 30, 408, 'rgba(0,0,0,0.35)', 3);
  P.ellipse(320, 452, 300, 30, 'rgba(255,170,90,0.13)');
  // string lights across the street
  const wire = (y0, sag, skipAt) => {
    P.curve([[8, y0], [180, y0 + sag], [360, y0 + sag * 0.8], [632, y0 - 8]], 'rgba(10,10,24,0.9)', 2.6);
    for (let i = 0; i < 13; i++) {
      if (i === skipAt) continue;
      const t = i / 12, x = 24 + t * 592;
      const y = y0 + Math.sin(t * Math.PI) * sag * 0.92 - t * 8;
      const c = ['#ffb347', '#ff5d73', '#39d0c4', '#ffd76a'][i % 4];
      P.line(x, y, x, y + 9, '#11101f', 2);
      P.glow(x, y + 16, 17, 'rgba(255,200,120,0.45)');
      P.circle(x, y + 16, 6, c);
    }
  };
  wire(150, 46, alt.has('bulb') ? 7 : -1);
  wire(206, 34, -1);
  // a market stall
  const stall = (x, awningA, awningB, signC, goods) => {
    P.rect(x, 300, 176, 112, '#4a3049');
    P.rect(x + 10, 348, 156, 12, '#7a4a32');
    P.line(x + 14, 412, x + 14, 300, '#5f3a26', 8); P.line(x + 162, 412, x + 162, 300, '#5f3a26', 8);
    for (let i = 0; i < 6; i++) {
      P.rect(x - 8 + i * 32, 262, 32, 34, i % 2 ? awningB : awningA);
      P.ellipse(x + 8 + i * 32, 296, 16, 9, i % 2 ? awningB : awningA);
    }
    P.rect(x - 8, 256, 192, 8, '#5f3a26');
    P.rrect(x + 52, 268, 72, 34, 7, signC);
    P.circle(x + 88, 285, 11, 'rgba(255,246,220,0.92)');
    goods(x);
    P.lantern(x + 22, 326, 0.8, '#e84f6d'); P.lantern(x + 154, 326, 0.8, '#f2b134');
  };
  stall(28, '#e84f6d', '#fdf0dc', '#b03a5a', x => {
    // steamer baskets of buns
    [0, 1, 2].forEach(i => { P.ellipse(x + 48, 344 - i * 15, 27, 9, '#c9a86a'); P.ellipse(x + 48, 340 - i * 15, 27, 8, '#dcbc82'); });
    P.ellipse(x + 40, 306, 10, 8, '#fff6e8'); P.ellipse(x + 58, 306, 10, 8, '#fff6e8');
    if (!alt.has('steam')) P.curve([[x + 48, 292], [x + 40, 276], [x + 50, 262]], 'rgba(255,255,255,0.85)', 3.4);
    // jars of pickles
    const jars = alt.has('jars') ? 2 : 3;
    for (let i = 0; i < jars; i++) {
      P.rrect(x + 104 + i * 26, 318, 21, 30, 5, ['#7fb069', '#e8b45a', '#d96c4f'][i]);
      P.rect(x + 104 + i * 26, 312, 21, 8, '#5f3a26');
    }
  });
  stall(436, alt.has('awning') ? '#39d0c4' : '#3f8e8a', '#fdf0dc', '#2e6d6d', x => {
    // fruit pyramids
    const fruit = (cx, cy, c) => { P.circle(cx, cy, 11, c); P.circle(cx - 20, cy, 11, c); P.circle(cx + 20, cy, 11, c); P.circle(cx - 10, cy - 17, 11, c); P.circle(cx + 10, cy - 17, 11, c); P.circle(cx, cy - 34, 11, c); };
    fruit(x + 48, 338, '#f2762e'); fruit(x + 124, 338, '#c94f6d');
    P.ellipse(x + 48, 296, 7, 4, '#5da85f', -0.6); P.ellipse(x + 124, 296, 7, 4, '#5da85f', 0.6);
  });
  // centre: balloon seller's bunch and a bicycle
  P.line(320, 398, 296, 300, 'rgba(240,240,255,0.75)', 1.8);
  P.line(320, 398, 330, 286, 'rgba(240,240,255,0.75)', 1.8);
  P.line(320, 398, 356, 306, 'rgba(240,240,255,0.75)', 1.8);
  P.ellipse(292, 276, 25, 31, alt.has('balloon') ? '#39d0c4' : '#ff5d73');
  P.ellipse(284, 264, 8, 13, 'rgba(255,255,255,0.55)', -0.4);
  P.ellipse(332, 260, 25, 31, '#ffb347'); P.ellipse(324, 248, 8, 13, 'rgba(255,255,255,0.55)', -0.4);
  P.ellipse(360, 282, 23, 29, '#7d5fd0'); P.ellipse(352, 271, 7, 12, 'rgba(255,255,255,0.5)', -0.4);
  ctx.strokeStyle = '#d8d2e8'; ctx.lineWidth = 4;
  [272, 356].forEach(cx => { ctx.beginPath(); ctx.arc(cx, 428, 27, 0, Math.PI * 2); ctx.stroke(); });
  P.line(272, 428, 308, 388, '#d8d2e8', 4.4); P.line(308, 388, 356, 428, '#d8d2e8', 4.4);
  P.line(308, 388, 300, 428, '#d8d2e8', 4.4); P.line(272, 428, 300, 428, '#d8d2e8', 4);
  P.line(308, 388, 304, 372, '#d8d2e8', 4); P.line(292, 370, 316, 370, '#3a2a4a', 6);
  P.line(356, 428, 348, 384, '#d8d2e8', 4); P.curve([[336, 380], [348, 374], [360, 380]], '#d8d2e8', 4);
  P.rrect(330, 386, 40, 26, 4, '#a9764c');
  P.circle(342, 384, 9, '#f49ac1'); P.circle(358, 384, 9, '#ffd76a');
  // cat on the left stall roof, or gone
  if (!alt.has('cat')) P.cat(120, 252, 0.92, '#241f38', true);
  // paper stars and a hanging sign in the middle distance
  P.star(232, 252, 13, '#ffd76a'); P.line(232, 214, 232, 240, 'rgba(240,240,255,0.6)', 1.8);
  P.star(404, 238, 11, '#ff9db0'); P.line(404, 204, 404, 228, 'rgba(240,240,255,0.6)', 1.8);
}

export const SCENE_PAINTERS = { harbor, garden, market };
