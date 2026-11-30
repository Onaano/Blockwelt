/* Blockwelt – Welt 3: Eiswelt – Das Königreich aus Eis */
(function (root) {
  'use strict';
  var JZ = root.JZ, I = JZ.Iso, Pr = JZ.Props, D = I.darken, L = I.lighten, M = I.mix;
  var NAMES = ['Schneeweg', 'Holzhütte', 'Tannengruppe', 'Eiskristalle', 'Schneebrücke', 'Berghütte', 'Holzlager', 'Werkstatt', 'Schneegarten', 'Aussichtsturm', 'Eisskulptur', 'Winterplatz', 'Gasthaus', 'Eisbrunnen', 'Eisturm', 'Eistor', 'Eispavillon', 'Zweiter Eisturm', 'Palastflügel', 'Eispalast'];
  var SNOW = '#f6faff', ICE = '#a9dcf4', ICE2 = '#8cc8ea', ICE3 = '#d6f0fc', WOOD = '#b27a48', GLOW = '#ffe9a0', PATH = '#dbe7f4';

  function logs(S, x, y, k, n) { /* Holzstapel: Balken in x-Richtung */
    for (var r = 0; r < n; r++) for (var c = 0; c < n - r; c++) S.add(I.box(x + 0, y + c * .17 + r * .085, r * .15, 1.0, .15, .14, (r + c) % 2 ? '#a8703f' : '#bc8450'), k + r * .01);
  }
  function snowBox(S, x, y, z, w, d, k, h) { S.add(I.box(x, y, z, w, d, h || .05, SNOW), k); }
  function iceTower(S, cx, cy, r, h, k, o) {
    o = o || {}; S.add(I.shadowC(cx, cy, r, h, .2), k);
    S.add(I.cyl(cx, cy, 0, r * 1.15, .1, 6, '#e8f3fb', r * 1.12, .3), k);
    S.add(I.cyl(cx, cy, .1, r, h * .72, 6, o.c || ICE, r * .85, .3, { jit: .06, seed: 5 }), k);
    S.add(I.cyl(cx, cy, .1 + h * .72, r * .95, .08, 6, '#e8f3fb', r * .95, .3), k);
    S.add(I.cyl(cx, cy, .18 + h * .72, r * .8, h * .1, 6, o.c2 || ICE2, r * .7, .3, { jit: .06, seed: 6 }), k);
    S.add(I.cone(cx, cy, .18 + h * .82, r * .78, h * (o.spire || .45), 6, ICE3, { jit: .1, seed: 7 }, .3), k);
    [.5, 1.0, 1.55].forEach(function (z, q) { if (z < h * .7) S.add(I.wallY(cx - .06, cx + .06, z, z + .22, cy + r * .84 - z * .06, GLOW), k + .01); });
    return k;
  }

  JZ.defWorld({
    key: 'eis', name: 'Eiswelt', short: 'Das Königreich aus Eis', title: 'Eiswelt – Das Königreich aus Eis', elements: NAMES,
    quiet: 'Der Schnee wartet auf die ersten Bauten.', idle: 'Pause – die Baustelle ruht.',
    sky: ['#6f93dc', '#b8d3f4', '#eaf4ff'], fit: ['#6f93dc', '#eaf4ff'],
    light: { cool: '#3a58a8', coolAmt: .4, warm: '#ffffff', warmAmt: .35 },
    build: function () {
      var els = [], rc = I.smooth([[0, 4.6], [2.5, 4.0], [5, 4.7], [8, 4.1], [12, 4.6]], 8);
      function mk(name, flat, k, fn) { var S = I.scene(), extra = fn(S) || ''; els.push({ n: name, flat: flat, k: k, svg: S.svg() + extra }); }
      var road1 = [[11.3, 11.3], [9.8, 10.3], [8.8, 8.8], [7.6, 7.2], [6.4, 6.3], [5.7, 5.6]];
      function pine(S, x, y, s) { Pr.pine(S, x, y, s, { crown: '#2f7360', snow: '#f4f9ff' }); }

      /* ---------- Hintergrund ---------- */
      var back = '<defs><radialGradient id="§sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#d8e8ff" stop-opacity="0"/></radialGradient><linearGradient id="§au" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fffd0" stop-opacity="0"/><stop offset=".5" stop-color="#7fffd0" stop-opacity=".45"/><stop offset="1" stop-color="#b08cff" stop-opacity="0"/></linearGradient><linearGradient id="§mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf4ff" stop-opacity="0"/><stop offset="1" stop-color="#eaf4ff" stop-opacity=".9"/></linearGradient><linearGradient id="§fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f1fb"/><stop offset="1" stop-color="#b9d3ee"/></linearGradient></defs>';
      back += '<path class="aur" d="M-200 170C200 60 500 230 800 120S1300 60 1800 160L1800 300C1300 200 1000 320 700 240S100 190 -200 290Z" fill="url(#§au)"/>';
      back += '<path class="aur" style="animation-delay:-9s" d="M-100 60C300 0 600 120 900 40S1400 10 1800 70L1800 150C1400 90 1100 190 800 130S300 80 -100 160Z" fill="url(#§au)" opacity=".7"/>';
      back += '<circle cx="1300" cy="150" r="180" fill="url(#§sun)"/><circle cx="1300" cy="150" r="40" fill="#fdfdff"/>';
      back += Pr.range(-500, 2100, 520, 150, 280, 5, ['#9db8e6', '#7c98cf'], 140, '#ffffff');
      back += Pr.range(-500, 2100, 545, 90, 190, 11, ['#b9cff0', '#9bb5e0'], 110, '#ffffff');
      back += '<rect x="-600" y="450" width="2800" height="100" fill="url(#§mist)"/><rect x="-600" y="543" width="2800" height="500" fill="url(#§fl)"/>';
      back += '<path d="M-600 600L-150 690L-600 760Z" fill="#c9dcf2" opacity=".6"/><path d="M1800 590L1300 700L1800 800Z" fill="#c9dcf2" opacity=".6"/>';
      back += Pr.cloud(260, 190, 1.0, '#f4f9ff', 1) + Pr.cloud(1000, 80, .8, '#f4f9ff', 2) + Pr.cloud(1480, 330, .7, '#f4f9ff', 3);

      /* ---------- Insel ---------- */
      var G = I.scene(), rnd = I.rng(8), i;
      G.add(I.slab({ n: 12, t: 1, bands: [[0, '#f0f6fc'], [.18, '#bcd8f0'], [.42, '#8fb4dc'], [.66, '#6f93c0'], [.84, '#587ba8']], seed: 3 }));
      G.add(I.terrain({ n: 12, pal: ['#f5f9fe', '#e5eff9', '#d2e3f3'], seed: 12, jit: .5, h: function (x, y) { if (x < .5 || y < .5 || x > 11.5 || y > 11.5) return 0; return (Math.sin(x * 1.5 + y * .9) * .5 + Math.sin(x * .7 - y * 1.6) * .5) * .05; } }));
      var n = rc.length, Lw = I.strip(rc, 1.1);
      G.add(I.flatRaw(I.strip(rc, 1.9), .006, '#c4dcf0'));
      for (i = 0; i < n - 1; i++) G.add(I.flat([Lw[i], Lw[i + 1], Lw[2 * n - 2 - i], Lw[2 * n - 1 - i]], .02, M('#a9dcf4', i % 3 === 0 ? '#d6f0fc' : (i % 3 === 1 ? '#8cc8ea' : '#bfe6f8'), .5 + (rnd() - .5) * .3)));
      /* Risse im Eis */
      var cr = '';
      [[1.0, 4.45, 1.7, 4.3, 2.1, 4.5], [3.4, 4.3, 3.9, 4.6, 4.4, 4.55], [6.1, 4.55, 6.7, 4.35, 7.2, 4.4], [9.2, 4.3, 9.8, 4.5, 10.5, 4.45]].forEach(function (c) { var a = I.P(c[0], c[1], .03), b = I.P(c[2], c[3], .03), d = I.P(c[4], c[5], .03); cr += '<path d="M' + a[0].toFixed(0) + ' ' + a[1].toFixed(0) + 'L' + b[0].toFixed(0) + ' ' + b[1].toFixed(0) + 'L' + d[0].toFixed(0) + ' ' + d[1].toFixed(0) + '" fill="none" stroke="#ffffff" stroke-opacity=".75" stroke-width="1.6" stroke-linecap="round"/>'; });
      /* Landschaft */
      [[0.7, 0.9, 1.1], [11.3, 0.8, 1.0], [0.7, 11.2, 1.0], [11.4, 11.4, .9], [11.5, 2.2, .9], [11.5, 6.3, .8], [0.6, 5.3, .9], [4.3, 0.7, .8]].forEach(function (t) { pine(G, t[0], t[1], t[2]); });
      [[3.0, 5.3], [7.8, 5.6], [10.4, 5.2], [1.6, 3.0], [9.6, 3.2], [6.5, 3.6]].forEach(function (r, q) { Pr.rock(G, r[0], r[1], .9, '#9fb3cf', q * 5 + 2); G.add(I.dome(r[0], r[1], .26, .18, .15, .12, 5, SNOW, { jit: .02, seed: q }, 2), r[0] + r[1] + .1); });
      [[8.0, 11.5, .9], [1.2, 6.2, .8], [11.6, 8.8, .8], [5.0, 11.6, .8], [0.6, 2.3, .9], [10.9, 0.5, 1.0], [6.8, 0.5, 1.0]].forEach(function (d, q) { G.add(I.dome(d[0], d[1], -.02, d[2] * .6, d[2] * .45, .26, 7, '#ffffff', { jit: .025, seed: q }, 2), d[0] + d[1]); });
      G.add(I.flatRaw(I.blob(0, 0, 0, 0, 3, 1), 0, '#fff', 0));
      var twink = '';
      [[1.6, 4.3], [4.0, 4.6], [6.8, 4.4], [9.6, 4.4], [8.4, 4.0]].forEach(function (p, q) { var s = I.P(p[0], p[1], .05); twink += '<path class="twinkle t' + (q % 3 + 1) + '" d="M0 -9L2.4 -2.4L9 0L2.4 2.4L0 9L-2.4 2.4L-9 0L-2.4 -2.4Z" fill="#ffffff" transform="translate(' + s[0].toFixed(0) + ' ' + s[1].toFixed(0) + ')"/>'; });
      var ground = '<ellipse cx="800" cy="778" rx="620" ry="52" fill="#3a5a8a" opacity=".16"/>' + G.svg() + '<g>' + cr + '</g><g>' + twink + '</g>';

      /* ---------- Bauelemente ---------- */
      mk(NAMES[0], true, 1, function (S) {
        Pr.road(S, road1, .8, PATH, '#b4cae2', 1);
        for (var q = 0; q < 9; q++) { var t = q / 8, seg = Math.min(road1.length - 2, Math.floor(t * (road1.length - 1))), u = t * (road1.length - 1) - seg, a = road1[seg], b = road1[seg + 1]; S.add(I.dome(a[0] + (b[0] - a[0]) * u + (q % 2 ? .25 : -.25), a[1] + (b[1] - a[1]) * u, 0, .1, .08, .04, 5, '#9fb3cf', { jit: .1, seed: q }, 1), 2); }
        Pr.lamp(S, 10.6, 11.3, GLOW, 20); S.add(I.box(10.2, 10.6, 0, .05, .05, .5, '#8a5e3c'), 20.1); S.add(I.box(10.05, 10.58, .32, .36, .04, .14, '#e6c07a'), 20.1);
        S.add(I.dome(11.0, 10.4, -.02, .5, .4, .2, 7, '#ffffff', { jit: .025, seed: 3 }, 2), 20.5);
      });
      mk(NAMES[1], false, 10.9 + 8.2, function (S) {
        var x = 10.2, y = 7.6, w = 1.4, d = 1.25, h = .75, k = 18.8;
        Pr.road(S, [[9.6, 8.7], [10.0, 8.95]], .45, PATH, '#b4cae2', 1);
        Pr.house(S, { x: x, y: y, w: w, d: d, h: h, wall: '#a8744a', roof: '#f3f8fd', rh: .55, door: 'y', doorAt: 0, glass: GLOW, chim: [.72, .3], chimC: '#9aa4b4', doorC: '#3f7fb8', base: '#9aa4b4', k: k });
        for (var z = .25; z < h; z += .17) S.add(I.wallY(x, x + w, z, z + .015, y + d + .002, '#7a4c2a'), k + .001);
        S.add(I.box(x + .02, y + d - .02, 0, .02, .02, .02, SNOW), k); snowBox(S, x + w * .72 - .02, y + d * .3 - .02, h + .55 * .9 + .1, .3, .3, k + .3, .06);
        logs(S, x + w + .02, y + .1, k + .4, 3);
        return '<g class="smoke"><circle cx="' + I.P(x + w * .72, y + d * .3, h + .85)[0].toFixed(1) + '" cy="' + I.P(x + w * .72, y + d * .3, h + .85)[1].toFixed(1) + '" r="7"/><circle class="s2" cx="' + I.P(x + w * .72, y + d * .3, h + .85)[0].toFixed(1) + '" cy="' + I.P(x + w * .72, y + d * .3, h + .85)[1].toFixed(1) + '" r="5"/></g>';
      });
      mk(NAMES[2], false, 12.5, function (S) {
        [[1.1, 10.4, 1.25], [1.9, 11.3, 1.0], [2.5, 10.1, 1.3], [0.8, 9.3, 1.0], [3.0, 11.3, .85]].forEach(function (t) { pine(S, t[0], t[1], t[2]); });
        S.add(I.dome(1.6, 9.7, -.02, .5, .4, .2, 7, '#ffffff', { jit: .025, seed: 4 }, 2), 11.6);
      });
      mk(NAMES[3], false, 7.6 + 5.8, function (S) {
        var cx = 7.5, cy = 5.9, k = 13.4;
        S.add(I.dome(cx, cy, -.02, .8, .6, .2, 8, '#ffffff', { jit: .025, seed: 2 }, 2), k - .1);
        S.add(I.shadow(cx - .4, cy - .3, .8, .6, 1.0, .18), k - .05);
        [[0, 0, .55, 1.1, '#9fe0f8'], [-.36, .1, .4, .75, '#c6f0fc'], [.34, .14, .42, .8, '#7fcbec'], [.1, -.3, .38, .85, '#b6ecfa'], [-.1, .34, .3, .55, '#d9f6ff'], [.5, -.12, .28, .5, '#8fd8f2']].forEach(function (c, q) { S.add(I.crystal(cx + c[0], cy + c[1], 0, c[2] * .38, c[3], c[4], { jit: .08, seed: q + 3, lean: (q % 2 ? .06 : -.06) }), k + .1 + q * .01); });
        return '<path class="twinkle" d="M0 -10L2.6 -2.6L10 0L2.6 2.6L0 10L-2.6 2.6L-10 0L-2.6 -2.6Z" fill="#fff" transform="translate(' + I.P(cx, cy, 1.0)[0].toFixed(0) + ' ' + I.P(cx, cy, 1.1)[1].toFixed(0) + ')"/>';
      });
      mk(NAMES[4], false, 5.6 + 4.6, function (S) {
        Pr.road(S, [[6.4, 6.3], [5.8, 5.8], [5.65, 5.5]], .8, PATH, '#b4cae2', 1);
        Pr.bridgeWood(S, 5.65, 3.6, 5.6, { k: 10.4, w: .95, wood: '#c0a078', rail: '#8a6a4a' });
        snowBox(S, 5.65 - .5, 3.7, .21, 1.0, 1.8, 10.5, .05);
        [3.7, 4.2, 4.7, 5.2].forEach(function (yy, q) { S.add(I.dome(5.65 - .49, yy + .12, .52, .12, .12, .07, 5, SNOW, null, 1), 10.7 + q * .01); S.add(I.dome(5.65 + .5, yy + .12, .52, .12, .12, .07, 5, SNOW, null, 1), 10.75 + q * .01); });
        Pr.road(S, [[5.65, 3.6], [5.5, 3.0], [5.6, 2.6]], .75, PATH, '#b4cae2', 1);
      });
      mk(NAMES[5], false, 4.2 + 8.6, function (S) {
        var x = 3.2, y = 7.9, k = 12.8;
        Pr.road(S, [[5.1, 8.9], [5.4, 9.2]], .45, PATH, '#b4cae2', 1);
        S.add(I.shadow(x, y, 1.9, 1.5, 2.0, .2), k);
        S.add(I.box(x - .03, y - .03, 0, 1.96, 1.56, .5, '#9aa4b8', { jit: .03, seed: 2 }), k);
        S.add(I.box(x - .02, y + .02, .5, 1.94, 1.46, .75, '#b87c4a', { jit: .02, seed: 5 }), k + .01);
        for (var z = .62; z < 1.2; z += .16) S.add(I.wallY(x - .02, x + 1.92, z, z + .015, y + 1.5 + .0, '#7a4c2a'), k + .02);
        S.add(I.gable(x - .02, y + .02, 1.25, 1.94, 1.46, .8, '#f3f8fd', 'y', .2), k + .05);
        for (var q = 0; q < 2; q++) S.add(I.winY(x + .25 + q * .95, .66, .34, .36, y + 1.5 + .0, GLOW, '#f6efe0'), k + .03);
        S.add(I.winY(x + .35, .06, .3, .3, y + 1.5 + .0, '#6e7c94', '#9aa4b8'), k + .03);
        S.add(I.doorY(x + 1.1, .0, .42, .68, y + 1.5, '#3f7fb8'), k + .03);
        S.add(I.winX(y + .4, .66, .34, .36, x + 1.92, GLOW, '#f6efe0'), k + .03); S.add(I.winX(y + .95, .66, .34, .36, x + 1.92, GLOW, '#f6efe0'), k + .03);
        S.add(I.box(x + 1.3, y + .3, 1.25, .3, .3, 1.0, '#9aa4b8'), k + .04); snowBox(S, x + 1.28, y + .28, 2.25, .34, .34, k + .08, .07);
        S.add(I.box(x + .1, y + 1.5, .5, 1.2, .2, .05, '#8a5a38'), k + .06); for (q = 0; q < 6; q++) S.add(I.box(x + .12 + q * .22, y + 1.62, .55, .04, .04, .22, '#8a5a38'), k + .07);
        return '<g class="smoke"><circle cx="' + I.P(x + 1.45, y + .45, 2.4)[0].toFixed(1) + '" cy="' + I.P(x + 1.45, y + .45, 2.4)[1].toFixed(1) + '" r="8"/><circle class="s2" cx="' + I.P(x + 1.45, y + .45, 2.4)[0].toFixed(1) + '" cy="' + I.P(x + 1.45, y + .45, 2.4)[1].toFixed(1) + '" r="6"/></g>';
      });
      mk(NAMES[6], false, 8.6 + 11.4, function (S) {
        var x = 8.0, y = 10.8, k = 19.8;
        S.add(I.shadow(x, y, 1.5, .8, .9, .18), k);
        [[x, y + .0], [x + 1.4, y], [x, y + .7], [x + 1.4, y + .7]].forEach(function (p, q) { S.add(I.box(p[0], p[1], 0, .06, .06, q < 2 ? .85 : .7, '#8a5e3c'), k + (q > 1 ? .05 : 0)); });
        logs(S, x + .15, y + .12, k + .02, 4); logs(S, x + .15, y + .12, k + .03, 0);
        S.add(I.gable(x - .1, y - .05, .75, 1.7, .95, .3, '#f3f8fd', 'x', .08), k + .1);
        S.add(I.cyl(x + 1.75, y + .7, 0, .16, .22, 7, '#8a5e3c', .15), k + .12); S.add(I.box(x + 1.55, y + .62, .24, .3, .05, .05, '#7a7a8a'), k + .13);
        S.add(I.dome(x + 1.75, y + .7, .22, .16, .14, .05, 6, SNOW, null, 1), k + .14);
        Pr.road(S, [[9.1, 9.9], [9.0, 10.5]], .4, PATH, '#b4cae2', 1);
      });
      mk(NAMES[7], false, 2.2 + 8.0, function (S) {
        var x = .9, y = 6.55, w = 1.7, d = 1.3, k = 8.9;
        Pr.house(S, { x: x, y: y, w: w, d: d, h: .8, wall: '#c99a6a', roof: '#eef4fb', rh: .55, door: 'y', doorAt: 1, glass: GLOW, chim: [.2, .3], base: '#9aa4b8', doorC: '#7a4c2a', dw: .6, dh: .66, k: k });
        S.add(I.wallY(x + .38, x + 1.3, .14, .7, y + d + .006, '#4a3626'), k + .15); /* großes Tor */
        S.add(I.box(x + w + .2, y + .5, 0, .06, .5, .12, '#8a5e3c'), k + .2); S.add(I.box(x + w + .4, y + .5, 0, .06, .5, .12, '#8a5e3c'), k + .2); S.add(I.box(x + w + .12, y + .46, .12, .42, .6, .06, '#a8703f'), k + .22);
        S.add(I.box(x + w + .3, y + 1.2, 0, .2, .2, .16, '#6f7888'), k + .25); S.add(I.box(x + w + .25, y + 1.18, .16, .3, .24, .06, '#555d6e'), k + .26);
      });
      mk(NAMES[8], true, 1.8 + 8.8, function (S) {
        var gp = I.blob(1.8, 8.8, 1.2, .85, 12, 7, .06);
        S.add(I.flatRaw(gp.map(function (p) { return [1.8 + (p[0] - 1.8) * 1.07, 8.8 + (p[1] - 8.8) * 1.1]; }), .008, '#c4dcf0'), 3);
        S.add(I.tris(gp, .014, '#f4f9fe', 5, .04), 3.1);
      });
      els[8].k = 3;
      mk('_sg', false, 11.0, function (S) {
        var r;
        [[1.2, 8.3], [2.2, 8.3], [2.5, 9.0], [1.0, 9.4]].forEach(function (p, q) { S.add(I.dome(p[0], p[1], 0, .34, .28, .3, 6, '#3f8a6a', { jit: .08, seed: q }, 2), 10 + p[0] + p[1]); S.add(I.dome(p[0], p[1], .22, .3, .25, .14, 6, SNOW, { jit: .02, seed: q + 5 }, 2), 10.05 + p[0] + p[1]); });
        for (r = 0; r < 3; r++) { var px = 1.2 + r * .5, py = 9.2; S.add(I.box(px - .015, py - .015, 0, .03, .03, .4, '#8a5e3c'), 11 + r * .01); S.add(I.crystal(px, py, .38, .08, .3, ['#9fe0f8', '#ffe9a0', '#c6f0fc'][r], { jit: .05, seed: r }), 11.1 + r * .01); }
        Pr.bench(S, 1.9, 9.5, 12, 'x'); S.add(I.box(1.88, 9.48, .15, .54, .2, .04, SNOW), 12.1);
        Pr.fence(S, .6, 10.1, 3.0, 10.1, '#c8d6e8', 13); Pr.fence(S, 3.0, 7.9, 3.0, 10.1, '#c8d6e8', 13);
      });
      var sg = els.pop(); els[8].svg += sg.svg; els[8].k = 3;
      mk(NAMES[9], false, 11.1 + 10.1, function (S) {
        var x = 10.6, y = 9.6, k = 20.9;
        S.add(I.shadow(x, y, 1, 1, 3.0, .2), k);
        S.add(I.box(x - .06, y - .06, 0, 1.12, 1.12, .14, '#9aa4b8'), k);
        S.add(I.taper(x, y, .14, 1, 1, 1.9, .74, .74, '#b87c4a', 0, 0, { jit: .03, seed: 3 }), k);
        for (var z = .35; z < 1.9; z += .18) S.add(I.wallY(x + .1, x + .9 - (z - .14) * .13, z, z + .015, y + 1 - (z - .14) * .0 - (z * .0), '#7a4c2a'), k + .01);
        S.add(I.winY(x + .3, .9, .2, .3, y + 1 - .1, GLOW, '#f6efe0'), k + .02); S.add(I.winY(x + .3, 1.4, .2, .28, y + 1 - .14, GLOW, '#f6efe0'), k + .02);
        S.add(I.box(x - .14, y - .14, 2.04, 1.28, 1.28, .12, '#8a5a38'), k); S.add(I.box(x - .08, y - .08, 2.16, 1.16, 1.16, .46, '#c99a6a'), k);
        for (var q = 0; q < 3; q++) S.add(I.winY(x + .1 + q * .36, 2.3, .24, .24, y + 1.08, GLOW, '#f6efe0'), k + .03);
        S.add(I.pyr(x - .2, y - .2, 2.62, 1.4, 1.4, .6, '#f3f8fd'), k); Pr.flag(S, x + .5, y + .5, 3.15, '#3f7fb8', k + .2);
        Pr.road(S, [[9.7, 10.2], [10.3, 10.2]], .45, PATH, '#b4cae2', 1);
      });
      mk(NAMES[10], false, 9.4 + 6.0, function (S) {
        var cx = 9.4, cy = 6.0, k = 15.5, q;
        S.add(I.shadowC(cx, cy, .4, 1.6, .18), k);
        S.add(I.cyl(cx, cy, 0, .42, .2, 8, '#9aa4b8', .4, .2), k); S.add(I.dome(cx, cy, .18, .4, .4, .08, 8, SNOW, null, 1), k + .01);
        var z = .22; for (q = 0; q < 5; q++) { var r = .3 - q * .04; S.add(I.cyl(cx, cy, z, r, .26, 6, ['#a6e2f8', '#c6f0fc', '#8fd2ee', '#bff0fc', '#a6e2f8'][q], r * .92, q * .35, { jit: .07, seed: q + 3 }), k + .02 + q * .01); z += .24; }
        S.add(I.crystal(cx, cy, z, .1, .4, '#e6fbff', { jit: .06, seed: 8 }), k + .1);
        return '<path class="twinkle t2" d="M0 -10L2.6 -2.6L10 0L2.6 2.6L0 10L-2.6 2.6L-10 0L-2.6 -2.6Z" fill="#fff" transform="translate(' + I.P(cx, cy, 1.9)[0].toFixed(0) + ' ' + I.P(cx, cy, 1.9)[1].toFixed(0) + ')"/>';
      });
      mk(NAMES[11], true, 8.0, function (S) {
        var cx = 6.8, cy = 9.5;
        var oct = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4 + Math.PI / 8; return [cx + Math.cos(a) * 1.7, cy + Math.sin(a) * 1.7]; });
        S.add(I.flatRaw(oct, .012, '#b4cae2'), 2);
        S.add(I.tris(oct.map(function (p) { return [cx + (p[0] - cx) * .94, cy + (p[1] - cy) * .94]; }), .02, '#eef5fc', 7, .04), 2.1);
        S.add(I.tris(oct.map(function (p) { return [cx + (p[0] - cx) * .55, cy + (p[1] - cy) * .55]; }), .024, '#dcebf8', 9, .05), 2.2);
        S.add(I.flatRaw(I.rect(5.2, 8.4, .8, .45), .03, '#3f7fb8', .85), 2.3); S.add(I.flatRaw(I.rect(7.6, 10.4, .8, .45), .03, '#d9503f', .85), 2.3);
      });
      mk('_wp', false, 16.0, function (S) {
        Pr.lamp(S, 5.3, 10.3, GLOW, 14.8); Pr.lamp(S, 8.1, 8.8, GLOW, 16.0); Pr.bench(S, 5.4, 8.6, 14.0, 'y'); S.add(I.box(5.38, 8.62, .15, .2, .54, .04, SNOW), 14.1);
        /* geschmückter Tannenbaum */
        pine(S, 7.7, 10.4, .9); [[7.55, 10.5, .55, '#ff6a6a'], [7.85, 10.45, .45, '#ffe06a'], [7.65, 10.3, .85, '#6ab8ff'], [7.78, 10.55, .75, '#ffe06a']].forEach(function (b, q) { S.add(I.dome(b[0], b[1], b[2], .04, .04, .04, 4, b[3], null, 1), 18.5 + q * .01); });
        S.add(I.crystal(7.7, 10.4, 1.1, .05, .2, '#fff3a0'), 18.6);
        /* Schneemann */
        var sx = 5.9, sy = 10.7;
        S.add(I.shadowC(sx + .05, sy, .2, .7, .16), 15.4);
        S.add(I.dome(sx, sy, 0, .24, .24, .3, 8, '#ffffff', { jit: .02, seed: 1 }, 3), 15.5); S.add(I.dome(sx, sy, .26, .18, .18, .24, 8, '#ffffff', { jit: .02, seed: 2 }, 3), 15.51); S.add(I.dome(sx, sy, .46, .13, .13, .17, 8, '#ffffff', { jit: .02, seed: 3 }, 2), 15.52);
        S.add(I.cone(sx + .1, sy + .08, .56, .03, .12, 4, '#ff8a3a'), 15.6); S.add(I.cyl(sx, sy, .62, .1, .1, 6, '#3a3a4a', .09), 15.6); S.add(I.cyl(sx, sy, .6, .15, .02, 6, '#3a3a4a', .15), 15.6);
        S.add(I.box(sx - .02, sy + .2, .3, .03, .03, .03, '#33333f'), 15.6); S.add(I.box(sx - .02, sy + .2, .2, .03, .03, .03, '#33333f'), 15.6);
      });
      var wp = els.pop(); els[11].svg += wp.svg;
      mk(NAMES[12], false, 4.2 + 11.4, function (S) {
        var x = 3.0, y = 10.0, w = 2.1, d = 1.35, k = 14.8;
        Pr.road(S, [[5.1, 10.5], [5.6, 10.2]], .45, PATH, '#b4cae2', 1);
        Pr.house(S, { x: x, y: y, w: w, d: d, h: .95, wall: '#e8b87a', roof: '#f3f8fd', rh: .6, axis: 'x', door: 'y', doorAt: 1, glass: GLOW, chim: [.18, .35], chimC: '#9aa4b8', base: '#9aa4b8', doorC: '#8a4a3a', dw: .4, k: k });
        for (var z = .28; z < .95; z += .2) S.add(I.wallY(x, x + w, z, z + .012, y + d + .003, '#c8965a'), k + .002);
        S.add({ f: [{ v: [[x + .15, y + d, .9], [x + .15, y + d + .0, .9], [x + .15, y + d, .9]], n: [0, 1, 0], c: '#000' }].slice(0, 0) });
        S.add(I.box(x + .2, y + d + .02, .78, .02, .02, .02, '#fff'), k); S.add(I.box(x + 1.7, y + d + .1, .5, .05, .05, .45, '#6a4a2a'), k + .05); S.add(I.box(x + 1.55, y + d + .1, .88, .35, .04, .24, '#8a4a3a'), k + .06); S.add(I.wallY(x + 1.62, x + 1.88, .93, 1.05, y + d + .15, '#ffd45a'), k + .07);
        return '<g class="smoke"><circle cx="' + I.P(x + .3, y + .45, 1.9)[0].toFixed(1) + '" cy="' + I.P(x + .3, y + .45, 1.9)[1].toFixed(1) + '" r="7"/><circle class="s2" cx="' + I.P(x + .3, y + .45, 1.9)[0].toFixed(1) + '" cy="' + I.P(x + .3, y + .45, 1.9)[1].toFixed(1) + '" r="5"/></g>';
      });
      mk(NAMES[13], false, 6.8 + 9.5, function (S) {
        var cx = 6.8, cy = 9.5, k = 16.3, q;
        S.add(I.shadowC(cx, cy, .6, 1.2, .18), k);
        S.add(I.cyl(cx, cy, 0, .62, .28, 8, '#cfe6f8', .6, .2, { jit: .04, seed: 2 }), k); S.add(I.cyl(cx, cy, .28, .62, .06, 8, '#eef8ff', .62, .2), k);
        S.add(I.flatRaw(I.blob(cx, cy, .5, .5, 8, 1, .02), .33, '#a9dcf4'), k + .01);
        for (q = 0; q < 6; q++) { var a = q * Math.PI / 3 + .2; S.add(I.crystal(cx + Math.cos(a) * .34, cy + Math.sin(a) * .34, .3, .1, .35 + (q % 2) * .12, '#bff0fc', { jit: .06, seed: q }), k + .02 + q * .001); }
        S.add(I.crystal(cx, cy, .3, .17, .95, '#a6e2f8', { jit: .07, seed: 9 }), k + .1); S.add(I.crystal(cx - .08, cy + .06, .8, .09, .4, '#e6fbff', { jit: .05, seed: 4 }), k + .11);
        return '<path class="twinkle t3" d="M0 -9L2.4 -2.4L9 0L2.4 2.4L0 9L-2.4 2.4L-9 0L-2.4 -2.4Z" fill="#fff" transform="translate(' + I.P(cx, cy, 1.3)[0].toFixed(0) + ' ' + I.P(cx, cy, 1.3)[1].toFixed(0) + ')"/>';
      });
      mk(NAMES[14], false, 3.5 + 2.7, function (S) { iceTower(S, 3.5, 2.7, .52, 2.2, 6.3); Pr.road(S, [[4.3, 3.1], [4.9, 3.2]], .4, PATH, '#b4cae2', 1); });
      mk(NAMES[15], false, 5.7 + 3.0, function (S) {
        var x = 4.9, y = 2.4, k = 8.0;
        Pr.road(S, [[5.6, 2.6], [5.6, 2.2]], .75, PATH, '#b4cae2', 1);
        S.add(I.shadow(x, y, 1.6, .8, 2.0, .2), k);
        S.add(I.box(x, y, 0, .48, .8, 1.5, '#b4e4f8', { jit: .05, seed: 2 }), k); S.add(I.box(x + 1.12, y, 0, .48, .8, 1.5, '#b4e4f8', { jit: .05, seed: 3 }), k + .01);
        S.add(I.pyr(x - .05, y - .05, 1.5, .58, .9, .5, ICE3), k + .02); S.add(I.pyr(x + 1.07, y - .05, 1.5, .58, .9, .5, ICE3), k + .03);
        S.add(I.box(x + .48, y + .05, 1.0, .64, .7, .3, '#c6ecfa', { jit: .04, seed: 5 }), k + .04);
        S.add(Pr.archY(x + .48, .64, 0, 1.0, y + .8, '#2d5a94'), k + .05); S.add(I.wallY(x + .56, x + 1.04, .0, .88, y + .8 + .008, '#6fb4e6'), k + .06);
        S.add(I.crystal(x + .8, y + .4, 1.3, .13, .6, '#e6fbff', { jit: .05, seed: 7 }), k + .07);
        S.add(I.winY(x + .1, 1.0, .12, .3, y + .8, GLOW, '#f6fbff'), k + .05); S.add(I.winY(x + 1.28, 1.0, .12, .3, y + .8, GLOW, '#f6fbff'), k + .05);
      });
      mk(NAMES[16], false, 9.9 + 2.2, function (S) {
        var cx = 9.9, cy = 2.2, k = 12.1, q;
        S.add(I.shadowC(cx, cy, .9, 1.9, .18), k);
        S.add(I.cyl(cx, cy, 0, 1.0, .16, 8, '#e4f3fc', .96, .2), k); S.add(I.cyl(cx, cy, .16, .96, .06, 8, '#c6e4f6', .96, .2), k + .01);
        for (q = 0; q < 8; q++) { var a = q * Math.PI / 4 + .39; if (q === 2 || q === 3) continue; Pr.column(S, cx + Math.cos(a) * .82, cy + Math.sin(a) * .82, 1.35, '#bfe8fa', k + .1 + (Math.sin(a) + Math.cos(a)) * .3, .08); }
        S.add(I.cyl(cx, cy, 1.5, .96, .08, 8, '#e4f3fc', .98, .2), k + 1);
        S.add(I.dome(cx, cy, 1.58, .92, .92, .62, 8, '#a6e2f8', { jit: .07, seed: 4, rot: .39 }, 3), k + 1.1);
        S.add(I.crystal(cx, cy, 2.1, .1, .55, '#e6fbff', { jit: .05, seed: 3 }), k + 1.2);
        S.add(I.dome(cx, cy + .1, .16, .22, .14, .1, 6, '#b6ecfa', { jit: .06, seed: 2 }, 1), k + .4);
        Pr.road(S, [[9.9, 3.5], [9.9, 3.0]], .4, PATH, '#b4cae2', 1);
      });
      mk(NAMES[17], false, 7.1 + 2.7, function (S) {
        var x = 6.7, y = 2.3, k = 9.8, q;
        S.add(I.shadow(x, y, .8, .8, 3.0, .2), k);
        S.add(I.box(x - .08, y - .08, 0, .96, .96, .14, '#e4f3fc'), k);
        S.add(I.taper(x, y, .14, .8, .8, 1.4, .56, .56, '#9fdcf6', 0, 0, { jit: .06, seed: 3 }), k);
        S.add(I.box(x + .02, y + .02, 1.54, .76, .76, .12, '#e4f3fc'), k);
        S.add(I.taper(x + .08, y + .08, 1.66, .64, .64, .7, .38, .38, '#8cc8ea', 0, 0, { jit: .06, seed: 4 }), k + .01);
        S.add(I.pyr(x + .04, y + .04, 2.36, .72, .72, .5, ICE3), k + .02); S.add(I.crystal(x + .4, y + .4, 2.8, .1, .55, '#e6fbff', { jit: .05, seed: 5 }), k + .03);
        [[-.02, .2, 1.5, .26], [.85, .4, 1.3, .2], [.2, .9, 1.7, .22]].forEach(function (c, q) { S.add(I.crystal(x + c[0], y + c[1] + (q === 2 ? -.1 : 0), .3 + q * .2, .09, c[2] * .6, ['#c6f0fc', '#9fe0f8', '#e0f8ff'][q], { jit: .05, seed: q }), k + .05 + q * .01); });
        for (q = 0; q < 3; q++) S.add(I.wallY(x + .34, x + .46, .5 + q * .4, .72 + q * .4, y + .8 - q * .05, GLOW), k + .06);
      });
      mk(NAMES[18], false, 2.2 + 1.5, function (S) {
        var x = .8, y = .8, w = 2.4, d = 1.7, k = 2.5, q;
        S.add(I.shadow(x, y, w, d, 2.2, .2), 1);
        S.add(I.box(x - .08, y - .08, 0, w + .16, d + .16, .14, '#e4f3fc'), 1.5);
        S.add(I.box(x, y, .14, w, d, 1.1, '#c8ecfa', { jit: .035, seed: 3 }), k);
        S.add(I.gable(x - .08, y - .08, 1.24, w + .16, d + .16, .75, '#a6dcf4', 'y', .0, { jit: .06, seed: 5 }), k + .1);
        for (q = 0; q < 3; q++) S.add(Pr.archY(x + .35 + q * .72, .38, .35, .62, y + d, GLOW), k + .05);
        for (q = 0; q < 2; q++) S.add(Pr.archX(y + .35 + q * .75, .38, .35, .62, x + w, GLOW), k + .05);
        S.add(I.box(x + .6, y + d - .01, 0, 1.0, .28, .12, '#e4f3fc'), k + .06);
        S.add(I.crystal(x + .35, y + d * .5, 1.3, .16, 1.3, '#9fe0f8', { jit: .07, seed: 4 }), k + .2); S.add(I.crystal(x + w - .4, y + d * .5, 1.25, .13, 1.0, '#c6f0fc', { jit: .07, seed: 5 }), k + .21);
        S.add(I.crystal(x + w / 2, y + .5, 1.55, .12, .7, '#e6fbff', { jit: .05, seed: 6 }), k + .22);
        Pr.road(S, [[3.4, 2.6], [3.0, 2.8], [2.5, 2.6]], .5, PATH, '#b4cae2', 1);
      });
      mk(NAMES[19], false, 5.4 + 1.5, function (S) {
        var x = 3.4, y = .6, w = 4.0, d = 1.9, k = 5.0, q;
        S.add(I.shadow(x, y, w, d, 3.2, .22), 1);
        S.add(I.box(x - .12, y - .1, 0, w + .24, d + .2, .16, '#e4f3fc'), 4.0);
        iceTower(S, x + .2, y + .35, .42, 2.1, 4.1, { c: '#b4e4f8' }); iceTower(S, x + w - .2, y + .35, .42, 2.4, 4.2, { c: '#b4e4f8' });
        S.add(I.box(x + .1, y + .2, .16, w - .2, d - .3, 1.25, '#d2f0fc', { jit: .035, seed: 3 }), k);
        S.add(I.gable(x, y + .1, 1.41, w, d - .1, .8, '#9fdcf6', 'y', .0, { jit: .07, seed: 7 }), k + .1);
        S.add(I.box(x + 1.2, y + .55, 1.41, 1.6, 1.2, 1.0, '#e0f6ff', { jit: .03, seed: 4 }), k + .3);
        S.add(I.gable(x + 1.2, y + .55, 2.41, 1.6, 1.2, .55, '#b4e4f8', 'x', .0, { jit: .06, seed: 9 }), k + .35);
        S.add(I.crystal(x + 2.0, y + 1.15, 2.7, .26, 1.4, '#bff0fc', { jit: .07, seed: 11 }), k + .4);
        S.add(I.crystal(x + 1.45, y + .8, 2.5, .12, .8, '#e6fbff', { jit: .06, seed: 12 }), k + .41); S.add(I.crystal(x + 2.55, y + .85, 2.5, .12, .7, '#d6f6ff', { jit: .06, seed: 13 }), k + .42);
        S.add(I.box(x + 1.3, y + d - .12, 0, 1.4, .3, .1, '#e4f3fc'), k + .5);
        S.add(Pr.archY(x + 1.65, .7, .16, 1.0, y + d, '#2d5a94'), k + .6); S.add(I.wallY(x + 1.73, x + 2.27, .16, .96, y + d + .008, '#7ac0ee'), k + .61); S.add(I.wallY(x + 1.98, x + 2.02, .16, .96, y + d + .012, '#2d5a94'), k + .62);
        for (q = 0; q < 3; q++) { S.add(Pr.archY(x + .35 + q * .38, .26, .5, .5, y + d, GLOW), k + .6); S.add(Pr.archY(x + w - .35 - .26 - q * .38, .26, .5, .5, y + d, GLOW), k + .6); }
        for (q = 0; q < 3; q++) S.add(Pr.archY(x + 1.35 + q * .5, .26, 1.7, .5, y + .55 + 1.2, GLOW), k + .6);
        iceTower(S, x + .2, y + d - .1, .42, 1.8, 6.0, { c: '#b4e4f8' }); iceTower(S, x + w - .2, y + d - .1, .42, 1.8, 6.1, { c: '#b4e4f8' });
        return '<path class="twinkle" d="M0 -10L2.6 -2.6L10 0L2.6 2.6L0 10L-2.6 2.6L-10 0L-2.6 -2.6Z" fill="#fff" transform="translate(' + I.P(x + 2.0, y + 1.15, 4.0)[0].toFixed(0) + ' ' + I.P(x + 2.0, y + 1.15, 4.0)[1].toFixed(0) + ')"/><path class="twinkle t2" d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#fff" transform="translate(' + I.P(x + .2, y + d * .5, 2.9)[0].toFixed(0) + ' ' + I.P(x + .2, y + d * .5, 2.9)[1].toFixed(0) + ')"/>';
      });

      /* Schneefall */
      var snow = '', R = I.rng(21), s;
      for (s = 0; s < 26; s++) snow += '<circle class="snow" r="' + (2 + R() * 2.4).toFixed(1) + '" cx="' + (R() * 1700 - 50).toFixed(0) + '" cy="0" fill="#fff" style="animation-delay:-' + (R() * 26).toFixed(1) + 's;animation-duration:' + (22 + R() * 14).toFixed(0) + 's"/>';
      return { back: back, ground: ground, els: els, amb: '', front: snow };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
