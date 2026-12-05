// Phase 5. Bildfelder siehe Kommentar oben in js/choreo.js.
// C13: Barren 1 ist in sich gespiegelt (Leon ↔ Julian), Barren 2 gespiegelt zu Barren 1 (Laurenz ↔ Leon, Nico ↔ Julian).
CHOREO.phases.push({
  name: 'Schneller Teil 1',
  bilder: [
    {
      title: 'Julian dreht sich um · die anderen laufen los',
      note: 'Julian dreht sich auf dem Barren um. Simon läuft zu den Ringen, Laurenz und Nico laufen zu Barren 2. Leon bleibt im Grätschsitz.',
      p: {
        julian:  { pose: 'railSit', x: 0.65, text: 'Ein Bein rüber, kurz quer sitzen und dabei ein Stück zur Mitte rutschen.' },
        simon:   { pose: 'stepA', at: 'boden', x: 4.0, dir: 1, front: null, text: 'Aufstehen und zu den Ringen laufen.' },
        nico:    { pose: 'stepB', at: 'boden', x: 4.8, dir: 1, front: null, text: 'Aufstehen und zu Barren 2 laufen (rechte Seite).' },
        laurenz: { pose: 'stepA', at: 'boden', x: 5.6, dir: 1, front: null, text: 'Aufstehen und zu Barren 2 laufen (linke Seite, bei den Ringen).' },
      },
    },
    {
      title: 'Julian umgedreht · Aufsprung an Barren 2',
      note: 'Leon und Julian sitzen Rücken an Rücken. Laurenz und Nico springen an Barren 2 in den Stütz – genau gespiegelt zu Leon und Julian.',
      p: {
        julian:  { pose: 'straddleSit', x: 0.9, dir: -1, text: 'Anderes Bein rüber: Grätschsitz mit Blick nach hinten, Beine enden am Barrenende.' },
        simon:   { pose: 'stand', at: 'R', dir: 1, text: 'Unter den Ringen ankommen.' },
        laurenz: { pose: 'support', at: 'B2', x: B2m(2.6), dir: -1, text: 'Aufsprung in den Stütz, Blick zu den Ringen (gespiegelt zu Leon).' },
        nico:    { pose: 'support', at: 'B2', x: B2m(0.9), dir: 1, text: 'Aufsprung in den Stütz, Blick nach außen (gespiegelt zu Julian).' },
      },
    },
    {
      title: 'Vorschwung (1)',
      note: 'Alle vier auf den Barren schwingen gleichzeitig. Leon und Julian stützen sich dafür aus dem Grätschsitz hoch (Hände neben der Hüfte).',
      p: {
        leon:    { pose: 'supportFront', text: 'Hände neben die Hüfte, hochstützen, Vorschwung (1).' },
        julian:  { pose: 'supportFront', text: 'Hände neben die Hüfte, hochstützen, Vorschwung (1).' },
        laurenz: { pose: 'supportFront', text: 'Vorschwung (1).' },
        nico:    { pose: 'supportFront', text: 'Vorschwung (1).' },
      },
    },
    {
      title: 'Rückschwung (1)',
      p: {
        leon:    { pose: 'supportBack', text: 'Rückschwung (1).' },
        julian:  { pose: 'supportBack', text: 'Rückschwung (1).' },
        laurenz: { pose: 'supportBack', text: 'Rückschwung (1).' },
        nico:    { pose: 'supportBack', text: 'Rückschwung (1).' },
      },
    },
    {
      title: 'Vorschwung (2)',
      p: {
        leon:    { pose: 'supportFront', text: 'Vorschwung (2).' },
        julian:  { pose: 'supportFront', text: 'Vorschwung (2).' },
        laurenz: { pose: 'supportFront', text: 'Vorschwung (2).' },
        nico:    { pose: 'supportFront', text: 'Vorschwung (2).' },
      },
    },
    {
      title: 'Rückschwung (2)',
      p: {
        leon:    { pose: 'supportBack', text: 'Rückschwung (2).' },
        julian:  { pose: 'supportBack', text: 'Rückschwung (2).' },
        laurenz: { pose: 'supportBack', text: 'Rückschwung (2).' },
        nico:    { pose: 'supportBack', text: 'Rückschwung (2).' },
      },
    },
    {
      title: 'Vorschwung (3) gegrätscht',
      p: {
        leon:    { pose: 'supportFrontStraddle', text: 'Vorschwung (3): vorne grätschen.' },
        julian:  { pose: 'supportFrontStraddle', text: 'Vorschwung (3): vorne grätschen.' },
        laurenz: { pose: 'supportFrontStraddle', text: 'Vorschwung (3): vorne grätschen.' },
        nico:    { pose: 'supportFrontStraddle', text: 'Vorschwung (3): vorne grätschen.' },
      },
    },
    {
      title: 'Landen im Grätschsitz',
      note: 'Kein dritter Rückschwung: alle vier landen gleichzeitig im Grätschsitz.',
      p: {
        leon:    { pose: 'straddleSit', text: 'Im Grätschsitz landen.' },
        julian:  { pose: 'straddleSit', text: 'Im Grätschsitz landen.' },
        laurenz: { pose: 'straddleSit', text: 'Im Grätschsitz landen.' },
        nico:    { pose: 'straddleSit', text: 'Im Grätschsitz landen.' },
      },
    },
  ],
});
