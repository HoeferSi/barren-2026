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
const B2m = x => +(3.5 - x).toFixed(2);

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
    { id: 'laurenz', name: 'Laurenz', color: '#c98a00' },
    { id: 'nico',    name: 'Nico',    color: '#17a673' },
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
            nico:    { pose: 'sleep', at: 'B2', x: B2m(0.9), dir: -1, text: 'Rechts auf Barren 2, Kopf nach außen.' },
            laurenz: { pose: 'sleep', at: 'B2', x: B2m(2.6), dir: 1, text: 'Links auf Barren 2, Kopf zu den Ringen.' },
          },
        },
        {
          title: 'Leon & Nico strecken sich',
          note: 'Leon und Nico wachen gleichzeitig auf: aufsetzen und die Arme nach oben recken, gähnen.',
          p: {
            leon: { pose: 'sitStretch', x: 0.15, text: 'Aufwachen: aufsetzen (ganz ans Holmende rutschen), Arme nach oben recken, gähnen. Gleichzeitig mit Nico.' },
            nico: { pose: 'sitStretch', x: B2m(0.15), text: 'Aufwachen: aufsetzen (ganz ans Holmende rutschen), Arme nach oben recken, gähnen. Gleichzeitig mit Leon.' },
          },
        },
        {
          title: 'Julian & Laurenz strecken sich',
          note: 'Julian und Laurenz wachen auf und strecken sich. Leon und Nico sitzen schon ruhig im Grätschsitz.',
          p: {
            leon:    { pose: 'straddleSit', text: 'Arme runter, ruhig im Grätschsitz sitzen.' },
            nico:    { pose: 'straddleSit', text: 'Arme runter, ruhig im Grätschsitz sitzen.' },
            julian:  { pose: 'sitStretch', x: 3.35, text: 'Aufwachen: aufsetzen (ganz ans Holmende rutschen), Arme nach oben recken, gähnen. Gleichzeitig mit Laurenz.' },
            laurenz: { pose: 'sitStretch', x: B2m(3.35), text: 'Aufwachen: aufsetzen (ganz ans Holmende rutschen), Arme nach oben recken, gähnen. Gleichzeitig mit Julian.' },
          },
        },
        {
          title: 'Alle im Grätschsitz',
          p: {
            julian:  { pose: 'straddleSit', text: 'Arme runter, ruhig im Grätschsitz sitzen.' },
            laurenz: { pose: 'straddleSit', text: 'Arme runter, ruhig im Grätschsitz sitzen.' },
          },
        },
        {
          title: 'Leon & Nico: Vorschwung rein',
          note: 'Leon und Nico stützen sich vor den Oberschenkeln auf und schwingen die Beine vorne zwischen die Holme. Julian und Laurenz bleiben sitzen.',
          p: {
            leon: { pose: 'supportFront', x: 0.45, text: 'Hände vor die Oberschenkel, hochstützen, Beine vorne zwischen die Holme schwingen.' },
            nico: { pose: 'supportFront', x: B2m(0.45), text: 'Hände vor die Oberschenkel, hochstützen, Beine vorne zwischen die Holme schwingen.' },
          },
        },
        {
          title: 'Leon & Nico: Rückschwung',
          p: {
            leon: { pose: 'supportBack', text: 'Hinten raus schwingen, Arme gestreckt.' },
            nico: { pose: 'supportBack', text: 'Hinten raus schwingen, Arme gestreckt.' },
          },
        },
        {
          title: 'Leon & Nico: Grätschsitz weiter vorne',
          note: 'Im Vorschwung grätschen und vor den Händen im Grätschsitz landen – dadurch rücken Leon und Nico weiter in die Mitte.',
          p: {
            leon: { pose: 'straddleSit', x: 0.75, text: 'Vorne raus schwingen, grätschen und vor den Händen im Grätschsitz landen.' },
            nico: { pose: 'straddleSit', x: B2m(0.75), text: 'Vorne raus schwingen, grätschen und vor den Händen im Grätschsitz landen.' },
          },
        },
        {
          title: 'Julian & Laurenz: Vorschwung rein',
          note: 'Jetzt machen Julian und Laurenz es nach. Leon und Nico bleiben im Grätschsitz.',
          p: {
            julian:  { pose: 'supportFront', x: 3.05, text: 'Hände vor die Oberschenkel, hochstützen, Beine vorne zwischen die Holme schwingen.' },
            laurenz: { pose: 'supportFront', x: B2m(3.05), text: 'Hände vor die Oberschenkel, hochstützen, Beine vorne zwischen die Holme schwingen.' },
          },
        },
        {
          title: 'Julian & Laurenz: Rückschwung',
          p: {
            julian:  { pose: 'supportBack', text: 'Hinten raus schwingen, Arme gestreckt.' },
            laurenz: { pose: 'supportBack', text: 'Hinten raus schwingen, Arme gestreckt.' },
          },
        },
        {
          title: 'Julian & Laurenz: Grätschsitz weiter vorne',
          note: 'Jetzt sitzen alle vier im Grätschsitz, je zwei auf einem Barren, und schauen sich an.',
          p: {
            julian:  { pose: 'straddleSit', x: 2.75, text: 'Vorne raus schwingen, grätschen und vor den Händen im Grätschsitz landen.' },
            laurenz: { pose: 'straddleSit', x: B2m(2.75), text: 'Vorne raus schwingen, grätschen und vor den Händen im Grätschsitz landen.' },
          },
        },
        {
          title: 'Leon & Nico: Vorschwung',
          note: 'Letzter Teil vom ersten Erwachen. Leon und Nico starten: Hände neben die Hüfte, hochstützen, Vorschwung.',
          p: {
            leon: { pose: 'supportFront', x: 0.75, text: 'Hände neben die Hüfte, hochstützen und vorschwingen.' },
            nico: { pose: 'supportFront', x: B2m(0.75), text: 'Hände neben die Hüfte, hochstützen und vorschwingen.' },
          },
        },
        {
          title: 'Leon & Nico: Rückschwung',
          p: {
            leon: { pose: 'supportBack', text: 'Rückschwung.' },
            nico: { pose: 'supportBack', text: 'Rückschwung.' },
          },
        },
        {
          title: 'Leon & Nico: Vorschwung, Beine spreizen',
          p: {
            leon: { pose: 'supportFrontStraddle', text: 'Vorschwung, vorne die Beine spreizen (grätschen) und wieder schließen.' },
            nico: { pose: 'supportFrontStraddle', text: 'Vorschwung, vorne die Beine spreizen (grätschen) und wieder schließen.' },
          },
        },
        {
          title: 'Leon & Nico Rückschwung · Julian & Laurenz Vorschwung',
          note: 'Während Leon und Nico zurückschwingen, starten Julian und Laurenz mit dem Vorschwung.',
          p: {
            leon:    { pose: 'supportBack', text: 'Rückschwung.' },
            nico:    { pose: 'supportBack', text: 'Rückschwung.' },
            julian:  { pose: 'supportFront', x: 2.75, text: 'Start, wenn Leon/Nico zurückschwingen: Hände neben die Hüfte, hochstützen, vorschwingen.' },
            laurenz: { pose: 'supportFront', x: B2m(2.75), text: 'Start, wenn Leon/Nico zurückschwingen: Hände neben die Hüfte, hochstützen, vorschwingen.' },
          },
        },
        {
          title: 'Leon & Nico Grätschsitz · Julian & Laurenz Rückschwung',
          p: {
            leon:    { pose: 'straddleSit', text: 'Vorschwung, grätschen und im Grätschsitz landen. Sitzen bleiben bis zum Ende der Phase.' },
            nico:    { pose: 'straddleSit', text: 'Vorschwung, grätschen und im Grätschsitz landen. Sitzen bleiben bis zum Ende der Phase.' },
            julian:  { pose: 'supportBack', text: 'Rückschwung.' },
            laurenz: { pose: 'supportBack', text: 'Rückschwung.' },
          },
        },
        {
          title: 'Julian & Laurenz: Vorschwung, Beine spreizen',
          p: {
            julian:  { pose: 'supportFrontStraddle', text: 'Vorschwung, vorne die Beine spreizen und wieder schließen.' },
            laurenz: { pose: 'supportFrontStraddle', text: 'Vorschwung, vorne die Beine spreizen und wieder schließen.' },
          },
        },
        {
          title: 'Julian & Laurenz: Rückschwung',
          p: {
            julian:  { pose: 'supportBack', text: 'Rückschwung.' },
            laurenz: { pose: 'supportBack', text: 'Rückschwung.' },
          },
        },
        {
          title: 'Julian & Laurenz: Vorschwung zum Abgang',
          p: {
            julian:  { pose: 'supportFront', text: 'Vorschwung mit Schwung für den Abgang nach vorne.' },
            laurenz: { pose: 'supportFront', text: 'Vorschwung mit Schwung für den Abgang nach vorne.' },
          },
        },
        {
          title: 'Julian & Laurenz: Abgang seitlich fallen',
          note: 'Normaler Abgang aus dem Vorschwung nach vorne zur Seite – aber statt auf den Füßen zu landen, kippen sie waagerecht auf die Matte.',
          p: {
            julian:  { pose: 'dismountFall', at: 'boden', x: 2.9, dir: -1, y: 1.0, text: 'Aus dem Vorschwung die Füße seitlich über den Holm, dann wie eingeschlafen waagerecht auf die Matte kippen.' },
            laurenz: { pose: 'dismountFall', at: 'boden', x: 8.9, dir: 1, y: 1.0, text: 'Aus dem Vorschwung die Füße seitlich über den Holm, dann wie eingeschlafen waagerecht auf die Matte kippen.' },
          },
        },
        {
          title: 'Julian & Laurenz schlafen wieder',
          note: 'Ende vom ersten Erwachen: Leon und Nico sitzen wach im Grätschsitz, Julian und Laurenz sind auf der Matte gleich wieder eingeschlafen.',
          p: {
            julian:  { pose: 'sleepFloor', text: 'Auf der Matte neben dem Barren liegen und schlafen.' },
            laurenz: { pose: 'sleepFloor', text: 'Auf der Matte neben dem Barren liegen und schlafen.' },
          },
        },
      ],
    },
    {
      name: 'Trio-Part 1',
      bilder: [
        {
          title: 'Simon springt an die Ringe',
          note: 'Jetzt legt Simon los. Julian und Laurenz schlafen weiter, Leon und Nico sitzen im Grätschsitz.',
          p: {
            simon: { pose: 'hang', text: 'Hochspringen und die Ringe greifen, Streckhang.' },
          },
        },
        {
          title: 'Simon: Hochziehen gebückt',
          p: {
            simon: { pose: 'pikeRise', text: 'Hüfte abwinkeln und die Beine nach oben ziehen, Oberkörper kippt nach hinten (kein Frontlever).' },
          },
        },
        {
          title: 'Simon: Sturzhang',
          p: {
            simon: { pose: 'inverted', text: 'Kopfüber in den gestreckten Sturzhang.' },
          },
        },
        {
          title: 'Simon: Kipphang',
          p: {
            simon: { pose: 'pikeInverted', text: 'Kopf bleibt unten, Hüfte abknicken, bis die Beine waagerecht sind – wie ein L.' },
          },
        },
        {
          title: 'Simon: Kippe in den Stütz',
          p: {
            simon: { pose: 'support', text: 'Aus dem Kipphang Kippe hoch in den Stütz an den Ringen.' },
          },
        },
        {
          title: 'Trio: Winkelstütz & Krähe',
          note: 'Sobald Simon oben im Stütz ist, steigen Leon und Nico ein: Simon im Winkelstütz (L-Sit), Leon und Nico in der Krähe.',
          p: {
            simon: { pose: 'lsit', text: 'Im Stütz an den Ringen die Beine gestreckt nach vorne heben: Winkelstütz.' },
            leon:  { pose: 'crow', x: 0.75, text: 'Hände auf die Holme, Arme beugen, Schultern vor die Hände, Knie auf die Oberarme, Füße abheben: Krähe.' },
            nico:  { pose: 'crow', x: B2m(0.75), text: 'Hände auf die Holme, Arme beugen, Schultern vor die Hände, Knie auf die Oberarme, Füße abheben: Krähe.' },
          },
        },
        {
          title: 'Rolle vorwärts: Vorbereitung',
          note: 'Rolle vorwärts auf allen Geräten gleichzeitig.',
          p: {
            leon:  { pose: 'rollPrep', x: 1.35, text: 'Hände vorne auf die Holme, Schultern vor die Hände, Hüfte hoch bis direkt über die Hände.' },
            nico:  { pose: 'rollPrep', x: B2m(1.35), text: 'Hände vorne auf die Holme, Schultern vor die Hände, Hüfte hoch bis direkt über die Hände.' },
            simon: { pose: 'ringRollPrep', text: 'Schultern nach vorne, Hüfte beugen und direkt über die Ringe bringen.' },
          },
        },
        {
          title: 'Rolle vorwärts: Hüfte oben / unter den Ringen',
          p: {
            leon:  { pose: 'rollTop', text: 'Arme beugen, Schultern tief vor den Händen, Hüfte darüber, Beine gestreckt in die Luft.' },
            nico:  { pose: 'rollTop', text: 'Arme beugen, Schultern tief vor den Händen, Hüfte darüber, Beine gestreckt in die Luft.' },
            simon: { pose: 'pikeInverted', text: 'Nach vorne durchgerollt: Hüfte unter den Ringen, Beine zum Gesicht (Kipphang).' },
          },
        },
        {
          title: 'Rolle vorwärts: Landen',
          p: {
            leon:  { pose: 'straddleSit', x: 1.9, text: 'Weiterrollen und vorne im Grätschsitz landen.' },
            nico:  { pose: 'straddleSit', x: B2m(1.9), text: 'Weiterrollen und vorne im Grätschsitz landen.' },
            simon: { pose: 'support', text: 'Kleine Kippe zurück in den Stütz.' },
          },
        },
        {
          title: 'Simon springt ab · Leon & Nico Vorschwung',
          note: 'Simon springt von den Ringen. Leon und Nico schwingen noch zweimal.',
          p: {
            simon: { pose: 'crouch', at: 'R', dir: 1, text: 'Von den Ringen abspringen und weich landen.' },
            leon:  { pose: 'supportFront', x: 1.9, text: 'Hände neben die Hüfte, hochstützen, Vorschwung (1).' },
            nico:  { pose: 'supportFront', x: B2m(1.9), text: 'Hände neben die Hüfte, hochstützen, Vorschwung (1).' },
          },
        },
        {
          title: 'Simon geht zu Laurenz · Rückschwung',
          p: {
            simon: { pose: 'stepA', at: 'boden', x: 6.7, dir: 1, text: 'Zu Laurenz rüber gehen (Barren 2).' },
            leon:  { pose: 'supportBack', text: 'Rückschwung (1).' },
            nico:  { pose: 'supportBack', text: 'Rückschwung (1).' },
          },
        },
        {
          title: 'Simon weckt Laurenz · Vorschwung',
          note: 'Simon weckt zuerst Laurenz – dort, wo Nico gleich abgeht.',
          p: {
            simon:   { pose: 'wake', x: 7.6, dir: 1, text: 'Laurenz am Kopf wecken.' },
            laurenz: { pose: 'sitStretch', text: 'Aufwachen: aufsetzen und strecken.' },
            leon:    { pose: 'supportFront', text: 'Vorschwung (2).' },
            nico:    { pose: 'supportFront', text: 'Vorschwung (2).' },
          },
        },
        {
          title: 'Simon geht zu Julian · Rückschwung',
          p: {
            simon:   { pose: 'stepB', x: 6.2, dir: -1, text: 'Weiter zu Julian (Barren 1) gehen.' },
            laurenz: { pose: 'stand', text: 'Aufstehen, Platz für Nico machen.' },
            leon:    { pose: 'supportBack', text: 'Rückschwung (2).' },
            nico:    { pose: 'supportBack', text: 'Rückschwung (2).' },
          },
        },
        {
          title: 'Simon weckt Julian · Leon landet, Nico geht ab',
          p: {
            simon:   { pose: 'wake', x: 4.2, text: 'Julian am Kopf wecken.' },
            julian:  { pose: 'sitStretch', text: 'Aufwachen: aufsetzen und strecken.' },
            laurenz: { pose: 'stepA', x: 6.6, dir: -1, text: 'Rüber zu Barren 1 gehen.' },
            leon:    { pose: 'straddleSit', text: 'Vorschwung, grätschen und im Grätschsitz landen.' },
            nico:    { pose: 'dismountFall', at: 'boden', x: 8.95, dir: -1, y: 1.0, text: 'Vorschwung und Abgang: seitlich waagerecht auf die Matte kippen.' },
          },
        },
        {
          title: 'Nico wacht von selbst auf · Aufstellen',
          note: 'Leon rutscht ein Stück nach hinten. Laurenz, Simon und Julian stellen sich hinter dem Barren hinter Leon auf und lassen einen Platz für Nico frei. Nico wacht von selbst auf.',
          p: {
            leon:    { pose: 'straddleSit', x: 1.85, text: 'Im Grätschsitz ein kleines Stück nach hinten rutschen – so weit, dass die Rolle genau am Barrenende landet.' },
            laurenz: { pose: 'stand', queue: 'leon', slot: 1, text: 'Hinter dem Barren direkt hinter Leon anstellen, Blick in Leons Richtung.' },
            simon:   { pose: 'stand', queue: 'leon', slot: 3, text: 'Hinter dem Barren anstellen, Platz 3, Blick in Leons Richtung.' },
            julian:  { pose: 'stand', queue: 'leon', slot: 4, text: 'Hinter dem Barren ganz hinten anstellen (springt als Letzter), Blick in Leons Richtung.' },
            nico:    { pose: 'sitStretch', text: 'Von selbst aufwachen: aufsetzen und strecken.' },
          },
        },
        {
          title: 'Aufgestellt am Barren 1',
          note: 'Alle stehen hinter Barren 1 und schauen in dieselbe Richtung wie Leon. Reihenfolge hinter Leon: Laurenz, Nico, Simon, Julian (Julian immer zuletzt).',
          p: {
            nico: { pose: 'stand', queue: 'leon', slot: 2, text: 'Rüberkommen und hinter Laurenz einreihen, Blick in Leons Richtung.' },
          },
        },
      ],
    },
    {
      name: 'Gestackte Rollenphase',
      bilder: [
        {
          title: 'Leon: Rolle Vorbereitung',
          note: 'Wiederholungsmuster: Leon rollt zuerst. Während der Rolle des Vorderen grätscht der Nächste auf und rollt danach selbst – jeder landet hinter dem Vorderen.',
          p: {
            leon: { pose: 'rollPrep', x: 2.0, text: 'Rolle vorwärts: Hände vor, Hüfte über die Hände.' },
          },
        },
        {
          title: 'Leon rollt · Laurenz grätscht auf',
          p: {
            leon:    { pose: 'rollTop', text: 'Rolle vorwärts: Hüfte hoch.' },
            laurenz: { pose: 'straddleSit', at: 'B1', x: 1.3, text: 'Während Leon rollt: hochspringen und voll aufgrätschen.' },
          },
        },
        {
          title: 'Leon landet · Laurenz: Vorbereitung',
          p: {
            leon:    { pose: 'straddleSit', x: 2.6, text: 'Genau am vorderen Barrenende im Grätschsitz landen.' },
            laurenz: { pose: 'rollPrep', x: 1.45, text: 'Rolle vorwärts: Hände vor, Hüfte über die Hände.' },
          },
        },
        {
          title: 'Laurenz rollt · Nico grätscht auf',
          p: {
            laurenz: { pose: 'rollTop', text: 'Rolle vorwärts: Hüfte hoch.' },
            nico:    { pose: 'straddleSit', at: 'B1', x: 0.75, text: 'Während Laurenz rollt: hochspringen und voll aufgrätschen.' },
          },
        },
        {
          title: 'Laurenz landet · Nico: Vorbereitung',
          p: {
            laurenz: { pose: 'straddleSit', x: 2.05, text: 'Direkt hinter Leon im Grätschsitz landen.' },
            nico:    { pose: 'rollPrep', x: 0.9, text: 'Rolle vorwärts: Hände vor, Hüfte über die Hände.' },
          },
        },
        {
          title: 'Nico rollt · Simon grätscht auf',
          p: {
            nico:  { pose: 'rollTop', text: 'Rolle vorwärts: Hüfte hoch.' },
            simon: { pose: 'straddleSit', at: 'B1', x: 0.2, text: 'Während Nico rollt: hochspringen und voll aufgrätschen.' },
          },
        },
        {
          title: 'Nico landet · Simon: Vorbereitung',
          p: {
            nico:  { pose: 'straddleSit', x: 1.5, text: 'Direkt hinter Laurenz im Grätschsitz landen.' },
            simon: { pose: 'rollPrep', x: 0.35, text: 'Rolle vorwärts: Hände vor, Hüfte über die Hände.' },
          },
        },
        {
          title: 'Simon rollt · Julian grätscht auf',
          p: {
            simon:  { pose: 'rollTop', text: 'Rolle vorwärts: Hüfte hoch.' },
            julian: { pose: 'straddleSit', at: 'B1', x: 0.4, text: 'Während Simon rollt: hochspringen und voll aufgrätschen. Keine Rolle!' },
          },
        },
        {
          title: 'Simon landet · alle auf Barren 1',
          note: 'Alle fünf sitzen gestapelt im Grätschsitz auf Barren 1: Leon vorne am Ende, dann Laurenz, Nico, Simon, Julian.',
          p: {
            simon: { pose: 'straddleSit', x: 0.95, text: 'Direkt hinter Nico im Grätschsitz landen.' },
          },
        },
      ],
    },
    {
      name: 'Abgang der Mitte',
      bilder: [
        {
          title: 'Beine rüber',
          note: 'Die drei in der Mitte bringen gleichzeitig ein Bein zum anderen und sitzen danach quer über beiden Holmen, beide Beine auf einer Seite raus – abwechselnd links, rechts, links. Leon und Julian bleiben im Grätschsitz.',
          p: {
            laurenz: { pose: 'railSit', front: { pose: 'qSideSit', at: 'L', x: 0.23, dir: -1 },
                       text: 'Rechtes Bein rüber zum linken: quer über beide Holme sitzen, beide Beine links raus.' },
            nico:    { pose: 'railSit', front: { pose: 'qSideSit', at: 'R', x: -0.23, dir: 1 },
                       text: 'Linkes Bein rüber zum rechten: quer über beide Holme sitzen, beide Beine rechts raus.' },
            simon:   { pose: 'railSit', front: { pose: 'qSideSit', at: 'L', x: 0.23, dir: -1 },
                       text: 'Rechtes Bein rüber zum linken: quer über beide Holme sitzen, beide Beine links raus.' },
          },
        },
        {
          title: 'Auf den Bauch drehen',
          note: 'Jeder dreht sich auf den Bauch und liegt waagerecht quer über beiden Holmen – Beine gestreckt zur Seite, auf der sie vorher waren. Die Hände greifen den Holm beim Kopf.',
          p: {
            laurenz: { pose: 'railProne', front: { pose: 'qProneFlat', at: 'L', dir: 1 }, text: 'Auf den Bauch drehen: waagerecht quer über beide Holme, Beine gestreckt nach links raus, mit den Händen den rechten Holm beim Kopf greifen.' },
            nico:    { pose: 'railProne', front: { pose: 'qProneFlat', at: 'R', dir: -1 }, text: 'Auf den Bauch drehen: waagerecht quer über beide Holme, Beine gestreckt nach rechts raus, mit den Händen den linken Holm beim Kopf greifen.' },
            simon:   { pose: 'railProne', front: { pose: 'qProneFlat', at: 'L', dir: 1 }, text: 'Auf den Bauch drehen: waagerecht quer über beide Holme, Beine gestreckt nach links raus, mit den Händen den rechten Holm beim Kopf greifen.' },
          },
        },
        {
          title: 'Abrollen vorwärts',
          note: 'Alle drei rollen gleichzeitig vorwärts über den Holm beim Kopf ab – Laurenz und Simon nach rechts, Nico nach links.',
          p: {
            laurenz: { pose: 'railRollOver', front: { pose: 'qRollOver', at: 'R', dir: 1 }, text: 'Vorwärts über den rechten Holm abrollen (Kopf voraus nach außen).' },
            nico:    { pose: 'railRollOver', front: { pose: 'qRollOver', at: 'L', dir: -1 }, text: 'Vorwärts über den linken Holm abrollen (Kopf voraus nach außen).' },
            simon:   { pose: 'railRollOver', front: { pose: 'qRollOver', at: 'R', dir: 1 }, text: 'Vorwärts über den rechten Holm abrollen (Kopf voraus nach außen).' },
          },
        },
        {
          title: 'Landen im Sitzen',
          note: 'Gelandet wird auf dem Hintern neben dem Barren, Brust nach außen. Leon und Julian sitzen weiter im Grätschsitz.',
          p: {
            laurenz: { pose: 'floorSit', at: 'boden', x: 2.65, dir: 1, front: { pose: 'qLandSit', at: 'boden', x: 0.75, dir: 1 }, text: 'Außen rechts auf dem Hintern landen, Brust zeigt nach außen.' },
            nico:    { pose: 'floorSit', at: 'boden', x: 2.1, dir: 1, front: { pose: 'qLandSit', at: 'boden', x: -0.75, dir: -1 }, text: 'Außen links auf dem Hintern landen, Brust zeigt nach außen.' },
            simon:   { pose: 'floorSit', at: 'boden', x: 1.55, dir: 1, front: { pose: 'qLandSit', at: 'boden', x: 0.75, dir: 1 }, text: 'Außen rechts auf dem Hintern landen, Brust zeigt nach außen.' },
          },
        },
      ],
    },
  ],
};
