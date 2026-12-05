// Phase 12. Bildfelder siehe Kommentar oben in js/choreo.js.
// C19 Doppelrollen (Barren 1): Immer zwei rollen gleichzeitig – einer oben auf dem Barren (Blick nach links, rollt nach links),
// einer unten am Boden (Blick nach rechts, rollt nach rechts). Während der oben rollt, springt der Nächste am rechten
// Barrenende auf und grätscht. Nach der Rolle oben seitlich runter → links unten anstellen (zum Bodenrollen);
// nach der Rolle unten nach rechts → rechts anstellen (zum Aufgrätschen). Jeder macht einmal beide Rollen.
// Start: links Leon, Julian (unten); rechts Laurenz, Simon, Nico (oben).
{
  // Plätze relativ zueinander (Barren: ab Holmanfang B1, Boden: absolut)
  const DR = {
    sit: 2.5,        // B1: Grätschsitz nach dem Aufgrätschen
    jump: 3.3,       // B1: Aufsprung in den Stütz am rechten Barrenende
    prep: 0.15,      // Hände so weit vor dem Sitzplatz (wie Gestackte Rollenphase)
    roll: 0.75,      // Länge der Rolle oben (wie Gestackte Rollenphase)
    left: 0.9,       // Boden: Platz 1 der Schlange links (Bodenrolle)
    right: 4.4,      // Boden: Platz 1 der Schlange rechts (Aufgrätschen)
    gap: 0.55,       // Abstand in den Schlangen
    floorRoll: 1.8,  // Boden: Hüfte in der Mitte der Bodenrolle
    floorUp: 2.9,    // Boden: Aufstehen nach der Bodenrolle
  };
  const B1x = CHOREO.apparatus.B1.x;
  const L = n => +(DR.left - DR.gap * (n - 1)).toFixed(2);
  const R = n => +(DR.right + DR.gap * (n - 1)).toFixed(2);
  const offX = +(B1x + DR.sit - DR.roll).toFixed(2);   // Landeplatz seitlich neben dem Barren

  const grätschen = { pose: 'straddleSit', at: 'B1', x: DR.sit, dir: -1, text: 'Vorschwingen und vor den Händen im Grätschsitz landen.' };
  const aufsprung = vor => ({ pose: 'support', at: 'B1', x: DR.jump, dir: -1, label: undefined,
    text: `Während ${vor} oben rollt: am rechten Barrenende in den Stütz springen.` });
  const rolleOben = mit => ({ pose: 'rollTop', x: DR.sit - DR.prep, label: undefined,
    text: `Rolle vorwärts auf dem Barren – gleichzeitig mit ${mit} unten.` });
  const landen = { pose: 'straddleSit', x: DR.sit - DR.roll, text: 'Nach der Rolle im Grätschsitz landen.' };
  const ab = { pose: 'crouch', at: 'boden', x: offX, dir: -1, label: 'Seitlich ab',
    text: 'Nach der Rolle seitlich vom Barren runter.' };
  const rolleUnten = mit => ({ pose: 'floorRoll', at: 'boden', x: DR.floorRoll, y: 0.62, dir: 1, label: undefined,
    text: `Rolle vorwärts am Boden (unter dem Barren) – gleichzeitig mit ${mit} oben.` });
  const aufstehen = { pose: 'stand', at: 'boden', x: DR.floorUp, dir: 1, text: 'Aus der Rolle aufstehen.' };
  const nachLinks = { pose: 'stepA', at: 'boden', x: L(1), dir: -1, label: undefined, text: 'Nach links gehen und unten anstellen (Bodenrolle).' };
  const nachRechts = n => ({ pose: 'stepB', at: 'boden', x: R(n), dir: 1, label: undefined, text: 'Nach rechts gehen und zum Aufgrätschen anstellen.' });
  const anstehenL = n => ({ pose: 'stand', at: 'boden', x: L(n), dir: 1, label: undefined, text: 'Links anstehen (Bodenrolle).' });
  const anstehenR = n => ({ pose: 'stand', at: 'boden', x: R(n), dir: -1, label: undefined, text: 'Rechts anstehen (Aufgrätschen).' });
  const fertig = (x, dir) => ({ pose: 'stand', at: 'boden', x, dir, label: undefined, text: 'Beide Rollen gemacht: stehen bleiben.' });

  CHOREO.phases.push({
    name: 'Doppelrollen',
    bilder: [
      {
        title: 'Aufstellen an Barren 1',
        note: 'Alle gehen zu Barren 1. Links unten stehen Leon und Julian (Bodenrolle), rechts am Barrenende Laurenz, Simon und Nico (Aufgrätschen). Es rollen immer zwei gleichzeitig: einer oben, einer unten.',
        p: {
          leon:    { ...anstehenL(1), text: 'Links vorne anstellen: du rollst als Erster unten.' },
          julian:  { ...anstehenL(2), text: 'Links hinter Leon anstellen.' },
          laurenz: { ...anstehenR(1), text: 'Rechts am Barrenende anstellen: du grätschst als Erster auf.' },
          simon:   { ...anstehenR(2), text: 'Rechts hinter Laurenz anstellen.' },
          nico:    { ...anstehenR(3), text: 'Rechts hinter Simon anstellen.' },
        },
      },
      {
        title: 'Laurenz grätscht auf',
        p: {
          laurenz: { ...grätschen, text: 'Am rechten Barrenende aufspringen und aufgrätschen, Blick nach links.' },
          simon:   { ...anstehenR(1), text: 'Aufrücken.' },
          nico:    { ...anstehenR(2), text: 'Aufrücken.' },
        },
      },
      // ---- Runde 1: Laurenz oben, Leon unten ----
      {
        title: 'Laurenz & Leon rollen · Simon springt auf',
        p: {
          laurenz: rolleOben('Leon'),
          leon:    rolleUnten('Laurenz'),
          simon:   aufsprung('Laurenz'),
          julian:  { ...anstehenL(1), text: 'Aufrücken.' },
          nico:    { ...anstehenR(1), text: 'Aufrücken.' },
        },
      },
      {
        title: 'Laurenz landet · Simon grätscht · Leon steht auf',
        p: { laurenz: landen, simon: grätschen, leon: aufstehen },
      },
      {
        title: 'Laurenz geht seitlich ab',
        p: { laurenz: ab },
      },
      // ---- Runde 2: Simon oben, Julian unten ----
      {
        title: 'Simon & Julian rollen · Nico springt auf',
        note: 'Laurenz geht nach links und stellt sich unten an, Leon geht nach rechts zum Aufgrätschen.',
        p: {
          simon:   rolleOben('Julian'),
          julian:  rolleUnten('Simon'),
          nico:    aufsprung('Simon'),
          laurenz: nachLinks,
          leon:    nachRechts(1),
        },
      },
      {
        title: 'Simon landet · Nico grätscht · Julian steht auf',
        p: { simon: landen, nico: grätschen, julian: aufstehen, laurenz: anstehenL(1), leon: anstehenR(1) },
      },
      {
        title: 'Simon geht seitlich ab',
        p: { simon: ab },
      },
      // ---- Runde 3: Nico oben, Laurenz unten ----
      {
        title: 'Nico & Laurenz rollen · Leon springt auf',
        p: {
          nico:    rolleOben('Laurenz'),
          laurenz: rolleUnten('Nico'),
          leon:    aufsprung('Nico'),
          simon:   nachLinks,
          julian:  nachRechts(1),
        },
      },
      {
        title: 'Nico landet · Leon grätscht · Laurenz steht auf',
        p: { nico: landen, leon: grätschen, laurenz: aufstehen, simon: anstehenL(1), julian: anstehenR(1) },
      },
      {
        title: 'Nico geht seitlich ab',
        p: { nico: ab },
      },
      // ---- Runde 4: Leon oben, Simon unten ----
      {
        title: 'Leon & Simon rollen · Julian springt auf',
        p: {
          leon:    rolleOben('Simon'),
          simon:   rolleUnten('Leon'),
          julian:  aufsprung('Leon'),
          nico:    nachLinks,
          laurenz: { ...nachRechts(1), text: 'Beide Rollen gemacht: nach rechts gehen und dort stehen bleiben.' },
        },
      },
      {
        title: 'Leon landet · Julian grätscht · Simon steht auf',
        p: { leon: landen, julian: grätschen, simon: aufstehen, nico: anstehenL(1), laurenz: fertig(R(1), -1) },
      },
      {
        title: 'Leon geht seitlich ab',
        p: { leon: ab },
      },
      // ---- Runde 5: Julian oben, Nico unten (keiner grätscht mehr auf) ----
      {
        title: 'Julian & Nico rollen',
        note: 'Letzte Doppelrolle – keiner grätscht mehr auf, alle haben dann beide Rollen gemacht.',
        p: {
          julian:  rolleOben('Nico'),
          nico:    rolleUnten('Julian'),
          leon:    { ...nachLinks, text: 'Beide Rollen gemacht: nach links gehen und dort stehen bleiben.' },
          simon:   { ...nachRechts(2), text: 'Beide Rollen gemacht: nach rechts gehen und dort stehen bleiben.' },
          laurenz: fertig(R(1), -1),
        },
      },
      {
        title: 'Julian landet · Nico steht auf',
        p: { julian: landen, nico: aufstehen, leon: fertig(L(1), 1), simon: fertig(R(2), -1) },
      },
      {
        title: 'Julian geht seitlich ab · alle durch',
        note: 'Jeder hat einmal oben und einmal unten gerollt. Wie es weitergeht, ist noch offen.',
        p: { julian: ab },
      },
    ],
  });
}
