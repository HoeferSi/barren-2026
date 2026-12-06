// Phase 9. Bildfelder siehe Kommentar oben in js/choreo.js.
// C22: Die Ringe hängen tief (RINGE_TIEF, im Duo runtergelassen). Nico hilft Julian über den Kasten in den Stütz.
// Nico und Laurenz gehen nach vorne (zum Publikum) und schütteln Decken, die verdecken, was dahinter passiert:
// Leon kommt von hinten, kniet unter Julian, Julian steht auf Leons Schultern und „geht ins Iron Cross runter“.
// RINGE_TIEF ist so gewählt, dass Julians Füße im Kreuz auf den Schultern des knienden Leon stehen.
CHOREO.phases.push({
  name: 'Iron Cross',
  bilder: [
    {
      title: 'Auf den Kasten · Nico hilft hoch',
      note: 'Julian steigt auf den Kasten unter den Ringen und greift die Ringe. Nico hilft ihm hoch (Hände verschränkt als Tritt). Laurenz hält die Decken bereit.',
      p: {
        julian:  { pose: 'stepUp', at: 'K', x: 0.1, dir: 1, text: 'Auf den Kasten steigen, die Ringe greifen, mit einem Fuß in Nicos Hände steigen.' },
        nico:    { pose: 'boost', at: 'boden', x: 6.05, dir: -1, text: 'Hände verschränken, Julian einsteigen lassen und hochhelfen.' },
        laurenz: { pose: 'stand', label: 'Decken bereit', text: 'Die zwei Decken bereithalten, eine davon für Nico.' },
        simon:   { pose: 'stand', at: 'boden', x: 3.6, dir: 1, label: undefined, text: 'Nach dem Solo vom Barren runter (was Simon hier macht, ist noch offen).' },
      },
    },
    {
      title: 'Hochhelfen in den Stütz',
      p: {
        julian:  { pose: 'support', at: 'R', dir: 1, text: 'Mit Nicos Hilfe hoch in den Stütz an den Ringen.' },
        nico:    { pose: 'armsUp', text: 'Julian hochschieben bis in den Stütz.' },
      },
    },
    {
      title: 'Decken vor · Leon kommt von hinten',
      note: 'Nico und Laurenz gehen nach vorne (zum Publikum) und schütteln je eine Decke – dahinter sieht man nichts. Leon kommt von hinten unter die Ringe.',
      p: {
        nico:    { pose: 'shakeBlanket', x: 6.75, dir: -1, decke: true, label: 'Decke', text: 'Decke nehmen, nach vorne gehen und schütteln – verdeckt, was dahinter passiert.' },
        laurenz: { pose: 'shakeBlanket', x: 5.05, dir: 1, decke: true, label: 'Decke', text: 'Nach vorne gehen und die Decke schütteln – verdeckt, was dahinter passiert.' },
        leon:    { pose: 'stepA', at: 'boden', x: 5.5, dir: 1, text: 'Von hinten (hinter den Decken) unter die Ringe kommen.' },
        julian:  { text: 'Ruhig im Stütz bleiben.' },
      },
    },
    {
      title: 'Leon kniet unter Julian',
      p: {
        leon:    { pose: 'kneelHold', x: 5.9, label: 'Kniet unter Julian', text: 'Unter Julian hinknien, Hände hoch an seine Unterschenkel.' },
        nico:    { label: 'Decke', text: 'Weiter Decke schütteln.' },
        laurenz: { label: 'Decke', text: 'Weiter Decke schütteln.' },
      },
    },
    {
      title: '„Iron Cross“',
      note: 'Julian tut so, als würde er aus dem Stütz ins Iron Cross runtergehen – in Wirklichkeit steht er auf Leons Schultern. Leon hält seine Beine fest.',
      p: {
        julian:  { pose: 'crossStand', label: '„Iron Cross“', text: 'Langsam „ins Kreuz runtergehen“: Arme seitlich strecken, dabei mit den Füßen auf Leons Schultern stehen.' },
        leon:    { label: 'Trägt Julian', text: 'Julian auf den Schultern tragen, Beine festhalten, ruhig bleiben.' },
        nico:    { label: 'Decke', text: 'Decke ruhig halten.' },
        laurenz: { label: 'Decke', text: 'Decke ruhig halten.' },
      },
    },
  ],
});
