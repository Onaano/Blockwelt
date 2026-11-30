# Blockwelt – Gemeinsam wächst unsere Welt!

Ein Smartboard-Werkzeug für Klasse 1–4 (Schwerpunkt 3–4): Das Mikrofon misst die Arbeitslautstärke der Klasse. Passt sie zur Arbeitsform, wächst eine Welt aus **20 Bauteilen** – Dorf, Wüstenstadt, Eiskönigreich oder Vulkanfestung. Wird es anhaltend zu laut, **ruht die Baustelle kurz**. **Gebaute Teile verschwinden nie**, der Fortschritt sammelt sich auf. Keine Punkte, keine Rangliste, keine Warnfarben, keine Töne. Statisch (HTML/CSS/JS), ohne Build, ohne externe Dienste.

## Starten
| Weg | So geht es | Mikrofon |
|---|---|---|
| **Lokal (empfohlen für Schule)** | `start.bat` (Windows) bzw. `./start.sh` (Mac/Linux) ausführen, `http://localhost:8080` öffnen. Braucht Python 3. | ja |
| **Online (Netlify / GitHub Pages)** | Ordner `1_Webapp-veroeffentlichen` hochladen bzw. mit GitHub verbinden (siehe unten). HTTPS ist automatisch dabei. | ja |
| **Doppelklick auf `index.html`** (`file://`) | Oberfläche und **Demo-Modus** funktionieren. Browser erlauben das Mikrofon bei Dateien nicht zuverlässig. | meist nein |
| **`Blockwelt_zum-Ausprobieren.html`** | Alles in einer Datei, gut zum schnellen Vorführen. | wie `file://` |

Das Mikrofon braucht **HTTPS oder `localhost`**. Empfohlener Browser fürs Smartboard: Chrome oder Edge.

## Hosting (Netlify oder GitHub)
**Netlify (am einfachsten):** auf app.netlify.com → *Add new site → Deploy manually* → Ordner `1_Webapp-veroeffentlichen` (oder die ZIP entpackt) in das Feld ziehen. Fertig; die mitgelieferte `netlify.toml` setzt kein Build-Kommando und erlaubt das Mikrofon nur für die eigene Seite.
**Netlify mit GitHub:** Inhalt des Ordners in ein neues Repository legen (`gitignore.txt` → `.gitignore` umbenennen), bei Netlify *Import from Git* wählen, Build-Befehl leer, Publish-Verzeichnis `.`.
**GitHub Pages:** Repository → Settings → Pages → Branch `main`, Ordner `/ (root)`.
Der Ordner enthält nur statische Dateien (keine Datenbank, kein Server-Code).

## Bedienung
Welt wählen → **Start** → Mikrofon im Browser erlauben (oder **Demo**). Steuerleiste: Start/Pause/Weiter, Neustart, Welt wechseln, Startseite, Vollbild (nie automatisch), Einstellungen. Die Leiste **blendet sich nach 6 s Ruhe aus** und erscheint bei Maus, Touch oder Tastatur wieder. Tasten: Leertaste = Start/Pause, F = Vollbild, S = Einstellungen, Esc = schließen. Neustart, Weltwechsel und Startseite **fragen nach**, wenn schon etwas gebaut wurde.

**Arbeitsformen:** Stillarbeit (strengste Grenze), Partnerarbeit (Standard), Gruppenarbeit (großzügigste Grenze).
**Empfindlichkeit:** 9 Stufen. Höher = empfindlicher = es muss leiser sein (je Stufe ca. 1,5 dB).
**Kalibrierung:** 5 Sekunden so arbeiten, wie es für die Aufgabe passt („So klingt unsere passende Arbeitslautstärke.“). Währenddessen wird nicht gebaut; der Baufortschritt bleibt erhalten. Die Grenze liegt dann 5 dB über dem Gemessenen.
**Baugeschwindigkeit** (passende Lautstärke je Bauteil): Schnell 30 s · **Normal 60 s** · Langsam 90 s. Eine ganze Welt dauert also ca. 10 / 20 / 30 Minuten. Ein Wechsel der Geschwindigkeit verändert den bereits erreichten Fortschritt nicht.
**Fortschritt sammelt sich auf:** 40 s passend, dann laut, dann wieder passend → das nächste Teil braucht nur noch 20 s.
**Abschluss:** Nach dem 20. Teil erscheint kurz „Unsere Welt ist entstanden!“, danach bleibt die fertige Welt ohne Neustart-Zwang stehen.

