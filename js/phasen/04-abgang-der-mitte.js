// Phase 4. Bildfelder siehe Kommentar oben in js/choreo.js.
CHOREO.phases.push({
  name: 'Abgang der Mitte',
  bilder: [
    {
      title: 'Beine rüber',
      note: 'Die drei in der Mitte bringen gleichzeitig ein Bein zum anderen und sitzen danach quer über beiden Holmen, beide Beine auf einer Seite raus – abwechselnd links, rechts, links. Leon und Julian bleiben im Grätschsitz.',
      p: {
        laurenz: { pose: 'railSit', front: { pose: 'qSideSit', at: 'L', x: 0.23, dir: -1 },
                   text: 'Rechtes Bein rüber zum linken: quer über beide Holme sitzen, beide Beine links raus.' },
        simon:   { pose: 'railSit', front: { pose: 'qSideSit', at: 'R', x: -0.23, dir: 1 },
                   text: 'Linkes Bein rüber zum rechten: quer über beide Holme sitzen, beide Beine rechts raus.' },
        nico:    { pose: 'railSit', front: { pose: 'qSideSit', at: 'L', x: 0.23, dir: -1 },
                   text: 'Rechtes Bein rüber zum linken: quer über beide Holme sitzen, beide Beine links raus.' },
      },
    },
    {
      title: 'Auf den Bauch drehen',
      note: 'Jeder dreht sich auf den Bauch und liegt waagerecht quer über beiden Holmen – Beine gestreckt zur Seite, auf der sie vorher waren. Die Hände greifen den Holm beim Kopf.',
      p: {
        laurenz: { pose: 'railProne', front: { pose: 'qProneFlat', at: 'L', dir: 1 }, text: 'Auf den Bauch drehen: waagerecht quer über beide Holme, Beine gestreckt nach links raus, mit den Händen den rechten Holm beim Kopf greifen.' },
        simon:   { pose: 'railProne', front: { pose: 'qProneFlat', at: 'R', dir: -1 }, text: 'Auf den Bauch drehen: waagerecht quer über beide Holme, Beine gestreckt nach rechts raus, mit den Händen den linken Holm beim Kopf greifen.' },
        nico:    { pose: 'railProne', front: { pose: 'qProneFlat', at: 'L', dir: 1 }, text: 'Auf den Bauch drehen: waagerecht quer über beide Holme, Beine gestreckt nach links raus, mit den Händen den rechten Holm beim Kopf greifen.' },
      },
    },
    {
      title: 'Abrollen vorwärts',
      note: 'Alle drei rollen gleichzeitig vorwärts über den Holm beim Kopf ab – Laurenz und Nico nach rechts, Simon nach links.',
      p: {
        laurenz: { pose: 'railRollOver', front: { pose: 'qRollOver', at: 'R', dir: 1 }, text: 'Vorwärts über den rechten Holm abrollen (Kopf voraus nach außen).' },
        simon:   { pose: 'railRollOver', front: { pose: 'qRollOver', at: 'L', dir: -1 }, text: 'Vorwärts über den linken Holm abrollen (Kopf voraus nach außen).' },
        nico:    { pose: 'railRollOver', front: { pose: 'qRollOver', at: 'R', dir: 1 }, text: 'Vorwärts über den rechten Holm abrollen (Kopf voraus nach außen).' },
      },
    },
    {
      title: 'Landen im Sitzen',
      note: 'Gelandet wird auf dem Hintern neben dem Barren, Brust nach außen. Leon und Julian sitzen weiter im Grätschsitz.',
      p: {
        laurenz: { pose: 'floorSit', at: 'boden', x: 2.65, dir: 1, front: { pose: 'qLandSit', at: 'boden', x: 0.75, dir: 1 }, text: 'Außen rechts auf dem Hintern landen, Brust zeigt nach außen.' },
        simon:   { pose: 'floorSit', at: 'boden', x: 2.1, dir: 1, front: { pose: 'qLandSit', at: 'boden', x: -0.75, dir: -1 }, text: 'Außen links auf dem Hintern landen, Brust zeigt nach außen.' },
        nico:    { pose: 'floorSit', at: 'boden', x: 1.55, dir: 1, front: { pose: 'qLandSit', at: 'boden', x: 0.75, dir: 1 }, text: 'Außen rechts auf dem Hintern landen, Brust zeigt nach außen.' },
      },
    },
  ],
});
