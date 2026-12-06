// Phase 10. Bildfelder siehe Kommentar oben in js/choreo.js.
// C17: Alle gehen zurück in die Anfangsposition (wie Erstes Erwachen nach dem Grätschsitz-Vorrücken:
// Leon & Julian auf B1 gegenüber, B2 gespiegelt – Nico ↔ Leon, Laurenz ↔ Julian), Simon an die Ringe.
// Alle vier springen in den Stütz (wie Laurenz & Nico im Schnellen Teil 1) und schwingen gleichzeitig.
// Simon schaukelt NICHT (Ringe hängen zu niedrig): Hangwinkel → Sturzhang → Skin the Cat → Sturzhang → ablassen, ein Element pro Schwung.
CHOREO.phases.push({
  name: 'Schneller Teil 2',
  bilder: [
    {
      title: 'Alle laufen zu den Barren',
      note: 'Nach dem Iron Cross laufen alle zurück in die Anfangsposition: Leon und Julian zu Barren 1, Nico und Laurenz zu Barren 2. Simon geht an die Ringe.',
      p: {
        leon:    { pose: 'stepA', at: 'boden', x: 3.6, dir: -1, label: undefined, text: 'Zu Barren 1 laufen (außen, linke Seite).' },
        julian:  { pose: 'stepB', at: 'boden', x: 4.4, dir: -1, label: undefined, text: 'Zu Barren 1 laufen (Seite bei den Ringen).' },
        nico:    { pose: 'stepA', at: 'boden', x: 8.0, dir: 1, label: undefined, decke: false, text: 'Decke weglegen und zu Barren 2 laufen (außen, rechte Seite).' },
        laurenz: { pose: 'stepB', at: 'boden', x: 7.2, dir: 1, label: undefined, decke: false, text: 'Decke weglegen und zu Barren 2 laufen (Seite bei den Ringen).' },
        simon:   { pose: 'stand', at: 'R', dir: 1, label: undefined, text: 'Unter die Ringe stellen.' },
      },
    },
    {
      title: 'Aufsprung · Simon an die Ringe',
      note: 'Alle vier springen gleichzeitig in den Stütz – an ihren Plätzen aus dem Ersten Erwachen: Leon und Julian schauen sich an, Barren 2 genau gespiegelt. Simon greift die Ringe und geht in den Hangwinkel.',
      p: {
        leon:    { pose: 'support', at: 'B1', x: 0.75, dir: 1, text: 'Aufsprung in den Stütz, Blick zu Julian.' },
        julian:  { pose: 'support', at: 'B1', x: 2.75, dir: -1, text: 'Aufsprung in den Stütz, Blick zu Leon.' },
        nico:    { pose: 'support', at: 'B2', x: B2m(0.75), dir: -1, text: 'Aufsprung in den Stütz, Blick zu Laurenz (gespiegelt zu Leon).' },
        laurenz: { pose: 'support', at: 'B2', x: B2m(2.75), dir: 1, text: 'Aufsprung in den Stütz, Blick zu Nico (gespiegelt zu Julian).' },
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
        leon:    { pose: 'crouch', at: 'boden', x: 0.6 + 0.75, label: 'Kehre', text: 'Im Vorschwung seitlich über den Holm abgehen (Kehre), neben dem Barren landen.' },
        laurenz: { pose: 'crouch', at: 'boden', x: 7.7 + B2m(2.75), label: 'Kehre', text: 'Im Vorschwung seitlich über den Holm abgehen (Kehre), neben dem Barren landen.' },
        nico:    { pose: 'crouch', at: 'boden', x: 7.7 + B2m(0.75), label: 'Kehre', text: 'Im Vorschwung seitlich über den Holm abgehen (Kehre), neben dem Barren landen.' },
        simon:   { pose: 'stand', at: 'boden', x: 6.1, dir: 1, text: 'Aus dem Sturzhang langsam ablassen, Füße auf den Boden, Ringe loslassen.' },
        julian:  { pose: 'supportBack', text: 'Weiterschwingen: Rückschwung.' },
      },
    },
    {
      title: 'Simon & Laurenz tauschen die Plätze',
      note: 'Simon läuft zu Barren 2 auf Laurenz’ Platz, Laurenz läuft zu den Ringen. Leon und Nico verstecken sich in der Hocke hinter ihrem Barren. Julian schwingt aus und bleibt im Stütz.',
      p: {
        simon:   { pose: 'stepA', x: 7.4, dir: 1, text: 'Zu Barren 2 laufen, auf Laurenz’ Platz (Seite bei den Ringen).' },
        laurenz: { pose: 'stepB', x: 6.5, dir: -1, label: undefined, text: 'Zu den Ringen laufen.' },
        leon:    { pose: 'hide', label: undefined, text: 'In der Hocke hinter Barren 1 verstecken.' },
        nico:    { pose: 'hide', label: undefined, text: 'In der Hocke hinter Barren 2 verstecken.' },
        julian:  { pose: 'support', text: 'Ausschwingen, ruhig im Stütz bleiben.' },
      },
    },
  ],
});
