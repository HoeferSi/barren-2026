/*
 * Die Choreo als Folge von Freeze-Frames ("Bildern"). HIER wird der Ablauf gepflegt.
 *
 * Jede Phase hat start/end (Sekunden im Lied) und mehrere Bilder. Ein Bild:
 *   title   kurzer Name, z.B. "Vorschwung"
 *   time    optional: Sekunde im Lied
 *   count   optional: Zählzeit, z.B. "1–8"
 *   note    optional: Hinweis für alle
 *   p       pro Person, was sie in diesem Bild macht:
 *             pose   Name aus POSES (siehe Tab "Posen")
 *             at     Gerät: 'B1', 'R', 'B2' oder 'boden'
 *             x      Position in Metern (am Barren: ab Holmanfang; am Boden: absolut)
 *             dir    1 = schaut nach rechts, -1 = nach links
 *             text   optional: Erklärung für die Person
 *             label  optional: Text über der Figur (sonst der Posen-Name)
 *             queue, slot  statt at/x: in der Schlange hinter Person `queue` anstellen (Platz `slot`,
 *                    1 = direkt dahinter), siehe KONZEPT-REGEL unten.
 *
 * Pro Bild optional:
 *   geraete  Änderungen an Geräten, gelten ab diesem Bild weiter, z.B. { R: { h: RINGE_TIEF } }
 * Pro Person optional:
 *   decke    true = hält eine Decke vor sich hoch (bleibt, bis decke: false)
 *
 * Fehlt eine Person in einem Bild, bleibt sie wie im Bild davor.
 * Fehlen einzelne Angaben (z.B. nur pose), werden at/x/dir vom Bild davor übernommen.
 *
 * Sekundenangaben sind noch grob.
 */
/*
 * KONZEPT-REGEL "Aufstellen hinter dem Barren-Sitzer" (siehe NOTIZEN.md, C5–C8):
 * Am Ende von Trio-Part 1 sitzt eine Person auf Barren 1 (aktuell Leon). Die anderen stellen
 * sich hinter dem Barren (Bildtiefe) HINTER dem Sitzer auf, eng, und alle (auch der Sitzende)
 * schauen in dieselbe Richtung. Platz 1 steht direkt hinter dem Sitzer.
 * In der Gestackten Rollenphase rollt der Sitzer zuerst und landet genau am vorderen
 * Barrenende; jeder Nächste grätscht während der Rolle des Vorderen auf und landet hinter ihm.
 * Umgesetzt mit `queue: '<id>', slot: n` – die Plätze werden relativ zum Sitzer berechnet.
 * QUEUE: Abstand von Platz 1 zur Hüfte des Sitzenden und zwischen den Plätzen (Meter).
 */
const QUEUE = { first: 0.55, gap: 0.55 };

/*
 * Barren 2 ist zu Barren 1 GESPIEGELT (siehe NOTIZEN.md, C12): Nico macht dasselbe wie Leon,
 * Laurenz dasselbe wie Julian, aber von der anderen Barrenseite aus und mit umgekehrter
 * Blickrichtung. B2m(x) wandelt den Platz am Barren 1 in den gespiegelten Platz am Barren 2 um.
 */
/*
 * Ringhöhe nach dem Runterlassen (während des Duos Julian & Nico, siehe NOTIZEN.md C21/C22):
 * so tief, dass Julian im „Iron Cross“ auf den Schultern des knienden Leon steht.
 */
const RINGE_TIEF = 2.35;

const B2m = x => +(3.5 - x).toFixed(2);

const CHOREO = {
  title: 'Barren & Ringe – Choreo 2026',

  apparatus: {
    B1: { type: 'barren', label: 'Barren 1', x: 0.6, len: 3.5, h: 1.7 },
    R:  { type: 'ringe',  label: 'Ringe',    x: 5.9, h: 2.5 },
    B2: { type: 'barren', label: 'Barren 2', x: 7.7, len: 3.5, h: 1.7 },
    // Kasten unter den Ringen, nach links versetzt (zum Raufkommen an die Ringe)
    K:  { type: 'kasten', label: 'Kasten', x: 5.4, w: 0.55, h: 0.4 },
    // Hebel zum Verstellen der Ringhöhe, links (Seite Barren 1)
    H:  { type: 'hebel',  label: 'Hebel', x: 4.55, h: 1.15 },
  },

  // Reihenfolge = von links nach rechts auf der Bühne (Tasten 1–5)
  persons: [
    { id: 'leon',    name: 'Leon',    color: '#8e44ad' },
    { id: 'julian',  name: 'Julian',  color: '#2e86de' },
    { id: 'simon',   name: 'Simon',   color: '#e4572e' },
    { id: 'laurenz', name: 'Laurenz', color: '#c98a00' },
    { id: 'nico',    name: 'Nico',    color: '#17a673' },
  ],

  // Die Phasen stehen je in einer eigenen Datei unter js/phasen/ (Reihenfolge = <script>-Tags in index.html).
  phases: [],
};
