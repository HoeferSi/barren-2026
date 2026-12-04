/*
 * Die Choreo. HIER wird der Ablauf gepflegt.
 *
 * Zeiten in Sekunden ab Liedanfang.
 * Ein Eintrag im Ablauf:
 *   t0, t1   Start/Ende
 *   move     Name aus MOVES (siehe js/poses.js bzw. Tab "Bewegungen")
 *   at       Gerät: 'B1', 'B2', 'R' oder 'boden'
 *   x        Position in Metern (am Gerät: ab Holmanfang; am Boden: absolut)
 *   dir      1 = schaut nach rechts, -1 = nach links
 *   repeat   wie oft die Bewegung im Zeitraum wiederholt wird (z.B. Schwünge)
 *   dist     Strecke bei Gehen / Stützgehen
 *   text     optional: eigener Hinweis, ersetzt die Standardbeschreibung
 *
 * ACHTUNG: Das ist ein PLATZHALTER-Ablauf zum Ausprobieren.
 */
const CHOREO = {
  title: 'Barren & Ringe – Choreo 2026',

  apparatus: {
    B1: { type: 'barren', label: 'Barren 1', x: 0.6, len: 3.2, h: 1.7 },
    B2: { type: 'barren', label: 'Barren 2', x: 4.8, len: 3.2, h: 1.7 },
    R:  { type: 'ringe',  label: 'Ringe',    x: 10.2, h: 2.5 },
  },

  phases: [
    { name: 'Intro',  start: 0,  end: 12 },
    { name: 'Teil A', start: 12, end: 30 },
    { name: 'Teil B', start: 30, end: 48 },
    { name: 'Finale', start: 48, end: 60 },
  ],

  persons: [
    { id: 't1', name: 'Turner 1', color: '#e4572e' },
    { id: 't2', name: 'Turner 2', color: '#2e86de' },
    { id: 't3', name: 'Turner 3', color: '#17a673' },
    { id: 't4', name: 'Turner 4', color: '#c98a00' },
  ],

  ablauf: {
    t1: [
      { t0: 0,  t1: 4,  move: 'stehen',       at: 'B1', x: 0.4, dir: 1 },
      { t0: 4,  t1: 7,  move: 'gruss',        at: 'B1', x: 0.4, dir: 1 },
      { t0: 8,  t1: 11, move: 'aufsprung',    at: 'B1', x: 0.5, dir: 1, text: 'Auf "8" abspringen – zusammen mit Turner 2.' },
      { t0: 11, t1: 12, move: 'stuetz',       at: 'B1', x: 0.5, dir: 1 },
      { t0: 12, t1: 21, move: 'schwingen',    at: 'B1', x: 0.5, dir: 1, repeat: 3 },
      { t0: 21, t1: 25, move: 'winkelstuetz', at: 'B1', x: 0.5, dir: 1 },
      { t0: 25, t1: 30, move: 'schwingen',    at: 'B1', x: 0.5, dir: 1, repeat: 2 },
      { t0: 30, t1: 34, move: 'stuetzgehen',  at: 'B1', x: 0.5, dir: 1, dist: 0.6 },
      { t0: 34, t1: 42, move: 'schulterstand', at: 'B1', x: 1.1, dir: 1 },
      { t0: 42, t1: 44, move: 'stuetz',       at: 'B1', x: 1.1, dir: 1 },
      { t0: 44, t1: 48, move: 'schwingen',    at: 'B1', x: 1.1, dir: 1, repeat: 2 },
      { t0: 48, t1: 52, move: 'wende',        at: 'B1', x: 1.1, dir: -1 },
      { t0: 54, t1: 57, move: 'gruss',        at: 'boden', x: 0.85, dir: -1 },
    ],
    t2: [
      { t0: 0,  t1: 4,  move: 'stehen',       at: 'B2', x: 0.4, dir: 1 },
      { t0: 4,  t1: 7,  move: 'gruss',        at: 'B2', x: 0.4, dir: 1 },
      { t0: 8,  t1: 11, move: 'aufsprung',    at: 'B2', x: 0.5, dir: 1 },
      { t0: 11, t1: 12, move: 'stuetz',       at: 'B2', x: 0.5, dir: 1 },
      { t0: 12, t1: 21, move: 'schwingen',    at: 'B2', x: 0.5, dir: 1, repeat: 3 },
      { t0: 21, t1: 25, move: 'winkelstuetz', at: 'B2', x: 0.5, dir: 1 },
      { t0: 25, t1: 30, move: 'schwingen',    at: 'B2', x: 0.5, dir: 1, repeat: 2 },
      { t0: 30, t1: 34, move: 'stuetzgehen',  at: 'B2', x: 0.5, dir: 1, dist: 0.8 },
      { t0: 34, t1: 42, move: 'handstand',    at: 'B2', x: 1.3, dir: 1 },
      { t0: 42, t1: 48, move: 'schwingen',    at: 'B2', x: 1.3, dir: 1, repeat: 2 },
      { t0: 48, t1: 52, move: 'wende',        at: 'B2', x: 1.3, dir: 1 },
      { t0: 54, t1: 57, move: 'gruss',        at: 'boden', x: 6.95, dir: 1 },
    ],
    t3: [
      { t0: 0,  t1: 4,  move: 'stehen',        at: 'R', dir: 1 },
      { t0: 4,  t1: 7,  move: 'gruss',         at: 'R', dir: 1 },
      { t0: 8,  t1: 11, move: 'anspringen',    at: 'R', dir: 1 },
      { t0: 11, t1: 12, move: 'haengen',       at: 'R', dir: 1 },
      { t0: 12, t1: 21, move: 'ringschwingen', at: 'R', dir: 1, repeat: 3 },
      { t0: 21, t1: 25, move: 'hangwinkel',    at: 'R', dir: 1 },
      { t0: 25, t1: 30, move: 'ringschwingen', at: 'R', dir: 1, repeat: 2 },
      { t0: 30, t1: 38, move: 'sturzhang',     at: 'R', dir: 1 },
      { t0: 38, t1: 46, move: 'sturzhangGebueckt', at: 'R', dir: 1 },
      { t0: 46, t1: 48, move: 'haengen',       at: 'R', dir: 1 },
      { t0: 48, t1: 51, move: 'absteigen',     at: 'R', dir: 1 },
      { t0: 54, t1: 57, move: 'gruss',         at: 'R', dir: 1 },
    ],
    t4: [
      { t0: 0,  t1: 4,  move: 'stehen',       at: 'B1', x: 2.8, dir: -1 },
      { t0: 4,  t1: 7,  move: 'gruss',        at: 'B1', x: 2.8, dir: -1 },
      { t0: 9,  t1: 12, move: 'aufsprung',    at: 'B1', x: 2.7, dir: -1, text: 'Eine Zählzeit nach Turner 1 abspringen (Kanon).' },
      { t0: 12, t1: 13, move: 'stuetz',       at: 'B1', x: 2.7, dir: -1 },
      { t0: 13, t1: 22, move: 'schwingen',    at: 'B1', x: 2.7, dir: -1, repeat: 3 },
      { t0: 22, t1: 26, move: 'winkelstuetz', at: 'B1', x: 2.7, dir: -1 },
      { t0: 26, t1: 30, move: 'schwingen',    at: 'B1', x: 2.7, dir: -1, repeat: 2 },
      { t0: 30, t1: 34, move: 'stuetz',       at: 'B1', x: 2.7, dir: -1, text: 'Warten, bis Turner 1 angekommen ist.' },
      { t0: 34, t1: 42, move: 'handstand',    at: 'B1', x: 2.7, dir: -1 },
      { t0: 42, t1: 48, move: 'stuetz',       at: 'B1', x: 2.7, dir: -1 },
      { t0: 49, t1: 53, move: 'wende',        at: 'B1', x: 2.7, dir: 1 },
      { t0: 54, t1: 57, move: 'gruss',        at: 'boden', x: 4.15, dir: 1 },
    ],
  },
};
