// Phase 3. Bildfelder siehe Kommentar oben in js/choreo.js.
CHOREO.phases.push({
  name: 'Gestackte Rollenphase',
  bilder: [
    {
      title: 'Leon: Rolle Vorbereitung',
      note: 'Wiederholungsmuster: Leon rollt zuerst. Während der Rolle des Vorderen grätscht der Nächste auf und rollt danach selbst – jeder landet hinter dem Vorderen.',
      p: {
        leon: { pose: 'rollPrep', x: 2.0, text: 'Rolle vorwärts: Hände vor, Hüfte über die Hände.' },
      },
    },
    {
      title: 'Leon rollt · Laurenz grätscht auf',
      p: {
        leon:    { pose: 'rollTop', text: 'Rolle vorwärts: Hüfte hoch.' },
        laurenz: { pose: 'straddleSit', at: 'B1', x: 1.3, text: 'Während Leon rollt: hochspringen und voll aufgrätschen.' },
      },
    },
    {
      title: 'Leon landet · Laurenz: Vorbereitung',
      p: {
        leon:    { pose: 'straddleSit', x: 2.6, text: 'Genau am vorderen Barrenende im Grätschsitz landen.' },
        laurenz: { pose: 'rollPrep', x: 1.45, text: 'Rolle vorwärts: Hände vor, Hüfte über die Hände.' },
      },
    },
    {
      title: 'Laurenz rollt · Nico grätscht auf',
      p: {
        laurenz: { pose: 'rollTop', text: 'Rolle vorwärts: Hüfte hoch.' },
        nico:    { pose: 'straddleSit', at: 'B1', x: 0.75, text: 'Während Laurenz rollt: hochspringen und voll aufgrätschen.' },
      },
    },
    {
      title: 'Laurenz landet · Nico: Vorbereitung',
      p: {
        laurenz: { pose: 'straddleSit', x: 2.05, text: 'Direkt hinter Leon im Grätschsitz landen.' },
        nico:    { pose: 'rollPrep', x: 0.9, text: 'Rolle vorwärts: Hände vor, Hüfte über die Hände.' },
      },
    },
    {
      title: 'Nico rollt · Simon grätscht auf',
      p: {
        nico:  { pose: 'rollTop', text: 'Rolle vorwärts: Hüfte hoch.' },
        simon: { pose: 'straddleSit', at: 'B1', x: 0.2, text: 'Während Nico rollt: hochspringen und voll aufgrätschen.' },
      },
    },
    {
      title: 'Nico landet · Simon: Vorbereitung',
      p: {
        nico:  { pose: 'straddleSit', x: 1.5, text: 'Direkt hinter Laurenz im Grätschsitz landen.' },
        simon: { pose: 'rollPrep', x: 0.35, text: 'Rolle vorwärts: Hände vor, Hüfte über die Hände.' },
      },
    },
    {
      title: 'Simon rollt · Julian grätscht auf',
      p: {
        simon:  { pose: 'rollTop', text: 'Rolle vorwärts: Hüfte hoch.' },
        julian: { pose: 'straddleSit', at: 'B1', x: 0.4, text: 'Während Simon rollt: hochspringen und voll aufgrätschen. Keine Rolle!' },
      },
    },
    {
      title: 'Simon landet · alle auf Barren 1',
      note: 'Alle fünf sitzen gestapelt im Grätschsitz auf Barren 1: Leon vorne am Ende, dann Laurenz, Nico, Simon, Julian.',
      p: {
        simon: { pose: 'straddleSit', x: 0.95, text: 'Direkt hinter Nico im Grätschsitz landen.' },
      },
    },
  ],
});
