/* Blockwelt – gemeinsame Bausteine (Häuser, Bäume, Brücken, Zäune …). Alles selbst erzeugte Geometrie. */
(function (root) {
  'use strict';
  var JZ = root.JZ = root.JZ || {}, I = JZ.Iso, Pr = JZ.Props = {};
  var D = I.darken, L = I.lighten, M = I.mix;

  /* Haus mit Sockel, Wänden, Satteldach, Fenstern, Tür, Schornstein */
  Pr.house = function (S, o) {
    var x = o.x, y = o.y, w = o.w, d = o.d, h = o.h, base = o.base || '#aaa59a', wall = o.wall || '#f2e2c4', roof = o.roof || '#c4553b', rh = o.rh == null ? Math.min(w, d) * .55 : o.rh, ax = o.axis || 'y', k = o.k;
    var pl = o.plinth == null ? .14 : o.plinth;
    if (o.shadow !== false) S.add(I.shadow(x, y, w, d, h + rh * .6, o.sh), k);
    S.add(I.box(x - .03, y - .03, 0, w + .06, d + .06, pl, base), k);
    S.add(I.box(x, y, pl, w, d, h - pl, wall), k);
    if (o.beams) { var bc = o.beams, nb = Math.max(2, Math.round(w / .55)); for (var i = 0; i <= nb; i++) { var bx = x + i * (w - .07) / nb; S.add(I.wallY(bx, bx + .07, pl, h, y + d + .003, bc)); } S.add(I.wallY(x, x + w, h - .09, h, y + d + .003, bc)); var nd = Math.max(2, Math.round(d / .55)); for (i = 0; i <= nd; i++) { var by = y + i * (d - .07) / nd; S.add(I.wallX(by, by + .07, pl, h, x + w + .003, bc)); } S.add(I.wallX(y, y + d, h - .09, h, x + w + .003, bc)); }
    var fl = o.floors || 1, fh = (h - pl) / fl, ww = o.win || .34, wh = fh * .42, gl = o.glass || '#8fc8e8', fr = o.frame || '#fbf5e6';
    var doorY = o.door !== 'x', nY = Math.max(1, Math.floor(w / .85)), nX = Math.max(1, Math.floor(d / .85));
    var f, j;
    for (f = 0; f < fl; f++) {
      for (j = 0; j < nY; j++) { var cx = x + (j + .5) * w / nY; if (doorY && f === 0 && j === (o.doorAt == null ? Math.floor(nY / 2) : o.doorAt)) continue; S.add(I.winY(cx - ww / 2, pl + f * fh + fh * .3, ww, wh, y + d, gl, fr)); if (o.shut) S.add([I.wallY(cx - ww / 2 - .09, cx - ww / 2 - .01, pl + f * fh + fh * .3, pl + f * fh + fh * .3 + wh, y + d + .006, o.shut), I.wallY(cx + ww / 2 + .01, cx + ww / 2 + .09, pl + f * fh + fh * .3, pl + f * fh + fh * .3 + wh, y + d + .006, o.shut)]); }
      for (j = 0; j < nX; j++) { var cy = y + (j + .5) * d / nX; if (!doorY && f === 0 && j === Math.floor(nX / 2)) continue; S.add(I.winX(cy - ww / 2, pl + f * fh + fh * .3, ww, wh, x + w, gl, fr)); }
    }
    var dw = o.dw || .36, dh = o.dh || Math.min(.72, fh * .78), dc = o.doorC || '#8a5a36';
    if (doorY) { var dxp = x + ((o.doorAt == null ? Math.floor(nY / 2) : o.doorAt) + .5) * w / nY; S.add(I.doorY(dxp - dw / 2, pl, dw, dh, y + d, dc)); S.add(I.box(dxp - dw / 2 - .1, y + d, pl, dw + .2, .1, .05, base)); }
    else { var dyp = y + (Math.floor(nX / 2) + .5) * d / nX; S.add(I.doorX(dyp - dw / 2, pl, dw, dh, x + w, dc)); }
    var rover = o.over == null ? .13 : o.over;
    if (o.chim) { var c = o.chim; S.add(I.box(x + w * c[0], y + d * c[1], h, .26, .26, rh * .9 + .18, o.chimC || '#9a6a58')); }
    if (ax === 'y') S.add(I.gable(x, y, h, w, d, rh, roof, 'y', rover));
    else S.add(I.gable(x, y, h, w, d, rh, roof, 'x', rover));
    if (o.chim) { var cc = o.chim; S.add(I.box(x + w * cc[0] - .02, y + d * cc[1] - .02, h + rh * .9 + .1, .3, .3, .1, D(o.chimC || '#9a6a58', .2))); }
    return S;
  };

  /* Laubbaum / Nadelbaum / Busch / Stein */
  Pr.tree = function (S, x, y, s, o) {
    o = o || {}; s = s || 1; var k = x + y, cr = o.crown || '#58a24a', tr = o.trunk || '#8a5e3c', seed = (x * 13 + y * 7 + 3) | 0;
    S.add(I.shadowC(x + .06 * s, y, .38 * s, 1.15 * s, .2), k);
    S.add(I.cyl(x, y, 0, .09 * s, .5 * s, 5, tr, .07 * s), k);
    S.add(I.cyl(x, y, .38 * s, .22 * s, .22 * s, 7, cr, .44 * s, 0.2, { jit: .1, seed: seed }), k);
    S.add(I.dome(x, y, .6 * s, .44 * s, .44 * s, .5 * s, 7, cr, { jit: .1, seed: seed + 1, rot: .2 }, 3), k);
    if (o.top !== false) S.add(I.dome(x - .02 * s, y + .01 * s, .85 * s, .28 * s, .28 * s, .3 * s, 6, L(cr, .1), { jit: .08, seed: seed + 2 }, 2), k);
  };
  Pr.pine = function (S, x, y, s, o) {
    o = o || {}; s = s || 1; var k = x + y, cr = o.crown || '#2f7a4a', seed = (x * 11 + y * 5 + 1) | 0, sn = o.snow;
    S.add(I.shadowC(x + .08 * s, y, .34 * s, 1.35 * s, .2), k);
    S.add(I.cyl(x, y, 0, .08 * s, .3 * s, 5, '#6e4a32'), k);
    var tiers = [[.5, .3, .62], [.4, .52, .56], [.3, .78, .5]];
    tiers.forEach(function (t, i) { S.add(I.cone(x, y, (t[1] + .02) * s, t[0] * s, t[2] * s, 7, cr, { jit: .1, seed: seed + i }, i * .3), k); if (sn) S.add(I.cone(x, y, (t[1] + t[2] * .45) * s, t[0] * s * .6, t[2] * s * .55, 7, sn, { jit: .04, seed: seed + 9 + i }, i * .3 + .02), k); });
  };
  Pr.bush = function (S, x, y, s, c, o) { s = s || 1; c = c || '#5aa84c'; var k = x + y + .01; S.add(I.dome(x, y, 0, .3 * s, .26 * s, .3 * s, 6, c, { jit: .1, seed: (x * 9 + y * 3) | 0 }, 2), k); };
  Pr.rock = function (S, x, y, s, c, seed) { s = s || 1; c = c || '#9a9aa0'; S.add(I.shadowC(x + .05, y, .3 * s, .35 * s, .18), x + y); S.add(I.dome(x, y, -.02, .32 * s, .26 * s, .34 * s, 5, c, { jit: .12, seed: seed || (x * 5 + y) | 0, rot: .5 }, 2), x + y + .01); };

  /* Zaun entlang x- oder y-Achse */
  Pr.fence = function (S, x0, y0, x1, y1, c, k) {
    c = c || '#b98a5a'; var dx = x1 - x0, dy = y1 - y0, len = Math.sqrt(dx * dx + dy * dy), n = Math.max(1, Math.round(len / .42)), i;
    for (i = 0; i <= n; i++) { var px = x0 + dx * i / n, py = y0 + dy * i / n; S.add(I.box(px - .03, py - .03, 0, .06, .06, .26, c), k); }
    if (Math.abs(dx) >= Math.abs(dy)) { S.add(I.box(x0, y0 - .015, .09, dx, .03, .035, L(c, .1)), k); S.add(I.box(x0, y0 - .015, .18, dx, .03, .035, L(c, .1)), k); }
    else { S.add(I.box(x0 - .015, y0, .09, .03, dy, .035, L(c, .1)), k); S.add(I.box(x0 - .015, y0, .18, .03, dy, .035, L(c, .1)), k); }
  };
  /* Blumen: kleine Farbtupfer auf Stielen */
  Pr.flowers = function (S, pts, cols, k) {
    pts.forEach(function (p, i) { var c = cols[i % cols.length]; S.add(I.box(p[0] - .012, p[1] - .012, 0, .024, .024, .14, '#4f9a45'), k); S.add(I.dome(p[0], p[1], .12, .075, .075, .07, 5, c, { jit: .06, seed: i + 3 }, 1), k); });
  };

  /* Brücke aus Holz: Deck von y0 bis y1 bei x-Mitte cx (läuft in y-Richtung) */
  Pr.bridgeWood = function (S, cx, y0, y1, o) {
    o = o || {}; var w = o.w || .9, k = o.k, wood = o.wood || '#b98a55', rail = o.rail || '#8a5e3c', len = y1 - y0, z = o.z || .16, n = Math.round(len / .3), i;
    S.add(I.box(cx - w / 2 - .06, y0 - .1, 0, w + .12, .22, z, '#a7a39a'), k);
    S.add(I.box(cx - w / 2 - .06, y1 - .12, 0, w + .12, .22, z, '#a7a39a'), k);
    S.add(I.shadow(cx - w / 2, y0, w, len, .3, .22), k);
    S.add(I.box(cx - w / 2, y0, z - .06, w, len, .08, rail), k);
    for (i = 0; i < n; i++) S.add(I.box(cx - w / 2 - .02, y0 + i * len / n + .01, z, w + .04, len / n - .025, .05, (i % 2 ? wood : L(wood, .07))), k);
    [-1, 1].forEach(function (sd) {
      var px = cx + sd * (w / 2 + .01);
      for (i = 0; i <= 4; i++) S.add(I.box(px - .035, y0 + .06 + i * (len - .16) / 4, z + .05, .07, .07, .34, rail), k + (sd > 0 ? .02 : 0));
      S.add(I.box(px - .02, y0 + .04, z + .3, .04, len - .08, .05, L(rail, .12)), k + (sd > 0 ? .02 : 0));
    });
    return S;
  };
  /* Steinbogenbrücke (läuft in y-Richtung) */
  Pr.bridgeArch = function (S, cx, y0, y1, o) {
    o = o || {}; var w = o.w || 1.0, k = o.k, st = o.stone || '#b9b6ae', len = y1 - y0, n = 8, hi = o.rise || .42, base = o.z || .14, i, prof = [];
    for (i = 0; i <= n; i++) prof.push(base + hi * Math.sin(Math.PI * i / n));
    S.add(I.shadow(cx - w / 2, y0, w, len, .4, .22), k);
    var xl = cx - w / 2, xr = cx + w / 2;
    for (i = 0; i < n; i++) {
      var ya = y0 + len * i / n, yb = y0 + len * (i + 1) / n, za = prof[i], zb = prof[i + 1];
      S.add({ f: [{ v: [[xr, ya, -.02], [xr, yb, -.02], [xr, yb, zb], [xr, ya, za]], n: [1, 0, 0], c: st }], k: undefined }, k);
      S.add({ f: [{ v: [[xl, ya, za], [xr, ya, za], [xr, yb, zb], [xl, yb, zb]], n: [0, -(zb - za) / (len / n), 1], c: M(st, '#d8d2c6', .45) }], k: undefined }, k + .01);
      S.add({ f: [{ v: [[xl, ya, za], [xl, yb, zb], [xl, yb, zb + .1], [xl, ya, za + .1]], n: [-1, 0, 0], c: st }], k: undefined }, k + .01);
      S.add({ f: [{ v: [[xr, ya, za], [xr, yb, zb], [xr, yb, zb + .12], [xr, ya, za + .12]], n: [1, 0, 0], c: L(st, .08) }, { v: [[xl, ya, za + .1], [xr, ya, za + .1], [xr, yb, zb + .1], [xl, yb, zb + .1]].slice(0, 0), n: [0, 0, 1], c: st }].filter(function (f) { return f.v.length; }), k: undefined }, k + .03);
      S.add({ f: [{ v: [[xr - .1, ya, za + .12], [xr, ya, za + .12], [xr, yb, zb + .12], [xr - .1, yb, zb + .12]], n: [0, 0, 1], c: L(st, .2) }], k: undefined }, k + .03);
    }
    var ar = [], m = 12; for (i = 0; i <= m; i++) { var a = Math.PI * i / m; ar.push([xr + .004, y0 + len / 2 - Math.cos(a) * len * .34, -.02 + Math.sin(a) * (hi * .8 + base * .5)]); }
    S.add({ f: [{ v: ar, n: [1, 0, 0], c: '#2f5170', nc: true }] }, k + .02);
    return S;
  };
  /* Laterne */
  Pr.lamp = function (S, x, y, c, k) { S.add(I.cyl(x, y, 0, .035, .6, 5, '#4d4a52'), k); S.add(I.box(x - .07, y - .07, .6, .14, .14, .16, c || '#ffe08a'), k); S.add(I.pyr(x - .1, y - .1, .76, .2, .2, .1, '#4d4a52'), k); };
  Pr.bench = function (S, x, y, k, ax) {
    if (ax === 'x') { S.add(I.box(x, y, .1, .5, .16, .05, '#a47a4c'), k); S.add(I.box(x + .04, y + .03, 0, .05, .1, .1, '#6e5a48'), k); S.add(I.box(x + .41, y + .03, 0, .05, .1, .1, '#6e5a48'), k); }
    else { S.add(I.box(x, y, .1, .16, .5, .05, '#a47a4c'), k); S.add(I.box(x + .03, y + .04, 0, .1, .05, .1, '#6e5a48'), k); S.add(I.box(x + .03, y + .41, 0, .1, .05, .1, '#6e5a48'), k); }
  };
  /* Rundturm mit Zinnen oder Kegeldach */
  Pr.roundTower = function (S, cx, cy, r, h, o) {
    o = o || {}; var k = o.k == null ? cx + cy : o.k, st = o.stone || '#b9b6ae', n = o.n || 8;
    S.add(I.shadowC(cx, cy, r, h, .2), k);
    S.add(I.cyl(cx, cy, 0, r * 1.06, .14, n, D(st, .12), r * 1.04, .2), k);
    S.add(I.cyl(cx, cy, .14, r, h - .14, n, st, r * .94, .2, { jit: .03, seed: 4 }), k);
    var i, wy = o.wins == null ? 2 : o.wins;
    for (i = 0; i < wy; i++) { var zz = .45 + i * ((h - .8) / Math.max(1, wy)); S.add(I.wallY(cx - .06, cx + .06, zz, zz + .22, cy + r * .93, '#3b4256'), k); }
    if (o.roof === 'cone') { S.add(I.cyl(cx, cy, h, r * 1.12, .1, n, D(st, .18), r * 1.12, .2), k); S.add(I.cone(cx, cy, h + .1, r * 1.16, o.rh || r * 2.2, n, o.roofC || '#c4553b', { jit: .05, seed: 8 }, .2), k); }
    else if (o.roof === 'battl') { S.add(I.cyl(cx, cy, h, r * 1.1, .14, n, L(st, .08), r * 1.12, .2), k); for (i = 0; i < n; i += 1) { var a = .2 + i * 2 * Math.PI / n + Math.PI / n; if (i % 2) continue; S.add(I.box(cx + Math.cos(a) * r * 1.0 - .06, cy + Math.sin(a) * r * 1.0 - .06, h + .14, .12, .12, .13, st), k + .005 * i); } }
    return S;
  };
  /* Fahne */
  Pr.flag = function (S, x, y, z, c, k) { S.add(I.box(x - .015, y - .015, z, .03, .03, .5, '#6e5a48'), k); S.add({ f: [{ v: [[x, y, z + .48], [x + .34, y + .1, z + .4], [x, y, z + .3]], n: [0, 1, 0], c: c || '#d95a4a', nc: false }] }, k); };
  Pr.pot = function (S, x, y, c, k) { S.add(I.cyl(x, y, 0, .08, .12, 6, '#b86a4a', .1), k); S.add(I.dome(x, y, .12, .13, .13, .12, 6, c || '#e86a8a', { jit: .1, seed: 3 }, 1), k); };

  /* Boden-Fläche (Weg, Platz) mit Rand */
  Pr.ground = function (S, pts, c, edge, z, k) { z = z || .01; if (edge) S.add(I.flat(pts.map(function (p) { return p; }), z - .004, edge), k); S.add(I.tris(pts, z, c, Math.round(pts[0][0] * 7 + pts[0][1] * 3 + 5), .05), k); };
  /* Pfad aus Linienzug (geglättet) */
  Pr.road = function (S, line, w, c, edge, k, z) { var sm = I.smooth(line, 5), ed = I.strip(sm, w + .16), pa = I.strip(sm, w); z = z || .012; S.add(I.flatRaw(ed, z - .003, edge || D(c, .18)), k); S.add(I.flat(pa, z, c), k); return pa; };

  /* ---------- Hintergrund: Bergketten und Wolken (2D, direkt in Bildschirmkoordinaten) ---------- */
  Pr.range = function (x0, x1, base, hmin, hmax, seed, cols, step, snow) {
    var R = I.rng(seed), x = x0, out = '', peaks = [];
    while (x < x1) { var h = hmin + R() * (hmax - hmin), w = (step || 120) * (.8 + R() * .6); peaks.push([x + w / 2, h, w]); x += w * .78; }
    peaks.forEach(function (p) {
      var px = p[0], h = p[1], w = p[2], ax = px + (R() - .5) * w * .15, ay = base - h, lx = px - w, rx = px + w, mx = ax + w * .08;
      out += '<path d="M' + ax.toFixed(0) + ' ' + ay.toFixed(0) + 'L' + lx.toFixed(0) + ' ' + base + 'L' + mx.toFixed(0) + ' ' + base + 'Z" fill="' + cols[0] + '"/>';
      out += '<path d="M' + ax.toFixed(0) + ' ' + ay.toFixed(0) + 'L' + mx.toFixed(0) + ' ' + base + 'L' + rx.toFixed(0) + ' ' + base + 'Z" fill="' + cols[1] + '"/>';
      if (snow) { var sh = h * .3; var t1 = [ax - (ax - lx) * .3, ay + sh], t2 = [ax + (rx - ax) * .3, ay + sh], t3 = [ax + w * .02, ay + sh * .6]; out += '<path d="M' + ax.toFixed(0) + ' ' + ay.toFixed(0) + 'L' + t1[0].toFixed(0) + ' ' + t1[1].toFixed(0) + 'L' + t3[0].toFixed(0) + ' ' + t3[1].toFixed(0) + 'L' + t2[0].toFixed(0) + ' ' + t2[1].toFixed(0) + 'Z" fill="' + snow + '" opacity=".92"/>'; }
    });
    out += '<rect x="' + x0 + '" y="' + (base - 2) + '" width="' + (x1 - x0) + '" height="400" fill="' + cols[1] + '"/>';
    return out;
  };
  Pr.cloud = function (cx, cy, s, col, n) {
    var sh = I.mix(col, '#9fb8d8', .3), hl = I.mix(col, '#ffffff', .6);
    var pts = [[-110, 0], [-96, -28], [-60, -48], [-26, -74], [14, -78], [50, -50], [86, -40], [112, -10], [104, 6], [-100, 6]];
    var d1 = 'M' + pts.map(function (p) { return (cx + p[0] * s).toFixed(0) + ' ' + (cy + p[1] * s).toFixed(0); }).join('L') + 'Z';
    var d2 = 'M' + [[-100, 6], [-110, 0], [-60, -10], [20, -8], [112, -10], [104, 6]].map(function (p) { return (cx + p[0] * s).toFixed(0) + ' ' + (cy + p[1] * s).toFixed(0); }).join('L') + 'Z';
    var d3 = 'M' + [[-26, -74], [14, -78], [50, -50], [10, -40], [-30, -46]].map(function (p) { return (cx + p[0] * s).toFixed(0) + ' ' + (cy + p[1] * s).toFixed(0); }).join('L') + 'Z';
    return '<g class="cl c' + n + '"><path d="' + d1 + '" fill="' + col + '"/><path d="' + d2 + '" fill="' + sh + '" opacity=".7"/><path d="' + d3 + '" fill="' + hl + '" opacity=".7"/></g>';
  };

  /* ---------- Wüsten-Bausteine ---------- */
  function leafFace(v, c) { var n = faceN3(v); if (n[2] < 0) n = [-n[0], -n[1], -n[2]]; return { v: v, n: n, c: c }; }
  function faceN3(v) { var n = [0, 0, 0]; for (var i = 0; i < v.length; i++) { var a = v[i], b = v[(i + 1) % v.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); } var l = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l]; }
  Pr.leafFace = leafFace;
  /* Palme: gebogener Stamm, strahlenförmige Wedel */
  Pr.palm = function (S, x, y, s, lean, o) {
    o = o || {}; s = s || 1; lean = lean == null ? .3 : lean; var k = x + y, px = x, py = y, z = 0, i, segs = 5, tr = o.trunk || '#a8764a', lf = o.leaf || '#4aa04a';
    S.add(I.shadowC(x + .2 * s, y, .5 * s, 1.5 * s, .18), k);
    for (i = 0; i < segs; i++) { var w = .15 * s * (1 - i * .08), dx = lean * .1 * s * (1 + i * .25), dy = -lean * .04 * s; S.add(I.taper(px - w / 2, py - w / 2, z, w, w, .28 * s, w * .9, w * .9, i % 2 ? tr : D(tr, .08), dx, dy), k); px += dx; py += dy; z += .28 * s; }
    var fr = [], n = 9, L = .95 * s;
    for (i = 0; i < n; i++) {
      var a = i * 2 * Math.PI / n + .3, ca = Math.cos(a), sa = Math.sin(a), px2 = -sa, py2 = ca, mid = [px + ca * L * .5, py + sa * L * .5, z + .1 * s], wd = .16 * s;
      var tip = [px + ca * L, py + sa * L, z - .32 * s];
      fr.push({ d: ca + sa, f: leafFace([[px, py, z + .02 * s], [mid[0] + px2 * wd, mid[1] + py2 * wd, mid[2]], tip, [mid[0] - px2 * wd, mid[1] - py2 * wd, mid[2]]], i % 2 ? lf : L2(lf)) });
    }
    fr.sort(function (a, b) { return a.d - b.d; });
    fr.forEach(function (q) { S.add({ f: [q.f], k: undefined }, k + .02); });
    if (o.dates !== false) { S.add(I.dome(px + .04 * s, py, z - .1 * s, .09 * s, .09 * s, .1 * s, 5, '#c06a2a', { jit: .1, seed: 2 }, 1), k + .03); S.add(I.dome(px - .05 * s, py + .05 * s, z - .08 * s, .08 * s, .08 * s, .09 * s, 5, '#d9902a', { jit: .1, seed: 4 }, 1), k + .03); }
  };
  function L2(c) { return I.lighten(c, .14); }
  Pr.cactus = function (S, x, y, s, k) {
    s = s || 1; k = k == null ? x + y : k; var g = '#5aa05a';
    S.add(I.shadowC(x + .1, y, .2 * s, .6 * s, .16), k);
    S.add(I.cyl(x, y, 0, .09 * s, .55 * s, 6, g, .075 * s), k); S.add(I.dome(x, y, .55 * s, .075 * s, .075 * s, .07 * s, 6, g, null, 1), k);
    S.add(I.box(x - .2 * s, y - .03 * s, .22 * s, .14 * s, .06 * s, .05 * s, g), k + .01); S.add(I.cyl(x - .17 * s, y, .24 * s, .045 * s, .22 * s, 5, g, .04 * s), k + .01);
    S.add(I.box(x + .06 * s, y + .0, .3 * s, .14 * s, .06 * s, .05 * s, g), k + .02); S.add(I.cyl(x + .17 * s, y + .03 * s, .32 * s, .04 * s, .16 * s, 5, g, .035 * s), k + .02);
  };
  /* Bogen-Fläche (Tür/Fenster mit Rundbogen) an +y bzw. +x Wand */
  function arcPts(x0, w, z0, h, plane, axis, c) {
    var r = w / 2, spring = z0 + h - r, pts = [], i, m = 8; pts.push([x0, z0]); pts.push([x0 + w, z0]); pts.push([x0 + w, spring]);
    for (i = 1; i < m; i++) { var a = i / m * Math.PI; pts.push([x0 + r + Math.cos(a) * r, spring + Math.sin(a) * r]); } pts.push([x0, spring]);
    return pts.map(function (p) { return axis === 'y' ? [p[0], plane, p[1]] : [plane, p[0], p[1]]; });
  }
  Pr.archY = function (x0, w, z0, h, y, c) { return { f: [{ v: arcPts(x0, w, z0, h, y + .005, 'y'), n: [0, 1, 0], c: c }] }; };
  Pr.archX = function (y0, w, z0, h, x, c) { return { f: [{ v: arcPts(y0, w, z0, h, x + .005, 'x'), n: [1, 0, 0], c: c }] }; };
  /* Lehmhaus: Kastenform, Zinnenrand, Balkenköpfe, Rundbogentür */
  Pr.adobe = function (S, o) {
    var x = o.x, y = o.y, w = o.w, d = o.d, h = o.h, wall = o.wall || '#e2b57a', k = o.k, par = o.par == null ? .1 : o.par, i;
    S.add(I.shadow(x, y, w, d, h + .3, .2), k);
    S.add(I.box(x, y, 0, w, d, h, wall, { jit: .015, seed: 3 }), k);
    S.add(I.box(x - .03, y - .03, h, w + .06, .09, par, L(wall, .08)), k); S.add(I.box(x - .03, y + d - .06, h, w + .06, .09, par, L(wall, .08)), k + .01);
    S.add(I.box(x - .03, y - .03, h, .09, d + .06, par, L(wall, .08)), k); S.add(I.box(x + w - .06, y - .03, h, .09, d + .06, par, L(wall, .08)), k + .01);
    S.add(I.flat(I.rect(x + .06, y + .06, w - .12, d - .12), h + .004, D(wall, .05)), k + .005);
    for (i = 0; i < Math.max(2, Math.round(w / .5)); i++) S.add(I.cyl(x + .2 + i * (w - .4) / Math.max(1, Math.round(w / .5) - 1 || 1), y + d + .04, h - .16, .04, .1, 5, '#7a5238'), k + .02);
    var dw = .34, dx = x + (o.doorAt == null ? w * .5 : o.doorAt) - dw / 2;
    S.add(Pr.archY(dx - .04, dw + .08, 0, .66, y + d, D(wall, .3)), k + .03); S.add(Pr.archY(dx, dw, 0, .6, y + d + .004, o.doorC || '#6a4430'), k + .03);
    if (o.win !== false) { var wx = dx + (dx - x > w / 2 ? -.55 : .6); if (wx > x + .1 && wx + .26 < x + w) S.add(Pr.archY(wx, .24, h * .38, .34, y + d, '#3a3040'), k + .03); }
    S.add(Pr.archX(y + d * .35, .3, h * .38, .34, x + w, '#3a3040'), k + .03);
  };
  Pr.column = function (S, x, y, h, c, k, r) { r = r || .1; c = c || '#efd9a8'; S.add(I.cyl(x, y, 0, r * 1.35, .08, 8, D(c, .1), r * 1.3), k); S.add(I.cyl(x, y, .08, r, h - .16, 8, c, r * .92, .2, { jit: .02, seed: 1 }), k); S.add(I.cyl(x, y, h - .08, r * 1.3, .08, 8, L(c, .08), r * 1.35), k); };
  Pr.stall = function (S, x, y, w, d, cols, k, goods) {
    cols = cols || ['#d9503f', '#f6efe0']; var i, n = 6;
    S.add(I.shadow(x, y, w, d, .9, .2), k);
    [[x, y], [x + w - .06, y], [x, y + d - .06], [x + w - .06, y + d - .06]].forEach(function (p, q) { S.add(I.box(p[0], p[1], 0, .06, .06, q < 2 ? .78 : .62, '#8a5e3c'), k + (q > 1 ? .02 : 0)); });
    S.add(I.box(x + .05, y + d * .35, 0, w - .1, d * .5, .3, '#b98a55'), k + .01); S.add(I.box(x + .02, y + d * .3, .3, w - .04, d * .6, .05, '#d9b27a'), k + .01);
    for (i = 0; i < 4; i++) S.add(I.dome(x + .16 + i * (w - .32) / 3, y + d * .6, .35, .1, .1, .09, 5, (goods || ['#e2503a', '#f3c13a', '#7fc15a', '#e2503a'])[i % 4], { jit: .08, seed: i }, 1), k + .02);
    for (i = 0; i < n; i++) { var a = x + w * i / n, b = x + w * (i + 1) / n; S.add({ f: [{ v: [[a, y, .78], [b, y, .78], [b, y + d + .14, .6], [a, y + d + .14, .6]], n: [0, .45, .9], c: i % 2 ? cols[1] : cols[0] }] }, k + .05); }
  };
  Pr.camel = function (S, x, y, k, c) {
    c = c || '#d9a868'; var d = D(c, .15);
    S.add(I.shadow(x, y, .6, .24, .5, .18), k);
    [[0, 0], [.42, 0], [0, .16], [.42, .16]].forEach(function (p, i) { S.add(I.box(x + .04 + p[0], y + .03 + p[1], 0, .06, .06, .32, d), k + (p[1] ? .02 : 0)); });
    S.add(I.box(x, y, .3, .56, .22, .24, c, { jit: .02, seed: 3 }), k + .03); S.add(I.dome(x + .26, y + .11, .52, .13, .1, .14, 6, c, { jit: .03, seed: 2 }, 2), k + .04);
    S.add(I.taper(x + .5, y + .06, .42, .1, .1, .3, .08, .08, c, .02, 0), k + .04); S.add(I.box(x + .56, y + .05, .66, .16, .1, .08, L(c, .05)), k + .05);
    S.add(I.box(x - .03, y + .1, .42, .03, .03, .14, d), k + .02);
  };
  /* Dünen im Hintergrund */
  Pr.dunes = function (x0, x1, base, amp, seed, cols, step) {
    var R = I.rng(seed), pts = [], x, i; step = step || 90; var hh = [];
    for (x = x0, i = 0; x <= x1 + step; x += step, i++) { hh.push(amp * (.35 + .65 * (Math.sin(i * .9 + seed) * .5 + .5) * (.6 + R() * .5))); }
    var d = 'M' + x0 + ' ' + (base + 400); hh.forEach(function (h, i) { d += 'L' + (x0 + i * step) + ' ' + (base - h).toFixed(0); }); d += 'L' + (x1 + step) + ' ' + (base + 400) + 'Z';
    var out = '<path d="' + d + '" fill="' + cols[0] + '"/>';
    for (i = 1; i < hh.length - 1; i++) if (hh[i] > hh[i - 1] && hh[i] >= hh[i + 1]) { var ax = x0 + i * step, ay = base - hh[i]; out += '<path d="M' + ax + ' ' + ay.toFixed(0) + 'L' + (ax + step) + ' ' + (base - hh[i + 1]).toFixed(0) + 'L' + (ax + step * .35) + ' ' + (base + 6) + 'Z" fill="' + cols[1] + '" opacity=".85"/>'; }
    return out;
  };
})(typeof window !== 'undefined' ? window : globalThis);
