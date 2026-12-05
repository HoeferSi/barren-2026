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
      title: 'Simons Solo · alle sammeln sich an den Ringen',
      note: 'Noch während Simons Solo stehen die anderen auf und sammeln sich unter den Ringen für das Iron Cross. Laurenz holt die Decke. Evtl. werden die Ringe vorher etwas runtergelassen (noch offen).',
      p: {
        simon:   { label: 'Simons Solo-Part', text: 'Solo zu Ende turnen.' },
        leon:    { pose: 'stand', at: 'boden', x: 5.5, dir: 1, text: 'Aufstehen und zu den Ringen gehen.' },
        julian:  { pose: 'stand', at: 'boden', x: 5.9, dir: 1, text: 'Aufstehen und unter die Ringe stellen.' },
        nico:    { pose: 'stand', at: 'boden', x: 6.3, dir: -1, text: 'Aufstehen und zu den Ringen gehen.' },
        laurenz: { pose: 'stand', at: 'boden', x: 6.9, dir: -1, label: 'Decke holen', text: 'Aufstehen, die Decke holen und zu den Ringen gehen.' },
      },
    },
  ],
});
