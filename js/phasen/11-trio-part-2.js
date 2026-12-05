// Phase 11. Bildfelder siehe Kommentar oben in js/choreo.js.
// C18: Simon an B2 turnt gespiegelt zu Julian an B1 (Simon steht auf Laurenz' Platz, B2m). Laurenz macht an den Ringen dasselbe.
// Alle drei gleichzeitig. Leon & Nico bleiben versteckt.
CHOREO.phases.push({
  name: 'Trio-Part 2',
  bilder: [
    {
      title: 'Aufsprung in den Stütz',
      note: 'Simon springt an Barren 2 in den Stütz (gespiegelt zu Julian), Laurenz springt an den Ringen in den Stütz – die Ringe hängen dafür etwas niedriger (noch offen).',
      p: {
        simon:   { pose: 'support', at: 'B2', x: B2m(2.75), dir: 1, text: 'Aufsprung in den Stütz (gespiegelt zu Julian).' },
        laurenz: { pose: 'support', at: 'R', dir: 1, text: 'Hochspringen in den Stütz an den Ringen.' },
        julian:  { pose: 'support', text: 'Im Stütz bleiben.' },
      },
    },
    {
      title: 'Dip',
      note: 'Alle drei gleichzeitig: Blick ins Publikum, runter in den Dip.',
      p: {
        julian:  { pose: 'dip', text: 'Blick ins Publikum, Arme beugen: runter in den Dip.' },
        simon:   { pose: 'dip', text: 'Blick ins Publikum, Arme beugen: runter in den Dip.' },
        laurenz: { pose: 'dip', text: 'Blick ins Publikum, Arme beugen: runter in den Dip.' },
      },
    },
    {
      title: 'Hochdrücken',
      p: {
        julian:  { pose: 'support', text: 'Aus dem Dip wieder hochdrücken in den Stütz.' },
        simon:   { pose: 'support', text: 'Aus dem Dip wieder hochdrücken in den Stütz.' },
        laurenz: { pose: 'support', text: 'Aus dem Dip wieder hochdrücken in den Stütz.' },
      },
    },
    {
      title: 'Schulterstand gegrätscht',
      note: 'Alle drei gehen in den Schulterstand – Laurenz an den Ringen auch – und grätschen die Beine.',
      p: {
        julian:  { pose: 'shoulderStandStraddle', text: 'Schulterstand, Beine gegrätscht.' },
        simon:   { pose: 'shoulderStandStraddle', text: 'Schulterstand, Beine gegrätscht.' },
        laurenz: { pose: 'shoulderStandStraddle', text: 'Schulterstand an den Ringen, Beine gegrätscht.' },
      },
    },
    {
      title: 'Nach vorne durchfallen',
      note: 'Alle drei fallen gleichzeitig nach vorne durch: Julian und Simon rollen in den Oberarmhang ab und schwingen die Beine unter dem Barren durch, Laurenz rollt vorwärts in den Hang.',
      p: {
        julian:  { pose: 'uaHangFront', x: 2.2, text: 'Nach vorne abrollen, Beine unter dem Barren durchschwingen: Vorschwung im Oberarmhang.' },
        simon:   { pose: 'uaHangFront', x: B2m(2.2), text: 'Nach vorne abrollen, Beine unter dem Barren durchschwingen: Vorschwung im Oberarmhang.' },
        laurenz: { pose: 'hangFront', text: 'Nach vorne durch die Ringe abrollen in den Hang, vorschaukeln.' },
      },
    },
    {
      title: 'Runtergehen',
      note: 'Aus dem Vorschwung einfach runter auf den Boden.',
      p: {
        julian:  { pose: 'stand', at: 'boden', x: 0.6 + 2.2, text: 'Aus dem Vorschwung im Oberarmhang runter auf den Boden, zwischen den Holmen stehen.' },
        simon:   { pose: 'stand', at: 'boden', x: 7.7 + B2m(2.2), text: 'Aus dem Vorschwung im Oberarmhang runter auf den Boden, zwischen den Holmen stehen.' },
        laurenz: { pose: 'stand', at: 'boden', x: 5.9, text: 'Aus dem Hang runter auf den Boden.' },
      },
    },
  ],
});
