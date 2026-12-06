// Phase 2. Bildfelder siehe Kommentar oben in js/choreo.js.
CHOREO.phases.push({
  name: 'Trio-Part 1',
  bilder: [
    {
      title: 'Simon springt an die Ringe',
      note: 'Jetzt legt Simon los. Julian und Laurenz schlafen weiter, Leon und Nico sitzen im Grätschsitz.',
      p: {
        simon: { pose: 'hang', text: 'Hochspringen und die Ringe greifen, Streckhang.' },
      },
    },
    {
      title: 'Simon: Hochziehen gebückt',
      p: {
        simon: { pose: 'pikeRise', text: 'Hüfte abwinkeln und die Beine nach oben ziehen, Oberkörper kippt nach hinten (kein Frontlever).' },
      },
    },
    {
      title: 'Simon: Sturzhang',
      p: {
        simon: { pose: 'inverted', text: 'Kopfüber in den gestreckten Sturzhang.' },
      },
    },
    {
      title: 'Simon: Kipphang',
      p: {
        simon: { pose: 'pikeInverted', text: 'Kopf bleibt unten, Hüfte abknicken, bis die Beine waagerecht sind – wie ein L.' },
      },
    },
    {
      title: 'Simon: Kippe in den Stütz',
      p: {
        simon: { pose: 'support', text: 'Aus dem Kipphang Kippe hoch in den Stütz an den Ringen.' },
      },
    },
    {
      title: 'Trio: Winkelstütz & Krähe',
      note: 'Sobald Simon oben im Stütz ist, steigen Leon und Nico ein: Simon im Winkelstütz (L-Sit), Leon und Nico in der Krähe.',
      p: {
        simon: { pose: 'lsit', text: 'Im Stütz an den Ringen die Beine gestreckt nach vorne heben: Winkelstütz.' },
        leon:  { pose: 'crow', x: 0.75, text: 'Hände auf die Holme, Arme beugen, Schultern vor die Hände, Knie auf die Oberarme, Füße abheben: Krähe.' },
        nico:  { pose: 'crow', x: B2m(0.75), text: 'Hände auf die Holme, Arme beugen, Schultern vor die Hände, Knie auf die Oberarme, Füße abheben: Krähe.' },
      },
    },
    {
      title: 'Rolle vorwärts: Vorbereitung',
      note: 'Rolle vorwärts auf allen Geräten gleichzeitig.',
      p: {
        leon:  { pose: 'rollPrep', x: 1.35, text: 'Hände vorne auf die Holme, Schultern vor die Hände, Hüfte hoch bis direkt über die Hände.' },
        nico:  { pose: 'rollPrep', x: B2m(1.35), text: 'Hände vorne auf die Holme, Schultern vor die Hände, Hüfte hoch bis direkt über die Hände.' },
        simon: { pose: 'ringRollPrep', text: 'Schultern nach vorne, Hüfte beugen und direkt über die Ringe bringen.' },
      },
    },
    {
      title: 'Rolle vorwärts: Hüfte oben / unter den Ringen',
      p: {
        leon:  { pose: 'rollTop', text: 'Arme beugen, Schultern tief vor den Händen, Hüfte darüber, Beine gestreckt in die Luft.' },
        nico:  { pose: 'rollTop', text: 'Arme beugen, Schultern tief vor den Händen, Hüfte darüber, Beine gestreckt in die Luft.' },
        simon: { pose: 'pikeInverted', text: 'Nach vorne durchgerollt: Hüfte unter den Ringen, Beine zum Gesicht (Kipphang).' },
      },
    },
    {
      title: 'Rolle vorwärts: Landen',
      p: {
        leon:  { pose: 'straddleSit', x: 1.9, text: 'Weiterrollen und vorne im Grätschsitz landen.' },
        nico:  { pose: 'straddleSit', x: B2m(1.9), text: 'Weiterrollen und vorne im Grätschsitz landen.' },
        simon: { pose: 'support', text: 'Kleine Kippe zurück in den Stütz.' },
      },
    },
    {
      title: 'Simon springt ab · Leon & Nico Vorschwung',
      note: 'Simon springt von den Ringen. Leon und Nico schwingen noch zweimal.',
      p: {
        simon: { pose: 'crouch', at: 'R', dir: 1, text: 'Von den Ringen abspringen und weich landen.' },
        leon:  { pose: 'supportFront', x: 1.9, text: 'Hände neben die Hüfte, hochstützen, Vorschwung (1).' },
        nico:  { pose: 'supportFront', x: B2m(1.9), text: 'Hände neben die Hüfte, hochstützen, Vorschwung (1).' },
      },
    },
    {
      title: 'Simon geht zu Laurenz · Rückschwung',
      p: {
        simon: { pose: 'stepA', at: 'boden', x: 6.7, dir: 1, text: 'Zu Laurenz rüber gehen (Barren 2).' },
        leon:  { pose: 'supportBack', text: 'Rückschwung (1).' },
        nico:  { pose: 'supportBack', text: 'Rückschwung (1).' },
      },
    },
    {
      title: 'Simon weckt Laurenz · Vorschwung',
      note: 'Simon weckt zuerst Laurenz – dort, wo Nico gleich abgeht.',
      p: {
        simon:   { pose: 'wake', x: 7.6, dir: 1, text: 'Laurenz am Kopf wecken.' },
        laurenz: { pose: 'sitStretch', text: 'Aufwachen: aufsetzen und strecken.' },
        leon:    { pose: 'supportFront', text: 'Vorschwung (2).' },
        nico:    { pose: 'supportFront', text: 'Vorschwung (2).' },
      },
    },
    {
      title: 'Simon geht zu Julian · Rückschwung',
      p: {
        simon:   { pose: 'stepB', x: 6.2, dir: -1, text: 'Weiter zu Julian (Barren 1) gehen.' },
        laurenz: { pose: 'stand', text: 'Aufstehen, Platz für Nico machen.' },
        leon:    { pose: 'supportBack', text: 'Rückschwung (2).' },
        nico:    { pose: 'supportBack', text: 'Rückschwung (2).' },
      },
    },
    {
      title: 'Simon weckt Julian · Leon landet, Nico geht ab',
      p: {
        simon:   { pose: 'wake', x: 4.2, text: 'Julian am Kopf wecken.' },
        julian:  { pose: 'sitStretch', text: 'Aufwachen: aufsetzen und strecken.' },
        laurenz: { pose: 'stepA', x: 6.6, dir: -1, text: 'Rüber zu Barren 1 gehen.' },
        leon:    { pose: 'straddleSit', text: 'Vorschwung, grätschen und im Grätschsitz landen.' },
        nico:    { pose: 'dismountFall', at: 'boden', x: 8.95, dir: -1, y: 1.0, text: 'Vorschwung und Abgang: seitlich waagerecht auf die Matte kippen.' },
      },
    },
    {
      title: 'Nico wacht von selbst auf · Aufstellen',
      note: 'Leon rutscht ein Stück nach hinten. Laurenz, Simon und Julian stellen sich hinter dem Barren hinter Leon auf und lassen zwischen Simon und Julian einen Platz für Nico frei. Nico wacht von selbst auf.',
      p: {
        leon:    { pose: 'straddleSit', x: 1.85, text: 'Im Grätschsitz ein kleines Stück nach hinten rutschen – so weit, dass die Rolle genau am Barrenende landet.' },
        laurenz: { pose: 'stand', queue: 'leon', slot: 1, text: 'Hinter dem Barren direkt hinter Leon anstellen, Blick in Leons Richtung.' },
        simon:   { pose: 'stand', queue: 'leon', slot: 2, text: 'Hinter dem Barren hinter Laurenz anstellen, Platz 2, Blick in Leons Richtung.' },
        julian:  { pose: 'stand', queue: 'leon', slot: 4, text: 'Hinter dem Barren ganz hinten anstellen (springt als Letzter), Blick in Leons Richtung.' },
        nico:    { pose: 'sitStretch', text: 'Von selbst aufwachen: aufsetzen und strecken.' },
      },
    },
    {
      title: 'Aufgestellt am Barren 1',
      note: 'Alle stehen hinter Barren 1 und schauen in dieselbe Richtung wie Leon. Reihenfolge hinter Leon: Laurenz, Simon, Nico, Julian (Julian immer zuletzt).',
      p: {
        nico: { pose: 'stand', queue: 'leon', slot: 3, text: 'Rüberkommen und hinter Simon einreihen, Blick in Leons Richtung.' },
      },
    },
  ],
});
