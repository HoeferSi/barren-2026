/*
 * Posen- und Bewegungsbibliothek.
 * Freeze-Frames nutzen nur POSES. MOVES (unten) sind für den späteren
 * Abspiel-Modus gedacht und werden gerade nicht angezeigt.
 *
 * Winkel in Grad, absolut (nicht relativ zum Elternglied), Blickrichtung nach rechts:
 *     0 = nach oben,  90 = nach vorne,  180 = nach unten,  270 = nach hinten
 * Zwischen zwei Posen wird linear interpoliert – OHNE Umbruch bei 360°.
 * Damit lässt sich die Drehrichtung steuern: Beine von 180 nach 360 gehen
 * "hinten hoch" (z.B. in den Handstand), von 180 nach 0 "vorne hoch".
 *
 * Glieder: torso (Hüfte→Schulter), head, uArm/fArm (Ober-/Unterarm),
 * thigh/shin (Ober-/Unterschenkel). uArm2/fArm2/thigh2/shin2 = Glieder auf der
 * abgewandten Seite (fehlen sie, gleich wie die nahe Seite).
 * fsTorso/fsArm/fsThigh/fsShin: Verkürzung 0..1 für Glieder, die in die Bildtiefe zeigen
 * (z. B. Querbewegungen am Barren in der Seitenansicht).
 */
/*
 * name   = Anzeige-Name, app = Gruppe im Katalog
 * anchor = woran die Pose festgemacht wird: 'feet' (Füße am Boden, Standard),
 *          'hands' (Hände am Holm / Ring), 'hip' (Flug, Hüfthöhe über y),
 *          'lie' (liegt mit der Hüfte auf dem Gerät)
 */
