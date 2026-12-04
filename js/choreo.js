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
 *
 * Fehlt eine Person in einem Bild, bleibt sie wie im Bild davor.
 * Fehlen einzelne Angaben (z.B. nur pose), werden at/x/dir vom Bild davor übernommen.
 *
 * Sekundenangaben sind noch grob.
 */
const CHOREO = {
  title: 'Barren & Ringe – Choreo 2026',

  apparatus: {
    B1: { type: 'barren', label: 'Barren 1', x: 0.6, len: 3.5, h: 1.7 },
    R:  { type: 'ringe',  label: 'Ringe',    x: 5.9, h: 2.5 },
    B2: { type: 'barren', label: 'Barren 2', x: 7.7, len: 3.5, h: 1.7 },
  },

  // Reihenfolge = von links nach rechts auf der Bühne (Tasten 1–5)
  persons: [
    { id: 'leon',    name: 'Leon',    color: '#8e44ad' },
    { id: 'julian',  name: 'Julian',  color: '#2e86de' },
    { id: 'simon',   name: 'Simon',   color: '#e4572e' },
    { id: 'nico',    name: 'Nico',    color: '#17a673' },
    { id: 'laurenz', name: 'Laurenz', color: '#c98a00' },
  ],

  phases: [
    {
      name: 'Erstes Erwachen', start: 0, end: 21,
      bilder: [
        {
          title: 'Schlafen', time: 0,
          note: 'Je zwei liegen auf einem Barren und tun so, als würden sie schlafen. Simon steht unter den Ringen.',
          p: {
            leon:    { pose: 'sleep', at: 'B1', x: 0.9, dir: 1, text: 'Ganz außen auf Barren 1, Kopf nach außen.' },
            julian:  { pose: 'sleep', at: 'B1', x: 2.6, dir: -1, text: 'Mittig auf Barren 1, Kopf zu den Ringen.' },
            simon:   { pose: 'stand', at: 'R', dir: 1, text: 'Steht unter den Ringen und rührt sich die ganze Phase nicht.' },
            nico:    { pose: 'sleep', at: 'B2', x: 0.9, dir: 1, text: 'Links auf Barren 2, Kopf zu den Ringen.' },
            laurenz: { pose: 'sleep', at: 'B2', x: 2.6, dir: -1, text: 'Rechts auf Barren 2, Kopf nach außen.' },
          },
        },
        {
          title: 'Leon & Nico strecken sich',
          note: 'Leon und Nico wachen gleichzeitig auf: Arme lang nach oben recken, gähnen.',
          p: {
            leon: { pose: 'sleepStretch', text: 'Aufwachen: Arme lang über den Kopf recken, gähnen. Gleichzeitig mit Nico.' },
            nico: { pose: 'sleepStretch', text: 'Aufwachen: Arme lang über den Kopf recken, gähnen. Gleichzeitig mit Leon.' },
          },
        },
        {
          title: 'Leon & Nico Grätschsitz',
          p: {
            leon: { pose: 'straddleSit', text: 'Aufsetzen in den Grätschsitz auf dem Barren.' },
            nico: { pose: 'straddleSit', text: 'Aufsetzen in den Grätschsitz auf dem Barren.' },
          },
        },
        {
          title: 'Julian & Laurenz strecken sich',
          note: 'Nachdem Leon und Nico gegähnt haben, wachen Julian und Laurenz auf.',
          p: {
            julian:  { pose: 'sleepStretch', text: 'Aufwachen: Arme lang über den Kopf recken, gähnen. Gleichzeitig mit Laurenz.' },
            laurenz: { pose: 'sleepStretch', text: 'Aufwachen: Arme lang über den Kopf recken, gähnen. Gleichzeitig mit Julian.' },
          },
        },
        {
          title: 'Julian & Laurenz Grätschsitz',
          p: {
            julian:  { pose: 'straddleSit', text: 'Aufsetzen in den Grätschsitz auf dem Barren.' },
            laurenz: { pose: 'straddleSit', text: 'Aufsetzen in den Grätschsitz auf dem Barren.' },
          },
        },
      ],
    },
  ],
};
