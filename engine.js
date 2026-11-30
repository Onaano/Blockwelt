/* Blockwelt – Messlogik (rein rechnerisch, ohne Browser-Abhängigkeit)
 * Der Pegel ist ein relativer Wert (dBFS des Mikrofonsignals), kein kalibrierter Schalldruckpegel in dB(A).
 * Anders als bei Jahreszeiten-Zauber und Tierfreunde wird hier NIE etwas abgebaut: Der Baufortschritt
 * sammelt sich auf (kumulativ), pausiert bei anhaltender Lautstärke und geht nie verloren. */
(function (root) {
  'use strict';
  var JZ = root.JZ = root.JZ || {};

  var MAX_ELEMS = 20, START_ELEMS = 0;
  /* Standard-Obergrenzen je Arbeitsform in dBFS (ohne Kalibrierung) – unverändert aus den bisherigen Anwendungen. */
  var MODES = {
    still:   { label: 'Stillarbeit',   hint: 'Sehr ruhige Arbeitsatmosphäre',            upper: -52 },
    partner: { label: 'Partnerarbeit', hint: 'Leise Gespräche sind in Ordnung',          upper: -44 },
    gruppe:  { label: 'Gruppenarbeit', hint: 'Etwas höhere Gesprächslautstärke erlaubt', upper: -37 }
  };
  /* Tempo: Sekunden passender Arbeitslautstärke je Bauelement (20 Elemente = 10 / 20 / 30 Minuten) */
  var TEMPOS = {
    schnell: { label: 'Schnell', per: 30 },
    normal:  { label: 'Normal',  per: 60 },
    langsam: { label: 'Langsam', per: 90 }
  };
  var TOL_DB = 5;          // Toleranz über dem kalibrierten Pegel (Obergrenze = gemessen + 5 dB)
  var LOUD_ON = 1.5, LOUD_OFF = -1.5;   // Hysterese um die Obergrenze (insgesamt 3 dB)
  var CALM_ON = -3, CALM_OFF = -1;      // nur für die Pegelanzeige („ruhig“-Zone)
  var WINDOW_S = 3;        // Medianfenster: kurze Spitzen (Husten, fallender Stift) zählen nicht
  var FLOOR_MAX_LIFT = 8;  // dB: Obergrenze, um die das Grundrauschen die Schwelle höchstens anheben darf
  var DB_MIN = -80, DB_MAX = -20;

  function median(a) { var b = a.slice().sort(function (x, y) { return x - y; }), n = b.length; return n ? (n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2) : DB_MIN; }
  function percentile(a, p) { var b = a.slice().sort(function (x, y) { return x - y; }); if (!b.length) return DB_MIN; return b[Math.min(b.length - 1, Math.floor(p * b.length))]; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function Engine(opts) {
    opts = opts || {};
    this.mode = opts.mode || 'partner';
    this.tempo = opts.tempo || 'normal';
    this.sens = opts.sens == null ? 5 : opts.sens;          // 1 (weniger empfindlich) … 9 (empfindlicher)
    this.calibShift = opts.calibShift == null ? null : opts.calibShift; // dB, null = nicht kalibriert
    this.timeScale = 1;                                      // nur für Demo-Zeitraffer
    this.reset();
  }
  Engine.prototype.reset = function () {
    this.prog = START_ELEMS;   // Baufortschritt in Elementen (Kommazahl, kumulativ)
    this.count = START_ELEMS;  // fertig gebaute Elemente = floor(prog)
    this.level = DB_MIN;       // geglätteter Anzeigepegel
    this.decision = DB_MIN;    // Medianpegel (Entscheidungsgrundlage)
    this.win = [];
    this.clock = 0;
    this.isLoud = false; this.isCalm = false;
    this.zone = 'mid';
    this.floorHist = []; this.floorAcc = 0; this.floorN = 0;
    this.noiseFloor = null;
    this.primed = false;
    this.building = false;
  };
  Engine.prototype.setMode = function (m) { if (MODES[m]) this.mode = m; };
  /* Tempo-Wechsel: der Fortschritt steht in Elementen, nicht in Sekunden – es geht nichts verloren und nichts wird übersprungen. */
  Engine.prototype.setTempo = function (t) { if (TEMPOS[t]) this.tempo = t; };
  Engine.prototype.setSens = function (s) { this.sens = clamp(+s, 1, 9); };
  Engine.prototype.calibrate = function (measuredDb) {
    this.calibShift = (measuredDb + TOL_DB) - MODES[this.mode].upper;
    return this.calibShift;
  };
  Engine.prototype.clearCalibration = function () { this.calibShift = null; };
  Engine.prototype.upperFor = function (mode) {
    var u = MODES[mode].upper + (this.calibShift || 0) - (this.sens - 5) * 1.5;
    if (this.noiseFloor !== null) u = Math.max(u, Math.min(this.noiseFloor + 6, u + FLOOR_MAX_LIFT));
    return u;
  };
  Engine.prototype.upper = function () { return this.upperFor(this.mode); };
  Engine.prototype.done = function () { return this.count >= MAX_ELEMS; };
  /* Sekunden passender Arbeitslautstärke bis zum nächsten Element */
  Engine.prototype.secondsToNext = function () { return (1 - (this.prog - Math.floor(this.prog))) * TEMPOS[this.tempo].per; };

  /* dt in Sekunden, db = Rohpegel. Gibt Ereignisse ['grow'] zurück (nie 'shrink'). */
  Engine.prototype.update = function (dt, db) {
    var ev = [];
    if (!(dt > 0)) return ev;
    db = clamp(isFinite(db) ? db : DB_MIN, DB_MIN, 0);
    this.clock += dt;
    if (!this.primed) { this.level = db; this.primed = true; }
    var tau = db > this.level ? 0.15 : 0.7, a = 1 - Math.exp(-dt / tau);
    this.level += (db - this.level) * a;
    this.win.push({ t: this.clock, db: db });
    while (this.win.length && this.win[0].t < this.clock - WINDOW_S) this.win.shift();
    this.decision = median(this.win.map(function (s) { return s.db; }));
    this.floorAcc += db * dt; this.floorN += dt;
    if (this.floorN >= 1) {
      this.floorHist.push(this.floorAcc / this.floorN); this.floorAcc = 0; this.floorN = 0;
      if (this.floorHist.length > 120) this.floorHist.shift();
      this.noiseFloor = this.floorHist.length >= 20 ? percentile(this.floorHist, 0.1) : null;
    }
    var U = this.upper(), d = this.decision - U;
    if (this.isLoud) { if (d < LOUD_OFF) this.isLoud = false; } else if (d > LOUD_ON) this.isLoud = true;
    if (this.isCalm) { if (d > CALM_OFF) this.isCalm = false; } else if (d < CALM_ON) this.isCalm = true;
    if (this.isLoud) this.isCalm = false;
    this.zone = this.isLoud ? 'loud' : (this.isCalm ? 'calm' : 'mid');
    /* Bauen, solange die Lautstärke nicht (anhaltend) über der Obergrenze liegt. Zu laut = Pause, kein Verlust. */
    this.building = !this.isLoud && this.count < MAX_ELEMS;
    if (this.building) {
      this.prog = Math.min(MAX_ELEMS, this.prog + dt * this.timeScale / TEMPOS[this.tempo].per);
      var n = Math.floor(this.prog + 1e-9);
      while (this.count < n) { this.count++; ev.push('grow'); }
    }
    return ev;
  };
  /* Manuell ein Element weiter (nur Demo) */
  Engine.prototype.stepDemo = function () {
    if (this.count >= MAX_ELEMS) return [];
    this.count++; this.prog = this.count; return ['grow'];
  };
  Engine.norm = function (db) { return clamp((db - DB_MIN) / (DB_MAX - DB_MIN), 0, 1); };
  Engine.MODES = MODES; Engine.TEMPOS = TEMPOS; Engine.MAX = MAX_ELEMS; Engine.START = START_ELEMS;
  Engine.DB_MIN = DB_MIN; Engine.DB_MAX = DB_MAX; Engine.WINDOW_S = WINDOW_S; Engine.TOL_DB = TOL_DB;
  Engine.median = median; Engine.percentile = percentile;
  JZ.Engine = Engine;
})(typeof window !== 'undefined' ? window : globalThis);