const POSES = {
  // ---------- Boden ----------
  stand:    { name: 'Stehen', app: 'boden', torso: 0, uArm: 172, uArm2: 190, thigh: 176, thigh2: 186 },
  armsUp:   { name: 'Arme hoch', app: 'boden', torso: 0, uArm: 0, thigh: 180 },
  reach:    { name: 'Arme vorhoch', app: 'boden', torso: 0, uArm: 25, thigh: 180 },
  jumpPrep: { name: 'Absprung (Ausholen)', app: 'boden', torso: 25, head: 15, uArm: 225, fArm: 215, thigh: 140, shin: 210 },
  crouch:   { name: 'Landung (Hocke)', app: 'boden', torso: 35, head: 20, uArm: 110, fArm: 95, thigh: 95, shin: 205 },
  stepA:    { name: 'Schritt', app: 'boden', torso: 0, uArm: 205, fArm: 195, uArm2: 155, fArm2: 140, thigh: 160, shin: 170, thigh2: 205, shin2: 215 },
  stepB:    { name: 'Schritt (anderes Bein)', app: 'boden', torso: 0, uArm: 155, fArm: 140, uArm2: 205, fArm2: 195, thigh: 205, shin: 215, thigh2: 160, shin2: 170 },
  wake:     { name: 'Wecken', app: 'boden', torso: 40, head: 70, uArm: 135, fArm: 150, uArm2: 150, fArm2: 165, thigh: 170, shin: 185, thigh2: 192, shin2: 200 },
  boost:    { name: 'Räuberleiter (Hände halten)', app: 'boden', torso: 20, head: 10, uArm: 160, fArm: 95, thigh: 160, shin: 195 },
  stepUp:   { name: 'Einsteigen (Räuberleiter)', app: 'boden', torso: 0, uArm: 10, fArm: 5, uArm2: 20, fArm2: 10, thigh: 100, shin: 185, thigh2: 180 },
  carry:    { name: 'Tragen (auf den Schultern)', app: 'boden', torso: 0, uArm: 25, fArm: 345, uArm2: 35, fArm2: 355, thigh: 178, thigh2: 182 },
  lever:    { name: 'Hebel bedienen', app: 'boden', torso: 8, head: 20, uArm: 140, fArm: 100, uArm2: 150, fArm2: 110, thigh: 172, thigh2: 190 },
  shakeBlanket: { name: 'Decke schütteln', app: 'boden', torso: 0, uArm: 55, fArm: 75, uArm2: 65, fArm2: 85, thigh: 172, thigh2: 190 },
  kneelHold: { name: 'Kniestand (trägt auf den Schultern)', app: 'boden', torso: 0, uArm: 20, fArm: 355, uArm2: 30, fArm2: 5, thigh: 150, shin: 268, thigh2: 152, shin2: 272 },
  hide:     { name: 'Versteckt (kauern)', app: 'boden', torso: 75, head: 115, uArm: 170, fArm: 160, thigh: 178, shin: 270, thigh2: 182, shin2: 272 },
  flight:   { name: 'Flugphase', app: 'boden', anchor: 'hip', torso: -25, head: -15, uArm: 60, fArm: 40, thigh: 150 },
  saltoTuck: { name: 'Salto (gehockt)', app: 'boden', anchor: 'hip', torso: 180, head: 175, uArm: 290, fArm: 330, thigh: 225, shin: 350 },
  // Rolle vorwärts am Boden, Mitte: gehockt, Schultern am Boden, Hüfte oben (Anker 'hip', y ≈ 0,62)
  floorRoll: { name: 'Rolle vorwärts (Boden)', app: 'boden', anchor: 'hip', torso: 150, head: 200, uArm: 220, fArm: 300, thigh: 205, shin: 335 },
  // Stand auf den Holmen: eine Hand auf der Schulter des Partners (vorne), die andere winkt
  standWave: { name: 'Winken (Hand auf Schulter)', app: 'boden', torso: 0, uArm: 20, fArm: 345, uArm2: 85, fArm2: 95, thigh: 176, thigh2: 184 },
  sleepFloor: { name: 'Schlafen (Matte)', app: 'boden', anchor: 'lie', torso: 270, head: 264, uArm: 55, fArm: 110, uArm2: 100, fArm2: 95, thigh: 40, shin: 140, thigh2: 92, shin2: 94 },

  // ---------- Barren (Hände am Holm) ----------
  sleep:         { name: 'Schlafen', app: 'barren', anchor: 'lie', torso: 270, head: 264, uArm: 55, fArm: 110, uArm2: 180, fArm2: 175, thigh: 40, shin: 140, thigh2: 92, shin2: 94 },
  sleepStretch:  { name: 'Strecken (liegend)', app: 'barren', anchor: 'lie', torso: 270, head: 266, uArm: 282, fArm: 278, uArm2: 290, fArm2: 286, thigh: 92, shin: 93, thigh2: 90, shin2: 91 },
  straddleSit:   { name: 'Grätschsitz', app: 'barren', anchor: 'lie', torso: 5, head: 0, uArm: 160, fArm: 172, thigh: 88, shin: 92, thigh2: 92, shin2: 96 },
  sitStretch:    { name: 'Strecken', app: 'barren', anchor: 'lie', torso: -3, head: -8, uArm: 8, fArm: 5, uArm2: -6, fArm2: -9, thigh: 88, shin: 92, thigh2: 92, shin2: 96 },
  support:       { name: 'Stütz', app: 'barren', anchor: 'hands', torso: 0, uArm: 180, thigh: 180 },
  supportWalkA:  { name: 'Stützgehen', app: 'barren', anchor: 'hands', torso: -4, uArm: 192, uArm2: 170, thigh: 172, thigh2: 186 },
  supportWalkB:  { name: 'Stützgehen (andere Hand)', app: 'barren', anchor: 'hands', torso: -4, uArm: 170, uArm2: 192, thigh: 186, thigh2: 172 },
  supportFront:  { name: 'Vorschwung', app: 'barren', anchor: 'hands', torso: -65, head: -50, uArm: 172, thigh: 112 },
  supportBack:   { name: 'Rückschwung', app: 'barren', anchor: 'hands', torso: 55, head: 60, uArm: 188, thigh: 245 },
  supportFrontStraddle: { name: 'Vorschwung gegrätscht', app: 'barren', anchor: 'hands', torso: -65, head: -50, uArm: 172, thigh: 104, shin: 100, thigh2: 122, shin2: 126 },
  dismountFall:  { name: 'Abgang (seitlich fallen)', app: 'barren', anchor: 'hip', torso: 268, head: 262, uArm: 200, fArm: 210, uArm2: 160, fArm2: 150, thigh: 92, shin: 94, thigh2: 98, shin2: 104 },
  lsit:          { name: 'Winkelstütz (L-Sit)', app: 'barren', anchor: 'hands', torso: -8, uArm: 182, thigh: 92 },
  handstand:     { name: 'Handstand', app: 'barren', anchor: 'hands', torso: 180, head: 180, uArm: 180, thigh: 360 },
  // Schulterstand: Oberarme liegen VOR dem Körper (Brustseite) auf den Holmen, Ellbogen seitlich gebeugt,
  // Hände greifen vor der Brust, Kopf zwischen den Holmen. Kopfüber zeigt die Brust nach 270 (siehe eye in skeleton).
  shoulderStand: { name: 'Schulterstand', app: 'barren', anchor: 'hands', torso: 180, head: 185, uArm: 270, fArm: 285, fsArm: 0.6, thigh: 360 },
  // Schulterstand gegrätscht: Beine seitlich gespreizt (quer, in der Seitenansicht nur angedeutet)
  shoulderStandStraddle: { name: 'Schulterstand gegrätscht', app: 'barren', anchor: 'hands', torso: 180, head: 185, uArm: 270, fArm: 285, fsArm: 0.6, thigh: 352, thigh2: 8, fsThigh: 0.8, fsShin: 0.8 },
  // Dip (Barrenstütz bzw. Ringstütz): Ellbogen nach hinten gebeugt, Oberkörper leicht vorgeneigt
  dip:           { name: 'Dip (unten)', app: 'barren', anchor: 'hands', torso: 15, head: 5, uArm: 228, fArm: 178, thigh: 190, shin: 205 },
  crow:          { name: 'Krähe', app: 'barren', anchor: 'hands', torso: 110, head: 100, uArm: 200, fArm: 180, thigh: 140, shin: 280 },
  rollPrep:      { name: 'Rolle: Vorbereitung', app: 'barren', anchor: 'hands', torso: 120, head: 165, uArm: 250, fArm: 215, thigh: 225, shin: 232 },
  rollTop:       { name: 'Rolle: Hüfte hoch', app: 'barren', anchor: 'hands', torso: 190, head: 165, uArm: 255, fArm: 200, thigh: 300, shin: 300 },
  uaHangFront:   { name: 'Oberarmhang: Vorschwung', app: 'barren', anchor: 'hands', torso: -45, head: -40, uArm: 90, fArm: 90, thigh: 135 },
  uaHangBack:    { name: 'Oberarmhang: Rückschwung', app: 'barren', anchor: 'hands', torso: 45, head: 50, uArm: 90, fArm: 90, thigh: 225 },
  barCandle:     { name: 'Kerze (Sturzhang im Barren)', app: 'barren', anchor: 'hands', torso: -180, head: -180, uArm: 0, thigh: 0 },
  barSkinCat:    { name: 'Skin the Cat (Füße zum Boden)', app: 'barren', anchor: 'hands', torso: 25, head: 40, uArm: 330, fArm: 330, thigh: 130, shin: 212 },
  uaRollBack:    { name: 'Rolle rückwärts (Oberarme)', app: 'barren', anchor: 'hands', torso: 175, head: 180, uArm: 90, fArm: 90, thigh: 300, shin: 300 },

  // Seitenansicht-Näherungen für Querbewegungen (Details in der Stirnansicht)
  railProne: { name: 'Bauchlage quer', app: 'barren', anchor: 'lie', torso: 90, head: 120, fsTorso: 0.2, uArm: 170, fArm: 180, fsArm: 0.35, thigh: 270, shin: 270, fsThigh: 0.2, fsShin: 0.2 },
  railProneDown: { name: 'Seitliche Rolle: Bauchlage, Kopf unter dem Barren', app: 'barren', anchor: 'lie', torso: 180, head: 185, fsTorso: 0.45, uArm: 185, fArm: 200, fsArm: 0.5, thigh: 245, shin: 250, thigh2: 115, shin2: 110, fsThigh: 0.75, fsShin: 0.75 },
  railRollOver: { name: 'Abrollen über den Holm', app: 'barren', anchor: 'lie', torso: 180, head: 185, uArm: 5, fArm: 0, thigh: 0, shin: 355, fsThigh: 0.9, fsShin: 0.85 },
  floorSit:  { name: 'Sitzen (gelandet)', app: 'boden', anchor: 'lie', torso: -5, uArm: 0, fArm: 5, uArm2: 10, fArm2: 15, thigh: 160, shin: 180, fsThigh: 0.2, fsShin: 0.2 },
  railSit:   { name: 'Seitsitz', app: 'barren', anchor: 'lie', torso: 0, uArm: 172, fArm: 178, uArm2: 188, fArm2: 182, thigh: 175, fsThigh: 0.2, shin: 180, thigh2: 185, shin2: 182 },

  // ---------- Stirnansicht (Blick längs zum Barren), definiert mit Blick nach rechts ----------
  qSideSit:  { name: 'Seitsitz', app: 'quer', anchor: 'lie', torso: 0, uArm: 195, fArm: 175, thigh: 90, shin: 180 },
  qProneFlat: { name: 'Bauchlage quer', app: 'quer', anchor: 'lie', torso: 100, head: 105, uArm: 20, fArm: 200, thigh: 270, shin: 270 },
  qProneDown: { name: 'Bauchlage quer, Kopf unter dem Holm', app: 'quer', anchor: 'lie', torso: 125, head: 135, uArm: 30, fArm: 210, thigh: 280, shin: 280 },
  qRollOver: { name: 'Abrollen vorwärts', app: 'quer', anchor: 'lie', torso: 165, head: 175, uArm: 345, fArm: 345, thigh: 330, shin: 320 },
  qLandSit:  { name: 'Landen im Sitzen', app: 'quer', anchor: 'lie', torso: -10, head: -5, uArm: 330, fArm: 340, thigh: 88, shin: 92 },
  qRailStand: { name: 'Stand quer auf beiden Holmen', app: 'quer', anchor: 'hip', torso: 0, uArm: 160, uArm2: 200, thigh: 166, thigh2: 194 },

  // ---------- Ringe (Hände am Ring) ----------
  hang:         { name: 'Streckhang', app: 'ringe', anchor: 'hands', torso: 0, uArm: 0, thigh: 180 },
  hangFront:    { name: 'Schaukeln vorne', app: 'ringe', anchor: 'hands', torso: -35, head: -30, uArm: -32, thigh: 145 },
  hangBack:     { name: 'Schaukeln hinten', app: 'ringe', anchor: 'hands', torso: 35, head: 45, uArm: 32, thigh: 215 },
  pullUp:       { name: 'Klimmzug (oben)', app: 'ringe', anchor: 'hands', torso: 0, uArm: 160, fArm: 10, thigh: 182, shin: 188 },
  hangPike:     { name: 'Hangwinkel', app: 'ringe', anchor: 'hands', torso: 0, uArm: 0, thigh: 90 },
  tuckHang:     { name: 'Hockhang', app: 'ringe', anchor: 'hands', torso: -15, uArm: -5, thigh: 50, shin: 175 },
  invertedTuck: { name: 'Gehockter Sturzhang', app: 'ringe', anchor: 'hands', torso: -165, head: -165, uArm: -5, thigh: -80, shin: -5 },
  inverted:     { name: 'Sturzhang', app: 'ringe', anchor: 'hands', torso: -180, head: -180, uArm: 0, thigh: 0 },
  invertedPike: { name: 'Gebückter Sturzhang', app: 'ringe', anchor: 'hands', torso: -180, head: -180, uArm: 0, thigh: -155 },
  pikeInverted:  { name: 'Kipphang', app: 'ringe', anchor: 'hands', torso: -180, head: -180, uArm: 0, thigh: -90 },
  pikeRise:      { name: 'Hochziehen gebückt', app: 'ringe', anchor: 'hands', torso: -95, head: -95, uArm: 15, thigh: -5 },
  dislocate:     { name: 'Streckumschwung rückwärts (Strecken)', app: 'ringe', anchor: 'hands', torso: -170, head: -170, uArm: -10, thigh: -20 },
  hangBackHigh:  { name: 'Schaukeln hinten (hoch)', app: 'ringe', anchor: 'hands', torso: 75, head: 85, uArm: 75, thigh: 255 },
  // Skin the Cat, Endposition: Hang rücklings (Arme hinter dem Körper, Füße unten)
  germanHang:    { name: 'Hang rücklings (Skin the Cat)', app: 'ringe', anchor: 'hands', torso: 20, head: 35, uArm: 330, fArm: 330, thigh: 185, shin: 185 },
  ringRollPrep:  { name: 'Rolle: Hüfte über die Ringe', app: 'ringe', anchor: 'hands', torso: 120, head: 165, uArm: 250, fArm: 215, thigh: 215, shin: 180 },
  crossStand:    { name: 'Iron Cross (Trick: steht auf Schultern)', app: 'ringe', anchor: 'hands', torso: 0, uArm: 85, fArm: 90, fsArm: 0.15, thigh: 178, thigh2: 182 },
  fakeCross:     { name: 'Iron Cross (Trick: kniet auf Schultern)', app: 'ringe', anchor: 'hands', torso: 0, uArm: 85, fArm: 90, fsArm: 0.15, thigh: 180, shin: 270, fsShin: 0.8 },
};

