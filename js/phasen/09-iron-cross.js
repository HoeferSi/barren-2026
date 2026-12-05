// Phase 9. Bildfelder siehe Kommentar oben in js/choreo.js.
// ENTWURF (noch nicht 100 % klar): Julian wird per Räuberleiter in den Stütz an den Ringen gehoben,
// Laurenz verdeckt mit einer Decke, Julian "senkt" sich ins Iron Cross – kniet in Wirklichkeit auf Nicos Schultern.
// Die Ringhöhe ist in der Zeichnung unverändert (2,5 m), siehe NOTIZEN.md.
CHOREO.phases.push({
  name: 'Iron Cross',
  bilder: [
    {
      title: 'Räuberleiter',
      note: 'Leon und Nico machen eine Räuberleiter, Julian steigt mit einem Fuß hinein und greift nach den Ringen. Laurenz hält die Decke bereit.',
      p: {
        leon:    { pose: 'boost', x: 5.6, dir: 1, text: 'Räuberleiter: Hände verschränken, Julian einsteigen lassen.' },
        nico:    { pose: 'boost', x: 6.2, dir: -1, text: 'Räuberleiter: Hände verschränken, Julian einsteigen lassen.' },
        julian:  { pose: 'stepUp', text: 'Mit einem Fuß in die Räuberleiter steigen, nach den Ringen greifen.' },
        laurenz: { pose: 'stand', label: 'Decke bereit', text: 'Decke bereithalten.' },
        simon:   { pose: 'stand', at: 'boden', x: 3.6, dir: 1, label: undefined, text: 'Nach dem Solo vom Barren runter (was Simon hier macht, ist noch offen).' },
      },
    },
    {
      title: 'Hochhelfen in den Stütz',
      p: {
        julian:  { pose: 'support', at: 'R', dir: 1, text: 'Mit Hilfe hoch in den Stütz an den Ringen.' },
        leon:    { pose: 'armsUp', text: 'Julian hochschieben bis in den Stütz.' },
        nico:    { pose: 'armsUp', text: 'Julian hochschieben bis in den Stütz.' },
      },
    },
    {
      title: 'Decke hoch',
      note: 'Laurenz hält die Decke so, dass das Publikum Nico und Julians Beine nicht sieht. Nico stellt sich direkt unter Julian.',
      p: {
        laurenz: { pose: 'reach', x: 6.6, label: 'Decke', text: 'Decke hochhalten: verdeckt Nico und Julians Beine vor dem Publikum.' },
        nico:    { pose: 'carry', x: 5.9, dir: 1, text: 'Direkt unter Julian stellen, Hände bereit an seinen Beinen.' },
        leon:    { pose: 'stand', x: 5.3, text: 'Daneben stehen und sichern.' },
      },
    },
    {
      title: '„Iron Cross“',
      note: 'Julian tut so, als würde er aus dem Stütz ins Iron Cross runtergehen – in Wirklichkeit geht er in die Knie und kniet auf Nicos Schultern, die Arme seitlich zu den Ringen gestreckt.',
      p: {
        julian:  { pose: 'fakeCross', text: 'Langsam „ins Kreuz runtergehen“: Arme seitlich strecken, dabei auf Nicos Schultern knien.' },
        nico:    { text: 'Julian auf den Schultern tragen, ruhig stehen.' },
        laurenz: { text: 'Decke ruhig halten.' },
      },
    },
  ],
});
