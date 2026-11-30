/* Blockwelt – Welt 2: Wüstenwelt – Die Stadt der Sonne */
(function (root) {
  'use strict';
  var JZ = root.JZ, I = JZ.Iso, Pr = JZ.Props, D = I.darken, L = I.lighten, M = I.mix;
  var NAMES = ['Sandsteinweg', 'Kleines Lehmhaus', 'Palmen', 'Wasserbecken', 'Steinbrücke', 'Wohnhaus', 'Dattelgarten', 'Marktstand', 'Zweiter Marktstand', 'Karawanserei', 'Springbrunnen', 'Marktplatz', 'Töpferei', 'Säulenhalle', 'Sonnenturm', 'Tempel', 'Oasengarten', 'Obelisk', 'Pyramide', 'Sonnenpalast'];
  var SAND = '#e6bf86', WALL = '#e8bd82', WALL2 = '#f1d3a0', GOLD = '#f0b93a', TEAL = '#2fa6a0', WATER = '#3fc2c6';

  function minaret(S, cx, cy, h, k) {
    S.add(I.shadowC(cx, cy, .2, h, .16), k);
    S.add(I.cyl(cx, cy, 0, .21, h * .62, 8, '#f3dcae', .17, .2, { jit: .02, seed: 3 }), k);
    S.add(I.cyl(cx, cy, h * .62, .28, .08, 8, '#d9b980', .28), k);
    S.add(I.cyl(cx, cy, h * .62 + .08, .15, h * .22, 8, '#f3dcae', .13), k);
    S.add(I.cyl(cx, cy, h * .84 + .08, .2, .06, 8, TEAL, .2), k);
    S.add(I.dome(cx, cy, h * .84 + .14, .19, .19, .24, 8, GOLD, { jit: .05, seed: 5 }, 3), k);
    S.add(I.cyl(cx, cy, h * .84 + .38, .02, .22, 4, '#d9a02a', .01), k);
  }
  function pot(S, x, y, s, c, k) { S.add(I.cyl(x, y, 0, .07 * s, .07 * s, 7, D(c, .1), .1 * s), k); S.add(I.cyl(x, y, .07 * s, .1 * s, .1 * s, 7, c, .11 * s), k); S.add(I.cyl(x, y, .17 * s, .11 * s, .06 * s, 7, c, .06 * s), k); }

  JZ.defWorld({
    key: 'wueste', name: 'Wüstenwelt', short: 'Die Stadt der Sonne', title: 'Wüstenwelt – Die Stadt der Sonne', elements: NAMES,
    quiet: 'Die Sonne wartet auf die ersten Bauten.', idle: 'Pause – die Baustelle ruht.',
    sky: ['#f6b47a', '#fedcab', '#fff1d4'], fit: ['#f6b47a', '#fff1d4'],
    light: { cool: '#6c4a8c', coolAmt: .32, warm: '#fff0c0', warmAmt: .6 },
    build: function () {
      var els = [], rc = I.smooth([[0, 6.3], [2, 5.9], [4.5, 6.3], [7.0, 5.7], [9.0, 5.5]], 8);
      function mk(name, flat, k, fn) { var S = I.scene(), extra = fn(S) || ''; els.push({ n: name, flat: flat, k: k, svg: S.svg() + extra }); }
      var road1 = [[11.5, 11.5], [9.9, 10.5], [8.3, 9.5], [7.0, 8.6], [5.9, 7.7], [5.35, 6.95]];

      /* ---------- Hintergrund ---------- */
      var back = '<defs><radialGradient id="§sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe0" stop-opacity="1"/><stop offset=".3" stop-color="#ffe9a0" stop-opacity=".6"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><linearGradient id="§hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1d4" stop-opacity="0"/><stop offset="1" stop-color="#ffe0a8" stop-opacity=".9"/></linearGradient><linearGradient id="§sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eec88a"/><stop offset="1" stop-color="#cf9a5e"/></linearGradient></defs>';
      back += '<circle cx="1280" cy="170" r="260" fill="url(#§sun)"/><circle cx="1280" cy="170" r="58" fill="#fffbe6"/>';
      back += '<path d="M310 470L380 360L450 470Z" fill="#e9c58c"/><path d="M380 360L450 470L400 470Z" fill="#d3a368"/><path d="M1190 470L1245 395L1300 470Z" fill="#e4bd82"/><path d="M1245 395L1300 470L1262 470Z" fill="#cc9b60"/>';
      back += Pr.dunes(-500, 2100, 505, 90, 4, ['#f2cf94', '#dfae6c'], 130);
      back += Pr.dunes(-500, 2100, 540, 70, 9, ['#e8bd7c', '#cf9a5c'], 110);
      back += '<rect x="-600" y="470" width="2800" height="80" fill="url(#§hz)"/><rect x="-600" y="560" width="2800" height="500" fill="url(#§sd)"/>';
      back += '<path d="M-600 600L-100 700L-600 760Z" fill="#dcab6c" opacity=".55"/><path d="M1800 600L1250 720L1800 840Z" fill="#dcab6c" opacity=".55"/><path d="M200 900L520 800L860 900Z" fill="#c9965a" opacity=".45"/>';
      back += Pr.cloud(300, 170, 1.0, '#fff4dc', 1) + Pr.cloud(980, 90, .8, '#fff4dc', 2) + Pr.cloud(1480, 330, .7, '#fff4dc', 3);

      /* ---------- Insel, Oase ---------- */
      var G = I.scene();
      G.add(I.flatRaw([[0, 0], [12, 0], [12, 12], [0, 12]].map(function (p) { return [p[0] + .4, p[1] + .5]; }), -1.02, '#7a4a3a', .2));
      G.add(I.slab({ n: 12, t: 1, bands: [[0, '#d9aa66'], [.18, '#c8935a'], [.4, '#b98450'], [.62, '#a9744a'], [.82, '#8f6040']], seed: 7 }));
      G.add(I.terrain({ n: 12, pal: ['#e8c27e', '#f2d28e', '#dfb470'], seed: 6, jit: .45, h: function (x, y) { if (x < .5 || y < .5 || x > 11.5 || y > 11.5) return 0; return (Math.sin(x * 1.3 + y * .7) * .5 + Math.sin(x * .5 - y * 1.7) * .5) * .04; } }));
      /* Oase: grüner Rand, Teich, Kanal */
      var pond = I.blob(10.3, 5.4, 1.5, 1.2, 14, 5, .07), pondG = I.blob(10.3, 5.4, 2.0, 1.65, 14, 5, .07);
      G.add(I.flatRaw(I.strip(rc, 2.3), .006, '#8fc65e')); G.add(I.flatRaw(pondG, .006, '#8fc65e'));
      G.add(I.flatRaw(I.strip(rc, 1.35), .01, '#d9c98a')); G.add(I.flatRaw(pond.map(function (p) { return [10.3 + (p[0] - 10.3) * 1.07, 5.4 + (p[1] - 5.4) * 1.07]; }), .01, '#d9c98a'));
      var n = rc.length, Lw = I.strip(rc, 1.0), rnd = I.rng(4), i;
      for (i = 0; i < n - 1; i++) G.add(I.flat([Lw[i], Lw[i + 1], Lw[2 * n - 2 - i], Lw[2 * n - 1 - i]], .02, M('#3fc2c6', i % 2 ? '#78dcd8' : '#2aa6b4', .5 + (rnd() - .5) * .3)));
      G.add(I.tris(pond, .02, '#3fc2c6', 9, .1));
      /* Pflanzen & Steine der Oase */
      [[9.0, 4.0, .9], [11.5, 4.4, .85], [8.9, 6.9, .8], [11.3, 6.9, 1.0], [0.8, 5.1, .9]].forEach(function (p, q) { Pr.palm(G, p[0], p[1], p[2], q % 2 ? -.3 : .35); });
      [[8.6, 5.0], [9.6, 6.7], [11.5, 5.6], [10.4, 3.9], [3.0, 5.0], [1.4, 6.9]].forEach(function (p, q) { Pr.bush(G, p[0], p[1], .8, q % 2 ? '#5aa84c' : '#6fb454'); });
      [[3.4, 5.4], [7.3, 6.7], [0.7, 6.9]].forEach(function (p, q) { Pr.rock(G, p[0], p[1], .8, '#c8a878', q * 3); });
      Pr.cactus(G, 11.6, 8.4, 1.0); Pr.cactus(G, 1.3, 8.2, 1.1); Pr.rock(G, 1.9, 7.6, .9, '#c8a878', 3); Pr.rock(G, 0.8, 8.9, .7, '#c8a878', 9); Pr.bush(G, 1.5, 7.5, .7, '#8aa850'); Pr.cactus(G, 0.6, 3.2, .9); Pr.cactus(G, 7.9, 11.5, .8); Pr.cactus(G, 11.4, 2.6, 1.0);
      [[0.6, 0.6, .9, .7], [11.4, 0.5, .8, .6], [0.5, 11.5, .8, .6], [11.5, 11.3, .8, .5]].forEach(function (d, q) { G.add(I.dome(d[0], d[1], -.02, d[2], d[2] * .8, d[3] * .5, 9, '#ecc682', { jit: .05, seed: q + 3 }, 3), d[0] + d[1] - 1); });
      Pr.flowers(G, [[8.8, 6.4], [9.0, 4.9], [11.1, 4.8], [10.1, 7.2], [8.9, 3.6]], ['#ff8fb0', '#ffd45a', '#ffffff', '#ff8fb0'], 1);
      var flow = '';
      [-.22, .05, .28].forEach(function (off, j) {
        var line = rc.map(function (p, k) { var a = rc[Math.max(0, k - 1)], b = rc[Math.min(rc.length - 1, k + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1; return [p[0] - dy / l * off, p[1] + dx / l * off]; });
        flow += '<path class="flow f' + j + '" d="' + line.map(function (p, k) { var s = I.P(p[0], p[1], .03); return (k ? 'L' : 'M') + s[0].toFixed(1) + ' ' + s[1].toFixed(1); }).join('') + '"/>';
      });
      var ground = '<ellipse cx="800" cy="778" rx="620" ry="52" fill="#8a4a2a" opacity=".16"/>' + G.svg() + '<g class="flows">' + flow + '</g>';

      /* ---------- Bauelemente ---------- */
      mk(NAMES[0], true, 1, function (S) {
        Pr.road(S, road1, .82, '#efd8a6', '#c9a26a', 1);
        for (var q = 0; q < 14; q++) { var t = q / 13, seg = Math.min(road1.length - 2, Math.floor(t * (road1.length - 1))), u = t * (road1.length - 1) - seg, a = road1[seg], b = road1[seg + 1]; var px = a[0] + (b[0] - a[0]) * u, py = a[1] + (b[1] - a[1]) * u; S.add(I.flatRaw(I.rect(px - .16, py - .08, .32, .16), .02, q % 2 ? '#e2c58e' : '#d9b97c', .8), 2); }
        Pr.cactus(S, 10.9, 11.2, .9, 3); Pr.rock(S, 8.6, 10.6, .7, '#c8a878', 2); Pr.rock(S, 6.9, 9.5, .6, '#c8a878', 5);
        S.add(I.box(11.0, 10.4, 0, .05, .05, .5, '#8a5e3c'), 20); S.add(I.box(10.85, 10.38, .32, .36, .04, .14, '#e6c07a'), 20);
      });
      mk(NAMES[1], false, 9.9 + 8.5, function (S) {
        Pr.road(S, [[10.4, 10.0], [9.9, 9.2], [10.3, 8.9]], .45, '#efd8a6', '#c9a26a', 1);
        Pr.adobe(S, { x: 9.9, y: 7.7, w: 1.35, d: 1.15, h: .75, k: 18.5, doorAt: .4 });
        S.add(I.box(10.95, 8.9, 0, .03, .03, .5, '#8a5e3c'), 19); pot(S, 10.6, 9.15, 1, '#c66a3e', 19);
      });
      mk(NAMES[2], false, 21, function (S) {
        [[11.5, 9.8, 1.1, .2], [11.2, 10.7, .95, -.25], [11.55, 11.4, .85, .1]].forEach(function (p) { Pr.palm(S, p[0], p[1], p[2], p[3]); });
        Pr.bush(S, 11.0, 10.2, .7, '#5aa84c');
      });
      mk(NAMES[3], false, 7.7 + 11.0, function (S) {
        var x = 7.0, y = 10.5, w = 1.7, d = 1.0, k = 18.5;
        S.add(I.shadow(x, y, w, d, .3, .16), k);
        S.add(I.box(x, y, 0, w, d, .22, '#e8c895', { jit: .02, seed: 1 }), k);
        S.add(I.flat(I.rect(x + .16, y + .16, w - .32, d - .32), .225, '#3fc2c6'), k + .1);
        S.add(I.tris(I.rect(x + .16, y + .16, w - .32, d - .32), .23, '#3fc2c6', 3, .1), k + .11);
        S.add(I.box(x - .1, y + d, 0, w + .2, .22, .08, '#d9b980'), k + .2);
        Pr.flowers(S, [[x + .3, y + .4], [x + 1.2, y + .6]], ['#ff8fb0', '#ffffff'], k + .3);
      });
      mk(NAMES[4], false, 5.35 + 6.1, function (S) {
        Pr.road(S, [[5.9, 7.7], [5.45, 7.2]], .8, '#efd8a6', '#c9a26a', 1);
        Pr.bridgeArch(S, 5.35, 5.15, 7.05, { k: 11.5, w: 1.05, rise: .45, stone: '#e6c590' });
        Pr.road(S, [[5.35, 5.15], [5.2, 4.5], [4.7, 3.9]], .75, '#efd8a6', '#c9a26a', 1);
      });
      mk(NAMES[5], false, 3.6 + 9.0, function (S) {
        var x = 2.7, y = 8.3, k = 12.4;
        Pr.road(S, [[4.4, 9.0], [3.6, 9.6]], .45, '#efd8a6', '#c9a26a', 1);
        S.add(I.shadow(x, y, 1.7, 1.25, 1.6, .2), k);
        S.add(I.box(x, y, 0, 1.7, 1.25, .8, '#e8bd82', { jit: .015, seed: 2 }), k);
        S.add(I.box(x - .03, y + 1.25 - .06, .8, 1.76, .09, .1, '#f4dcb0'), k + .01); S.add(I.box(x + 1.7 - .06, y - .03, .8, .09, 1.31, .1, '#f4dcb0'), k + .02);
        S.add(I.box(x + .2, y + .1, .8, 1.2, .85, .62, '#f1d3a0', { jit: .015, seed: 4 }), k + .03);
        S.add(I.box(x + .17, y + .07, 1.42, 1.26, .91, .09, '#f6e0b8'), k + .03);
        S.add(Pr.archY(x + .4, .36, 0, .66, y + 1.25, '#6a4430'), k + .1); S.add(Pr.archY(x + 1.05, .26, .3, .34, y + 1.25, '#3a3040'), k + .1);
        S.add(Pr.archY(x + .5, .26, .96, .38, y + .98 + .1, '#3a3040'), k + .12); S.add(Pr.archY(x + 1.1, .26, .96, .38, y + .98 + .1, '#3a3040'), k + .12);
        S.add(Pr.archX(y + .3, .26, .96, .38, x + 1.4 + .0, '#3a3040'), k + .12);
        S.add(Pr.archX(y + .5, .3, .3, .34, x + 1.7, '#3a3040'), k + .1);
        for (var q = 0; q < 6; q++) S.add({ f: [{ v: [[x + .25 + q * .2, y + 1.25, .72], [x + .25 + (q + 1) * .2, y + 1.25, .72], [x + .25 + (q + 1) * .2, y + 1.55, .58], [x + .25 + q * .2, y + 1.55, .58]], n: [0, .5, .85], c: q % 2 ? '#f6efe0' : TEAL }] }, k + .13);
        pot(S, x + 1.5, y + 1.4, 1.1, '#c66a3e', k + .2); pot(S, x + .15, y + 1.4, .9, '#d98a4a', k + .2);
        S.add(I.cyl(x + 1.4, y + .3, 1.5, .1, .16, 6, '#c66a3e', .12), k + .1);
      });
      mk(NAMES[6], false, 4.6, function (S) {
        var x = .45, y = 1.6, w = 1.5, d = 1.9;
        S.add(I.flat(I.rect(x, y, w, d), .008, '#b9915a'), 8);
        S.add(I.tris(I.rect(x + .06, y + .06, w - .12, d - .12), .014, '#b78c58', 3, .06), 8.1);
        S.add(I.box(x, y + d - .08, 0, w, .08, .14, '#e8c895'), 14); S.add(I.box(x + w - .08, y, 0, .08, d, .14, '#e8c895'), 14);
        S.add(I.flatRaw(I.rect(x + .1, y + .86, w - .2, .08), .02, '#3fc2c6', .9), 8.3);
        for (var r = 0; r < 2; r++) for (var c = 0; c < 2; c++) Pr.palm(S, x + .4 + c * .7, y + .45 + r * 1.0, .62, (c % 2 ? -.2 : .25), { dates: true });
      });
      mk(NAMES[7], false, 7.0 + 7.9, function (S) { Pr.stall(S, 6.25, 7.1, 1.0, .72, ['#d9503f', '#f6efe0'], 13.6); Pr.road(S, [[6.3, 8.3], [6.7, 7.85]], .4, '#efd8a6', '#c9a26a', 1); });
      mk(NAMES[8], false, 3.6 + 7.9, function (S) { Pr.stall(S, 3.6, 7.2, 1.05, .72, ['#2f8fb8', '#ffe08a'], 11.2, ['#f3c13a', '#7fc15a', '#e07a3a', '#9a5acf']); Pr.road(S, [[4.6, 8.4], [4.3, 7.95]], .4, '#efd8a6', '#c9a26a', 1); });
      mk(NAMES[9], false, 2.3 + 11.0, function (S) {
        var x = .8, y = 9.5, w = 3.1, d = 2.0, h = .85, st = '#e2b57a';
        S.add(I.shadow(x, y, w, d, 1.2, .2), 12);
        S.add(I.flat(I.rect(x + .6, y + .6, w - 1.2, d - .6), .01, '#cfa060'), 12.1);
        S.add(I.tris(I.rect(x + .64, y + .64, w - 1.28, d - .68), .016, '#c99a58', 8, .06), 12.2);
        S.add(I.box(x, y, 0, w, .65, h, st, { jit: .015, seed: 5 }), 12.3);
        S.add(I.box(x - .03, y - .03, h, w + .06, .75, .08, L(st, .1)), 12.31);
        S.add(I.box(x, y + .65, 0, .6, d - .65, h * .85, st, { jit: .015, seed: 6 }), 12.4);
        S.add(I.box(x - .03, y + .62, h * .85, .66, d - .6, .08, L(st, .1)), 12.41);
        S.add(I.box(x + w - .6, y + .65, 0, .6, d - .65, h * .85, st, { jit: .015, seed: 7 }), 12.5);
        S.add(I.box(x + w - .63, y + .62, h * .85, .66, d - .6, .08, L(st, .1)), 12.51);
        [0, 1, 2].forEach(function (q) { S.add(Pr.archY(x + .4 + q * 1.0, .34, 0, .56, y + .65, '#6a4430'), 12.6); });
        Pr.camel(S, x + 1.0, y + 1.15, 13.3, '#d9a868'); Pr.camel(S, x + 1.7, y + 1.55, 14.0, '#c99660');
        S.add(I.box(x + .65, y + 1.5, 0, .22, .22, .2, '#d9c070'), 13.2); S.add(I.box(x + 2.15, y + 1.2, 0, .22, .22, .2, '#d9c070'), 13.2);
        S.add(I.box(x, y + d - .22, 0, w, .22, .62, st, { jit: .015, seed: 8 }), 14.9);
        S.add(I.box(x - .03, y + d - .25, .62, w + .06, .28, .08, L(st, .1)), 14.95);
        S.add(Pr.archY(x + w / 2 - .3, .6, 0, .56, y + d, '#2a2030'), 15);
        S.add(Pr.archY(x + w / 2 - .22, .44, 0, .48, y + d + .006, '#6a4430'), 15.01);
        for (var q = 0; q < 2; q++) S.add(Pr.archY(x + .35 + q * 2.2, .26, .26, .3, y + d, '#3a3040'), 15);
        S.add(I.dome(x + .3, y + .3, h + .08, .3, .3, .26, 8, TEAL, { jit: .04, seed: 2 }, 3), 12.6);
        Pr.road(S, [[3.9, 10.7], [4.3, 10.2], [4.6, 9.8]], .5, '#efd8a6', '#c9a26a', 1, .012);
      });
      mk(NAMES[10], false, 5.6 + 8.8, function (S) {
        var cx = 5.6, cy = 8.8, k = cx + cy;
        S.add(I.shadowC(cx, cy, .6, 1.1, .2), k);
        S.add(I.cyl(cx, cy, 0, .62, .3, 8, '#e8c895', .6, .2, { jit: .03, seed: 2 }), k);
        S.add(I.cyl(cx, cy, .3, .62, .06, 8, '#f4dcb0', .62, .2), k);
        S.add(I.flatRaw(I.blob(cx, cy, .5, .5, 8, 1, .02), .34, '#3fc2c6'), k + .01);
        S.add(I.cyl(cx, cy, .34, .1, .42, 8, '#e8c895', .08, .2), k + .02);
        S.add(I.cyl(cx, cy, .76, .28, .06, 8, '#2fa6a0', .3, .2), k + .02); S.add(I.flatRaw(I.blob(cx, cy, .24, .24, 8, 1, .02), .84, '#6fdad6'), k + .03);
        S.add(I.cyl(cx, cy, .84, .05, .3, 6, '#e8c895', .04), k + .04); S.add(I.dome(cx, cy, 1.1, .1, .1, .08, 6, GOLD, null, 2), k + .05);
        for (var q = 0; q < 6; q++) { var a = q * Math.PI / 3; S.add(I.cone(cx + Math.cos(a) * .17, cy + Math.sin(a) * .17, .88, .035, .2, 4, '#bff3f0'), k + .06); }
      });
      mk(NAMES[11], true, 8.0, function (S) {
        var cx = 5.6, cy = 8.8;
        var oct = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4 + Math.PI / 8; return [cx + Math.cos(a) * 1.7, cy + Math.sin(a) * 1.7]; });
        S.add(I.flatRaw(oct, .012, '#c9a26a'), 2);
        S.add(I.tris(oct.map(function (p) { return [cx + (p[0] - cx) * .94, cy + (p[1] - cy) * .94]; }), .02, '#f0dcae', 7, .05), 2.1);
        S.add(I.tris(oct.map(function (p) { return [cx + (p[0] - cx) * .55, cy + (p[1] - cy) * .55]; }), .024, '#e6c78e', 9, .05), 2.2);
        S.add(I.flatRaw(I.rect(4.2, 7.6, .8, .5).map(function (p) { return p; }), .03, '#d9503f', .9), 2.3); S.add(I.flatRaw(I.rect(6.4, 9.9, .8, .5), .03, '#2f8fb8', .9), 2.3);
        S.add(I.flatRaw(I.rect(4.35, 7.68, .5, .06), .032, '#ffe08a', .9), 2.31); S.add(I.flatRaw(I.rect(6.55, 9.98, .5, .06), .032, '#ffe08a', .9), 2.31);
      });
      els[11].k = 8.0;
      mk('_plazadeko', false, 15.0, function (S) {
        Pr.lamp(S, 4.1, 9.6, '#ffe08a', 13.7); Pr.lamp(S, 7.0, 9.3, '#ffe08a', 16.3);
        S.add(I.box(6.55, 10.15, 0, .32, .26, .24, '#b98a55'), 16.5); S.add(I.dome(6.71, 10.28, .24, .12, .1, .08, 5, '#e2503a', { jit: .08, seed: 2 }, 1), 16.51);
        S.add(I.box(4.3, 7.75, 0, .3, .24, .22, '#b98a55'), 12.1); pot(S, 4.85, 10.2, 1.2, '#c66a3e', 14.9); pot(S, 6.9, 7.8, 1.1, '#d98a4a', 14.0);
      });
      var dk = els.pop(); els[11].svg += dk.svg;
      mk(NAMES[12], false, 8.9 + 8.0, function (S) {
        var x = 8.1, y = 7.3, k = 16.4;
        Pr.road(S, [[8.6, 9.0], [8.5, 8.6]], .5, '#efd8a6', '#c9a26a', 1);
        Pr.adobe(S, { x: x, y: y, w: 1.45, d: 1.05, h: .72, wall: '#dfa86c', k: k, doorAt: .5, doorC: '#7a4430' });
        S.add(I.cyl(x + 1.8, y + .3, 0, .3, .22, 8, '#c8683a', .26, .2), k + .05); S.add(I.dome(x + 1.8, y + .3, .22, .26, .26, .26, 8, '#d9784a', { jit: .06, seed: 3 }, 3), k + .06); S.add(Pr.archX(y + .22, .16, .0, .14, x + 1.8 + .3, '#2a1a14'), k + .07);
        [[x + .15, y + 1.3, 1.2, '#c8683a'], [x + .5, y + 1.35, 1.0, '#d98a4a'], [x + .85, y + 1.3, 1.3, '#b8582e'], [x + 1.2, y + 1.38, .9, '#d98a4a'], [x + 1.55, y + 1.4, 1.1, '#c8683a']].forEach(function (p) { pot(S, p[0], p[1], p[2], p[3], k + .2); });
        return '<g class="smoke"><circle cx="' + I.P(x + 1.8, y + .3, .95)[0].toFixed(1) + '" cy="' + I.P(x + 1.8, y + .3, .95)[1].toFixed(1) + '" r="7"/><circle class="s2" cx="' + I.P(x + 1.8, y + .3, .95)[0].toFixed(1) + '" cy="' + I.P(x + 1.8, y + .3, .95)[1].toFixed(1) + '" r="5"/></g>';
      });
      mk(NAMES[13], false, 2.2 + 4.3, function (S) {
        var x = .7, y = 3.75, w = 3.1, d = 1.15, k = 6.0, i, c = '#f3dcae';
        S.add(I.shadow(x, y, w, d, 1.4, .18), k);
        S.add(I.box(x, y, 0, w, d, .14, '#d9b980'), k); S.add(I.box(x - .1, y + d - .1, 0, w + .2, .3, .08, '#e0c28c'), k + 1);
        for (i = 0; i < 7; i++) Pr.column(S, x + .22 + i * (w - .44) / 6, y + .22, 1.2, c, k + .1 + i * .001, .09);
        for (i = 0; i < 7; i++) Pr.column(S, x + .22 + i * (w - .44) / 6, y + d - .2, 1.2, c, k + .6 + i * .001, .09);
        S.add(I.box(x - .05, y - .05, 1.34, w + .1, d + .1, .14, '#e6c58e'), k + .7); S.add(I.box(x, y, 1.48, w, d, .08, '#f4dcb0'), k + .71);
        S.add(I.box(x + 1.2, y + .1, 1.56, .7, .9, .0001, '#e6c58e'), k + .72);
        for (i = 0; i < 6; i++) S.add(I.box(x + .1 + i * .5, y + d - .06, 1.56, .3, .1, .1, '#e6c58e'), k + .75);
        Pr.road(S, [[2.4, 4.9], [2.8, 4.5], [3.3, 4.1]], .4, '#efd8a6', '#c9a26a', 1);
      });
      mk(NAMES[14], false, 11.3, function (S) {
        var cx = 7.3, cy = 3.95, k = 11.3, i;
        S.add(I.shadowC(cx, cy, .5, 2.7, .2), k);
        S.add(I.cyl(cx, cy, 0, .62, .16, 10, '#d9b980', .6, .1), k);
        S.add(I.cyl(cx, cy, .16, .5, 1.9, 10, '#f3dcae', .38, .1, { jit: .02, seed: 3 }), k);
        S.add(Pr.archY(cx - .1, .2, .16, .4, cy + .5, '#4a3626'), k + .01);
        [.8, 1.25, 1.7].forEach(function (z) { S.add(I.wallY(cx - .05, cx + .05, z, z + .2, cy + .43 - (z - .8) * .1, '#3a3040'), k + .01); });
        S.add(I.cyl(cx, cy, 2.06, .56, .1, 10, TEAL, .56, .1), k);
        S.add(I.cyl(cx, cy, 2.16, .2, .3, 8, '#e6c58e', .17), k);
        /* Sonnenscheibe */
        S.add(I.cyl(cx, cy, 2.46, .5, .08, 12, GOLD, .5, .1), k + .01);
        for (i = 0; i < 12; i++) { var a = i * Math.PI / 6 + .1; S.add(I.flat([[cx + Math.cos(a - .12) * .5, cy + Math.sin(a - .12) * .5], [cx + Math.cos(a) * .78, cy + Math.sin(a) * .78], [cx + Math.cos(a + .12) * .5, cy + Math.sin(a + .12) * .5]], 2.55, '#ffd04a'), k + .02); }
        S.add(I.cyl(cx, cy, 2.54, .3, .06, 12, '#fff0a0', .3), k + .03);
        Pr.road(S, [[5.25, 4.6], [6.2, 4.7], [7.0, 4.6]], .4, '#efd8a6', '#c9a26a', 1);
      });
      mk(NAMES[15], false, 10.5 + 1.8, function (S) {
        var x = 9.4, y = .75, w = 2.3, d = 1.9, k = 10.6, i;
        S.add(I.shadow(x, y, w, d, 2.2, .2), k);
        S.add(I.box(x - .1, y - .1, 0, w + .2, d + .2, .16, '#d9b980'), k); S.add(I.box(x - .02, y + d + .1, 0, w + .04, .22, .1, '#e0c28c'), k + 1.0); S.add(I.box(x + .3, y + d + .3, 0, w - .6, .22, .06, '#e8c895'), k + 1.1);
        S.add(I.box(x + .25, y + .1, .16, w - .5, d - .5, 1.25, '#f1d3a0', { jit: .02, seed: 3 }), k + .1);
        S.add(Pr.archY(x + w / 2 - .22, .44, .16, .75, y + d - .4, '#2a2030'), k + .11);
        for (i = 0; i < 5; i++) Pr.column(S, x + .22 + i * (w - .44) / 4, y + d - .25, 1.25, '#f6e4b8', k + .8 + i * .001, .1);
        S.add(I.box(x - .02, y + .02, 1.41, w + .04, d - .1, .14, '#e6c58e'), k + .9);
        S.add(I.gable(x - .02, y + d - .35, 1.55, w + .04, .5, .45, '#f3dcae', 'x', .0), k + .95);
        S.add(I.dome(x + w / 2, y + d - .15, 1.7, .12, .12, .1, 8, GOLD, null, 2), k + .96);
        S.add(I.gable(x + .1, y + .1, 1.41, w - .2, d - .6, .55, TEAL, 'x', .1), k + .5);
      });
      mk(NAMES[16], false, 10.2 + 3.5, function (S) {
        var gp = I.blob(10.3, 3.5, 1.65, .85, 14, 9, .08);
        S.add(I.flatRaw(gp.map(function (p) { return [10.3 + (p[0] - 10.3) * 1.06, 3.5 + (p[1] - 3.5) * 1.1]; }), .008, '#c9b87a'), 3);
        S.add(I.tris(gp, .014, '#5fb04c', 5, .08), 3.1);
        [[9.0, 3.2, .95, .3], [11.3, 3.3, 1.0, -.3], [10.2, 2.9, 1.15, .15]].forEach(function (p, q) { Pr.palm(S, p[0], p[1], p[2], p[3]); });
        var cols = ['#ff7fa6', '#ffd45a', '#ffffff', '#c58aff', '#ff9a4a'], rr = I.rng(5), i;
        for (i = 0; i < 28; i++) { var px = 8.9 + rr() * 2.8, py = 3.0 + rr() * 1.0; S.add(I.box(px - .01, py - .01, 0, .02, .02, .1, '#3f8f3f'), 4 + px + py); S.add(I.dome(px, py, .08, .07, .07, .06, 5, cols[i % 5], { jit: .06, seed: i }, 1), 4 + px + py); }
        Pr.bush(S, 9.1, 4.0, .9, '#4f9d4b'); Pr.bush(S, 11.4, 3.9, .8, '#5aa84c'); Pr.bench(S, 10.4, 4.15, 15.0, 'x');
      });
      mk(NAMES[17], false, 4.8 + 4.4, function (S) {
        var cx = 4.75, cy = 4.55, k = 9.4;
        S.add(I.shadowC(cx, cy, .35, 2.6, .2), k);
        S.add(I.box(cx - .4, cy - .4, 0, .8, .8, .1, '#d9b980'), k); S.add(I.box(cx - .32, cy - .32, .1, .64, .64, .1, '#e6c58e'), k);
        S.add(I.taper(cx - .24, cy - .24, .2, .48, .48, 2.1, .26, .26, '#efd7a2', 0, 0, { jit: .02, seed: 3 }), k);
        [.5, .95, 1.4, 1.85].forEach(function (z, q) { S.add(I.wallY(cx - .1 + q * .0, cx + .1, z, z + .07, cy + .24 - (z - .2) * .1 * .5, '#3a3040'), k + .01); });
        S.add(I.taper(cx - .13, cy - .13, 2.3, .26, .26, .0, .26, .26, '#efd7a2'), k); S.add(I.pyr(cx - .15, cy - .15, 2.3, .3, .3, .32, GOLD), k + .01);
      });
      mk(NAMES[18], false, 7.5 + 1.9, function (S) {
        var x = 6.3, y = .65, w = 2.6, k = 9.0;
        S.add(I.shadow(x, y, w, w, 2.3, .2), k);
        S.add(I.pyr(x, y, 0, w, w, 2.35, '#ecc888', { jit: .035, seed: 11 }), k);
        S.add(I.pyr(x + w / 2 - .17, y + w / 2 - .17, 2.0, .34, .34, .35, GOLD), k + .05);
        S.add(I.box(x + w / 2 - .25, y + w - .22, 0, .5, .2, .08, '#c9a26a'), k + .06);
        S.add(Pr.archY(x + w / 2 - .17, .34, .06, .42, y + w - .1, '#2a2030'), k + .07);
        Pr.road(S, [[6.9, 4.5], [7.4, 4.1], [7.6, 3.5]], .5, '#efd8a6', '#c9a26a', 1);
      });
      mk(NAMES[19], false, 3.4 + 2.0, function (S) {
        var x0 = 2.0, y0 = .7, W = 3.0, Dp = 2.7, k = 5.0, i;
        S.add(I.shadow(x0, y0, W, Dp, 3.2, .22), 1);
        S.add(I.box(x0 - .12, y0 - .1, 0, W + .24, Dp + .2, .16, '#d9b980'), 4.0);
        minaret(S, x0 + .3, y0 + .35, 2.0, 4.1); minaret(S, x0 + W - .3, y0 + .35, 2.0, 4.2);
        S.add(I.box(x0 + .15, y0 + .3, .16, W - .3, Dp - .5, .95, '#f3dcae', { jit: .015, seed: 2 }), 5.0);
        S.add(I.box(x0 + .1, y0 + .25, 1.11, W - .2, Dp - .4, .1, '#d9b980'), 5.0);
        S.add(I.box(x0 + .85, y0 + .6, 1.21, W - 1.7, Dp - 1.2, .75, '#f6e4b8', { jit: .015, seed: 3 }), 5.1);
        S.add(I.box(x0 + .8, y0 + .55, 1.96, W - 1.6, Dp - 1.1, .1, '#d9b980'), 5.1);
        S.add(I.cyl(x0 + W / 2, y0 + Dp / 2, 2.06, .55, .22, 10, '#f6e4b8', .5, .1), 5.2);
        S.add(I.dome(x0 + W / 2, y0 + Dp / 2, 2.28, .62, .62, .7, 10, GOLD, { jit: .04, seed: 8 }, 4), 5.25);
        S.add(I.cyl(x0 + W / 2, y0 + Dp / 2, 2.95, .03, .3, 4, '#d9a02a', .01), 5.26);
        /* Eingang */
        S.add(I.box(x0 + .92, y0 + Dp - .68, 0, W - 1.84, .2, .16, '#e0c28c'), 5.3);
        S.add(Pr.archY(x0 + W / 2 - .45, .9, .16, 1.15, y0 + Dp - .4 + .0, '#2a2030'), 5.31); S.add(Pr.archY(x0 + W / 2 - .36, .72, .16, 1.04, y0 + Dp - .4 + .006, '#6a4430'), 5.32);
        S.add(I.box(x0 + W / 2 - .5, y0 + Dp - .35, .16, .12, .1, 1.0, '#f6e4b8'), 5.33);
        for (i = 0; i < 3; i++) S.add(Pr.archY(x0 + .35 + i * .45, .3, .42, .5, y0 + Dp - .2, '#3a3040'), 5.3);
        for (i = 0; i < 3; i++) S.add(Pr.archY(x0 + W - .35 - .3 - i * .45, .3, .42, .5, y0 + Dp - .2, '#3a3040'), 5.3);
        for (i = 0; i < 6; i++) S.add({ f: [{ v: [[x0 + .2 + i * .46, y0 + Dp - .19, 1.0], [x0 + .2 + (i + 1) * .46, y0 + Dp - .19, 1.0], [x0 + .2 + (i + 1) * .46, y0 + Dp - .19, 1.1], [x0 + .2 + i * .46, y0 + Dp - .19, 1.1]], n: [0, 1, 0], c: i % 2 ? GOLD : TEAL }] }, 5.35);
        S.add(I.box(x0 + .5, y0 + Dp - .3, .0, 2.0, .6, .06, '#e0c28c'), 5.4);
        S.add(I.dome(x0 + .55, y0 + 1.2, 1.11, .32, .32, .4, 8, TEAL, { jit: .04, seed: 4 }, 3), 5.2); S.add(I.dome(x0 + W - .55, y0 + 1.2, 1.11, .32, .32, .4, 8, TEAL, { jit: .04, seed: 5 }, 3), 5.22);
        minaret(S, x0 + .3, y0 + Dp - .25, 2.2, 6.0); minaret(S, x0 + W - .3, y0 + Dp - .25, 2.2, 6.1);
        Pr.flag(S, x0 + W / 2, y0 + Dp / 2, 3.25, '#d95a4a', 5.3);
        Pr.road(S, [[4.7, 3.9], [4.0, 3.7], [3.5, 3.6]], .6, '#efd8a6', '#c9a26a', 1.2);
      });
      return { back: back, ground: ground, els: els, amb: '', front: '' };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
