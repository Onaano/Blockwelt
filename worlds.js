/* Blockwelt – Weltverwaltung: Aufbau der SVG-Szene, einzelne Bauelemente einblendbar. */
(function (root) {
  'use strict';
  var JZ = root.JZ = root.JZ || {};
  JZ.worlds = {}; JZ.KEYS = ['gruen', 'wueste', 'eis', 'vulkan'];
  JZ.defWorld = function (d) { JZ.worlds[d.key] = d; };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

  /* Szenenkörper einmal bauen (mit Platzhalter § für die Kennung) */
  function body(d) {
    if (d._b) return d._b;
    var I = JZ.Iso; I.resetLight(); if (d.light) I.setLight(d.light);
    var b = d.build(I), els = b.els.map(function (e, i) { return { i: i, e: e }; });
    els.sort(function (a, c) { var fa = a.e.flat ? 0 : 1, fc = c.e.flat ? 0 : 1; return (fa - fc) || ((a.e.k || 0) - (c.e.k || 0)) || (a.i - c.i); });
    var sky = d.sky;
    var s = '<defs><linearGradient id="§sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky[0] + '"/><stop offset=".55" stop-color="' + sky[1] + '"/><stop offset="1" stop-color="' + sky[2] + '"/></linearGradient>' + (b.defs || '') + '</defs>' +
      '<rect x="-2400" y="-1200" width="6400" height="3300" fill="url(#§sk)"/>' +
      '<g class="bg">' + (b.back || '') + '</g>' +
      '<g class="isl">' + b.ground + '</g>' +
      '<g class="els">' + els.map(function (o) { return '<g class="el' + (o.e.flat ? ' flat' : '') + '" data-i="' + o.i + '">' + o.e.svg + '</g>'; }).join('') + '</g>' +
      '<g class="amb">' + (b.amb || '') + '</g>' +
      '<g class="fg">' + (b.front || '') + '</g>';
    return d._b = s;
  }
  JZ.renderWorld = function (key, prefix, o) {
    o = o || {}; var d = JZ.worlds[key], b = body(d).replace(/§/g, prefix);
    var svg = '<svg class="world" data-key="' + key + '" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(d.name + ' – ' + d.short) + '">' + b + '</svg>';
    return { svg: svg, def: d };
  };
  JZ.worldNames = function (key) { return JZ.worlds[key].elements; };

  /* Ansicht: schaltet Bauelemente ein; neue erscheinen mit kurzer Bauanimation */
  function WorldView(svg) { this.svg = svg; this.els = {}; var self = this; svg.querySelectorAll('.el').forEach(function (g) { self.els[g.getAttribute('data-i')] = g; }); this.n = 0; this.timers = []; }
  WorldView.prototype.visible = function () { return this.svg.querySelectorAll('.el.on').length; };
  WorldView.prototype.set = function (n, instant) {
    var self = this, N = Object.keys(this.els).length;
    for (var i = 0; i < N; i++) {
      var g = this.els[i];
      if (i < n) {
        if (!g.classList.contains('on')) {
          g.classList.add('on');
          if (instant) g.classList.add('still'); else { g.classList.remove('still'); this.fresh(g, i); }
        } else if (instant) g.classList.add('still');
      } else { g.classList.remove('on', 'fresh', 'still'); }
    }
    this.n = n;
    this.svg.setAttribute('data-n', n); this.svg.classList.toggle('complete', n >= N);
  };
  /* Lichtpartikel und kurzes Aufleuchten */
  WorldView.prototype.fresh = function (g, i) {
    var self = this; g.classList.add('fresh');
    var host = this.svg.querySelector('.fx'); if (!host) { host = document.createElementNS('http://www.w3.org/2000/svg', 'g'); host.setAttribute('class', 'fx'); this.svg.appendChild(host); }
    var bb; try { bb = g.getBBox(); } catch (e) { bb = null; }
    var t = setTimeout(function () { g.classList.remove('fresh'); }, 2800); this.timers.push(t);
    if (!bb || !bb.width) return;
    var cx = bb.x + bb.width / 2, by = bb.y + bb.height, top = bb.y, grp = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    var h = '<ellipse class="halo" cx="' + cx + '" cy="' + (by - 8) + '" rx="' + Math.max(40, bb.width * .42) + '" ry="' + Math.max(16, bb.width * .18) + '"/>';
    for (var k = 0; k < 7; k++) {
      var px = cx + (((k * 53 + i * 17) % 100) / 100 - .5) * bb.width * .9, py = by - ((k * 37 + i * 11) % 100) / 100 * Math.max(40, bb.height * .85);
      h += '<path class="spk" d="M0 -9L2.4 -2.4L9 0L2.4 2.4L0 9L-2.4 2.4L-9 0L-2.4 -2.4Z" transform="translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ')" style="--d:' + (0.7 + k * .17).toFixed(2) + 's"/>';
    }
    grp.innerHTML = h; host.appendChild(grp);
    var t2 = setTimeout(function () { if (grp.parentNode) grp.parentNode.removeChild(grp); }, 3600); this.timers.push(t2);
  };
  WorldView.prototype.destroy = function () { this.timers.forEach(clearTimeout); this.timers = []; };
  JZ.WorldView = WorldView;
})(typeof window !== 'undefined' ? window : globalThis);
