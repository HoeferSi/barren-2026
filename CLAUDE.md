# Barren & Ringe – Choreo-Seite

Statische Webseite (reines HTML/CSS/JS, kein Build, keine Module), die 5 Turnern eine
Choreo an 2 Barren + Ringen beibringt. Ziel: GitHub Pages. Lokal per Doppelklick auf
`index.html` lauffähig (deshalb klassische `<script>`-Tags mit Globals, keine ES-Module).

**Lies zuerst `NOTIZEN.md`** – dort stehen Choreo-Constraints (C1–C11), offene Punkte und
unbestätigte Annahmen. Beide Dateien sind per `_config.yml` von GitHub Pages ausgeschlossen.

## Zusammenarbeit mit Simon (User)

- Simon turnt selbst (an den Ringen), spricht Deutsch, diktiert per Spracheingabe
  (Begriffe werden verfälscht: „Garage-Sitz“ = Grätschsitz, „L-Sit“ = Winkelstütz, „Forschung“ = Vorschwung).
- Er will korrekte deutsche Turnbegriffe; wenn er einen Namen nicht kennt, den richtigen vorschlagen.
- Er beschreibt die Choreo Schritt für Schritt (Phase für Phase) und korrigiert danach.
- Er denkt in **Constraints wie bei CAD**: Positionen/Abläufe relativ zueinander. Neue
  Constraints in `NOTIZEN.md` eintragen und wenn möglich relativ im Code umsetzen
  (Vorbild: `queue`/`slot`), damit spätere Umbesetzungen/Richtungswechsel konsistent bleiben.
- Bei Widersprüchen: logisch auflösen, Fixpunkte respektieren (z. B. Julian immer zuletzt), Annahme nennen.
- Arbeitsmodus: **Freeze-Frames** („Bilder“). Animation (Abspiel-Modus) erst ganz am Ende.
- Ungenutzte Posen/Moves erst ganz am Ende löschen (Posen-Tab zeigt „verwendet / nicht verwendet“).
- Nach jedem Schritt committen (Branch `main`), Commit-Messages auf Deutsch.

## Dateien

| Datei | Inhalt |
|---|---|
| `js/choreo.js` | Rahmen der Choreo: Feld-Doku, Geräte, Personen, `QUEUE`, `B2m` (Spiegelung Barren 2), Konzept-Regel-Kommentare |
| `js/phasen/NN-name.js` | **Eine Datei pro Phase** (`CHOREO.phases.push({...})`), Bilder → Eintrag pro Person. Neue Phase = neue Datei + `<script>`-Tag in `index.html` (Reihenfolge der Tags = Reihenfolge der Phasen) |
| `js/poses.js` | `POSES` (Gelenkwinkel, Name, Gruppe `app`, Anker) und `MOVES` (Keyframes, nur für späteren Abspiel-Modus) |
| `js/figure.js` | Kinematik (`skeleton`, `placeHip`, `placeEntry`), SVG-Zeichnen, Szene (`sceneSVG`), Stirnansicht (`FRONT_APPS`, `sceneFrontSVG`) |
| `js/app.js` | UI: Bilder auflösen (Vererbung, Schlange), Storyboard, Bühne, Stirnansicht, Fokus, Posen-Katalog |
| `css/style.css` | Styles, Hell/Dunkel, Handy-Ansicht (`@media (max-width: 700px), (max-height: 500px)`) |
| `tools/handy-test.py` | Bedienungstest Handy (Firefox per Marionette), nicht auf GitHub Pages |
| `NOTIZEN.md` | Constraints, TODOs, Annahmen (intern) |

## Datenmodell (Kurzfassung)

- **Winkel** absolut in Grad, Blick nach rechts: 0 = oben, 90 = vorne, 180 = unten, 270 = hinten.
  `dir: -1` spiegelt. Lineare Interpolation ohne 360°-Umbruch (für spätere Animation relevant).
- **Anker** einer Pose: `feet` (Boden), `hands` (Holm/Ring), `lie` (Hüfte liegt auf Gerät bzw. Boden, +0,1 m),
  `hip` (Flug, Höhe `y`). `y` wirkt nur bei `hip`.
- **Verkürzung** `fsTorso/fsArm/fsThigh/fsShin` (0..1) für Glieder, die in die Bildtiefe zeigen.
- **Bild-Eintrag**: `{ pose, at: 'B1'|'R'|'B2'|'boden', x, dir, text, label, front, queue, slot }`.
  Fehlende Person/Angaben werden vom Bild davor übernommen (`text`/`label` nicht).
  Neues `at` ohne `x` setzt `x` zurück.
- **`queue: 'leon', slot: n`**: steht am Boden hinter der Hüfte der Bezugsperson (Bildtiefe hinter dem Barren),
  gleiche Blickrichtung; Platz 1 direkt dahinter (`QUEUE.first`, `QUEUE.gap`). Ohne Beschriftung.
- **`front: { pose, at: 'L'|'R'|'boden', x, dir }`**: Stirnansicht von Barren 1 (Blick von hinten,
  in Blickrichtung der Turner; links/rechts aus Turnersicht; `x` relativ zum Holm, Holme bei ±0,23).
  Bleibt bestehen bis `front: null`. Die Ansicht erscheint nur, wenn im Bild jemand `front` hat.
  Querbewegungen: in der Stirnansicht richtig zeichnen, in der Seitenansicht mit Verkürzung andeuten.
- Geräte: B1 x 0,6 (Länge 3,5, Höhe 1,7), Ringe x 5,9 (Höhe 2,5), B2 x 7,7. Bühnenbreite und -höhe werden
  automatisch aus allen Bildern berechnet.
- Gleiche Beschriftungen dicht nebeneinander werden zu „Name (n×)“ zusammengefasst; in der
  Stirnansicht werden Figuren am selben Platz mit Namen zusammengefasst („Simon + Laurenz“).

## Handy-Ansicht

Gleiche Seite, per Media Query (in `app.js` als `MOBILE`): Desktop-Kopf, Werkzeugleiste und Storyboard
sind ausgeblendet, stattdessen feste Leiste `#mbar` (◀, Phase, Bild, ▶, Person, ☰-Menü `#m-panel` mit
Tabs, Schaltern, Vollbild auf Android). Wischen auf den Bühnen = Bild wechseln. Quer: Stirnansicht neben
der Bühne, Fokus zweispaltig, „Mein Ablauf“ scrollt in sich. Hochkant: Hinweis „Handy quer halten“
(wegklickbar, merkt sich das per `sessionStorage`). Neue Bedienelemente immer auch dort erreichbar machen.

## Prüfen (Screenshots)

Kein Chromium installiert, aber Firefox headless funktioniert:

```sh
S=<scratchpad>; timeout 60 firefox --headless --profile "$(mktemp -d -p $S)" \
  --window-size 1200,1000 --screenshot $S/x.png "file://$PWD/index.html#bild=46"
```

Handy: `python3 tools/handy-test.py <scratchpad>` (muss mit `FEHLER: 0` enden, Screenshots landen im Ordner).

URL-Hash: `#bild=N` (1-basiert, über alle Phasen), `&fokus=<id>`, `#katalog` öffnet den Posen-Tab.
Bildnummern im Hash: Erstes Erwachen 1–20, Trio-Part 1 21–36, Gestackte Rollenphase 37–45, Abgang der Mitte 46–49,
Schneller Teil 1 50–66, Solo Julian & Nico 67–75, Solo Laurenz 76, Solo Simon 77–78, Iron Cross 79–83, Schneller Teil 2 84–90, Trio-Part 2 91–100, Finale 101–108.
