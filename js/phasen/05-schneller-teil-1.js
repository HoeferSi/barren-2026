// Phase 5. Bildfelder siehe Kommentar oben in js/choreo.js.
// C13: Leon dreht sich um (Leon & Julian schauen sich an), Barren 2 gespiegelt zu Barren 1 (Laurenz ↔ Leon, Nico ↔ Julian).
// Simon schaukelt an den Ringen im selben Takt.
CHOREO.phases.push({
  name: 'Schneller Teil 1',
  bilder: [
    {
      title: 'Leon dreht sich um · die anderen laufen los',
      note: 'Leon dreht sich auf dem Barren um. Simon läuft zu den Ringen, Laurenz und Nico laufen zu Barren 2. Julian bleibt im Grätschsitz.',
      p: {
        leon:    { pose: 'railSit', text: 'Ein Bein rüber, kurz quer sitzen.' },
        simon:   { pose: 'stepA', at: 'boden', x: 4.0, dir: 1, front: null, text: 'Aufstehen und zu den Ringen laufen.' },
        nico:    { pose: 'stepB', at: 'boden', x: 4.8, dir: 1, front: null, text: 'Aufstehen und zu Barren 2 laufen (rechte Seite, außen).' },
        laurenz: { pose: 'stepA', at: 'boden', x: 5.6, dir: 1, front: null, text: 'Aufstehen und zu Barren 2 laufen (linke Seite, bei den Ringen).' },
      },
    },
    {
      title: 'Leon umgedreht · Aufsprung · Simon an die Ringe',
      note: 'Leon und Julian sitzen sich gegenüber. Laurenz und Nico springen an Barren 2 in den Stütz – genau gespiegelt zu Leon und Julian. Simon springt an die Ringe.',
      p: {
        leon:    { pose: 'straddleSit', dir: -1, text: 'Anderes Bein rüber: Grätschsitz mit Blick zu Julian.' },
        simon:   { pose: 'hang', at: 'R', dir: 1, text: 'Hochspringen und die Ringe greifen, Streckhang.' },
        laurenz: { pose: 'support', at: 'B2', x: B2m(2.6), dir: 1, text: 'Aufsprung in den Stütz, Blick zu Nico (gespiegelt zu Leon).' },
        nico:    { pose: 'support', at: 'B2', x: B2m(0.4), dir: -1, text: 'Aufsprung in den Stütz, Blick zu Laurenz (gespiegelt zu Julian).' },
      },
    },
    {
      title: 'Vorschwung (1)',
      note: 'Alle vier auf den Barren schwingen gleichzeitig, Simon schaukelt an den Ringen im selben Takt. Leon und Julian stützen sich dafür aus dem Grätschsitz hoch (Hände neben der Hüfte).',
      p: {
        simon:   { pose: 'hangFront', text: 'Vorschaukeln (1), gleichzeitig mit den Barren.' },
        leon:    { pose: 'supportFront', text: 'Hände neben die Hüfte, hochstützen, Vorschwung (1).' },
        julian:  { pose: 'supportFront', text: 'Hände neben die Hüfte, hochstützen, Vorschwung (1).' },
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
      p: {
        simon:   { pose: 'hangFront', text: 'Vorschaukeln (2).' },
        leon:    { pose: 'supportFront', text: 'Vorschwung (2).' },
        julian:  { pose: 'supportFront', text: 'Vorschwung (2).' },
        laurenz: { pose: 'supportFront', text: 'Vorschwung (2).' },
        nico:    { pose: 'supportFront', text: 'Vorschwung (2).' },
      },
    },
    {
      title: 'Rückschwung (2)',
      p: {
        simon:   { pose: 'hangBack', text: 'Rückschaukeln (2).' },
        leon:    { pose: 'supportBack', text: 'Rückschwung (2).' },
        julian:  { pose: 'supportBack', text: 'Rückschwung (2).' },
        laurenz: { pose: 'supportBack', text: 'Rückschwung (2).' },
        nico:    { pose: 'supportBack', text: 'Rückschwung (2).' },
      },
    },
    {
      title: 'Vorschwung (3) gegrätscht · Simon Kipphang',
      p: {
        simon:   { pose: 'pikeInverted', text: 'Wenn die anderen grätschen: kopfüber in den Kipphang (wie ein L).' },
        leon:    { pose: 'supportFrontStraddle', text: 'Vorschwung (3): vorne grätschen.' },
        julian:  { pose: 'supportFrontStraddle', text: 'Vorschwung (3): vorne grätschen.' },
        laurenz: { pose: 'supportFrontStraddle', text: 'Vorschwung (3): vorne grätschen.' },
        nico:    { pose: 'supportFrontStraddle', text: 'Vorschwung (3): vorne grätschen.' },
      },
    },
    {
      title: 'Landen im Grätschsitz',
      note: 'Kein dritter Rückschwung: alle vier landen gleichzeitig im Grätschsitz. Simon bleibt im Kipphang.',
      p: {
        leon:    { pose: 'straddleSit', text: 'Im Grätschsitz landen.' },
        julian:  { pose: 'straddleSit', text: 'Im Grätschsitz landen.' },
        laurenz: { pose: 'straddleSit', text: 'Im Grätschsitz landen.' },
        nico:    { pose: 'straddleSit', text: 'Im Grätschsitz landen.' },
      },
    },
  ],
});
