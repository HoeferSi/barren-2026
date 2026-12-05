// Phase 13. Bildfelder siehe Kommentar oben in js/choreo.js.
// C20 Finale: alle auf ihre gewohnten Plätze (wie Erstes Erwachen / Schneller Teil 2: Leon & Julian B1 gegenüber,
// B2 gespiegelt – Nico ↔ Leon, Laurenz ↔ Julian), Simon an die Ringe. V–R–V, im Vorschwung mit den Füßen auf den
// Holmen landen, aufstehen, zusammenrücken, Hand auf die Schulter des Partners, winken. Simon: Klimmzug, rückwärts
// fallen lassen (Salto), schläft unter den Ringen.
{
  // Plätze auf B1 (B2 per B2m gespiegelt): Stütz, Landung auf den Holmen, Stehen nebeneinander
  const F = { leon: 0.75, julian: 2.75, landIn: 0.25, standGap: 0.5 };
  const mid = (F.leon + F.julian) / 2;
  const land = { leon: F.leon + F.landIn, julian: F.julian - F.landIn };
  const stand = { leon: mid - F.standGap / 2, julian: mid + F.standGap / 2 };
  const RAIL_HIP_CROUCH = 2.17, RAIL_HIP_STAND = 2.62;   // Hüfthöhe beim Hocken / Stehen auf den Holmen

  const alle = (pose, text) => ({ leon: { pose, text }, julian: { pose, text }, laurenz: { pose, text }, nico: { pose, text } });
  const holm = (pose, y, xs, text) => ({
    leon:    { pose, anchor: 'hip', y, x: xs.leon, text },
    julian:  { pose, anchor: 'hip', y, x: xs.julian, text },
    nico:    { pose, anchor: 'hip', y, x: B2m(xs.leon), text },
    laurenz: { pose, anchor: 'hip', y, x: B2m(xs.julian), text },
  });

  CHOREO.phases.push({
    name: 'Finale',
    bilder: [
      {
        title: 'Alle auf ihre Plätze',
        note: 'Alle laufen auf ihre gewohnten Plätze: Leon bleibt links an Barren 1, Julian geht rechts an Barren 1, Nico und Laurenz gespiegelt an Barren 2, Simon an die Ringe.',
        p: {
          leon:    { pose: 'stand', at: 'boden', x: 1.1, dir: 1, label: undefined, text: 'Stehen bleiben – du bist schon an deinem Platz.' },
          julian:  { pose: 'stepA', at: 'boden', x: 3.1, dir: 1, label: undefined, text: 'Rechts an Barren 1 gehen (Seite bei den Ringen).' },
          simon:   { pose: 'stepB', at: 'boden', x: 5.5, dir: 1, label: undefined, text: 'Zu den Ringen gehen.' },
          laurenz: { pose: 'stepA', at: 'boden', x: 6.9, dir: 1, label: undefined, text: 'Zu Barren 2 gehen (Seite bei den Ringen).' },
          nico:    { pose: 'stepB', at: 'boden', x: 7.8, dir: 1, label: undefined, text: 'Zu Barren 2 gehen (rechte Seite, außen).' },
        },
      },
      {
        title: 'Aufsprung · Simon an die Ringe',
        note: 'Alle vier springen gleichzeitig in den Stütz, Leon und Julian schauen sich an, Barren 2 gespiegelt. Simon greift die Ringe.',
        p: {
          leon:    { pose: 'support', at: 'B1', x: F.leon, dir: 1, text: 'Aufsprung in den Stütz, Blick zu Julian.' },
          julian:  { pose: 'support', at: 'B1', x: F.julian, dir: -1, text: 'Aufsprung in den Stütz, Blick zu Leon.' },
          nico:    { pose: 'support', at: 'B2', x: B2m(F.leon), dir: -1, text: 'Aufsprung in den Stütz, Blick zu Laurenz.' },
          laurenz: { pose: 'support', at: 'B2', x: B2m(F.julian), dir: 1, text: 'Aufsprung in den Stütz, Blick zu Nico.' },
          simon:   { pose: 'hang', at: 'R', dir: 1, text: 'Ringe greifen, ruhig im Streckhang hängen.' },
        },
      },
      { title: 'Vorschwung (1)', p: alle('supportFront', 'Vorschwung (1).') },
      { title: 'Rückschwung (1)', p: alle('supportBack', 'Rückschwung (1).') },
      { title: 'Vorschwung (2)', p: alle('supportFront', 'Vorschwung (2) – gleich auf den Holmen landen.') },
      {
        title: 'Landen auf den Holmen · Simon zieht sich hoch',
        note: 'Aus dem Vorschwung mit den Füßen auf den Holmen landen (ein Fuß pro Holm). Simon zieht sich an den Ringen hoch.',
        p: {
          ...holm('crouch', RAIL_HIP_CROUCH, land, 'Aus dem Vorschwung mit den Füßen auf den Holmen landen (ein Fuß pro Holm).'),
          simon: { pose: 'pullUp', text: 'Hochziehen an den Ringen.' },
        },
      },
      {
        title: 'Aufstehen · Hand auf die Schulter · Simon fällt rückwärts',
        note: 'Auf den Holmen aufstehen, zusammenrücken, dem Partner die Hand auf die Schulter legen. Simon lässt sich rückwärts fallen – saltomäßig.',
        p: {
          ...holm('stand', RAIL_HIP_STAND, stand, 'Aufstehen, zum Partner rücken, Hand auf seine Schulter legen, Blick ins Publikum.'),
          simon: { pose: 'saltoTuck', at: 'boden', x: 5.6, y: 1.5, text: 'Ringe loslassen und rückwärts fallen lassen (Salto rückwärts).' },
        },
      },
      {
        title: 'Winken · Simon schläft',
        note: 'Die vier oben auf den Barren winken ins Publikum, Simon liegt unter den Ringen und schläft. Ende.',
        p: {
          ...holm('standWave', RAIL_HIP_STAND, stand, 'Hand auf der Schulter lassen, mit der anderen ins Publikum winken.'),
          simon: { pose: 'sleepFloor', at: 'boden', x: 5.9, text: 'Unter den Ringen liegen und schlafen.' },
        },
      },
    ],
  });
}
