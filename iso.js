/* Blockwelt – Isometrisches Low-Poly-Grafiksystem (komplett selbst erzeugt, keine externen Grafiken).
 * Koordinaten: x läuft nach rechts unten, y nach links unten, z nach oben (in Kachel-Einheiten).
 * Jede Fläche wird aus ihrer Ausrichtung zum Licht berechnet – das ergibt den Low-Poly-Look mit Licht und Schatten. */
(function (root) {
  'use strict';
  var JZ = root.JZ = root.JZ || {};
  var TW = 100, TH = 50, ZU = 56, OX = 800, OY = 165;
  var Iso = JZ.Iso = { TW: TW, TH: TH, ZU: ZU, OX: OX, OY: OY };

  function P(x, y, z) { return [OX + (x - y) * TW / 2, OY + (x + y) * TH / 2 - (z || 0) * ZU]; }
  Iso.P = P;
  function r1(v) { return Math.round(v * 10) / 10; }

  /* ---------- Zufall ---------- */
  Iso.rng = function (seed) { var s = (seed >>> 0) || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };

  /* ---------- Farben ---------- */
  var cc = {};
  function rgb(c) { var v = cc[c]; if (v) return v; var h = c.replace('#', ''); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; v = cc[c] = [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; return v; }
  function hx(a) { function t(v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); } return '#' + t(a[0]) + t(a[1]) + t(a[2]); }
  function mix(a, b, t) { var A = rgb(a), B = rgb(b); return hx([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]); }
  Iso.mix = mix; Iso.rgb = rgb;
  Iso.lighten = function (c, t) { return mix(c, '#ffffff', t); };
  Iso.darken = function (c, t) { return mix(c, '#000000', t); };

  /* Licht (pro Welt einstellbar) */
  var LT = { L: [-0.42, 0.56, 0.78], amb: 0.45, lo: 0.30, hi: 0.80, cool: '#33407a', coolAmt: 0.36, warm: '#fff0cf', warmAmt: 0.55 };
  (function () { var l = LT.L, n = Math.sqrt(l[0] * l[0] + l[1] * l[1] + l[2] * l[2]); LT.L = [l[0] / n, l[1] / n, l[2] / n]; })();
  var LT0 = JSON.parse(JSON.stringify(LT));
  Iso.resetLight = function () { Iso.setLight(LT0); };
  Iso.setLight = function (o) { for (var k in o) LT[k] = o[k]; var l = LT.L, n = Math.sqrt(l[0] * l[0] + l[1] * l[1] + l[2] * l[2]); LT.L = [l[0] / n, l[1] / n, l[2] / n]; };
  Iso.getLight = function () { return JSON.parse(JSON.stringify(LT)); };
  var shadeCache = {};
  function shade(base, n) {
    var d = n[0] * LT.L[0] + n[1] * LT.L[1] + n[2] * LT.L[2], k = LT.amb + (1 - LT.amb) * Math.max(0, d), f = LT.lo + LT.hi * k;
    var key = base + (f * 50 | 0) + LT.cool + LT.warm; var v = shadeCache[key]; if (v) return v;
    var A = rgb(base), c;
    if (f >= 1) c = mix(base, LT.warm, Math.min(.6, (f - 1) * LT.warmAmt * 3));
    else { c = hx([A[0] * f, A[1] * f, A[2] * f]); c = mix(c, LT.cool, (1 - f) * LT.coolAmt); }
    return shadeCache[key] = c;
  }
  Iso.shade = shade;

  /* ---------- Körper aus Flächen ---------- */
  var VIEW = [1, 1, 0.893];
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function faceN(v) { var n = [0, 0, 0]; for (var i = 0; i < v.length; i++) { var a = v[i], b = v[(i + 1) % v.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); } return norm(n); }
  /* faces: Liste von Eckpunkt-Listen. opts.jit = Helligkeitsstreuung je Fläche, opts.seed */
  function solid(faces, c, o) {
    o = o || {}; var cen = [0, 0, 0], cnt = 0, i, j;
    faces.forEach(function (f) { f.forEach(function (p) { cen[0] += p[0]; cen[1] += p[1]; cen[2] += p[2]; cnt++; }); });
    cen = [cen[0] / cnt, cen[1] / cnt, cen[2] / cnt];
    var R = o.jit ? Iso.rng(o.seed || 7) : null, out = [];
    faces.forEach(function (f, fi) {
      var n = faceN(f), fc = [0, 0, 0]; f.forEach(function (p) { fc[0] += p[0]; fc[1] += p[1]; fc[2] += p[2]; }); fc = [fc[0] / f.length, fc[1] / f.length, fc[2] / f.length];
      var out_ = sub(fc, cen); if (n[0] * out_[0] + n[1] * out_[1] + n[2] * out_[2] < 0) n = [-n[0], -n[1], -n[2]];
      var vis = n[0] * VIEW[0] + n[1] * VIEW[1] + n[2] * VIEW[2];
      if (vis <= 0.03) return;
      var col = (o.fc && o.fc[fi]) || c;
      if (R) { var r = (R() - .5) * 2 * o.jit; col = r > 0 ? mix(col, '#ffffff', r) : mix(col, '#000000', -r); }
      out.push({ v: f, n: n, c: col });
    });
    return { f: out, k: o.k };
  }
  Iso.solid = solid;
  function face(v, c, n) { return { f: [{ v: v, n: n || faceN(v), c: c }], k: undefined }; }
  Iso.face = face;

  Iso.box = function (x, y, z, w, d, h, c, o) {
    var a = [x, y, z], A = [x + w, y, z], B = [x + w, y + d, z], D = [x, y + d, z], t = z + h;
    var T = [[x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t]];
    return solid([[T[0], T[1], T[2], T[3]], [A, B, T[2], T[1]], [D, B, T[2], T[3]], [a, A, T[1], T[0]], [a, D, T[3], T[0]]], c, o);
  };
  /* Kegel-/Pyramidenstumpf mit rechteckigem Grundriss; top: Breite/Tiefe oben, ox/oy: Versatz der Mitte */
  Iso.taper = function (x, y, z, w, d, h, tw, td, c, ox, oy, o) {
    ox = ox || 0; oy = oy || 0; var cx = x + w / 2 + ox, cy = y + d / 2 + oy, t = z + h;
    var b = [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]];
    var u = [[cx - tw / 2, cy - td / 2, t], [cx + tw / 2, cy - td / 2, t], [cx + tw / 2, cy + td / 2, t], [cx - tw / 2, cy + td / 2, t]];
    var fs = [[u[0], u[1], u[2], u[3]]]; for (var i = 0; i < 4; i++) { var j = (i + 1) % 4; fs.push([b[i], b[j], u[j], u[i]]); }
    return solid(fs, c, o);
  };
  Iso.pyr = function (x, y, z, w, d, h, c, o) { return Iso.taper(x, y, z, w, d, h, 0.001, 0.001, c, 0, 0, o); };
  /* Satteldach: Basis (x,y,w,d) auf Höhe z, First-Höhe h; axis 'y' = First läuft in y-Richtung; over = Dachüberstand */
  Iso.gable = function (x, y, z, w, d, h, c, axis, over, o) {
    over = over || 0; var X0 = x - over, X1 = x + w + over, Y0 = y - over, Y1 = y + d + over, t = z + h, fs;
    if (axis === 'x') { var my = (Y0 + Y1) / 2; fs = [[[X0, Y0, z], [X1, Y0, z], [X1, my, t], [X0, my, t]], [[X0, Y1, z], [X1, Y1, z], [X1, my, t], [X0, my, t]], [[X0, Y0, z], [X0, Y1, z], [X0, my, t]], [[X1, Y0, z], [X1, Y1, z], [X1, my, t]]]; }
    else { var mx = (X0 + X1) / 2; fs = [[[X0, Y0, z], [X0, Y1, z], [mx, Y1, t], [mx, Y0, t]], [[X1, Y0, z], [X1, Y1, z], [mx, Y1, t], [mx, Y0, t]], [[X0, Y0, z], [X1, Y0, z], [mx, Y0, t]], [[X0, Y1, z], [X1, Y1, z], [mx, Y1, t]]]; }
    return solid(fs, c, o);
  };
  /* Walmdach */
  Iso.hip = function (x, y, z, w, d, h, c, over, o) {
    over = over || 0; var X0 = x - over, Y0 = y - over, W = w + 2 * over, D = d + 2 * over;
    if (W >= D) return Iso.taper(X0, Y0, z, W, D, h, Math.max(.001, W - D * 0.9), 0.001, c, 0, 0, o);
    return Iso.taper(X0, Y0, z, W, D, h, 0.001, Math.max(.001, D - W * 0.9), c, 0, 0, o);
  };
  /* Vieleck-Säule/-Kegelstumpf: n Seiten, Radius r unten, r2 oben, rot = Drehwinkel */
  Iso.cyl = function (cx, cy, z, r, h, n, c, r2, rot, o) {
    r2 = r2 == null ? r : r2; rot = rot || 0; var t = z + h, b = [], u = [], i, fs = [];
    for (i = 0; i < n; i++) { var a = rot + i * 2 * Math.PI / n; b.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]); u.push([cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, t]); }
    if (r2 > 0.002) fs.push(u.slice());
    for (i = 0; i < n; i++) { var j = (i + 1) % n; fs.push(r2 > 0.002 ? [b[i], b[j], u[j], u[i]] : [b[i], b[j], [cx, cy, t]]); }
    return solid(fs, c, o);
  };
  Iso.cone = function (cx, cy, z, r, h, n, c, o, rot) { return Iso.cyl(cx, cy, z, r, h, n, c, 0.0001, rot, o); };
  /* ellipsoider Hügel/Stein/Kuppel (Low-Poly): Ringe ringe von unten nach oben */
  Iso.dome = function (cx, cy, z, rx, ry, h, n, c, o, rings) {
    rings = rings || 3; var rows = [], i, k, fs = [];
    for (k = 0; k <= rings; k++) { var ph = k / rings * Math.PI / 2, rr = Math.cos(ph), zz = Math.sin(ph) * h; var row = []; for (i = 0; i < n; i++) { var a = (o && o.rot || 0) + i * 2 * Math.PI / n; row.push([cx + Math.cos(a) * rx * rr, cy + Math.sin(a) * ry * rr, z + zz]); } rows.push(row); }
    for (k = 0; k < rings; k++) for (i = 0; i < n; i++) { var j = (i + 1) % n; if (k === rings - 1) fs.push([rows[k][i], rows[k][j], rows[k + 1][i]]); else fs.push([rows[k][i], rows[k][j], rows[k + 1][j], rows[k + 1][i]]); }
    return solid(fs, c, o);
  };
  /* Kristall: sechseckiger Schaft mit Spitze */
  Iso.crystal = function (cx, cy, z, r, h, c, o, tip) {
    tip = tip == null ? 0.35 : tip; var n = 6, i, b = [], m = [], fs = [], hs = h * (1 - tip);
    for (i = 0; i < n; i++) { var a = i * Math.PI / 3 + .3; b.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]); m.push([cx + Math.cos(a) * r * .86, cy + Math.sin(a) * r * .86, z + hs]); }
    for (i = 0; i < n; i++) { var j = (i + 1) % n; fs.push([b[i], b[j], m[j], m[i]]); fs.push([m[i], m[j], [cx + (o && o.lean || 0), cy, z + h]]); }
    return solid(fs, c, o);
  };

  /* ---------- Flächen auf dem Boden und an Wänden ---------- */
  Iso.flat = function (pts, z, c, op) { var v = pts.map(function (p) { return [p[0], p[1], z]; }); var s = { f: [{ v: v, n: [0, 0, 1], c: c, op: op }], k: undefined }; return s; };
  /* Fläche an der +y-Wand (Blick von links unten): x0..x1 bei Ebene y, Höhe z0..z1 */
  Iso.wallY = function (x0, x1, z0, z1, y, c) { return { f: [{ v: [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], n: [0, 1, 0], c: c }], k: undefined }; };
  Iso.wallX = function (y0, y1, z0, z1, x, c) { return { f: [{ v: [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]], n: [1, 0, 0], c: c }], k: undefined }; };
  /* Fenster / Tür mit Rahmen */
  Iso.winY = function (x, z, w, h, y, glass, frame) { var e = Math.min(w, h) * .14; return [Iso.wallY(x, x + w, z, z + h, y + .004, frame || '#f6efe0'), Iso.wallY(x + e, x + w - e, z + e, z + h - e, y + .008, glass || '#8fc8e8')]; };
  Iso.winX = function (y, z, w, h, x, glass, frame) { var e = Math.min(w, h) * .14; return [Iso.wallX(y, y + w, z, z + h, x + .004, frame || '#f6efe0'), Iso.wallX(y + e, y + w - e, z + e, z + h - e, x + .008, glass || '#8fc8e8')]; };
  Iso.doorY = function (x, z, w, h, y, c) { return [Iso.wallY(x, x + w, z, z + h, y + .004, Iso.darken(c, .25)), Iso.wallY(x + w * .1, x + w * .9, z, z + h * .93, y + .008, c)]; };
  Iso.doorX = function (y, z, w, h, x, c) { return [Iso.wallX(y, y + w, z, z + h, x + .004, Iso.darken(c, .25)), Iso.wallX(y + w * .1, y + w * .9, z, z + h * .93, x + .008, c)]; };

  /* ---------- Szene eines Bauelements ---------- */
  function hull(pts) {
    pts = pts.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    function cr(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    var lo = [], up = [], i;
    for (i = 0; i < pts.length; i++) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], pts[i]) <= 0) lo.pop(); lo.push(pts[i]); }
    for (i = pts.length - 1; i >= 0; i--) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], pts[i]) <= 0) up.pop(); up.push(pts[i]); }
    up.pop(); lo.pop(); return lo.concat(up);
  }
  Iso.hull = hull;
  function Scene() { this.items = []; this.last = 0; }
  Scene.prototype.add = function (s, k) {
    var self = this;
    (Array.isArray(s) ? s : [s]).forEach(function (q) { if (Array.isArray(q)) { self.add(q, k); return; } if (k != null) self.last = k; else if (q.k != null) self.last = q.k; self.items.push({ s: q, k: self.last, i: self.items.length }); });
    return this;
  };
  Scene.prototype.svg = function () {
    var a = this.items.slice().sort(function (p, q) { return (p.k - q.k) || (p.i - q.i); });
    var out = [];
    a.forEach(function (it) { it.s.f.forEach(function (f) { out.push(path(f)); }); });
    return out.join('');
  };
  function path(f) {
    var d = '', i, col = f.nc ? f.c : shade(f.c, f.n);
    for (i = 0; i < f.v.length; i++) { var p = P(f.v[i][0], f.v[i][1], f.v[i][2]); d += (i ? 'L' : 'M') + r1(p[0]) + ' ' + r1(p[1]); }
    return '<path d="' + d + 'Z" fill="' + col + '" stroke="' + col + '"' + (f.op != null ? ' fill-opacity="' + f.op + '" stroke-opacity="' + f.op + '"' : '') + '/>';
  }
  Iso.scene = function () { return new Scene(); };
  Iso.draw = function (list) { var s = new Scene(); s.add(list); return s.svg(); };
  /* Fläche mit fester Farbe (ohne Lichtberechnung) */
  Iso.flatRaw = function (pts, z, c, op, cls) { var v = pts.map(function (p) { return [p[0], p[1], z]; }); return { f: [{ v: v, n: [0, 0, 1], c: c, nc: true, op: op }], k: undefined }; };
  /* Schatten: Grundriss + in Lichtrichtung verschoben */
  Iso.shadow = function (x, y, w, d, h, a) {
    var sx = h * .55, sy = -h * .28, pts = [[x, y], [x + w, y], [x + w, y + d], [x, y + d], [x + sx, y + sy], [x + w + sx, y + sy], [x + w + sx, y + d + sy], [x + sx, y + d + sy]];
    return Iso.flatRaw(hull(pts), 0.004, '#1b1630', a == null ? .2 : a);
  };
  Iso.shadowC = function (cx, cy, r, h, a) { return Iso.shadow(cx - r, cy - r, 2 * r, 2 * r, h, a); };

  /* ---------- Linien/Bänder ---------- */
  Iso.smooth = function (pts, seg) {
    seg = seg || 6; if (pts.length < 3) return pts.slice(); var out = [], i, t;
    for (i = 0; i < pts.length - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (t = 0; t < seg; t++) { var u = t / seg, u2 = u * u, u3 = u2 * u; out.push([0, 1].map(function (k) { return 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3); })); }
    }
    out.push(pts[pts.length - 1]); return out;
  };
  /* Band entlang einer Linie; w: Breite (Zahl oder Funktion(t)) */
  Iso.strip = function (line, w) {
    var L = [], R = [], n = line.length, i;
    for (i = 0; i < n; i++) {
      var a = line[Math.max(0, i - 1)], b = line[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / l, ny = dx / l, ww = (typeof w === 'function' ? w(i / (n - 1)) : w) / 2;
      L.push([line[i][0] + nx * ww, line[i][1] + ny * ww]); R.push([line[i][0] - nx * ww, line[i][1] - ny * ww]);
    }
    return L.concat(R.reverse());
  };
  Iso.blob = function (cx, cy, rx, ry, n, seed, jit) {
    var R = Iso.rng(seed || 3), pts = [], i; jit = jit == null ? .18 : jit;
    for (i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, k = 1 + (R() - .5) * 2 * jit; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
    return pts;
  };
  Iso.rect = function (x, y, w, d) { return [[x, y], [x + w, y], [x + w, y + d], [x, y + d]]; };
  /* Fläche aus Dreiecken füllen (z. B. facettierter Boden einer Fläche) */
  Iso.tris = function (pts, z, base, seed, jit) {
    var R = Iso.rng(seed || 5), cx = 0, cy = 0, out = []; pts.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= pts.length; cy /= pts.length;
    for (var i = 0; i < pts.length; i++) { var j = (i + 1) % pts.length, r = (R() - .5) * 2 * (jit || .08); var c = r > 0 ? mix(base, '#ffffff', r) : mix(base, '#000000', -r); out.push({ f: [{ v: [[pts[i][0], pts[i][1], z], [pts[j][0], pts[j][1], z], [cx, cy, z]], n: [0, 0, 1], c: c }], k: undefined }); }
    return out;
  };

  /* ---------- Gelände (facettierter Boden, Rand-Hügel) ---------- */
  Iso.terrain = function (o) {
    var N = o.n || 12, pal = o.pal, R = Iso.rng(o.seed || 11), hf = o.h || function () { return 0; }, step = o.step || 1, vs = [], i, j, cells = [];
    var m = Math.round(N / step);
    for (i = 0; i <= m; i++) { vs[i] = []; for (j = 0; j <= m; j++) vs[i][j] = hf(i * step, j * step); }
    function colAt(x, y, jt) { var t = (Math.sin(x * .9 + y * .6) * .5 + Math.sin(x * .35 - y * 1.1) * .5) * .5 + .5; t = Math.max(0, Math.min(1, t + (R() - .5) * jt)); var c = t < .5 ? mix(pal[0], pal[1], t * 2) : mix(pal[1], pal[2], (t - .5) * 2); return c; }
    for (i = 0; i < m; i++) for (j = 0; j < m; j++) {
      var x0 = i * step, y0 = j * step, x1 = x0 + step, y1 = y0 + step;
      var a = [x0, y0, vs[i][j]], b = [x1, y0, vs[i + 1][j]], c = [x1, y1, vs[i + 1][j + 1]], d = [x0, y1, vs[i][j + 1]], flip = ((i + j) % 2) === 0, T1, T2;
      if (flip) { T1 = [a, b, c]; T2 = [a, c, d]; } else { T1 = [a, b, d]; T2 = [b, c, d]; }
      [T1, T2].forEach(function (T) { var cx = (T[0][0] + T[1][0] + T[2][0]) / 3, cy = (T[0][1] + T[1][1] + T[2][1]) / 3; var n = faceN(T); if (n[2] < 0) n = [-n[0], -n[1], -n[2]]; cells.push({ k: cx + cy, f: { v: T, n: n, c: (o.colAt ? o.colAt(cx, cy, R) : null) || colAt(cx, cy, o.jit == null ? .35 : o.jit) } }); });
    }
    cells.sort(function (p, q) { return p.k - q.k; });
    return { f: cells.map(function (c) { return c.f; }), k: undefined };
  };
  /* Seitenwände der Insel (Schichten) und Bodenschatten */
  Iso.slab = function (o) {
    var N = o.n || 12, T = o.t || 1, bands = o.bands, R = Iso.rng(o.seed || 21), out = [], i, k;
    function wallFaces(side) {
      var segs = side === 'y' ? N : N, fs = [];
      for (i = 0; i < segs; i++) {
        var z0 = 0, edge = [];
        for (k = 0; k < bands.length; k++) {
          var zt = -bands[k][0] * T + (R() - .5) * .08, zb = (k + 1 < bands.length ? -bands[k + 1][0] * T + (R() - .5) * .1 : -T);
          var c = bands[k][1]; var r = (R() - .5) * .14; c = r > 0 ? mix(c, '#ffffff', r) : mix(c, '#000000', -r);
          var v = side === 'y' ? [[i, N, zt], [i + 1, N, zt], [i + 1, N, zb], [i, N, zb]] : [[N, i, zt], [N, i + 1, zt], [N, i + 1, zb], [N, i, zb]];
          fs.push({ v: v, n: side === 'y' ? [0, 1, 0] : [1, 0, 0], c: c });
        }
      }
      return fs;
    }
    return { f: wallFaces('y').concat(wallFaces('x')), k: undefined };
  };

  /* Zusammenbau eines SVG-Strings aus Szenen, Hilfsfunktionen für Elemente */
  Iso.pt = function (x, y, z) { var p = P(x, y, z); return [r1(p[0]), r1(p[1])]; };
  Iso.hash = function (s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
})(typeof window !== 'undefined' ? window : globalThis);
