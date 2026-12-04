/*
 * Die Choreo als Folge von Freeze-Frames ("Bildern"). HIER wird der Ablauf gepflegt.
 *
 * Jede Phase hat mehrere Bilder. Ein Bild:
 *   title   kurzer Name, z.B. "Vorschwung"
 *   count   optional: Zählzeit, z.B. "1–8"
 *   note    optional: Hinweis für alle
 *   p       pro Person, was sie in diesem Bild macht:
 *             pose   Name aus POSES (siehe Tab "Posen")
 *             at     Gerät: 'B1', 'R', 'B2' oder 'boden'
 *             x      Position in Metern (am Barren: ab Holmanfang; am Boden: absolut)
 *             dir    1 = schaut nach rechts, -1 = nach links
 *             text   optional: Erklärung für die Person
 *             label  optional: Text über der Figur (sonst der Posen-Name)
 *
 * Fehlt eine Person in einem Bild, bleibt sie wie im Bild davor.
 * Fehlen einzelne Angaben (z.B. nur pose), werden at/x/dir vom Bild davor übernommen.
 *
 * ACHTUNG: Das ist ein PLATZHALTER-Ablauf zum Ausprobieren.
 */
const CHOREO = {
  title: 'Barren & Ringe – Choreo 2026',

  apparatus: {
    B1: { type: 'barren', label: 'Barren 1', x: 0.6, len: 3.2, h: 1.7 },
    R:  { type: 'ringe',  label: 'Ringe',    x: 5.6, h: 2.5 },
    B2: { type: 'barren', label: 'Barren 2', x: 7.4, len: 3.2, h: 1.7 },
  },

  persons: [
    { id: 'simon',   name: 'Simon',    color: '#e4572e' },
    { id: 'julian',  name: 'Julian',   color: '#2e86de' },
    { id: 'nico',    name: 'Nico',     color: '#17a673' },
    { id: 'laurenz', name: 'Laurenz',  color: '#c98a00' },
    { id: 'p5',      name: 'Person 5', color: '#8e44ad' },
  ],

  phases: [
    {
      name: 'Intro',
      bilder: [
        {
          title: 'Aufstellung', count: '1–8',
          note: 'Alle stehen an ihrem Gerät, Blick zum Gerät.',
          p: {
            simon:   { pose: 'stand', at: 'B1', x: 0.4, dir: 1 },
            julian:  { pose: 'stand', at: 'B1', x: 2.8, dir: -1 },
            nico:    { pose: 'stand', at: 'R', dir: 1 },
            laurenz: { pose: 'stand', at: 'B2', x: 0.4, dir: 1 },
            p5:      { pose: 'stand', at: 'B2', x: 2.8, dir: -1 },
          },
        },
        {
          title: 'Grüßen', count: '1–4',
          p: {
            simon: { pose: 'armsUp' }, julian: { pose: 'armsUp' }, nico: { pose: 'armsUp' },
            laurenz: { pose: 'armsUp' }, p5: { pose: 'armsUp' },
          },
        },
        {
          title: 'Aufsprung', count: '5–8',
          note: 'Alle gleichzeitig auf „8“.',
          p: {
            simon:   { pose: 'support', x: 0.5, text: 'Hände auf die Holme, abspringen, Arme durchdrücken.' },
            julian:  { pose: 'support', x: 2.7 },
            nico:    { pose: 'hang', text: 'Abspringen und die Ringe greifen.' },
            laurenz: { pose: 'support', x: 0.5 },
            p5:      { pose: 'support', x: 2.7 },
          },
        },
      ],
    },
    {
      name: 'Teil A',
      bilder: [
        {
          title: 'Vorschwung', count: '1–2',
          note: 'Wer sich am Barren gegenübersteht, schwingt gegengleich.',
          p: {
            simon: { pose: 'supportFront' }, julian: { pose: 'supportBack' },
            laurenz: { pose: 'supportFront' }, p5: { pose: 'supportBack' },
            nico: { pose: 'hangFront' },
          },
        },
        {
          title: 'Rückschwung', count: '3–4',
          p: {
            simon: { pose: 'supportBack' }, julian: { pose: 'supportFront' },
            laurenz: { pose: 'supportBack' }, p5: { pose: 'supportFront' },
            nico: { pose: 'hangBack' },
          },
        },
        {
          title: 'Winkel', count: '5–8',
          note: 'Alle halten den Winkel 4 Zählzeiten.',
          p: {
            simon: { pose: 'lsit' }, julian: { pose: 'lsit' }, laurenz: { pose: 'lsit' }, p5: { pose: 'lsit' },
            nico: { pose: 'hangPike', text: 'Beine gestreckt bis waagerecht.' },
          },
        },
      ],
    },
    {
      name: 'Teil B',
      bilder: [
        {
          title: 'Erste Welle', count: '1–4',
          p: {
            simon:   { pose: 'shoulderStand', x: 1.1, text: 'Vorher 3 Schritte Stützgehen nach vorne.' },
            julian:  { pose: 'support' },
            nico:    { pose: 'inverted' },
            laurenz: { pose: 'handstand', x: 1.3, text: 'Vorher 3 Schritte Stützgehen nach vorne.' },
            p5:      { pose: 'support' },
          },
        },
        {
          title: 'Zweite Welle', count: '5–8',
          p: {
            simon:   { pose: 'support' },
            julian:  { pose: 'handstand' },
            nico:    { pose: 'invertedPike' },
            laurenz: { pose: 'support' },
            p5:      { pose: 'shoulderStand' },
          },
        },
      ],
    },
    {
      name: 'Finale',
      bilder: [
        {
          title: 'Landung', count: '1–4',
          p: {
            simon:   { pose: 'crouch', at: 'boden', x: 0.9, dir: -1, text: 'Abgang Wende nach außen.' },
            julian:  { pose: 'crouch', at: 'boden', x: 4.2, dir: 1 },
            nico:    { pose: 'crouch', at: 'R', text: 'Loslassen, weich landen.' },
            laurenz: { pose: 'crouch', at: 'boden', x: 7.0, dir: -1 },
            p5:      { pose: 'crouch', at: 'boden', x: 10.95, dir: 1 },
          },
        },
        {
          title: 'Schlussbild', count: '5–8',
          p: {
            simon: { pose: 'armsUp' }, julian: { pose: 'armsUp' }, nico: { pose: 'armsUp' },
            laurenz: { pose: 'armsUp' }, p5: { pose: 'armsUp' },
          },
        },
      ],
    },
  ],
};
