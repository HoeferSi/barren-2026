// Phase 11. Bildfelder siehe Kommentar oben in js/choreo.js.
// C18: Julian links an B1 (Blick nach rechts), Simon gespiegelt rechts an B2 (Blick nach links, Laurenz' Platz, B2m).
// Laurenz macht an den Ringen dasselbe. Alle drei gleichzeitig.
// C23: Während des Vorschwungs nach dem Schulterstand grätschen Leon (B1, von links) und Nico (B2, von rechts) auf,
// rollen nach, Oberarmhang-Vorschwung, Kerze im Barren, Skin the Cat auf den Boden. Danach direkt das Finale.
// TR: Plätze auf B1 (B2 per B2m gespiegelt) – Julian/Simon im Stütz, Leon/Nico Grätschsitz am äußeren Ende,
// Rolle = 0,55 m nach vorne (wie im Solo: Schulterstand → Oberarmhang).
const TR = { stuetz: 0.75, sitz: 0.25, prep: 0.15, rolle: 0.55 };

CHOREO.phases.push({
  name: 'Trio-Part 2',
  bilder: [
    {
      title: 'Aufsprung in den Stütz',
      note: 'Simon springt rechts an Barren 2 in den Stütz, Blick nach links (gespiegelt zu Julian, der links an Barren 1 nach rechts schaut). Laurenz springt an den (tiefen) Ringen in den Stütz.',
      p: {
        simon:   { pose: 'support', at: 'B2', x: B2m(TR.stuetz), dir: -1, text: 'Aufsprung in den Stütz rechts außen, Blick nach links (gespiegelt zu Julian).' },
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
      title: 'Nach vorne durchfallen · Leon & Nico grätschen auf',
      note: 'Julian und Simon rollen in den Oberarmhang ab und schwingen die Beine unter dem Barren durch, Laurenz rollt vorwärts in den Hang. Gleichzeitig grätschen Leon (Barren 1, von links) und Nico (Barren 2, von rechts) auf.',
      p: {
        julian:  { pose: 'uaHangFront', x: TR.stuetz + TR.rolle, text: 'Nach vorne abrollen, Beine unter dem Barren durchschwingen: Vorschwung im Oberarmhang.' },
        simon:   { pose: 'uaHangFront', x: B2m(TR.stuetz + TR.rolle), text: 'Nach vorne abrollen, Beine unter dem Barren durchschwingen: Vorschwung im Oberarmhang.' },
        laurenz: { pose: 'hangFront', text: 'Nach vorne durch die Ringe abrollen in den Hang, vorschaukeln.' },
        leon:    { pose: 'straddleSit', at: 'B1', x: TR.sitz, dir: 1, text: 'Am linken Ende von Barren 1 hochspringen und aufgrätschen (Grätschsitz).' },
        nico:    { pose: 'straddleSit', at: 'B2', x: B2m(TR.sitz), dir: -1, text: 'Am rechten Ende von Barren 2 hochspringen und aufgrätschen (Grätschsitz).' },
      },
    },
    {
      title: 'Runtergehen · Leon & Nico: Rolle Vorbereitung',
      note: 'Julian, Simon und Laurenz gehen einfach runter auf den Boden. Leon und Nico machen die Rolle nach.',
      p: {
        julian:  { pose: 'stand', at: 'boden', x: 0.6 + TR.stuetz + TR.rolle, text: 'Aus dem Vorschwung im Oberarmhang runter auf den Boden, zwischen den Holmen stehen.' },
        simon:   { pose: 'stand', at: 'boden', x: 7.7 + B2m(TR.stuetz + TR.rolle), text: 'Aus dem Vorschwung im Oberarmhang runter auf den Boden, zwischen den Holmen stehen.' },
        laurenz: { pose: 'stand', at: 'boden', x: 5.9, text: 'Aus dem Hang runter auf den Boden.' },
        leon:    { pose: 'rollPrep', x: TR.sitz + TR.prep, text: 'Rolle vorwärts: Hände vor, Hüfte über die Hände.' },
        nico:    { pose: 'rollPrep', x: B2m(TR.sitz + TR.prep), text: 'Rolle vorwärts: Hände vor, Hüfte über die Hände.' },
      },
    },
    {
      title: 'Leon & Nico rollen · Julian & Simon gehen raus',
      p: {
        leon:    { pose: 'rollTop', text: 'Rolle vorwärts: Hüfte hoch, Oberarme auf die Holme.' },
        nico:    { pose: 'rollTop', text: 'Rolle vorwärts: Hüfte hoch, Oberarme auf die Holme.' },
        julian:  { pose: 'stepA', x: 3.1, dir: 1, text: 'Unter dem Barren nach rechts rausgehen (Platz für Leons Schwung).' },
        simon:   { pose: 'stepA', x: 7.3, dir: -1, text: 'Unter dem Barren nach links rausgehen, Richtung Ringe (Platz für Nicos Schwung).' },
      },
    },
    {
      title: 'Leon & Nico: Vorschwung im Oberarmhang',
      p: {
        leon:    { pose: 'uaHangFront', x: TR.sitz + TR.prep + TR.rolle, text: 'Nach vorne abrollen, Beine unter dem Barren durchschwingen: Vorschwung im Oberarmhang.' },
        nico:    { pose: 'uaHangFront', x: B2m(TR.sitz + TR.prep + TR.rolle), text: 'Nach vorne abrollen, Beine unter dem Barren durchschwingen: Vorschwung im Oberarmhang.' },
      },
    },
    {
      title: 'Leon & Nico: Kerze im Barren',
      note: 'Von unten an die Holme hängen: Hände greifen die Holme, Körper kopfüber gestreckt zwischen den Holmen (Kerze).',
      p: {
        leon:    { pose: 'barCandle', text: 'Hände an die Holme, von unten dranhängen und kopfüber in die Kerze strecken.' },
        nico:    { pose: 'barCandle', text: 'Hände an die Holme, von unten dranhängen und kopfüber in die Kerze strecken.' },
      },
    },
    {
      title: 'Leon & Nico: Skin the Cat auf den Boden',
      p: {
        leon:    { pose: 'barSkinCat', text: 'Rückwärts durchdrehen (Skin the Cat), Füße hinten auf den Boden.' },
        nico:    { pose: 'barSkinCat', text: 'Rückwärts durchdrehen (Skin the Cat), Füße hinten auf den Boden.' },
      },
    },
  ],
});