## Demo-Modus
Kein Mikrofon nötig. Regler für die Lautstärke, alle Arbeitsformen, Welten und Geschwindigkeiten nutzbar. **„Alle 20 Stufen zeigen“** spielt einen Zeitraffer durch die ganze Welt, **„Nächstes Element“** baut Schritt für Schritt, **Zeitraffer** beschleunigt etwa 20-fach. Ein gelbes „DEMO“-Schild ist dauerhaft sichtbar. Demo ist auch von der Startseite und bei Mikrofonfehlern erreichbar.

## Wie gemessen wird
Web Audio API (`getUserMedia` + `AnalyserNode`), Effektivwert in dBFS, Entscheidungen auf dem **Median der letzten 3 s** (kurze Spitzen wie Husten oder ein fallender Stift unterbrechen nicht), Hysterese ±1,5 dB, Dauergeräusche heben die Grenze höchstens um 8 dB an. Standardgrenzen: −52 / −44 / −37 dBFS (Still / Partner / Gruppe). **Der Pegel ist relativ und kein geeichter Schalldruckpegel (kein dB(A)).**

## Datenschutz
Der Ton wird nur im Arbeitsspeicher ausgewertet – **nichts wird aufgenommen, gespeichert, abgespielt oder gesendet**. Keine externen Anfragen, Schriften, Tracker, Analytics oder Bibliotheken (in den Tests wurde jede Netzwerkanfrage überwacht). Im Browser (`localStorage`, Schlüssel `bw.settings.v1`) liegen nur Einstellungen und der Kalibrierwert. Der gebaute Stand wird **nicht** gespeichert.

## Technik
- **Grafik:** Isometrische Low-Poly-Szenen, vollständig prozedural als SVG erzeugt: `iso.js` (Projektion 2:1, Körper, Flächenschattierung nach Normalen, warme/kalte Lichtfarben), `props.js` (Häuser, Bäume, Brücken …), `world-*.js` (die vier Welten mit je 20 einzeln einblendbaren Bauteilen). Das Zeichnen der Welt ist reine Geometrie – keine Bilddateien.
- **Animation:** Bauteile wachsen von unten nach oben, kurzes Leuchten und Lichtfunken. Ambient: fließendes Wasser, Windmühle, funkelnde Kristalle, glühende Lava, ziehende Wolken, Schnee, Glut. **Kein Blinken**, keine Töne. `prefers-reduced-motion` schaltet Bewegung ab.
- **Logik:** `engine.js` (reine Rechenlogik, getestet mit `tests/engine.test.js`), `audio.js` (Mikrofon), `app.js` (Oberfläche).
- **Erweiterung:** Eine Welt ist ein `JZ.defWorld({...})`-Block mit 20 Bauteilen in `world-*.js`.

## Dateien
`index.html`, `style.css`, `app.js`, `engine.js`, `audio.js`, `worlds.js`, `iso.js`, `props.js`, `world-gruen.js`, `world-wueste.js`, `world-eis.js`, `world-vulkan.js`, `netlify.toml`, `gitignore.txt`, `start.bat`, `start.sh`.

## Bekannte Einschränkungen
- Es wurde **nicht** mit echter Mikrofon-Hardware, einem Smartboard oder im Klassenzimmer getestet (siehe `Offene-manuelle-Tests.md`). Die Standardschwellen sind Startwerte – bitte einmal kalibrieren.
- Raumhall, Mikrofonposition und Verstärkung beeinflussen den Pegel.
- Vollbild und Bildschirm-Wachhalten hängen vom Browser ab.
- Der Baufortschritt geht beim Verlassen der Seite verloren (bewusst: eine Arbeitsphase = eine Welt).
