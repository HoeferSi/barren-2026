// Phase 8. Bildfelder siehe Kommentar oben in js/choreo.js.
// C16: Wer gerade kein Solo hat, versteckt sich in der Hocke hinter einem Barren oder schläft.
CHOREO.phases.push({
  name: 'Solo Simon',
  bilder: [
    {
      title: 'Simons Solo-Part (Barren 1)',
      note: 'Simon turnt sein Solo an Barren 1 – Inhalt kennt er selbst. Alle anderen verstecken sich in der Hocke hinter einem Barren oder schlafen.',
      p: {
        simon:   { pose: 'support', at: 'B1', x: 1.75, dir: 1, label: 'Simons Solo-Part', text: 'Dein Solo-Part an Barren 1.' },
        laurenz: { pose: 'hide', at: 'boden', x: 9.3, dir: -1, text: 'Nach dem Solo hinter Barren 2 in der Hocke verstecken.' },
        julian:  { pose: 'hide', text: 'Weiter versteckt bleiben.' },
        nico:    { pose: 'hide', text: 'Weiter versteckt bleiben.' },
        leon:    { pose: 'sleepFloor', text: 'Weiter auf der Matte schlafen.' },
      },
    },
    {
      title: 'Simons Solo · Aufstellen fürs Iron Cross',
      note: 'Noch während Simons Solo: Julian und Nico gehen zu den Ringen (Kasten), Laurenz holt die zwei Decken. Leon wartet versteckt hinter den Ringen – er kommt später von hinten.',
      p: {
        simon:   { label: 'Simons Solo-Part', text: 'Solo zu Ende turnen.' },
        leon:    { pose: 'hide', at: 'boden', x: 4.85, dir: 1, text: 'Aufstehen und hinter den Ringen (außer Sicht) in der Hocke warten.' },
        julian:  { pose: 'stand', at: 'boden', x: 5.0, dir: 1, text: 'Aufstehen und vor den Kasten unter den Ringen stellen.' },
        nico:    { pose: 'stand', at: 'boden', x: 6.3, dir: -1, text: 'Aufstehen und zu den Ringen gehen.' },
        laurenz: { pose: 'stand', at: 'boden', x: 6.9, dir: -1, label: 'Decken holen', text: 'Aufstehen, die zwei Decken holen und zu den Ringen gehen.' },
      },
    },
  ],
});
