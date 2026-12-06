// Phase 10. Bildfelder siehe Kommentar oben in js/choreo.js.
// C17: Alle gehen auf die Plätze aus dem Ersten Erwachen, aber Leon ↔ Julian und Nico ↔ Laurenz getauscht
// (Julian links außen an B1, Leon bei den Ringen; B2 gespiegelt – Laurenz ↔ Julian, Nico ↔ Leon), Simon an die Ringe.
// Grund: Im Trio-Part 2 steht Julian links an B1 (Blick nach rechts) und Simon übernimmt Laurenz' Platz rechts an B2.
// Alle vier springen in den Stütz (wie Laurenz & Nico im Schnellen Teil 1) und schwingen gleichzeitig.
// Simon schaukelt NICHT (Ringe hängen zu niedrig): Hangwinkel → Sturzhang → Skin the Cat → Sturzhang → ablassen, ein Element pro Schwung.
CHOREO.phases.push({
  name: 'Schneller Teil 2',
  bilder: [
    {
      title: 'Alle laufen zu den Barren',
      note: 'Nach dem Iron Cross laufen alle zu den Barren – diesmal mit getauschten Plätzen: Julian links außen und Leon bei den Ringen an Barren 1, Laurenz rechts außen und Nico bei den Ringen an Barren 2. Simon geht an die Ringe.',
      p: {
        julian:  { pose: 'stepA', at: 'boden', x: 3.6, dir: -1, label: undefined, text: 'Zu Barren 1 laufen (außen, linke Seite).' },
        leon:    { pose: 'stepB', at: 'boden', x: 4.4, dir: -1, label: undefined, text: 'Zu Barren 1 laufen (Seite bei den Ringen).' },
        laurenz: { pose: 'stepA', at: 'boden', x: 8.0, dir: 1, label: undefined, decke: false, text: 'Decke weglegen und zu Barren 2 laufen (außen, rechte Seite).' },
        nico:    { pose: 'stepB', at: 'boden', x: 7.2, dir: 1, label: undefined, decke: false, text: 'Decke weglegen und zu Barren 2 laufen (Seite bei den Ringen).' },
        simon:   { pose: 'stand', at: 'R', dir: 1, label: undefined, text: 'Unter die Ringe stellen.' },
      },
    },
    {
      title: 'Aufsprung · Simon an die Ringe',
      note: 'Alle vier springen gleichzeitig in den Stütz – Plätze wie im Ersten Erwachen, aber getauscht: Julian links, Leon rechts, beide schauen sich an; Barren 2 genau gespiegelt (Laurenz rechts, Nico links). Simon greift die Ringe und geht in den Hangwinkel.',
      p: {
        julian:  { pose: 'support', at: 'B1', x: 0.75, dir: 1, text: 'Aufsprung in den Stütz (links außen), Blick zu Leon.' },
        leon:    { pose: 'support', at: 'B1', x: 2.75, dir: -1, text: 'Aufsprung in den Stütz (Seite bei den Ringen), Blick zu Julian.' },
        laurenz: { pose: 'support', at: 'B2', x: B2m(0.75), dir: -1, text: 'Aufsprung in den Stütz (rechts außen), Blick zu Nico (gespiegelt zu Julian).' },
        nico:    { pose: 'support', at: 'B2', x: B2m(2.75), dir: 1, text: 'Aufsprung in den Stütz (Seite bei den Ringen), Blick zu Laurenz (gespiegelt zu Leon).' },
        simon:   { pose: 'hangPike', text: 'Ringe greifen (sie hängen niedrig), Beine vorne hoch: Hangwinkel (L-Sit im Hang).' },
      },
    },
    {
      title: 'Vorschwung (1)',
      note: 'Alle vier auf den Barren schwingen gleichzeitig. Simon schaukelt nicht (die Ringe hängen zu niedrig), sondern zieht sich in den Sturzhang hoch.',
      p: {
        simon:   { pose: 'inverted', text: 'Aus dem Hangwinkel hochziehen in den Sturzhang (kopfüber, Körper gestreckt).' },
        leon:    { pose: 'supportFront', text: 'Vorschwung (1).' },
        julian:  { pose: 'supportFront', text: 'Vorschwung (1).' },
        laurenz: { pose: 'supportFront', text: 'Vorschwung (1).' },
        nico:    { pose: 'supportFront', text: 'Vorschwung (1).' },
      },
    },
    {
      title: 'Rückschwung (1)',
      p: {
        simon:   { pose: 'germanHang', text: 'Skin the Cat: Beine weiter nach hinten runter, durchdrehen in den Hang rücklings.' },
        leon:    { pose: 'supportBack', text: 'Rückschwung (1).' },
        julian:  { pose: 'supportBack', text: 'Rückschwung (1).' },
        laurenz: { pose: 'supportBack', text: 'Rückschwung (1).' },
        nico:    { pose: 'supportBack', text: 'Rückschwung (1).' },
      },
    },
    {
      title: 'Vorschwung (2)',
      note: 'In diesem Vorschwung gehen Leon, Laurenz und Nico ab, Simon lässt sich gleich ab. Nur Julian bleibt auf dem Barren.',
      p: {
        simon:   { pose: 'inverted', text: 'Aus dem Hang rücklings zurück in den Sturzhang.' },
        leon:    { pose: 'supportFront', text: 'Vorschwung (2) – gleich abgehen.' },
        julian:  { pose: 'supportFront', text: 'Vorschwung (2).' },
        laurenz: { pose: 'supportFront', text: 'Vorschwung (2) – gleich abgehen.' },
        nico:    { pose: 'supportFront', text: 'Vorschwung (2) – gleich abgehen.' },
      },
    },
    {
      title: 'Abgang: Leon, Laurenz & Nico · Simon lässt sich ab',
      note: 'Leon, Laurenz und Nico gehen im Vorschwung seitlich über den Holm ab (Kehre) und landen neben dem Barren. Simon lässt sich aus dem Sturzhang ab und steht. Julian schwingt zurück.',
      p: {
        leon:    { pose: 'crouch', at: 'boden', x: 0.6 + 2.75, label: 'Kehre', text: 'Im Vorschwung seitlich über den Holm abgehen (Kehre), neben dem Barren landen.' },
        laurenz: { pose: 'crouch', at: 'boden', x: 7.7 + B2m(0.75), label: 'Kehre', text: 'Im Vorschwung seitlich über den Holm abgehen (Kehre), neben dem Barren landen.' },
        nico:    { pose: 'crouch', at: 'boden', x: 7.7 + B2m(2.75), label: 'Kehre', text: 'Im Vorschwung seitlich über den Holm abgehen (Kehre), neben dem Barren landen.' },
        simon:   { pose: 'stand', at: 'boden', x: 6.1, dir: 1, text: 'Aus dem Sturzhang langsam ablassen, Füße auf den Boden, Ringe loslassen.' },
        julian:  { pose: 'supportBack', text: 'Weiterschwingen: Rückschwung.' },
      },
    },
    {
      title: 'Simon & Laurenz tauschen die Plätze',
      note: 'Simon läuft zu Barren 2 auf Laurenz’ Platz (rechts außen), Laurenz läuft zu den Ringen. Leon und Nico verstecken sich in der Hocke hinter ihrem Barren, und zwar am äußeren Ende (von dort grätschen sie später auf). Julian schwingt aus und bleibt im Stütz.',
      p: {
        simon:   { pose: 'stepA', x: 9.9, dir: 1, text: 'Zu Barren 2 laufen, auf Laurenz’ Platz (rechts außen).' },
        laurenz: { pose: 'stepB', x: 6.5, dir: -1, label: undefined, text: 'Zu den Ringen laufen.' },
        leon:    { pose: 'hide', x: 0.3, dir: 1, label: undefined, text: 'Hinter Barren 1 zum linken Ende gehen und dort in der Hocke verstecken.' },
        nico:    { pose: 'hide', x: 11.0, dir: -1, label: undefined, text: 'Hinter Barren 2 zum rechten Ende gehen und dort in der Hocke verstecken.' },
        julian:  { pose: 'support', text: 'Ausschwingen, ruhig im Stütz bleiben.' },
      },
    },
  ],
});
