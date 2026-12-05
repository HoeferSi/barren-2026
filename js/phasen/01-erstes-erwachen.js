// Phase 1. Bildfelder siehe Kommentar oben in js/choreo.js.
CHOREO.phases.push({
  name: 'Erstes Erwachen', start: 0, end: 21,
  bilder: [
    {
      title: 'Schlafen', time: 0,
      note: 'Je zwei liegen auf einem Barren und tun so, als würden sie schlafen. Simon steht unter den Ringen.',
      p: {
        leon:    { pose: 'sleep', at: 'B1', x: 0.9, dir: 1, text: 'Ganz außen auf Barren 1, Kopf nach außen.' },
        julian:  { pose: 'sleep', at: 'B1', x: 2.6, dir: -1, text: 'Mittig auf Barren 1, Kopf zu den Ringen.' },
        simon:   { pose: 'stand', at: 'R', dir: 1, text: 'Steht unter den Ringen und rührt sich die ganze Phase nicht.' },
        nico:    { pose: 'sleep', at: 'B2', x: B2m(0.9), dir: -1, text: 'Rechts auf Barren 2, Kopf nach außen.' },
        laurenz: { pose: 'sleep', at: 'B2', x: B2m(2.6), dir: 1, text: 'Links auf Barren 2, Kopf zu den Ringen.' },
      },
    },
    {
      title: 'Leon & Nico strecken sich',
      note: 'Leon und Nico wachen gleichzeitig auf: aufsetzen und die Arme nach oben recken, gähnen.',
      p: {
        leon: { pose: 'sitStretch', x: 0.15, text: 'Aufwachen: aufsetzen (ganz ans Holmende rutschen), Arme nach oben recken, gähnen. Gleichzeitig mit Nico.' },
        nico: { pose: 'sitStretch', x: B2m(0.15), text: 'Aufwachen: aufsetzen (ganz ans Holmende rutschen), Arme nach oben recken, gähnen. Gleichzeitig mit Leon.' },
      },
    },
    {
      title: 'Julian & Laurenz strecken sich',
      note: 'Julian und Laurenz wachen auf und strecken sich. Leon und Nico sitzen schon ruhig im Grätschsitz.',
      p: {
        leon:    { pose: 'straddleSit', text: 'Arme runter, ruhig im Grätschsitz sitzen.' },
        nico:    { pose: 'straddleSit', text: 'Arme runter, ruhig im Grätschsitz sitzen.' },
        julian:  { pose: 'sitStretch', x: 3.35, text: 'Aufwachen: aufsetzen (ganz ans Holmende rutschen), Arme nach oben recken, gähnen. Gleichzeitig mit Laurenz.' },
        laurenz: { pose: 'sitStretch', x: B2m(3.35), text: 'Aufwachen: aufsetzen (ganz ans Holmende rutschen), Arme nach oben recken, gähnen. Gleichzeitig mit Julian.' },
      },
    },
    {
      title: 'Alle im Grätschsitz',
      p: {
        julian:  { pose: 'straddleSit', text: 'Arme runter, ruhig im Grätschsitz sitzen.' },
        laurenz: { pose: 'straddleSit', text: 'Arme runter, ruhig im Grätschsitz sitzen.' },
      },
    },
    {
      title: 'Leon & Nico: Vorschwung rein',
      note: 'Leon und Nico stützen sich vor den Oberschenkeln auf und schwingen die Beine vorne zwischen die Holme. Julian und Laurenz bleiben sitzen.',
      p: {
        leon: { pose: 'supportFront', x: 0.45, text: 'Hände vor die Oberschenkel, hochstützen, Beine vorne zwischen die Holme schwingen.' },
        nico: { pose: 'supportFront', x: B2m(0.45), text: 'Hände vor die Oberschenkel, hochstützen, Beine vorne zwischen die Holme schwingen.' },
      },
    },
    {
      title: 'Leon & Nico: Rückschwung',
      p: {
        leon: { pose: 'supportBack', text: 'Hinten raus schwingen, Arme gestreckt.' },
        nico: { pose: 'supportBack', text: 'Hinten raus schwingen, Arme gestreckt.' },
      },
    },
    {
      title: 'Leon & Nico: Grätschsitz weiter vorne',
      note: 'Im Vorschwung grätschen und vor den Händen im Grätschsitz landen – dadurch rücken Leon und Nico weiter in die Mitte.',
      p: {
        leon: { pose: 'straddleSit', x: 0.75, text: 'Vorne raus schwingen, grätschen und vor den Händen im Grätschsitz landen.' },
        nico: { pose: 'straddleSit', x: B2m(0.75), text: 'Vorne raus schwingen, grätschen und vor den Händen im Grätschsitz landen.' },
      },
    },
    {
      title: 'Julian & Laurenz: Vorschwung rein',
      note: 'Jetzt machen Julian und Laurenz es nach. Leon und Nico bleiben im Grätschsitz.',
      p: {
        julian:  { pose: 'supportFront', x: 3.05, text: 'Hände vor die Oberschenkel, hochstützen, Beine vorne zwischen die Holme schwingen.' },
        laurenz: { pose: 'supportFront', x: B2m(3.05), text: 'Hände vor die Oberschenkel, hochstützen, Beine vorne zwischen die Holme schwingen.' },
      },
    },
    {
      title: 'Julian & Laurenz: Rückschwung',
      p: {
        julian:  { pose: 'supportBack', text: 'Hinten raus schwingen, Arme gestreckt.' },
        laurenz: { pose: 'supportBack', text: 'Hinten raus schwingen, Arme gestreckt.' },
      },
    },
    {
      title: 'Julian & Laurenz: Grätschsitz weiter vorne',
      note: 'Jetzt sitzen alle vier im Grätschsitz, je zwei auf einem Barren, und schauen sich an.',
      p: {
        julian:  { pose: 'straddleSit', x: 2.75, text: 'Vorne raus schwingen, grätschen und vor den Händen im Grätschsitz landen.' },
        laurenz: { pose: 'straddleSit', x: B2m(2.75), text: 'Vorne raus schwingen, grätschen und vor den Händen im Grätschsitz landen.' },
      },
    },
    {
      title: 'Leon & Nico: Vorschwung',
      note: 'Letzter Teil vom ersten Erwachen. Leon und Nico starten: Hände neben die Hüfte, hochstützen, Vorschwung.',
      p: {
        leon: { pose: 'supportFront', x: 0.75, text: 'Hände neben die Hüfte, hochstützen und vorschwingen.' },
        nico: { pose: 'supportFront', x: B2m(0.75), text: 'Hände neben die Hüfte, hochstützen und vorschwingen.' },
      },
    },
    {
      title: 'Leon & Nico: Rückschwung',
      p: {
        leon: { pose: 'supportBack', text: 'Rückschwung.' },
        nico: { pose: 'supportBack', text: 'Rückschwung.' },
      },
    },
    {
      title: 'Leon & Nico: Vorschwung, Beine spreizen',
      p: {
        leon: { pose: 'supportFrontStraddle', text: 'Vorschwung, vorne die Beine spreizen (grätschen) und wieder schließen.' },
        nico: { pose: 'supportFrontStraddle', text: 'Vorschwung, vorne die Beine spreizen (grätschen) und wieder schließen.' },
      },
    },
    {
      title: 'Leon & Nico Rückschwung · Julian & Laurenz Vorschwung',
      note: 'Während Leon und Nico zurückschwingen, starten Julian und Laurenz mit dem Vorschwung.',
      p: {
        leon:    { pose: 'supportBack', text: 'Rückschwung.' },
        nico:    { pose: 'supportBack', text: 'Rückschwung.' },
        julian:  { pose: 'supportFront', x: 2.75, text: 'Start, wenn Leon/Nico zurückschwingen: Hände neben die Hüfte, hochstützen, vorschwingen.' },
        laurenz: { pose: 'supportFront', x: B2m(2.75), text: 'Start, wenn Leon/Nico zurückschwingen: Hände neben die Hüfte, hochstützen, vorschwingen.' },
      },
    },
    {
      title: 'Leon & Nico Grätschsitz · Julian & Laurenz Rückschwung',
      p: {
        leon:    { pose: 'straddleSit', text: 'Vorschwung, grätschen und im Grätschsitz landen. Sitzen bleiben bis zum Ende der Phase.' },
        nico:    { pose: 'straddleSit', text: 'Vorschwung, grätschen und im Grätschsitz landen. Sitzen bleiben bis zum Ende der Phase.' },
        julian:  { pose: 'supportBack', text: 'Rückschwung.' },
        laurenz: { pose: 'supportBack', text: 'Rückschwung.' },
      },
    },
    {
      title: 'Julian & Laurenz: Vorschwung, Beine spreizen',
      p: {
        julian:  { pose: 'supportFrontStraddle', text: 'Vorschwung, vorne die Beine spreizen und wieder schließen.' },
        laurenz: { pose: 'supportFrontStraddle', text: 'Vorschwung, vorne die Beine spreizen und wieder schließen.' },
      },
    },
    {
      title: 'Julian & Laurenz: Rückschwung',
      p: {
        julian:  { pose: 'supportBack', text: 'Rückschwung.' },
        laurenz: { pose: 'supportBack', text: 'Rückschwung.' },
      },
    },
    {
      title: 'Julian & Laurenz: Vorschwung zum Abgang',
      p: {
        julian:  { pose: 'supportFront', text: 'Vorschwung mit Schwung für den Abgang nach vorne.' },
        laurenz: { pose: 'supportFront', text: 'Vorschwung mit Schwung für den Abgang nach vorne.' },
      },
    },
    {
      title: 'Julian & Laurenz: Abgang seitlich fallen',
      note: 'Normaler Abgang aus dem Vorschwung nach vorne zur Seite – aber statt auf den Füßen zu landen, kippen sie waagerecht auf die Matte.',
      p: {
        julian:  { pose: 'dismountFall', at: 'boden', x: 2.9, dir: -1, y: 1.0, text: 'Aus dem Vorschwung die Füße seitlich über den Holm, dann wie eingeschlafen waagerecht auf die Matte kippen.' },
        laurenz: { pose: 'dismountFall', at: 'boden', x: 8.9, dir: 1, y: 1.0, text: 'Aus dem Vorschwung die Füße seitlich über den Holm, dann wie eingeschlafen waagerecht auf die Matte kippen.' },
      },
    },
    {
      title: 'Julian & Laurenz schlafen wieder',
      note: 'Ende vom ersten Erwachen: Leon und Nico sitzen wach im Grätschsitz, Julian und Laurenz sind auf der Matte gleich wieder eingeschlafen.',
      p: {
        julian:  { pose: 'sleepFloor', text: 'Auf der Matte neben dem Barren liegen und schlafen.' },
        laurenz: { pose: 'sleepFloor', text: 'Auf der Matte neben dem Barren liegen und schlafen.' },
      },
    },
  ],
});
