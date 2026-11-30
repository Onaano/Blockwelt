/* Blockwelt – Welt 4: Vulkanwelt – Die geheimnisvolle Festung */
(function (root) {
  'use strict';
  var JZ = root.JZ, I = JZ.Iso, Pr = JZ.Props, D = I.darken, L = I.lighten, M = I.mix;
  var NAMES = ['Steinweg', 'Steinhaus', 'Felsformation', 'Kristallgruppe', 'Lavabrücke', 'Schmiede', 'Kristallmine', 'Werkstatt', 'Dunkle Felsformation', 'Wachturm', 'Zweiter Wachturm', 'Festungsplatz', 'Kristallbrunnen', 'Steintor', 'Festungsmauer', 'Zweite Festungsmauer', 'Kristallgarten', 'Hängebrücke', 'Hauptturm', 'Vulkanfestung'];
  var ROCK = '#6b6475', ROCK2 = '#4f4959', ROCKD = '#3a3544', WARM = '#ffc27a', PATH = '#8a8294', LAVA = '#ff8a2a';
  var CR = ['#c06cff', '#ff7ab8', '#ffa33a', '#5fd2ff'];
  function glowDot(x, y, z, r, c) { var p = I.P(x, y, z); return '<g class="glow"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r + '" fill="' + (c || '#ffb050') + '" opacity=".3"/></g>'; }
  function tower(S, cx, cy, r, h, k, o) {
    o = o || {}; S.add(I.shadowC(cx, cy, r, h, .2), k);
    S.add(I.cyl(cx, cy, 0, r * 1.15, .12, 8, ROCKD, r * 1.12, .3), k);
    S.add(I.cyl(cx, cy, .12, r, h * .75, 8, o.c || ROCK, r * .88, .3, { jit: .05, seed: 5 }), k);
    S.add(I.cyl(cx, cy, .12 + h * .75, r * 1.15, .12, 8, ROCK2, r * 1.15, .3), k);
    for (var q = 0; q < 6; q++) { var a = q * Math.PI / 3 + .2; S.add(I.box(cx + Math.cos(a) * r * 1.0 - .05, cy + Math.sin(a) * r * 1.0 - .05, .24 + h * .75, .1, .1, .12, ROCK2), k + .01); }
    S.add(I.cone(cx, cy, .24 + h * .75, r * .98, h * .38, 8, o.roof || '#4a3f5e', { jit: .05, seed: 7 }, .3), k + .02);
    [.55, 1.2].forEach(function (z) { if (z < h * .7) S.add(I.wallY(cx - .06, cx + .06, z, z + .22, cy + r * .92 - z * .02, WARM), k + .03); });
    return k;
  }
  function wall(S, x0, y0, x1, y1, k, h) {
    h = h || .9; var w = Math.abs(x1 - x0) > Math.abs(y1 - y0), len = w ? Math.abs(x1 - x0) : Math.abs(y1 - y0), n = Math.round(len / .42), i;
    S.add(I.shadow(Math.min(x0, x1), Math.min(y0, y1), w ? len : .5, w ? .5 : len, h, .2), k);
    S.add(w ? I.box(x0, y0, 0, len, .3, h, ROCK, { jit: .03, seed: 3 }) : I.box(x0, y0, 0, .3, len, h, ROCK, { jit: .03, seed: 3 }), k);
    for (i = 0; i < n; i += 2) S.add(w ? I.box(x0 + i * len / n, y0, h, len / n * .9, .3, .2, ROCK2) : I.box(x0, y0 + i * len / n, h, .3, len / n * .9, .2, ROCK2), k + .01 + i * .0001);
    S.add(w ? I.box(x0, y0 + .3, 0, len, .02, .1, ROCKD) : I.box(x0 + .3, y0, 0, .02, len, .1, ROCKD), k + .005);
  }
  function crystals(S, cx, cy, k, sc, seed) {
    [[0, 0, .5, 1.1, 0], [-.34, .1, .38, .7, 1], [.32, .14, .4, .78, 2], [.1, -.3, .34, .8, 3], [-.1, .32, .3, .5, 1], [.48, -.1, .26, .5, 0]].forEach(function (c, q) { S.add(I.crystal(cx + c[0] * sc, cy + c[1] * sc, 0, c[2] * .38 * sc, c[3] * sc, CR[(c[4] + (seed || 0)) % 4], { jit: .08, seed: q + 3, lean: (q % 2 ? .06 : -.06) }), k + .1 + q * .01); });
  }

  JZ.defWorld({
    key: 'vulkan', name: 'Vulkanwelt', short: 'Die geheimnisvolle Festung', title: 'Vulkanwelt – Die geheimnisvolle Festung', elements: NAMES,
    quiet: 'Die Lava glüht – gleich geht es los.', idle: 'Pause – die Baustelle ruht.',
    sky: ['#3d2e6e', '#a2527e', '#f0925a'], fit: ['#3d2e6e', '#f0925a'],
    light: { cool: '#3a1f5e', coolAmt: .38, warm: '#ffb878', warmAmt: .3 },
    build: function () {
      var els = [], rc = I.smooth([[0, 4.6], [2.5, 4.1], [5, 4.7], [8, 4.2], [12, 4.6]], 8);
      function mk(name, flat, k, fn) { var S = I.scene(), extra = fn(S) || ''; els.push({ n: name, flat: flat, k: k, svg: S.svg() + extra }); }
      var road1 = [[11.3, 11.3], [9.8, 10.3], [8.8, 8.8], [7.6, 7.2], [6.4, 6.3], [5.7, 5.6]];
      function rk(S, x, y, s, q) { Pr.rock(S, x, y, s, ['#5a5465', '#6b6475', '#4a4456'][q % 3], q * 5 + 2); }

      /* ---------- Hintergrund ---------- */
      var back = '<defs><radialGradient id="§sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".85"/><stop offset="1" stop-color="#ff9a5a" stop-opacity="0"/></radialGradient><linearGradient id="§mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0925a" stop-opacity="0"/><stop offset="1" stop-color="#f0925a" stop-opacity=".6"/></linearGradient><linearGradient id="§fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4660"/><stop offset="1" stop-color="#3a2a4e"/></linearGradient><linearGradient id="§lv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff6a1a"/></linearGradient></defs>';
      back += '<circle cx="1280" cy="260" r="260" fill="url(#§sun)"/><circle cx="1280" cy="270" r="48" fill="#ffe8b8"/>';
      back += Pr.range(-500, 2100, 540, 140, 260, 6, ['#6a4a78', '#4e3866'], 150, null);
      /* großer Vulkan */
      back += '<g><path d="M960 560L1150 190L1230 190L1420 560Z" fill="#4e3a5c"/><path d="M1150 190L1190 190L1230 190L1420 560L1260 560Z" fill="#3e2e50"/><path d="M960 560L1150 190L1190 560Z" fill="#5e4670"/><path d="M1150 190L1230 190L1215 230L1190 215L1165 235Z" fill="#ffb050"/><path class="glow" d="M1190 215L1200 330L1182 330Z" fill="#ff7a2a" opacity=".85"/><path class="glow g2" d="M1215 235L1250 420L1226 400Z" fill="#ff7a2a" opacity=".7"/><path class="glow g3" d="M1165 235L1130 380L1150 395Z" fill="#ff7a2a" opacity=".7"/></g>';
      back += '<g class="smoke"><circle cx="1190" cy="170" r="26" fill="#6a4a78"/><circle class="s2" cx="1210" cy="150" r="20" fill="#6a4a78"/></g>';
      back += Pr.range(-500, 2100, 560, 90, 190, 14, ['#7a5a88', '#5a4470'], 120, null);
      back += '<rect x="-600" y="470" width="2800" height="100" fill="url(#§mist)"/><rect x="-600" y="556" width="2800" height="500" fill="url(#§fl)"/>';
      back += '<g class="glow"><path d="M-600 640L-100 700L-600 770Z" fill="#ff7a2a" opacity=".22"/></g><g class="glow g2"><path d="M1800 620L1300 720L1800 820Z" fill="#ff7a2a" opacity=".22"/></g>';
      back += Pr.cloud(260, 170, 1.0, '#b06a90', 1) + Pr.cloud(900, 70, .8, '#c27a96', 2) + Pr.cloud(1500, 360, .7, '#b06a90', 3);

      /* ---------- Insel ---------- */
      var G = I.scene(), rnd = I.rng(9), i;
      G.add(I.slab({ n: 12, t: 1, bands: [[0, '#5a5264'], [.2, '#463f53'], [.45, '#3a3446'], [.7, '#2f2a3a'], [.85, '#6a3a2a']], seed: 4 }));
      G.add(I.terrain({ n: 12, pal: ['#645c70', '#585166', '#4c465a'], seed: 14, jit: .6, h: function (x, y) { if (x < .5 || y < .5 || x > 11.5 || y > 11.5) return 0; return (Math.sin(x * 1.4 + y * .9) * .5 + Math.sin(x * .8 - y * 1.5) * .5) * .06; } }));
      var n = rc.length, Lw = I.strip(rc, 1.1);
      G.add(I.flatRaw(I.strip(rc, 1.9), .006, '#2e2438'));
      for (i = 0; i < n - 1; i++) G.add(I.flat([Lw[i], Lw[i + 1], Lw[2 * n - 2 - i], Lw[2 * n - 1 - i]], .02, M('#ff8a2a', i % 3 === 0 ? '#ffc060' : (i % 3 === 1 ? '#ff6a1a' : '#ffa23a'), .5 + (rnd() - .5) * .3)));
      var lv = '';
      [[.6, 4.7, 3.0, 4.3], [3.6, 4.7, 5.6, 4.9], [6.2, 4.4, 8.2, 4.2], [8.8, 4.3, 11.2, 4.6]].forEach(function (c, q) { var a = I.P(c[0], c[1], .04), b = I.P(c[2], c[3], .04); lv += '<path class="flow f' + (q % 3) + '" d="M' + a[0].toFixed(0) + ' ' + a[1].toFixed(0) + 'L' + b[0].toFixed(0) + ' ' + b[1].toFixed(0) + '" stroke="#fff2b0"/>'; });
      var lg = I.P(6, 4.6, .05); 
      [[0.7, 0.9], [11.3, 0.8], [0.7, 11.2], [11.4, 11.4], [11.5, 2.4], [11.5, 6.3], [0.6, 5.5], [4.3, .6], [11.0, 11.6], [9.2, 11.5], [2.6, 11.5], [6.8, .5]].forEach(function (r, q) { rk(G, r[0], r[1], 1.2 + (q % 3) * .25, q); });
      [[3.0, 5.4], [7.8, 5.7], [10.4, 5.3], [1.6, 3.0], [9.6, 3.2], [6.5, 3.6], [1.2, 6.0], [8.6, 7.0]].forEach(function (c, q) { G.add(I.crystal(c[0], c[1], 0, .08, .32 + (q % 3) * .1, CR[q % 4], { jit: .05, seed: q }), c[0] + c[1]); G.add(I.crystal(c[0] + .13, c[1] + .06, 0, .06, .2, CR[(q + 1) % 4], { jit: .05, seed: q + 4 }), c[0] + c[1] + .02); });
      var ground = '<ellipse cx="800" cy="778" rx="620" ry="52" fill="#1c1426" opacity=".28"/>' + G.svg() + '<g>' + lv + '</g>';

      /* ---------- Bauelemente ---------- */
      mk(NAMES[0], true, 1, function (S) {
        Pr.road(S, road1, .8, PATH, '#5a5264', 1);
        for (var q = 0; q < 9; q++) { var t = q / 8, seg = Math.min(road1.length - 2, Math.floor(t * (road1.length - 1))), u = t * (road1.length - 1) - seg, a = road1[seg], b = road1[seg + 1]; S.add(I.dome(a[0] + (b[0] - a[0]) * u + (q % 2 ? .25 : -.25), a[1] + (b[1] - a[1]) * u, 0, .1, .08, .04, 5, '#5a5265', { jit: .1, seed: q }, 1), 2); }
        Pr.lamp(S, 10.6, 11.3, '#ffb050', 20); S.add(I.crystal(10.95, 10.55, 0, .09, .4, CR[2], { jit: .05, seed: 3 }), 20.5);
        return glowDot(10.6, 11.3, .7, 18);
      });
      mk(NAMES[1], false, 18.8, function (S) {
        var x = 10.2, y = 7.6;
        Pr.road(S, [[9.6, 8.7], [10.0, 8.95]], .45, PATH, '#5a5264', 1);
        Pr.house(S, { x: x, y: y, w: 1.4, d: 1.25, h: .8, wall: '#7a7284', roof: '#4a3f5e', rh: .5, door: 'y', doorAt: 0, glass: '#ffc27a', chim: [.72, .3], chimC: '#4f4959', doorC: '#3a2a4e', base: '#4f4959', k: 18.8 });
        S.add(I.crystal(x + 1.55, y + 1.0, 0, .08, .34, CR[0], { jit: .05, seed: 4 }), 19.2);
        return '<g class="smoke"><circle cx="' + I.P(x + 1.0, y + .38, 1.5)[0].toFixed(1) + '" cy="' + I.P(x + 1.0, y + .38, 1.5)[1].toFixed(1) + '" r="7" fill="#8a7a94"/></g>';
      });
      mk(NAMES[2], false, 12.5, function (S) {
        [[1.1, 10.4, 1.7], [1.9, 11.2, 1.3], [2.5, 10.0, 1.9], [0.8, 9.3, 1.3], [3.0, 11.2, 1.1]].forEach(function (t, q) { rk(S, t[0], t[1], t[2], q + 1); });
        S.add(I.crystal(1.7, 10.7, 0, .12, .5, CR[1], { jit: .05, seed: 6 }), 13);
      });
      mk(NAMES[3], false, 13.4, function (S) { crystals(S, 7.5, 5.9, 13.4, 1, 0); return glowDot(7.5, 5.9, .6, 24, '#d98aff'); });
      mk(NAMES[4], false, 10.4, function (S) {
        Pr.road(S, [[6.4, 6.3], [5.8, 5.8], [5.65, 5.5]], .8, PATH, '#5a5264', 1);
        Pr.bridgeWood(S, 5.65, 3.6, 5.6, { k: 10.4, w: .95, wood: '#8a8296', rail: '#5a5264' });
        [3.7, 4.2, 4.7, 5.2].forEach(function (yy, q) { S.add(I.box(5.65 - .54, yy, .2, .12, .12, .36, '#4a4456'), 10.7 + q * .01); S.add(I.box(5.65 + .44, yy, .2, .12, .12, .36, '#4a4456'), 10.75 + q * .01); S.add(I.dome(5.65 - .48, yy + .06, .56, .06, .06, .06, 4, '#ffc27a', null, 1), 10.8 + q * .01); S.add(I.dome(5.65 + .5, yy + .06, .56, .06, .06, .06, 4, '#ffc27a', null, 1), 10.85 + q * .01); });
        Pr.road(S, [[5.65, 3.6], [5.5, 3.0], [5.6, 2.6]], .75, PATH, '#5a5264', 1);
      });
      mk(NAMES[5], false, 12.8, function (S) {
        var x = 3.2, y = 7.9, k = 12.8;
        Pr.road(S, [[5.1, 8.9], [5.4, 9.2]], .45, PATH, '#5a5264', 1);
        S.add(I.shadow(x, y, 1.9, 1.5, 2.0, .2), k);
        S.add(I.box(x - .03, y - .03, 0, 1.96, 1.56, .5, '#4f4959', { jit: .03, seed: 2 }), k);
        S.add(I.box(x - .02, y + .02, .5, 1.94, 1.46, .7, '#7a7284', { jit: .02, seed: 5 }), k + .01);
        S.add(I.gable(x - .02, y + .02, 1.2, 1.94, 1.46, .7, '#3e3550', 'y', .2), k + .05);
        S.add(I.box(x + .15, y + 1.48, .5, 1.0, .0, .02, '#000'), k);
        S.add(I.wallY(x + .2, x + 1.0, .1, .64, y + 1.5, '#ff7a22')); /* Esse-Glut */
        S.add(I.winY(x + 1.25, .66, .34, .36, y + 1.5, '#ffc27a', '#d9ccc0'), k + .03); S.add(I.doorY(x + 1.4, 0, .4, .6, y + 1.5, '#3a2a4e'), k + .03);
        S.add(I.winX(y + .4, .66, .34, .36, x + 1.92, '#ffc27a', '#d9ccc0'), k + .03);
        S.add(I.box(x + 1.3, y + .3, 1.2, .3, .3, 1.0, '#4f4959'), k + .04);
        S.add(I.box(x + .1, y + 1.62, .0, .4, .3, .28, '#2e2a38'), k + .06); S.add(I.box(x + .05, y + 1.6, .28, .5, .34, .06, '#555062'), k + .07);
        return '<g class="smoke"><circle cx="' + I.P(x + 1.45, y + .45, 2.4)[0].toFixed(1) + '" cy="' + I.P(x + 1.45, y + .45, 2.4)[1].toFixed(1) + '" r="8" fill="#8a7a94"/><circle class="s2" cx="' + I.P(x + 1.45, y + .45, 2.4)[0].toFixed(1) + '" cy="' + I.P(x + 1.45, y + .45, 2.4)[1].toFixed(1) + '" r="6" fill="#8a7a94"/></g>' + glowDot(x + .6, y + 1.5, .35, 20, '#ff9a3a');
      });
      mk(NAMES[6], false, 19.8, function (S) {
        var x = 8.0, y = 10.6, k = 19.8;
        S.add(I.shadow(x, y, 1.8, 1.0, 1.4, .2), k);
        S.add(I.dome(x + .9, y + .55, -.02, 1.05, .75, 1.1, 7, '#5a5465', { jit: .1, seed: 3, rot: .3 }, 3), k);
        S.add(I.box(x + .55, y + .95, 0, .1, .1, .85, '#3a3544'), k + .1); S.add(I.box(x + 1.25, y + .95, 0, .1, .1, .85, '#3a3544'), k + .1); S.add(I.box(x + .5, y + .93, .85, .9, .14, .1, '#3a3544'), k + .11);
        S.add(I.wallY(x + .65, x + 1.25, 0, .85, y + 1.0, '#150f1e'), k + .12);
        crystals(S, x + 1.55, y + .15, k + .15, .55, 1);
        S.add(I.box(x + .1, y + 1.2, .08, .4, .26, .16, '#6a5a48'), k + .3); S.add(I.cyl(x + .15, y + 1.48, 0, .07, .06, 6, '#2a2a30', .07), k + .31); S.add(I.cyl(x + .45, y + 1.48, 0, .07, .06, 6, '#2a2a30', .07), k + .31);
        Pr.road(S, [[9.1, 9.9], [9.0, 10.5]], .4, PATH, '#5a5264', 1);
        return glowDot(x + .9, y + 1.0, .4, 16, '#d98aff');
      });
      mk(NAMES[7], false, 8.9, function (S) {
        var x = .9, y = 6.55, w = 1.7, d = 1.3, k = 8.9;
        Pr.house(S, { x: x, y: y, w: w, d: d, h: .8, wall: '#7e6a62', roof: '#5a3f48', rh: .5, door: 'y', doorAt: 1, glass: '#ffc27a', chim: [.2, .3], chimC: '#4f4959', base: '#4f4959', doorC: '#3a2a4e', dw: .6, dh: .66, k: k });
        S.add(I.wallY(x + .38, x + 1.3, .14, .7, y + d + .006, '#2a1f30'), k + .15);
        S.add(I.box(x + w + .2, y + .5, 0, .5, .5, .2, '#4f4959'), k + .2); S.add(I.box(x + w + .3, y + .6, .2, .3, .3, .22, '#3a3544'), k + .22);
        S.add(I.box(x + w + .2, y + 1.15, 0, .3, .3, .3, '#6a5a48'), k + .25);
      });
      mk(NAMES[8], false, 11.0, function (S) {
        [[1.2, 8.3, 1.0], [2.0, 8.9, 1.4], [1.2, 9.4, 1.2], [2.4, 8.2, .8]].forEach(function (c, q) {
          S.add(I.shadowC(c[0] + .08, c[1], .4 * c[2], c[2], .2), 10 + c[0] + c[1]);
          S.add(I.crystal(c[0], c[1], 0, .26 * c[2], c[2] * 1.3, ['#3a3544', '#2e2a3a', '#443d52', '#363047'][q], { jit: .1, seed: q + 2, lean: q % 2 ? .08 : -.08 }), 10 + c[0] + c[1]);
          S.add(I.crystal(c[0] + .2, c[1] + .12, 0, .13 * c[2], c[2] * .6, '#ff9a3a', { jit: .05, seed: q }), 10.1 + c[0] + c[1]);
        });
        S.add(I.dome(1.7, 8.7, -.02, .9, .7, .26, 7, '#3a3544', { jit: .1, seed: 3 }, 2), 10.2);
        return glowDot(1.9, 9.0, .3, 14, '#ff9a3a');
      });
      mk(NAMES[9], false, 20.9, function (S) {
        var x = 10.6, y = 9.6, k = 20.9, q;
        S.add(I.shadow(x, y, 1, 1, 3.0, .2), k);
        S.add(I.box(x - .06, y - .06, 0, 1.12, 1.12, .14, '#4f4959'), k);
        S.add(I.taper(x, y, .14, 1, 1, 1.9, .74, .74, '#6b6475', 0, 0, { jit: .03, seed: 3 }), k);
        S.add(I.winY(x + .3, .9, .2, .3, y + .9, '#ffc27a', '#d9ccc0'), k + .02); S.add(I.winY(x + .3, 1.4, .2, .28, y + .86, '#ffc27a', '#d9ccc0'), k + .02);
        S.add(I.box(x - .14, y - .14, 2.04, 1.28, 1.28, .14, '#4f4959'), k); S.add(I.box(x - .08, y - .08, 2.18, 1.16, 1.16, .4, '#7a7284'), k);
        for (q = 0; q < 3; q++) S.add(I.winY(x + .1 + q * .36, 2.3, .24, .22, y + 1.08, '#ffc27a', '#d9ccc0'), k + .03);
        S.add(I.pyr(x - .2, y - .2, 2.58, 1.4, 1.4, .6, '#4a3f5e'), k); Pr.flag(S, x + .5, y + .5, 3.1, '#ff7a3a', k + .2);
        Pr.road(S, [[9.7, 10.2], [10.3, 10.2]], .45, PATH, '#5a5264', 1);
      });
      mk(NAMES[10], false, 9.6 + 6.0, function (S) { tower(S, 9.6, 6.1, .5, 2.0, 15.7, {}); Pr.road(S, [[8.6, 6.4], [9.1, 6.3]], .4, PATH, '#5a5264', 1); });
      mk(NAMES[11], true, 8.0, function (S) {
        var cx = 6.8, cy = 9.5;
        var oct = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4 + Math.PI / 8; return [cx + Math.cos(a) * 1.7, cy + Math.sin(a) * 1.7]; });
        S.add(I.flatRaw(oct, .012, '#4a4456'), 2);
        S.add(I.tris(oct.map(function (p) { return [cx + (p[0] - cx) * .94, cy + (p[1] - cy) * .94]; }), .02, '#847c92', 7, .05), 2.1);
        S.add(I.tris(oct.map(function (p) { return [cx + (p[0] - cx) * .55, cy + (p[1] - cy) * .55]; }), .024, '#6a6278', 9, .05), 2.2);
        S.add(I.flatRaw(I.blob(cx, cy, 1.15, 1.15, 16, 1, .0), .03, '#ff8a2a', .5), 2.3);
        S.add(I.flatRaw(I.blob(cx, cy, 1.0, 1.0, 16, 1, .0), .032, '#4a4456'), 2.31);
        Pr.lamp(S, 5.3, 10.3, '#ffb050', 14.8); Pr.lamp(S, 8.1, 8.8, '#ffb050', 16.0);
        S.add(I.box(5.35, 8.6, 0, .24, .24, .3, '#3a3544'), 14.1); S.add(I.dome(5.47, 8.72, .3, .12, .12, .12, 5, '#ff8a2a', null, 1), 14.2);
      });
      mk(NAMES[12], false, 16.3, function (S) {
        var cx = 6.8, cy = 9.5, k = 16.3, q;
        S.add(I.shadowC(cx, cy, .6, 1.2, .18), k);
        S.add(I.cyl(cx, cy, 0, .62, .3, 8, '#5a5465', .6, .2, { jit: .04, seed: 2 }), k); S.add(I.cyl(cx, cy, .3, .62, .06, 8, '#8a8296', .62, .2), k);
        S.add(I.flatRaw(I.blob(cx, cy, .5, .5, 8, 1, .02), .35, '#ff9a3a'), k + .01);
        for (q = 0; q < 6; q++) { var a = q * Math.PI / 3 + .2; S.add(I.crystal(cx + Math.cos(a) * .36, cy + Math.sin(a) * .36, .32, .1, .35 + (q % 2) * .12, CR[q % 4], { jit: .06, seed: q }), k + .02 + q * .001); }
        S.add(I.crystal(cx, cy, .32, .17, .95, '#c06cff', { jit: .07, seed: 9 }), k + .1); S.add(I.crystal(cx - .08, cy + .06, .8, .09, .4, '#ffd2ff', { jit: .05, seed: 4 }), k + .11);
        return glowDot(cx, cy, .6, 26, '#e090ff');
      });
      mk(NAMES[13], false, 9.0, function (S) {
        var x = 4.9, y = 2.4, k = 8.0;
        Pr.road(S, [[5.6, 2.6], [5.6, 2.2]], .75, PATH, '#5a5264', 1);
        S.add(I.shadow(x, y, 1.6, .8, 2.0, .2), k);
        S.add(I.box(x, y, 0, .48, .8, 1.5, '#6b6475', { jit: .04, seed: 2 }), k); S.add(I.box(x + 1.12, y, 0, .48, .8, 1.5, '#6b6475', { jit: .04, seed: 3 }), k + .01);
        S.add(I.box(x - .06, y - .04, 1.5, .6, .88, .16, '#4f4959'), k + .02); S.add(I.box(x + 1.06, y - .04, 1.5, .6, .88, .16, '#4f4959'), k + .03);
        S.add(I.pyr(x - .02, y, 1.66, .52, .8, .42, '#4a3f5e'), k + .04); S.add(I.pyr(x + 1.1, y, 1.66, .52, .8, .42, '#4a3f5e'), k + .05);
        S.add(I.box(x + .48, y + .05, 1.0, .64, .7, .4, '#7a7284', { jit: .04, seed: 5 }), k + .06);
        S.add(Pr.archY(x + .48, .64, 0, 1.0, y + .8, '#1d1626'), k + .07); S.add(I.wallY(x + .56, x + 1.04, 0, .88, y + .8 + .008, '#ff9a3a'), k + .08);
        S.add(I.winY(x + .1, 1.0, .12, .3, y + .8, '#ffc27a', '#d9ccc0'), k + .05); S.add(I.winY(x + 1.28, 1.0, .12, .3, y + .8, '#ffc27a', '#d9ccc0'), k + .05);
        S.add(I.crystal(x + .8, y + .4, 1.4, .12, .5, CR[2], { jit: .05, seed: 7 }), k + .09);
      });
      mk(NAMES[14], false, 3.0, function (S) { wall(S, .8, 2.75, 4.8, 3.05, 9.0, .9); S.add(I.box(.55, 2.6, 0, .6, .6, 1.2, ROCK2), 9.05); S.add(I.pyr(.5, 2.55, 1.2, .7, .7, .4, '#4a3f5e'), 9.06); });
      mk(NAMES[15], false, 3.6, function (S) { wall(S, 6.5, 2.75, 9.0, 3.05, 9.7, .9); S.add(I.box(8.7, 2.6, 0, .6, .6, 1.2, ROCK2), 9.75); S.add(I.pyr(8.65, 2.55, 1.2, .7, .7, .4, '#4a3f5e'), 9.76); });
      mk(NAMES[16], false, 12.1, function (S) {
        var cx = 9.9, cy = 2.0, k = 12.1;
        S.add(I.dome(cx, cy, -.02, 1.2, 1.0, .18, 10, '#3a3544', { jit: .04, seed: 2 }, 2), k - .1);
        [[0, 0, 1.0, 0], [-.6, .3, .8, 1], [.55, .35, .85, 2], [.2, -.55, .75, 3], [-.4, -.4, .6, 1], [.7, -.3, .55, 0], [-.2, .7, .5, 2]].forEach(function (c, q) {
          S.add(I.shadowC(cx + c[0] + .08, cy + c[1], .22, c[2], .15), k + .02 + q * .01);
          S.add(I.crystal(cx + c[0], cy + c[1], 0, .2 * c[2], c[2], CR[c[3]], { jit: .08, seed: q + 3, lean: q % 2 ? .07 : -.07 }), k + .05 + q * .01);
        });
        return glowDot(cx, cy, .4, 38, '#d98aff') + '<path class="twinkle" d="M0 -9L2.4 -2.4L9 0L2.4 2.4L0 9L-2.4 2.4L-9 0L-2.4 -2.4Z" fill="#fff" transform="translate(' + I.P(cx, cy, 1.2)[0].toFixed(0) + ' ' + I.P(cx, cy, 1.2)[1].toFixed(0) + ')"/>';
      });
      mk(NAMES[17], false, 10.2, function (S) {
        var cx = 9.8, y0 = 3.4, y1 = 5.8, k = 10.2, q;
        Pr.road(S, [[9.8, 5.8], [9.7, 6.3]], .5, PATH, '#5a5264', 1);
        S.add(I.box(cx - .45, y0 - .15, 0, .9, .3, .5, ROCK2), k); S.add(I.box(cx - .45, y1 - .15, 0, .9, .3, .5, ROCK2), k);
        for (q = 0; q < 8; q++) S.add(I.box(cx - .32, y0 + .22 + q * .27, .44 - Math.sin(q / 7 * Math.PI) * -.04, .64, .2, .05, '#9a6a3c'), k + .01 + q * .001);
        [-.4, .4].forEach(function (dx) { S.add(I.box(cx + dx - .03, y0 - .08, .5, .06, .06, .55, '#3a2a2a'), k + .1); S.add(I.box(cx + dx - .03, y1 - .08, .5, .06, .06, .55, '#3a2a2a'), k + .1); S.add(I.box(cx + dx - .015, y0, .98, .03, y1 - y0, .03, '#2a1f24'), k + .11); S.add(I.box(cx + dx - .015, y0, .52, .03, y1 - y0, .03, '#2a1f24'), k + .11); });
      });
      mk(NAMES[18], false, 4.0, function (S) { tower(S, 8.0, 1.2, .62, 2.9, 5.0, { c: '#7a7284', roof: '#5a3f78' }); Pr.flag(S, 8.0, 1.2, 4.0, '#ff7a3a', 5.3); });
      mk(NAMES[19], false, 5.0, function (S) {
        var x = 2.0, y = .6, w = 4.4, d = 1.7, k = 3.5, q;
        S.add(I.shadow(x, y, w, d, 3.0, .22), 1);
        S.add(I.box(x - .1, y - .1, 0, w + .2, d + .2, .16, '#3a3544'), 3.0);
        S.add(I.box(x, y, .16, w, d, 1.5, '#6b6475', { jit: .03, seed: 3 }), k);
        S.add(I.box(x - .08, y - .08, 1.66, w + .16, d + .16, .16, '#4f4959'), k + .05);
        for (q = 0; q < 8; q++) S.add(I.box(x - .08 + q * (w + .16) / 8, y + d + .0 - .08, 1.82, (w + .16) / 8 * .6, .16, .2, '#4f4959'), k + .06 + q * .001);
        S.add(I.box(x + 1.0, y + .3, 1.82, 2.4, 1.1, 1.0, '#7a7284', { jit: .03, seed: 4 }), k + .2);
        S.add(I.gable(x + .9, y + .2, 2.82, 2.6, 1.3, .8, '#4a3f5e', 'y', .0, { jit: .05, seed: 7 }), k + .25);
        S.add(I.cone(x + 1.6, y + .9, 3.6, .45, 1.8, 6, '#5a3f78', { jit: .05, seed: 8 }, .3), k + .3);
        S.add(I.box(x + .9, y + d - .05, 0, 1.2, .3, .12, '#4f4959'), k + .4);
        S.add(Pr.archY(x + 1.7, .8, .16, 1.1, y + d, '#1d1626'), k + .5); S.add(I.wallY(x + 1.8, x + 2.5, .16, 1.0, y + d + .008, '#ff9a3a'), k + .51);
        for (q = 0; q < 3; q++) { S.add(Pr.archY(x + .3 + q * .4, .24, .8, .5, y + d, '#ffc27a'), k + .5); S.add(Pr.archY(x + w - .3 - .24 - q * .4, .24, .8, .5, y + d, '#ffc27a'), k + .5); }
        for (q = 0; q < 3; q++) S.add(Pr.archY(x + 1.2 + q * .55, .26, 2.1, .5, y + .3 + 1.1, '#ffc27a'), k + .5);
        S.add(I.crystal(x + .5, y + .5, 1.82, .2, 1.3, CR[0], { jit: .07, seed: 4 }), k + .6); S.add(I.crystal(x + w - .5, y + .5, 1.82, .2, 1.1, CR[1], { jit: .07, seed: 5 }), k + .61);
        S.add(I.crystal(x + 3.4, y + .8, 1.82, .13, .8, CR[2], { jit: .06, seed: 6 }), k + .62);
        Pr.flag(S, x + 1.6, y + .9, 5.3, '#ff7a3a', k + .7);
        return '<g class="smoke"><circle cx="' + I.P(x + 3.6, y + .7, 2.8)[0].toFixed(1) + '" cy="' + I.P(x + 3.6, y + .7, 2.8)[1].toFixed(1) + '" r="9" fill="#8a7a94"/></g>' + glowDot(x + 2.1, y + d, .6, 24, '#ff9a3a');
      });

      /* Glut */
      var emb = '', R = I.rng(33), s;
      for (s = 0; s < 20; s++) emb += '<circle class="ember" r="' + (1.8 + R() * 2).toFixed(1) + '" cx="' + (200 + R() * 1200).toFixed(0) + '" cy="' + (760 + R() * 120).toFixed(0) + '" fill="#ffb050" style="animation-delay:-' + (R() * 16).toFixed(1) + 's;animation-duration:' + (14 + R() * 8).toFixed(0) + 's"/>';
      return { back: back, ground: ground, els: els, amb: '', front: emb };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
