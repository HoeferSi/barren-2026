// Phase 10. Bildfelder siehe Kommentar oben in js/choreo.js.
// C17: Alle gehen zurück in die Anfangsposition (wie Erstes Erwachen nach dem Grätschsitz-Vorrücken:
// Leon & Julian auf B1 gegenüber, B2 gespiegelt – Nico ↔ Leon, Laurenz ↔ Julian), Simon an die Ringe.
// Alle vier springen in den Stütz (wie Laurenz & Nico im Schnellen Teil 1) und schwingen gleichzeitig, Simon schaukelt im selben Takt.
CHOREO.phases.push({
  name: 'Schneller Teil 2',
  bilder: [
    {
      title: 'Alle laufen zu den Barren',
      note: 'Nach dem Iron Cross laufen alle zurück in die Anfangsposition: Leon und Julian zu Barren 1, Nico und Laurenz zu Barren 2. Simon geht an die Ringe.',
      p: {
        leon:    { pose: 'stepA', at: 'boden', x: 3.6, dir: -1, label: undefined, text: 'Zu Barren 1 laufen (außen, linke Seite).' },
        julian:  { pose: 'stepB', at: 'boden', x: 4.4, dir: -1, label: undefined, text: 'Zu Barren 1 laufen (Seite bei den Ringen).' },
        nico:    { pose: 'stepA', at: 'boden', x: 8.0, dir: 1, label: undefined, text: 'Zu Barren 2 laufen (außen, rechte Seite).' },
        laurenz: { pose: 'stepB', at: 'boden', x: 7.2, dir: 1, label: undefined, text: 'Decke weglegen und zu Barren 2 laufen (Seite bei den Ringen).' },
        simon:   { pose: 'stand', at: 'R', dir: 1, label: undefined, text: 'Unter die Ringe stellen.' },
      },
    },
    {
      title: 'Aufsprung · Simon an die Ringe',
      note: 'Alle vier springen gleichzeitig in den Stütz – an ihren Plätzen aus dem Ersten Erwachen: Leon und Julian schauen sich an, Barren 2 genau gespiegelt. Simon springt an die Ringe.',
      p: {
        leon:    { pose: 'support', at: 'B1', x: 0.75, dir: 1, text: 'Aufsprung in den Stütz, Blick zu Julian.' },
        julian:  { pose: 'support', at: 'B1', x: 2.75, dir: -1, text: 'Aufsprung in den Stütz, Blick zu Leon.' },
        nico:    { pose: 'support', at: 'B2', x: B2m(0.75), dir: -1, text: 'Aufsprung in den Stütz, Blick zu Laurenz (gespiegelt zu Leon).' },
        laurenz: { pose: 'support', at: 'B2', x: B2m(2.75), dir: 1, text: 'Aufsprung in den Stütz, Blick zu Nico (gespiegelt zu Julian).' },
        simon:   { pose: 'hang', text: 'Hochspringen und die Ringe greifen, Streckhang.' },
      },
    },
    {
      title: 'Vorschwung (1)',
      note: 'Alle vier auf den Barren schwingen gleichzeitig, Simon schaukelt an den Ringen im selben Takt.',
      p: {
        simon:   { pose: 'hangFront', text: 'Vorschaukeln (1), gleichzeitig mit den Barren.' },
        leon:    { pose: 'supportFront', text: 'Vorschwung (1).' },
        julian:  { pose: 'supportFront', text: 'Vorschwung (1).' },
        laurenz: { pose: 'supportFront', text: 'Vorschwung (1).' },
        nico:    { pose: 'supportFront', text: 'Vorschwung (1).' },
      },
    },
    {
      title: 'Rückschwung (1)',
      p: {
        simon:   { pose: 'hangBack', text: 'Rückschaukeln (1).' },
        leon:    { pose: 'supportBack', text: 'Rückschwung (1).' },
        julian:  { pose: 'supportBack', text: 'Rückschwung (1).' },
        laurenz: { pose: 'supportBack', text: 'Rückschwung (1).' },
        nico:    { pose: 'supportBack', text: 'Rückschwung (1).' },
      },
    },
    {
      title: 'Vorschwung (2)',
      note: 'Wie es danach weitergeht, ist noch offen.',
      p: {
        simon:   { pose: 'hangFront', text: 'Vorschaukeln (2).' },
        leon:    { pose: 'supportFront', text: 'Vorschwung (2).' },
        julian:  { pose: 'supportFront', text: 'Vorschwung (2).' },
        laurenz: { pose: 'supportFront', text: 'Vorschwung (2).' },
        nico:    { pose: 'supportFront', text: 'Vorschwung (2).' },
      },
    },
  ],
});
