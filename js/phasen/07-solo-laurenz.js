// Phase 7. Bildfelder siehe Kommentar oben in js/choreo.js.
// C16: Wer gerade kein Solo hat, versteckt sich in der Hocke hinter einem Barren oder schläft.
CHOREO.phases.push({
  name: 'Solo Laurenz',
  bilder: [
    {
      title: 'Laurenz’ Solo-Part (Barren 2)',
      note: 'Laurenz turnt sein Solo an Barren 2 – Inhalt kennt er selbst. Alle anderen verstecken sich in der Hocke hinter einem Barren oder schlafen.',
      p: {
        laurenz: { pose: 'support', at: 'B2', x: 1.75, dir: -1, label: 'Laurenz’ Solo-Part', text: 'Dein Solo-Part an Barren 2.' },
        julian:  { pose: 'hide', front: null, text: 'Hinter Barren 1 in der Hocke verstecken.' },
        nico:    { pose: 'hide', text: 'Hinter Barren 2 in der Hocke verstecken.' },
        simon:   { pose: 'hide', x: 1.2, dir: 1, text: 'Hinter Barren 1 in der Hocke verstecken.' },
        leon:    { pose: 'sleepFloor', text: 'Weiter auf der Matte schlafen.' },
      },
    },
  ],
});