/* Gangarten mit variabler Strecke: Schritte werden aus seg.dist erzeugt. */
function stepFrames(dist, stepLen, still, a, b) {
  const n = Math.max(2, Math.round(Math.abs(dist) / stepLen));
  const frames = [];
  for (let i = 0; i <= n; i++) {
    const pose = i === 0 || i === n ? still : (i % 2 ? a : b);
    frames.push({ at: i / n, pose, dx: (dist * i) / n });
  }
  return frames;
}

/*
 * Bewegungen = Folge von Keyframes. at: 0..1 innerhalb der Bewegung.
 * anchor: 'hands' (Hände am Gerät), 'feet' (Füße am Boden), 'hip' (Flugphase,
 * dy = absolute Hüfthöhe). dx = Versatz in Blickrichtung (Meter).
 */
const MOVES = {
  // ---------- Boden ----------
  stehen: {
    name: 'Stehen', app: 'boden', anchor: 'feet',
    desc: 'Ruhig in Grundstellung stehen, Körper gespannt, Blick nach vorne.',
    frames: [{ at: 0, pose: 'stand' }, { at: 1, pose: 'stand' }],
  },
  gruss: {
    name: 'Grüßen', app: 'boden', anchor: 'feet',
    desc: 'Beide Arme gestreckt nach oben, kurz halten, wieder runter.',
    frames: [{ at: 0, pose: 'stand' }, { at: 0.3, pose: 'armsUp' }, { at: 0.7, pose: 'armsUp' }, { at: 1, pose: 'stand' }],
  },
  gehen: {
    name: 'Gehen', app: 'boden', anchor: 'feet',
    desc: 'Locker in Blickrichtung zur nächsten Position gehen.',
    frames: seg => stepFrames(seg.dist ?? 1.5, 0.35, 'stand', 'stepA', 'stepB'),
  },

  // ---------- Barren ----------
  aufsprung: {
    name: 'Aufsprung in den Stütz', app: 'barren',
    desc: 'Zwischen den Holmen stehen, Hände auf die Holme, abspringen und in den Stütz drücken. Arme gestreckt, Schultern tief.',
    frames: [
      { at: 0, pose: 'stand', anchor: 'feet', dx: -0.1 },
      { at: 0.2, pose: 'reach', anchor: 'feet', dx: -0.1 },
      { at: 0.4, pose: 'jumpPrep', anchor: 'feet', dx: -0.1 },
      { at: 0.75, pose: 'support', anchor: 'hands' },
      { at: 1, pose: 'support', anchor: 'hands' },
    ],
  },
  stuetz: {
    name: 'Stütz halten', app: 'barren', anchor: 'hands',
    desc: 'Gestreckter Stütz: Arme durchgedrückt, Körper gespannt, Beine geschlossen.',
    frames: [{ at: 0, pose: 'support' }, { at: 1, pose: 'support' }],
  },
  schwingen: {
    name: 'Schwingen im Stütz', app: 'barren', anchor: 'hands',
    desc: 'Aus den Schultern pendeln: Vorschwung, Rückschwung. Körper bleibt gestreckt, Arme gerade.',
    frames: [
      { at: 0, pose: 'support' }, { at: 0.25, pose: 'supportFront' }, { at: 0.5, pose: 'support' },
      { at: 0.75, pose: 'supportBack' }, { at: 1, pose: 'support' },
    ],
  },
  winkelstuetz: {
    name: 'Winkelstütz', app: 'barren', anchor: 'hands',
    desc: 'Gestreckte Beine waagerecht nach vorne heben und halten (L-Sitz).',
    frames: [{ at: 0, pose: 'support' }, { at: 0.3, pose: 'lsit' }, { at: 0.75, pose: 'lsit' }, { at: 1, pose: 'support' }],
  },
  stuetzgehen: {
    name: 'Stützgehen', app: 'barren', anchor: 'hands',
    desc: 'Im Stütz abwechselnd die Hände nach vorne setzen und so den Holm entlang wandern.',
    frames: seg => stepFrames(seg.dist ?? 1, 0.25, 'support', 'supportWalkA', 'supportWalkB'),
  },
  schulterstand: {
    name: 'Schulterstand', app: 'barren', anchor: 'hands',
    desc: 'Aus dem Rückschwung Arme beugen, Oberarme auf die Holme, Beine gestreckt nach oben. Halten, dann zurück in den Stütz.',
    frames: [
      { at: 0, pose: 'support' }, { at: 0.2, pose: 'supportBack' }, { at: 0.45, pose: 'shoulderStand' },
      { at: 0.75, pose: 'shoulderStand' }, { at: 0.9, pose: 'supportBack' }, { at: 1, pose: 'support' },
    ],
  },
  handstand: {
    name: 'Handstand', app: 'barren', anchor: 'hands',
    desc: 'Aus dem Rückschwung in den Handstand schwingen, Arme gestreckt, Körper gerade. Halten und zurückschwingen.',
    frames: [
      { at: 0, pose: 'support' }, { at: 0.2, pose: 'supportBack' }, { at: 0.45, pose: 'handstand' },
      { at: 0.75, pose: 'handstand' }, { at: 0.9, pose: 'supportBack' }, { at: 1, pose: 'support' },
    ],
  },
  wende: {
    name: 'Abgang (Wende)', app: 'barren',
    desc: 'Rückschwung, im Vorschwung über einen Holm abgehen, Hand umgreifen und sicher landen.',
    frames: [
      { at: 0, pose: 'support', anchor: 'hands' },
      { at: 0.15, pose: 'supportBack', anchor: 'hands' },
      { at: 0.4, pose: 'supportFront', anchor: 'hands' },
      { at: 0.6, pose: 'flight', anchor: 'hip', dx: 0.55, dy: 1.75 },
      { at: 0.82, pose: 'crouch', anchor: 'feet', dx: 0.85 },
      { at: 1, pose: 'stand', anchor: 'feet', dx: 0.85 },
    ],
  },

  // ---------- Ringe ----------
  anspringen: {
    name: 'Anspringen in den Hang', app: 'ringe',
    desc: 'Unter den Ringen stehen, Arme hoch, abspringen und die Ringe greifen.',
    frames: [
      { at: 0, pose: 'stand', anchor: 'feet' },
      { at: 0.25, pose: 'armsUp', anchor: 'feet' },
      { at: 0.55, pose: 'hang', anchor: 'hands' },
      { at: 1, pose: 'hang', anchor: 'hands' },
    ],
  },
  haengen: {
    name: 'Hängen', app: 'ringe', anchor: 'hands',
    desc: 'Ruhiger Streckhang, Körper gespannt.',
    frames: [{ at: 0, pose: 'hang' }, { at: 1, pose: 'hang' }],
  },
  ringschwingen: {
    name: 'Schaukeln', app: 'ringe', anchor: 'hands',
    desc: 'Im Streckhang vor und zurück schaukeln, Körper gestreckt.',
    frames: [
      { at: 0, pose: 'hang' }, { at: 0.25, pose: 'hangFront' }, { at: 0.5, pose: 'hang' },
      { at: 0.75, pose: 'hangBack' }, { at: 1, pose: 'hang' },
    ],
  },
  hangwinkel: {
    name: 'Hangwinkel', app: 'ringe', anchor: 'hands',
    desc: 'Im Hang die gestreckten Beine waagerecht nach vorne heben und halten.',
    frames: [{ at: 0, pose: 'hang' }, { at: 0.3, pose: 'hangPike' }, { at: 0.75, pose: 'hangPike' }, { at: 1, pose: 'hang' }],
  },
  sturzhang: {
    name: 'Sturzhang', app: 'ringe', anchor: 'hands',
    desc: 'Beine anhocken, rückwärts kippen bis Kopf nach unten, Beine gestreckt nach oben. Halten, langsam zurück.',
    frames: [
      { at: 0, pose: 'hang' }, { at: 0.15, pose: 'tuckHang' }, { at: 0.3, pose: 'invertedTuck' },
      { at: 0.42, pose: 'inverted' }, { at: 0.7, pose: 'inverted' }, { at: 0.82, pose: 'invertedTuck' },
      { at: 0.92, pose: 'tuckHang' }, { at: 1, pose: 'hang' },
    ],
  },
  sturzhangGebueckt: {
    name: 'Gebückter Sturzhang', app: 'ringe', anchor: 'hands',
    desc: 'Aus dem gestreckten Sturzhang die Beine gestreckt Richtung Gesicht klappen, halten, wieder strecken und zurück.',
    frames: [
      { at: 0, pose: 'hang' }, { at: 0.12, pose: 'tuckHang' }, { at: 0.24, pose: 'invertedTuck' },
      { at: 0.34, pose: 'inverted' }, { at: 0.5, pose: 'invertedPike' }, { at: 0.62, pose: 'invertedPike' },
      { at: 0.72, pose: 'inverted' }, { at: 0.82, pose: 'invertedTuck' }, { at: 0.92, pose: 'tuckHang' },
      { at: 1, pose: 'hang' },
    ],
  },
  absteigen: {
    name: 'Abspringen', app: 'ringe',
    desc: 'Ringe loslassen, weich in den Knien landen und aufrichten.',
    frames: [
      { at: 0, pose: 'hang', anchor: 'hands' },
      { at: 0.15, pose: 'hang', anchor: 'hands' },
      { at: 0.6, pose: 'crouch', anchor: 'feet' },
      { at: 1, pose: 'stand', anchor: 'feet' },
    ],
  },
};
