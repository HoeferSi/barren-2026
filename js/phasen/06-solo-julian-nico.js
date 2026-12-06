// Phase 6. Bildfelder siehe Kommentar oben in js/choreo.js.
// C15: Nico turnt das Solo gespiegelt zu Julian (B2m). Leon & Laurenz schlafen auf der Matte, Simon steht.
// C21: Währenddessen lassen Simon (Hebel, links bei Barren 1) und Laurenz (zieht an den Ringen) die Ringe auf RINGE_TIEF runter.
// Der Salto geht quer zum Barren Richtung Publikum: für Julian in der Stirnansicht nach rechts
// (Blick nach rechts → Publikum rechts von ihm), für Nico (Blick nach links) zu seiner linken Seite.
CHOREO.phases.push({
  name: 'Solo Julian & Nico',
  bilder: [
    {
      title: 'Seitliche Rolle',
      note: 'Solo-Part von Julian und Nico, beide gleichzeitig und gespiegelt. Seitliche Rolle – ihr wisst, was ihr macht. Zwischendurch: Bauchlage quer, Kopf und Schultern schräg unter dem Barren (ca. 20–45°), Beine gegrätscht.',
      p: {
        julian: { pose: 'railProneDown', label: 'Seitliche Rolle', front: { pose: 'qProneDown', at: 'R', dir: 1 },
                  text: 'Seitliche Rolle: zwischendurch auf dem Bauch quer über den Holmen, Kopf und Schultern schräg unter dem Barren, Beine gegrätscht.' },
        nico:   { pose: 'railProneDown', label: 'Seitliche Rolle',
                  text: 'Seitliche Rolle: zwischendurch auf dem Bauch quer über den Holmen, Kopf und Schultern schräg unter dem Barren, Beine gegrätscht.' },
        simon:   { pose: 'stepA', at: 'boden', x: 4.95, dir: -1, text: 'Zum Hebel gehen (links, Seite Barren 1) – die Ringe werden während des Duos runtergelassen.' },
        laurenz: { pose: 'stepB', at: 'boden', x: 6.6, dir: -1, text: 'Aufstehen und zu den Ringen gehen.' },
      },
    },
    {
      title: 'Schulterstand',
      p: {
        julian: { pose: 'shoulderStand', x: 1.15, front: null, text: 'Vor sich greifen (Hände vor der Brust), dann Kopf zwischen die Holme, Oberarme auf die Holme, hoch in den Schulterstand.' },
        nico:   { pose: 'shoulderStand', x: B2m(1.15), text: 'Vor sich greifen (Hände vor der Brust), dann Kopf zwischen die Holme, Oberarme auf die Holme, hoch in den Schulterstand.' },
        simon:   { pose: 'lever', x: 4.85, text: 'Hebel lösen, damit sich die Ringe verstellen lassen.' },
        laurenz: { pose: 'hang', at: 'R', dir: 1, label: 'Ringe runterziehen', text: 'Hochspringen, die Ringe greifen und mit dem Körpergewicht nach unten ziehen.' },
      },
    },
    {
      title: 'Abrollen · Vorschwung im Oberarmhang',
      note: 'Nach vorne abrollen und die Beine unter dem Barren durchschwingen lassen – geschwungen wird auf den Oberarmen. Die Ringe sind jetzt unten.',
      geraete: { R: { h: RINGE_TIEF } },
      p: {
        simon:   { pose: 'lever', text: 'Sobald die Ringe unten sind: Hebel wieder feststellen.' },
        laurenz: { pose: 'hang', label: 'Ringe unten halten', text: 'Die Ringe unten halten, bis Simon den Hebel festgestellt hat.' },
        julian: { pose: 'uaHangFront', x: 1.7, text: 'Nach vorne abrollen, Beine unter dem Barren durchschwingen: Vorschwung im Oberarmhang.' },
        nico:   { pose: 'uaHangFront', x: B2m(1.7), text: 'Nach vorne abrollen, Beine unter dem Barren durchschwingen: Vorschwung im Oberarmhang.' },
      },
    },
    {
      title: 'Rückschwung im Oberarmhang',
      p: {
        julian: { pose: 'uaHangBack', text: 'Ein Rückschwung im Oberarmhang.' },
        simon:   { pose: 'hide', x: 1.2, dir: 1, text: 'Hinter Barren 1 in der Hocke verstecken.' },
        laurenz: { pose: 'hide', at: 'boden', x: 9.3, dir: -1, text: 'Hinter Barren 2 in der Hocke verstecken.' },
        nico:   { pose: 'uaHangBack', text: 'Ein Rückschwung im Oberarmhang.' },
      },
    },
    {
      title: 'Vorschwung im Oberarmhang',
      p: {
        julian: { pose: 'uaHangFront', text: 'Vorschwung – Beine hoch zum Kopf ziehen.' },
        nico:   { pose: 'uaHangFront', text: 'Vorschwung – Beine hoch zum Kopf ziehen.' },
      },
    },
    {
      title: 'Rolle rückwärts',
      p: {
        julian: { pose: 'uaRollBack', text: 'Aus dem Vorschwung die Beine über den Kopf ziehen: Rolle rückwärts.' },
        nico:   { pose: 'uaRollBack', text: 'Aus dem Vorschwung die Beine über den Kopf ziehen: Rolle rückwärts.' },
      },
    },
    {
      title: 'Aufstehen auf dem Barren',
      note: 'Nach der Rolle rückwärts stehen beide auf den Holmen auf, Blick zum Publikum.',
      p: {
        julian: { pose: 'stand', x: 1.2, anchor: 'hip', y: 2.62, front: { pose: 'qRailStand', at: 'boden', x: 0, y: 2.62, dir: 1 },
                  text: 'Auf beiden Holmen aufstehen (ein Fuß pro Holm), zum Publikum drehen.' },
        nico:   { pose: 'stand', x: B2m(1.2), anchor: 'hip', y: 2.62, text: 'Auf beiden Holmen aufstehen (ein Fuß pro Holm), zum Publikum drehen.' },
      },
    },
    {
      title: 'Salto vorwärts zum Publikum',
      p: {
        julian: { pose: 'saltoTuck', y: 2.3, front: { pose: 'saltoTuck', at: 'boden', x: 0.9, y: 2.3, dir: 1 },
                  text: 'Salto vorwärts vom Barren runter, Richtung Publikum.' },
        nico:   { pose: 'saltoTuck', y: 2.3, text: 'Salto vorwärts vom Barren runter, Richtung Publikum.' },
      },
    },
    {
      title: 'Landen',
      p: {
        julian: { pose: 'crouch', at: 'boden', x: 1.8, anchor: null, front: { pose: 'crouch', at: 'boden', x: 1.2, dir: 1 },
                  text: 'Vor dem Barren (zum Publikum hin) landen.' },
        nico:   { pose: 'crouch', at: 'boden', x: 10.0, anchor: null, text: 'Vor dem Barren (zum Publikum hin) landen.' },
      },
    },
  ],
});
