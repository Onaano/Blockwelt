/* Blockwelt – Welt 1: Grünland – Ein Dorf entsteht */
(function (root) {
  'use strict';
  var JZ = root.JZ, I = JZ.Iso, Pr = JZ.Props, D = I.darken, L = I.lighten, M = I.mix;
  var NAMES = ['Feldweg', 'Kleines Haus', 'Baumgruppe', 'Brunnen', 'Holzbrücke', 'Wohnhaus', 'Gemüsebeet', 'Scheune', 'Getreidefeld', 'Windmühle', 'Obstgarten', 'Dorfplatz', 'Bäckerei', 'Wassermühle', 'Kleiner Turm', 'Rathaus', 'Blumenpark', 'Zweite Brücke', 'Aussichtsturm', 'Burg'];

  function yAt(line, x) { for (var i = 0; i < line.length - 1; i++) { var a = line[i], b = line[i + 1]; if ((a[0] <= x && b[0] >= x) || (a[0] >= x && b[0] <= x)) { var t = (x - a[0]) / ((b[0] - a[0]) || 1); return a[1] + (b[1] - a[1]) * t; } } return line[line.length - 1][1]; }

  JZ.defWorld({
    key: 'gruen', name: 'Grünland', short: 'Ein Dorf entsteht', title: 'Grünland – Ein Dorf entsteht', elements: NAMES,
    quiet: 'Das Land wartet auf das erste Bauwerk.', idle: 'Pause – die Baustelle ruht.',
    sky: ['#86cdf0', '#c9e9f5', '#f6f0d2'], fit: ['#86cdf0', '#f6f0d2'],
    light: { cool: '#3a4a86', warm: '#fff3d2' },
    build: function () {
      var els = [], rc = I.smooth([[0, 6.9], [2, 6.3], [4.5, 6.9], [7, 6.25], [9.5, 6.65], [12, 6.05]], 8);
      function mk(name, flat, k, fn) { var S = I.scene(), extra = fn(S) || ''; els.push({ n: name, flat: flat, k: k, svg: S.svg() + extra }); }
      var WOOD = '#b98a55', STONE = '#b9b6ae', CREAM = '#f3e4c4';

      /* ---------- Hintergrund ---------- */
      var back = '<defs><radialGradient id="§sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff9d8" stop-opacity=".95"/><stop offset=".35" stop-color="#fff2b8" stop-opacity=".5"/><stop offset="1" stop-color="#fff2b8" stop-opacity="0"/></radialGradient><linearGradient id="§mead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd29e"/><stop offset="1" stop-color="#4f9a6c"/></linearGradient><linearGradient id="§mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f0d2" stop-opacity="0"/><stop offset="1" stop-color="#f6f0d2" stop-opacity=".85"/></linearGradient></defs>';
      back += '<circle cx="1330" cy="150" r="190" fill="url(#§sun)"/><circle cx="1330" cy="150" r="46" fill="#fffbe6"/>';
      back += Pr.range(-500, 2100, 520, 120, 250, 3, ['#9fcbd8', '#7fb3c6'], 130);
      back += Pr.range(-500, 2100, 540, 80, 170, 8, ['#8fc89a', '#69b080'], 100);
      back += '<rect x="-600" y="440" width="2800" height="100" fill="url(#§mist)"/><rect x="-600" y="538" width="2800" height="500" fill="url(#§mead)"/>';
      back += '<path d="M-600 560L-200 640L-600 700Z" fill="#79b98a" opacity=".5"/><path d="M1800 560L1300 650L1800 760Z" fill="#79b98a" opacity=".5"/><path d="M0 900L250 760L520 900Z" fill="#58a070" opacity=".5"/><path d="M1100 900L1380 780L1700 900Z" fill="#58a070" opacity=".5"/>';
      back += Pr.cloud(250, 190, 1.1, '#ffffff', 1) + Pr.cloud(1160, 95, .85, '#ffffff', 2) + Pr.cloud(560, 80, .7, '#ffffff', 3) + Pr.cloud(1450, 300, .8, '#ffffff', 4);

      /* ---------- Insel, Fluss ---------- */
      var G = I.scene();
      G.add(I.flatRaw([[0, 0], [12, 0], [12, 12], [0, 12]].map(function (p) { return [p[0] + .4, p[1] + .5]; }), -1.02, '#35506e', .22));
      G.add(I.slab({ n: 12, t: 1, bands: [[0, '#8a6540'], [.2, '#76563a'], [.4, '#8b8d97'], [.62, '#737683'], [.82, '#62656f']], seed: 5 }));
      var rnd = I.rng(9);
      G.add(I.terrain({ n: 12, pal: ['#7dc058', '#93d063', '#70b44f'], seed: 4, jit: .45, h: function (x, y) { if (x < 0.5 || y < 0.5 || x > 11.5 || y > 11.5) return 0; return (Math.sin(x * 1.7 + y * .8) * .5 + Math.sin(x * .6 - y * 1.9) * .5) * .035; } }));
      /* Ufer & Wasser */
      var bank = I.strip(rc, 1.75), water = I.strip(rc, 1.28);
      G.add(I.flatRaw(bank, .006, '#cdb98c'));
      var n = rc.length, Lw = I.strip(rc, 1.28), i;
      for (i = 0; i < n - 1; i++) {
        var q = [Lw[i], Lw[i + 1], Lw[2 * n - 2 - i], Lw[2 * n - 1 - i]], c = M('#4aaee0', i % 3 === 0 ? '#7fd0f0' : (i % 3 === 1 ? '#3a98d2' : '#5cbbea'), .55 + (rnd() - .5) * .3);
        G.add(I.flat([q[0], q[1], q[2], q[3]], .02, c));
      }
      /* Steine am Ufer, Schilf */
      [[1.2, 7.6, .8], [5.6, 7.4, .7], [10.8, 5.0, .8], [6.2, 5.4, .7], [3.9, 5.6, .9], [11.0, 7.4, .6]].forEach(function (r) { Pr.rock(G, r[0], r[1], r[2], '#a9a8a2', r[0] * 3 | 0); });
      /* Hintergrundbäume und Büsche, die schon zu Beginn für Leben sorgen */
      [[0.6, 0.7, 1.1], [0.7, 6.0, .9], [11.3, 6.9, .8], [4.5, 0.6, 1.0], [11.2, 2.2, .9], [11.4, 0.9, 1.0], [10.9, 11.4, .9], [0.7, 11.4, 1.0], [11.5, 4.0, .8]].forEach(function (t) { Pr.tree(G, t[0], t[1], t[2], { crown: t[0] > 6 ? '#4f9d4b' : '#5eaa4a' }); });
      [[0.55, 1.5, 1.1], [1.0, 0.45, 1.0], [11.5, 2.0, 1], [11.6, 5.3, .9], [9.3, 11.6, 1], [4.3, 11.6, .9], [11.6, 10.4, .8], [3.1, 5.0, 1], [5.2, 6.1, .9], [10.9, 3.1, .9], [0.6, 8.4, .9], [6.9, 11.5, .9], [11.5, 9.0, .9], [0.5, 2.9, 1.0], [8.0, 0.5, .9]].forEach(function (b) { Pr.bush(G, b[0], b[1], b[2], '#4f9d4b'); });
      /* kleine Blumen */
      Pr.flowers(G, [[4.2, 6.0], [4.6, 5.8], [1.9, 7.9], [11.2, 9.8], [7.1, 11.5], [1.6, 5.9], [6.8, 7.7], [3.2, 11.4]], ['#ffd45a', '#ffffff', '#ff9ec0', '#ffd45a'], 1);
      /* Wellenlinien */
      var flow = '';
      [-.3, 0, .3].forEach(function (off, j) {
        var line = rc.map(function (p, k) { var a = rc[Math.max(0, k - 1)], b = rc[Math.min(rc.length - 1, k + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1; return [p[0] - dy / l * off, p[1] + dx / l * off]; });
        var d = line.map(function (p, k) { var s = I.P(p[0], p[1], .03); return (k ? 'L' : 'M') + s[0].toFixed(1) + ' ' + s[1].toFixed(1); }).join('');
        flow += '<path class="flow f' + j + '" d="' + d + '" />';
      });
      var ground = '<ellipse cx="800" cy="775" rx="620" ry="52" fill="#2d4a68" opacity=".16"/>' + G.svg() + '<g class="flows">' + flow + '</g>';

      /* ---------- Bauelemente ---------- */
      /* 1 Feldweg */
      var road1 = [[11.5, 11.5], [10.6, 10.6], [9.6, 9.7], [8.8, 8.7], [8.5, 7.6]];
      mk(NAMES[0], true, 1, function (S) {
        Pr.road(S, road1, .78, '#d8bf8a', '#bda26a', 1);
        [[10.4, 10.9], [9.0, 9.8], [8.2, 8.3], [9.5, 8.7], [11.1, 11.3]].forEach(function (p, i) { S.add(I.dome(p[0], p[1], 0, .08, .06, .06, 5, '#b8b3a8', { jit: .1, seed: i }, 1), 2); });
        Pr.bush(S, 8.9, 10.9, .6, '#5aa84c'); Pr.bush(S, 10.2, 8.9, .5, '#5aa84c');
        S.add(I.box(11.15, 11.0, 0, .05, .05, .5, '#8a5e3c'), 20); S.add(I.box(11.0, 10.98, .32, .35, .04, .14, '#d9b27a'), 20);
      });
      /* 2 Kleines Haus */
      mk(NAMES[1], false, 8.9 + 8.5, function (S) {
        Pr.road(S, [[10.1, 9.2], [9.4, 9.2]], .5, '#d8bf8a', '#bda26a', 1);
        Pr.house(S, { x: 10.3, y: 7.9, w: 1.3, d: 1.1, h: .72, wall: '#f4e6c8', roof: '#d9693f', rh: .5, door: 'y', doorAt: 0, chim: [.7, .3], k: 9 + 8.5 });
        Pr.fence(S, 10.2, 9.35, 11.7, 9.35, '#c79a63', 18); Pr.flowers(S, [[10.5, 9.15], [10.9, 9.2], [11.3, 9.15]], ['#ff8fb0', '#ffd45a', '#ffffff'], 18.2);
      });
      /* 3 Baumgruppe */
      mk(NAMES[2], false, 12, function (S) {
        [[1.1, 10.6, 1.15, '#4f9d4b'], [1.9, 11.3, .95, '#68b04d'], [2.4, 10.3, 1.2, '#5aa84c'], [0.8, 9.3, .9, '#68b04d'], [2.9, 11.3, .8, '#4f9d4b']].forEach(function (t) { Pr.tree(S, t[0], t[1], t[2], { crown: t[3] }); });
        Pr.bush(S, 1.6, 9.9, .8, '#4f9d4b'); Pr.bush(S, 3.2, 10.6, .7, '#68b04d');
      });
      /* 4 Brunnen */
      mk(NAMES[3], false, 6.2 + 10.1, function (S) {
        var cx = 6.2, cy = 10.1, k = cx + cy;
        S.add(I.shadowC(cx, cy, .5, .9, .2), k);
        S.add(I.cyl(cx, cy, 0, .42, .42, 8, '#b4b0a6', .4, .2, { jit: .05, seed: 2 }), k);
        S.add(I.cyl(cx, cy, .42, .42, .06, 8, '#d6d2c6', .42, .2), k);
        S.add(I.flatRaw(I.blob(cx, cy, .31, .31, 8, 1, .02), .45, '#4aaee0'), k);
        S.add(I.box(cx - .38, cy - .04, .48, .06, .08, .55, '#8a5e3c'), k + .1); S.add(I.box(cx + .32, cy - .04, .48, .06, .08, .55, '#8a5e3c'), k + .1);
        S.add(I.gable(cx - .42, cy - .12, 1.0, .84, .24, .26, '#c4553b', 'x', .06), k + .1);
        S.add(I.box(cx - .015, cy - .015, .72, .03, .03, .24, '#6e5a48'), k + .1); S.add(I.cyl(cx, cy, .6, .05, .1, 5, '#a47a4c', .06), k + .1);
      });
      /* 5 Holzbrücke */
      mk(NAMES[4], false, 8.45 + 6.4, function (S) {
        Pr.road(S, [[8.5, 7.6], [8.45, 7.2]], .78, '#d8bf8a', '#bda26a', 1);
        Pr.bridgeWood(S, 8.45, 5.45, 7.35, { k: 8.45 + 6.4, w: .95 });
        Pr.road(S, [[8.45, 5.5], [8.4, 4.9], [8.0, 4.45], [6.9, 4.4]], .7, '#d8bf8a', '#bda26a', 1);
      });
      /* 6 Wohnhaus */
      mk(NAMES[5], false, 10.4 + 4.6, function (S) {
        Pr.road(S, [[9.9, 5.15], [9.4, 4.8], [8.5, 4.6]], .5, '#d8bf8a', '#bda26a', 1);
        Pr.house(S, { x: 9.6, y: 3.7, w: 1.75, d: 1.25, h: 1.25, floors: 2, wall: '#f1e0bd', roof: '#b9482f', rh: .72, axis: 'y', door: 'y', doorAt: 0, chim: [.76, .45], beams: '#8a5e3c', shut: '#5a8f6a', k: 10.4 + 4.6 });
        Pr.flowers(S, [[10.9, 5.1], [11.1, 5.05], [11.3, 5.1]], ['#ff8fb0', '#ffd45a', '#ffffff'], 16);
      });
      /* 7 Gemüsebeet */
      mk(NAMES[6], true, 10.8 + 3.2, function (S) {
        S.add(I.box(9.75, 2.35, 0, 1.8, 1.2, .07, '#8a6240'), 13);
        for (var r = 0; r < 4; r++) { var y0 = 2.5 + r * .27; S.add(I.box(9.85, y0, .07, 1.6, .17, .05, '#6e4c30'), 13 + r * .01); for (var c = 0; c < 6; c++) { var colr = ['#5aa84c', '#7fc15a', '#e07a3a', '#5aa84c'][r]; S.add(I.dome(10.0 + c * .27, y0 + .085, .08, .1, .1, r === 2 ? .08 : .12, 5, colr, { jit: .1, seed: r * 7 + c }, 1), 13.2 + r * .01 + c * .001); } }
        Pr.fence(S, 9.7, 3.6, 11.6, 3.6, '#c79a63', 14); Pr.fence(S, 11.6, 2.3, 11.6, 3.6, '#c79a63', 14);
      });
      /* 8 Scheune */
      mk(NAMES[7], false, 6.7 + 4.2, function (S) {
        Pr.road(S, [[6.7, 5.3], [7.4, 5.1], [8.1, 4.6]], .55, '#d8bf8a', '#bda26a', 1);
        var x = 5.6, y = 3.4, w = 2.1, d = 1.5, h = 1.0;
        S.add(I.shadow(x, y, w, d, 1.6, .2), 11);
        S.add(I.box(x, y, 0, w, d, h, '#b3473a'), 11);
        S.add(I.box(x - .02, y - .02, 0, w + .04, d + .04, .1, '#8a8478'), 11);
        /* Tor mit weißem Kreuz */
        S.add(I.wallY(x + .55, x + 1.55, .1, .82, y + d + .004, '#7b2f28'), 11.1);
        S.add(I.wallY(x + .62, x + 1.48, .14, .78, y + d + .008, '#a23d33'), 11.1);
        [[0, 0, 1, 1], [0, 1, 1, 0]].forEach(function (c) { var a = x + .62, b = x + 1.48, z0 = .14, z1 = .78; S.add({ f: [{ v: [[c[0] ? b : a, y + d + .012, c[1] ? z1 : z0], [(c[0] ? b : a) + (c[0] ? -.06 : .06), y + d + .012, c[1] ? z1 : z0], [(c[2] ? b : a) + (c[2] ? -.0 : .0) + (c[2] ? .0 : .0), y + d + .012, c[3] ? z1 : z0], [c[2] ? b : a, y + d + .012, c[3] ? z1 : z0]], n: [0, 1, 0], c: '#f6efe0' }] }, 11.2); });
        S.add(I.wallY(x + 1.0, x + 1.1, .14, .78, y + d + .012, '#f6efe0'), 11.2);
        S.add(I.winX(y + .5, .45, .3, .3, x + w, '#6b4a3a', '#f6efe0'), 11.1);
        S.add(I.gable(x, y, h, w, d, .78, '#7a5a46', 'y', .14), 11.3);
        S.add(I.wallY(x + .9, x + 1.2, h + .1, h + .3, y + d + .004 - .0, '#3a2a2a'), 11.4);
        Pr.bush(S, 7.9, 5.1, .6, '#5aa84c');
        S.add(I.box(7.5, 4.9, 0, .5, .3, .28, '#d4b25a'), 15); S.add(I.box(7.5, 4.9, .28, .5, .3, .06, '#e8c96a'), 15);
      });
      /* 9 Getreidefeld */
      mk(NAMES[8], true, 5.8 + 1.9, function (S) {
        S.add(I.box(4.2, .85, 0, 3.3, 2.1, .05, '#a07a42'), 7);
        var rr = I.rng(31);
        for (var r = 0; r < 14; r++) { var xx = 4.28 + r * .23; for (var s = 0; s < 4; s++) { var y0 = .95 + s * .5; S.add(I.box(xx, y0, .05, .15, .46, .26 + rr() * .06, M('#e8c25a', '#d9a53a', rr() * .6), { jit: .06, seed: r * 5 + s }), 7 + r * .001 + s * .0001); } }
        S.add(I.box(7.5, 1.3, 0, .05, .05, .6, '#8a5e3c'), 8); S.add(I.box(7.3, 1.32, .38, .45, .04, .04, '#8a5e3c'), 8); S.add(I.dome(7.52, 1.34, .55, .1, .1, .12, 5, '#d9b27a', { jit: .06, seed: 3 }, 1), 8);
      });
      /* 10 Windmühle */
      mk(NAMES[9], false, 9.6 + 1.8, function (S) {
        var cx = 9.5, cy = 1.5, k = cx + cy + 1;
        S.add(I.shadowC(cx, cy, .6, 2.6, .2), k);
        S.add(I.cyl(cx, cy, 0, .7, .12, 8, '#a7a39a', .68, .2), k);
        S.add(I.cyl(cx, cy, .12, .62, 1.5, 8, '#f3e8d0', .42, .2, { jit: .02, seed: 6 }), k);
        S.add(I.wallY(cx - .1, cx + .1, .12, .5, cy + .6, '#8a5e3c'), k + .01);
        S.add(I.winY(cx - .08, .8, .16, .24, cy + .53, '#8fc8e8'), k + .01);
        S.add(I.cyl(cx, cy, 1.62, .46, .12, 8, '#8a5e3c', .5, .2), k);
        S.add(I.cone(cx, cy, 1.74, .52, .68, 8, '#b9482f', { jit: .06, seed: 3 }, .2), k);
        var hub = I.P(cx, cy + .42, 1.62), pc = I.shade('#8a5e3c', [0, 1, 0]), sc = I.shade('#f7efd9', [0, 1, 0]), sd = I.shade('#e4d6b0', [0, 1, 0]), arm = '';
        for (var a = 0; a < 4; a++) arm += '<g transform="rotate(' + a * 90 + ')"><rect x=".06" y="-.03" width=".98" height=".06" fill="' + pc + '"/><path d="M.22 -.03L1.0 -.03L1.0 -.27L.22 -.27Z" fill="' + sc + '" stroke="' + pc + '" stroke-width=".02"/><path d="M.22 -.11L1.0 -.11M.22 -.19L1.0 -.19M.55 -.03L.55 -.27M.8 -.03L.8 -.27" stroke="' + sd + '" stroke-width=".02"/></g>';
        return '<g class="pl" transform="matrix(50 25 0 -56 ' + hub[0].toFixed(1) + ' ' + hub[1].toFixed(1) + ')"><g class="spin sp1">' + arm + '<circle r=".1" fill="' + pc + '"/></g></g>';
      });
      /* 11 Obstgarten */
      mk(NAMES[10], false, 8.2 + 3.0, function (S) {
        S.add(I.flat(I.rect(7.45, 2.1, 1.75, 1.75), .006, '#6fb04d'), 9);
        var rr = I.rng(5);
        for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) {
          var x = 7.85 + a * .55, y = 2.45 + b * .55, k = 9.5 + a + b;
          S.add(I.shadowC(x + .05, y, .22, .6, .18), k); S.add(I.cyl(x, y, 0, .05, .26, 5, '#7a5238'), k);
          S.add(I.dome(x, y, .2, .24, .24, .3, 6, a % 2 ? '#4f9d4b' : '#5eaa4a', { jit: .1, seed: a * 3 + b }, 2), k);
          [[.1, .06], [-.09, .12], [.02, -.1]].forEach(function (o, q) { S.add(I.dome(x + o[0], y + o[1] + .06, .32 + q * .03, .045, .045, .05, 4, (a + b + q) % 2 ? '#e2503a' : '#f3c13a', { jit: .04, seed: q }, 1), k + .01); });
        }
        Pr.fence(S, 7.4, 3.95, 9.25, 3.95, '#c79a63', 14);
      });
      /* 12 Dorfplatz */
      mk(NAMES[11], true, 6.2 + 10.1 - 3, function (S) {
        var cx = 6.2, cy = 10.1;
        Pr.road(S, [[7.6, 9.9], [8.4, 9.4], [9.0, 9.1]], .7, '#d8bf8a', '#bda26a', 1);
        var oct = I.blob(cx, cy, 1.65, 1.65, 8, 1, 0); oct = oct.map(function (p, i) { var a = i * Math.PI / 4 + Math.PI / 8; return [cx + Math.cos(a) * 1.75, cy + Math.sin(a) * 1.75]; });
        S.add(I.flatRaw(oct, .012, '#a79e8d'), 2);
        S.add(I.tris(oct.map(function (p) { return [cx + (p[0] - cx) * .94, cy + (p[1] - cy) * .94]; }), .02, '#d9ccae', 7, .05), 2.1);
        var inner = oct.map(function (p) { return [cx + (p[0] - cx) * .52, cy + (p[1] - cy) * .52]; });
        S.add(I.tris(inner, .024, '#c7b794', 9, .06), 2.2);
      });
      /* 12b: Möbel des Dorfplatzes gehören zum Element Dorfplatz */
      els[els.length - 1].extra = true;
      mk('_dorfplatz_deko', false, 6.2 + 10.1 + .2, function (S) {
        Pr.bench(S, 4.85, 9.55, 15.2, 'y'); Pr.bench(S, 7.55, 10.4, 17.4, 'y'); Pr.bench(S, 5.5, 11.5, 17.2, 'x');
        Pr.lamp(S, 4.9, 10.9, '#ffe08a', 16); Pr.lamp(S, 7.4, 9.1, '#ffe08a', 15.6);
        Pr.pot(S, 5.1, 8.8, '#ff8fb0', 14); Pr.pot(S, 7.6, 11.3, '#ffd45a', 18.5);
      });
      var deko = els.pop(); els[11].svg += deko.svg; els[11].k = 6.2 + 10.1 - 3;
      /* 13 Bäckerei */
      mk(NAMES[12], false, 8.7 + 11.3, function (S) {
        Pr.road(S, [[8.6, 10.1], [8.8, 10.7]], .5, '#d8bf8a', '#bda26a', 1);
        Pr.house(S, { x: 8.0, y: 10.3, w: 1.7, d: 1.3, h: .95, wall: '#f4dca8', roof: '#8a5a44', rh: .55, door: 'y', doorAt: 1, chim: [.2, .35], chimC: '#a8654a', k: 19.5 });
        /* Markise rot/weiß */
        var x0 = 8.0 + .2, x1 = 8.0 + 1.5, y = 11.6, i;
        for (i = 0; i < 6; i++) S.add({ f: [{ v: [[x0 + (x1 - x0) * i / 6, y, .64], [x0 + (x1 - x0) * (i + 1) / 6, y, .64], [x0 + (x1 - x0) * (i + 1) / 6, y + .3, .52], [x0 + (x1 - x0) * i / 6, y + .3, .52]], n: [0, .5, .85], c: i % 2 ? '#f6efe0' : '#d9503f' }] }, 19.7);
        S.add(I.box(8.12, 11.6, .1, .3, .12, .2, '#b98a55'), 19.7);
        S.add(I.dome(8.2, 11.64, .3, .08, .05, .05, 5, '#e8b25a', { jit: .1, seed: 4 }, 1), 19.8);
        return '<g class="smoke"><circle cx="' + I.P(8.15, 10.45, 2.0)[0].toFixed(1) + '" cy="' + I.P(8.15, 10.45, 2.0)[1].toFixed(1) + '" r="7"/><circle class="s2" cx="' + I.P(8.15, 10.45, 2.0)[0].toFixed(1) + '" cy="' + I.P(8.15, 10.45, 2.0)[1].toFixed(1) + '" r="5"/></g>';
      });
      /* 14 Wassermühle */
      mk(NAMES[13], false, 1.7 + 5.0, function (S) {
        Pr.road(S, [[2.7, 4.9], [3.0, 5.2], [3.2, 5.6]], .5, '#d8bf8a', '#bda26a', 1);
        Pr.house(S, { x: 0.9, y: 3.8, w: 1.6, d: 1.3, h: .95, wall: '#e9d7b6', roof: '#7a5a46', rh: .6, door: 'y', doorAt: 0, beams: '#8a5e3c', k: 6.7 });
        S.add(I.box(0.82, 5.05, 0, .12, .5, .18, '#8a8478'), 6.9); S.add(I.box(2.4, 5.05, 0, .12, .5, .18, '#8a8478'), 6.9);
        var hub = I.P(1.75, 5.3, .55), pc = I.shade('#7a5238', [0, 1, 0]), pd = I.shade('#a07a50', [0, 1, 0]), sp = '';
        for (var a = 0; a < 8; a++) sp += '<g transform="rotate(' + a * 45 + ')"><rect x=".08" y="-.03" width=".5" height=".06" fill="' + pc + '"/><rect x=".5" y="-.12" width=".12" height=".24" fill="' + pd + '"/></g>';
        return '<g class="pl" transform="matrix(50 25 0 -56 ' + hub[0].toFixed(1) + ' ' + hub[1].toFixed(1) + ')"><g class="spin sp2"><circle r=".6" fill="none" stroke="' + pc + '" stroke-width=".05"/>' + sp + '<circle r=".09" fill="' + pc + '"/></g></g>';
      });
      /* 15 Kleiner Turm */
      mk(NAMES[14], false, 3.7 + 11.2, function (S) {
        Pr.road(S, [[4.4, 10.3], [4.0, 10.8], [3.7, 11.0]], .5, '#d8bf8a', '#bda26a', 1);
        Pr.roundTower(S, 3.6, 11.0, .46, 1.7, { roof: 'cone', roofC: '#4f7aa8', wins: 2, rh: 1.0, k: 14.6 }); Pr.flag(S, 3.6, 11.0, 2.74, '#e8b23a', 14.7);
        S.add(I.box(3.4, 11.46, 0, .4, .2, .1, '#a7a39a'), 14.7);
      });
      /* 16 Rathaus */
      mk(NAMES[15], false, 5.7 + 8.2, function (S) {
        Pr.road(S, [[5.7, 9.0], [5.7, 8.7]], .8, '#d8bf8a', '#bda26a', 1);
        Pr.house(S, { x: 4.5, y: 7.45, w: 2.5, d: 1.25, h: 1.05, floors: 1, wall: '#f1dfa8', roof: '#4f8f8a', rh: .6, axis: 'x', door: 'y', doorAt: 1, k: 13.0, dw: .5, dh: .8, doorC: '#6a4a3a' });
        var x = 5.45, y = 7.35, k = 13.1;
        S.add(I.box(x, y, .8, .6, .6, 1.2, '#f1dfa8'), k); S.add(I.box(x - .04, y - .04, 2.0, .68, .68, .1, '#d4c286'), k);
        S.add(I.pyr(x - .04, y - .04, 2.1, .68, .68, .62, '#4f8f8a'), k);
        S.add(I.winY(x + .17, 1.25, .26, .26, y + .6, '#f6efe0', '#a89868'), k + .1); S.add(I.winY(x + .21, 1.7, .18, .24, y + .6, '#8fc8e8', '#f6efe0'), k + .1);
        S.add(I.box(5.4, 8.7, 0, 1.0, .35, .06, '#c4c0b4'), 14); S.add(I.box(5.5, 8.84, .06, .8, .2, .06, '#d6d2c6'), 14.1);
        Pr.flag(S, 5.75, 7.65, 2.7, '#d95a4a', 13.3);
      });
      /* 17 Blumenpark */
      mk(NAMES[16], true, 1.7 + 8.9, function (S) {
        var cx = 1.9, cy = 8.9, pts = I.blob(cx, cy, 1.45, 1.1, 14, 4, .06);
        S.add(I.flatRaw(pts.map(function (p) { return [cx + (p[0] - cx) * 1.06, cy + (p[1] - cy) * 1.08]; }), .008, '#c9b98e'), 3);
        S.add(I.tris(pts, .014, '#5fb04c', 4, .06), 3.1);
        var cols = ['#ff7fa6', '#ffd45a', '#ffffff', '#c58aff', '#ff9a4a', '#7fb8ff'], rr = I.rng(12), i;
        Pr.road(S, [[3.3, 9.5], [2.6, 9.2], [1.9, 8.9], [1.1, 8.6]], .42, '#e0cc9a', '#c9b98e', 3.2, .02);
        for (i = 0; i < 38; i++) { var a = rr() * 6.283, r = Math.sqrt(rr()) * .98, px = cx + Math.cos(a) * r * 1.3, py = cy + Math.sin(a) * r * .95; var dpx = px - 1.9, dpy = py - 8.9; if (Math.abs(dpy - (dpx * -.4)) < .24) continue; S.add(I.box(px - .01, py - .01, 0, .02, .02, .1, '#3f8f3f'), 4 + px + py); S.add(I.dome(px, py, .08, .07, .07, .06, 5, cols[i % cols.length], { jit: .06, seed: i }, 1), 4 + px + py); }
        Pr.bench(S, 1.2, 9.6, 12, 'x'); Pr.lamp(S, 2.8, 8.1, '#ffe08a', 11);
      });
      /* 18 Zweite Brücke (Steinbogen) */
      mk(NAMES[17], false, 3.3 + 6.4, function (S) {
        Pr.road(S, [[4.55, 9.7], [3.9, 9.3], [3.4, 8.6], [3.3, 7.6]], .7, '#d8bf8a', '#bda26a', 1);
        Pr.bridgeArch(S, 3.3, 5.45, 7.4, { k: 9.7, w: 1.05, rise: .45 });
        Pr.road(S, [[3.3, 5.5], [3.3, 4.9], [3.0, 4.4], [2.45, 3.9], [2.3, 3.5]], .7, '#d8bf8a', '#bda26a', 1);
      });
      /* 19 Aussichtsturm */
      mk(NAMES[18], false, 4.7 + 4.2, function (S) {
        var x = 4.15, y = 3.7, k = 9.0;
        S.add(I.shadow(x, y, 1, 1, 3.1, .2), k);
        S.add(I.box(x - .08, y - .08, 0, 1.16, 1.16, .16, '#a7a39a'), k);
        S.add(I.taper(x, y, .16, 1, 1, 2.0, .72, .72, '#c9a272', 0, 0, { jit: .03, seed: 3 }), k);
        [[.35, .6], [1.0, .6], [1.5, .55]].forEach(function (z, i) { S.add(I.winY(x + .3, z[0] + .16, .2, .3, y + 1 - i * .0, '#3b4256', '#e9d7b6'), k + .1); });
        S.add(I.box(x - .16, y - .16, 2.16, 1.32, 1.32, .12, '#8a5e3c'), k); S.add(I.box(x - .1, y - .1, 2.28, 1.2, 1.2, .5, '#d9b98a'), k);
        for (var i = 0; i < 3; i++) { S.add(I.winY(x + .1 + i * .36, 2.44, .24, .26, y + 1.1, '#8fc8e8', '#f6efe0'), k + .1); }
        S.add(I.winX(y + .22, 2.44, .3, .26, x + 1.1, '#8fc8e8', '#f6efe0'), k + .1); S.add(I.winX(y + .68, 2.44, .3, .26, x + 1.1, '#8fc8e8', '#f6efe0'), k + .1);
        S.add(I.pyr(x - .22, y - .22, 2.78, 1.44, 1.44, .62, '#c4553b'), k);
        Pr.flag(S, x + .5, y + .5, 3.35, '#e8b23a', k + .2);
        Pr.road(S, [[4.5, 4.9], [4.9, 5.3], [5.8, 5.2]], .5, '#d8bf8a', '#bda26a', 1);
      });
      /* 20 Burg */
      mk(NAMES[19], false, 2.3 + 2.3, function (S) {
        var st = '#c9c4b6', k = 2.0, i;
        S.add(I.shadow(.9, .8, 2.7, 2.5, 3.0, .22), 1);
        S.add(I.box(.75, .65, 0, 2.9, 2.7, .18, '#8f8b80'), 1.5);
        /* Mauerring (hinten zuerst) */
        S.add(I.box(1.0, .9, .18, 2.4, 2.2, 1.0, st, { jit: .02, seed: 5 }), 1.6);
        for (i = 0; i < 6; i++) S.add(I.box(1.04 + i * .4, 3.0, 1.18, .22, .12, .16, st), 1.62);
        for (i = 0; i < 5; i++) S.add(I.box(3.3, 1.0 + i * .4, 1.18, .12, .22, .16, st), 1.62);
        /* hintere Türme */
        Pr.roundTower(S, 1.0, .9, .48, 1.75, { roof: 'cone', roofC: '#c4553b', k: 1.8, wins: 1, rh: .95 });
        Pr.roundTower(S, 3.4, .9, .48, 1.6, { roof: 'cone', roofC: '#c4553b', k: 4.3, wins: 1, rh: .9 });
        /* Bergfried */
        var kx = 1.6, ky = 1.25;
        S.add(I.shadow(kx, ky, 1.2, 1.2, 3.2, .18), 3.0);
        S.add(I.box(kx, ky, 1.18, 1.2, 1.2, 1.12, '#d9d4c6', { jit: .02, seed: 2 }), 3.0);
        S.add(I.box(kx - .08, ky - .08, 2.3, 1.36, 1.36, .12, '#a8a39a'), 3.0);
        for (i = 0; i < 3; i++) S.add(I.winY(kx + .15 + i * .36, 1.78, .22, .3, ky + 1.2, '#2f3a58', '#f6efe0'), 3.1);
        S.add(I.winY(kx + .45, 1.5, .3, .3, ky + 1.2, '#8fc8e8', '#f6efe0'), 3.1);
        S.add(I.winX(ky + .2, 1.78, .3, .3, kx + 1.2, '#2f3a58', '#f6efe0'), 3.1); S.add(I.winX(ky + .7, 1.78, .3, .3, kx + 1.2, '#2f3a58', '#f6efe0'), 3.1);
        S.add(I.pyr(kx - .12, ky - .12, 2.42, 1.44, 1.44, .75, '#4f6aa8'), 3.1);
        Pr.flag(S, kx + .6, ky + .6, 3.12, '#e8b23a', 3.2);
        /* Torhaus */
        S.add(I.box(1.75, 2.85, .18, 1.0, .6, 1.1, '#cfc9ba'), 5.0);
        S.add(I.wallY(2.0, 2.5, .18, .9, 3.45, '#2f2a38'), 5.1); S.add(I.wallY(2.06, 2.44, .18, .84, 3.454, '#7a5a46'), 5.1); S.add(I.wallY(2.24, 2.27, .18, .84, 3.458, '#4a3626'), 5.1);
        for (i = 0; i < 5; i++) S.add(I.box(1.75 + i * .21, 2.85, 1.28, .14, .6, .13, '#cfc9ba'), 5.01);
        S.add(I.box(1.8, 3.45, 0, .9, .3, .06, '#b0ab9d'), 5.2);
        /* vordere Türme */
        Pr.roundTower(S, 1.0, 3.1, .48, 1.7, { roof: 'cone', roofC: '#c4553b', k: 4.1, wins: 1, rh: .95 });
        Pr.roundTower(S, 3.4, 3.1, .48, 1.7, { roof: 'cone', roofC: '#c4553b', k: 6.5, wins: 1, rh: .95 });
        Pr.flag(S, 1.0, .9, 2.75, '#d95a4a', 6); Pr.flag(S, 3.4, 3.1, 2.7, '#d95a4a', 6.6); Pr.flag(S, 1.0, 3.1, 2.7, '#e8b23a', 6.6);
      });

      return { back: back, ground: ground, els: els, amb: '', front: '' };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
