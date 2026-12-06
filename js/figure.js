/*
 * Kinematik und Zeichnen der Strichmännchen. Weltkoordinaten in Metern,
 * y nach oben, Boden bei y = 0. Im SVG wird y negiert.
 */
const BODY = { torso: 0.52, neck: 0.08, head: 0.11, uArm: 0.29, fArm: 0.31, thigh: 0.45, shin: 0.47 };
const POSE_KEYS = ['torso', 'head', 'uArm', 'fArm', 'uArm2', 'fArm2', 'thigh', 'shin', 'thigh2', 'shin2'];
// Verkürzung (0..1) für Glieder, die in die Bildtiefe zeigen: 1 = volle Länge
const SCALE_KEYS = ['fsTorso', 'fsArm', 'fsThigh', 'fsShin'];

function step(p, deg, len) {
  const r = (deg * Math.PI) / 180;
  return [p[0] + Math.sin(r) * len, p[1] + Math.cos(r) * len];
}
const lerp = (a, b, u) => a + (b - a) * u;
const lerpPt = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const ease = u => u * u * (3 - 2 * u);

function normalizePose(p) {
  const n = {};
  n.torso = p.torso ?? 0;
  n.head = p.head ?? n.torso;
  n.uArm = p.uArm ?? 180;
  n.fArm = p.fArm ?? n.uArm;
  n.uArm2 = p.uArm2 ?? n.uArm;
  n.fArm2 = p.fArm2 ?? (p.uArm2 != null ? n.uArm2 : n.fArm);
  n.thigh = p.thigh ?? 180;
  n.shin = p.shin ?? n.thigh;
  n.thigh2 = p.thigh2 ?? n.thigh;
  n.shin2 = p.shin2 ?? (p.thigh2 != null ? n.thigh2 : n.shin);
  for (const k of SCALE_KEYS) n[k] = p[k] ?? 1;
  return n;
}

function mirrorPose(p, dir) {
  if (dir === 1) return p;
  const m = {};
  for (const k of POSE_KEYS) m[k] = -p[k];
  for (const k of SCALE_KEYS) m[k] = p[k];
  return m;
}

function lerpPose(a, b, u) {
  const r = {};
  for (const k of [...POSE_KEYS, ...SCALE_KEYS]) r[k] = lerp(a[k], b[k], u);
  return r;
}

function skeleton(pose, hip, dir) {
  const T = BODY.torso * pose.fsTorso, UA = BODY.uArm * pose.fsArm, FA = BODY.fArm * pose.fsArm;
  const TH = BODY.thigh * pose.fsThigh, SH = BODY.shin * pose.fsShin;
  const sh = step(hip, pose.torso, T);
  const neck = step(sh, pose.head, BODY.neck);
  const head = step(neck, pose.head, BODY.head);
  const el1 = step(sh, pose.uArm, UA), ha1 = step(el1, pose.fArm, FA);
  const el2 = step(sh, pose.uArm2, UA), ha2 = step(el2, pose.fArm2, FA);
  const kn1 = step(hip, pose.thigh, TH), ft1 = step(kn1, pose.shin, SH);
  const kn2 = step(hip, pose.thigh2, TH), ft2 = step(kn2, pose.shin2, SH);
  const eye = step(step(head, pose.head, 0.02), pose.head + 90 * dir, 0.06);
  return { hip, sh, neck, head, el1, ha1, el2, ha2, kn1, ft1, kn2, ft2, eye };
}

/* Hüftposition so bestimmen, dass der Ankerpunkt (Hände / Füße) auf target liegt. */
function placeHip(pose, anchor, target, dir) {
  if (anchor === 'hip' || anchor === 'lie') return target;
  const s = skeleton(pose, [0, 0], dir);
  const ref = anchor === 'hands'
    ? [(s.ha1[0] + s.ha2[0]) / 2, (s.ha1[1] + s.ha2[1]) / 2]
    : [(s.ft1[0] + s.ft2[0]) / 2, Math.min(s.ft1[1], s.ft2[1])];
  return [target[0] - ref[0], target[1] - ref[1]];
}

function baseOf(seg, apps) {
  const app = apps[seg.at];
  if (!app || app.type === 'boden') return { x: seg.x ?? 0, handY: 0, floorY: 0 };
  // Auf dem Kasten stehen die Füße auf seiner Oberkante
  return { x: app.x + (seg.x ?? 0), handY: app.h, floorY: app.type === 'kasten' ? app.h : 0 };
}

function movesFrames(seg) {
  const m = MOVES[seg.move];
  if (!m) throw new Error(`Unbekannte Bewegung: ${seg.move}`);
  const frames = typeof m.frames === 'function' ? m.frames(seg) : m.frames;
  return frames.map(f => ({ ...f, anchor: f.anchor ?? m.anchor ?? 'feet' }));
}

function resolveFrame(f, base, dir) {
  const pose = mirrorPose(normalizePose(POSES[f.pose]), dir);
  const x = base.x + (f.dx ?? 0) * dir;
  const y = f.anchor === 'hands' ? base.handY + (f.dy ?? 0) : (f.dy ?? 0);
  return { pose, anchor: f.anchor, target: [x, y] };
}

/* Skelett einer Bewegung bei Fortschritt p (0..1). */
function sampleSegment(seg, p, apps) {
  const dir = seg.dir ?? 1;
  const base = baseOf(seg, apps);
  const frames = movesFrames(seg);
  const reps = seg.repeat ?? 1;
  const q = p >= 1 ? 1 : (p * reps) % 1;

  let i = 0;
  while (i < frames.length - 2 && q > frames[i + 1].at) i++;
  const fa = frames[i], fb = frames[Math.min(i + 1, frames.length - 1)];
  const span = fb.at - fa.at;
  const u = span > 0 ? ease(Math.min(1, Math.max(0, (q - fa.at) / span))) : 1;

  const A = resolveFrame(fa, base, dir), B = resolveFrame(fb, base, dir);
  const pose = lerpPose(A.pose, B.pose, u);
  let hip;
  if (A.anchor === B.anchor && A.anchor !== 'hip') {
    hip = placeHip(pose, A.anchor, lerpPt(A.target, B.target, u), dir);
  } else {
    hip = lerpPt(placeHip(A.pose, A.anchor, A.target, dir), placeHip(B.pose, B.anchor, B.target, dir), u);
  }
  return skeleton(pose, hip, dir);
}

/* Skelett für einen Freeze-Frame-Eintrag { pose, at, x, dir, anchor?, y? }. */
function placeEntry(e, apps) {
  const def = POSES[e.pose];
  if (!def) throw new Error(`Unbekannte Pose: ${e.pose}`);
  const dir = e.dir ?? 1;
  const pose = mirrorPose(normalizePose(def), dir);
  const anchor = e.anchor ?? def.anchor ?? 'feet';
  const base = baseOf(e, apps);
  const y = anchor === 'hands' ? base.handY
    : anchor === 'lie' ? base.handY + 0.1
    : anchor === 'hip' ? (e.y ?? 1.75) : base.floorY;
  return skeleton(pose, placeHip(pose, anchor, [base.x, y], dir), dir);
}

// ---------- SVG ----------
const P = p => `${p[0].toFixed(3)},${(-p[1]).toFixed(3)}`;

function figureSVG(s, color) {
  const limb = (a, b, c) => `M${P(a)}L${P(b)}L${P(c)}`;
  return `<g class="fig" stroke="${color}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path class="far" d="${limb(s.sh, s.el2, s.ha2)} ${limb(s.hip, s.kn2, s.ft2)}"/>
    <path class="near" d="M${P(s.hip)}L${P(s.sh)}L${P(s.neck)} ${limb(s.hip, s.kn1, s.ft1)} ${limb(s.sh, s.el1, s.ha1)}"/>
    <circle cx="${s.head[0].toFixed(3)}" cy="${(-s.head[1]).toFixed(3)}" r="${BODY.head}" fill="${color}" stroke="none"/>
    <circle cx="${s.eye[0].toFixed(3)}" cy="${(-s.eye[1]).toFixed(3)}" r="0.022" fill="#fff" stroke="none"/>
  </g>`;
}

/* Decke, die jemand vor sich hochhält und schüttelt (zum Publikum hin, verdeckt was dahinter ist). */
function deckeSVG(s, color) {
  const top = Math.max(s.ha1[1], s.ha2[1]), x = (s.ha1[0] + s.ha2[0]) / 2, w = 1.1;
  return `<path class="decke" stroke="${color}" d="M${(x - w / 2).toFixed(3)},${(-top).toFixed(3)} h${w} l0.06,${(top - 0.25).toFixed(3)} q${(-w / 4).toFixed(3)},0.08 ${(-w / 2 - 0.03).toFixed(3)},0 t${(-w / 2 - 0.03).toFixed(3)},0 z"/>`;
}

function topOf(s) {
  return Math.max(...['head', 'el1', 'el2', 'ha1', 'ha2', 'kn1', 'kn2', 'ft1', 'ft2'].map(k => s[k][1])) + 0.18;
}

function labelSVG(s, text, color) {
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<text class="label" x="${s.hip[0].toFixed(3)}" y="${(-topOf(s)).toFixed(3)}" fill="${color}">${esc}</text>`;
}

function sceneSVG(apps) {
  let out = '<line class="floor" x1="-50" y1="0" x2="50" y2="0"/>';
  for (const a of Object.values(apps)) {
    if (a.type === 'barren') {
      const x0 = a.x, x1 = a.x + a.len;
      out += `<rect class="mat" x="${x0 - 0.6}" y="-0.08" width="${a.len + 1.2}" height="0.08"/>`;
      for (const ux of [x0 + 0.45, x1 - 0.45]) {
        out += `<line class="post" x1="${ux}" y1="0" x2="${ux}" y2="${-a.h}"/>`;
        out += `<line class="foot" x1="${ux - 0.35}" y1="-0.02" x2="${ux + 0.35}" y2="-0.02"/>`;
      }
      out += `<line class="rail far" x1="${x0}" y1="${-a.h - 0.05}" x2="${x1}" y2="${-a.h - 0.05}"/>`;
      out += `<line class="rail" x1="${x0}" y1="${-a.h}" x2="${x1}" y2="${-a.h}"/>`;
    } else if (a.type === 'ringe') {
      out += `<rect class="mat" x="${a.x - 1}" y="-0.08" width="2" height="0.08"/>`;
      out += `<line class="strap" x1="${a.x - 0.04}" y1="-6" x2="${a.x - 0.04}" y2="${-a.h - 0.18}"/>`;
      out += `<line class="strap" x1="${a.x + 0.04}" y1="-6" x2="${a.x + 0.04}" y2="${-a.h - 0.18}"/>`;
      out += `<circle class="ring" cx="${a.x}" cy="${-a.h - 0.09}" r="0.09"/>`;
    } else if (a.type === 'kasten') {
      out += `<rect class="kasten" x="${a.x - a.w / 2}" y="${-a.h}" width="${a.w}" height="${a.h}"/>`;
      out += `<text class="app-label small" x="${a.x}" y="${(-a.h / 2 + 0.04).toFixed(3)}">${a.label}</text>`;
      continue;
    } else if (a.type === 'hebel') {
      // Hebel zum Verstellen der Ringhöhe (an der Wand/Säule): Säule, Drehpunkt, Griff
      out += `<line class="post" x1="${a.x}" y1="0" x2="${a.x}" y2="${-a.h - 0.25}"/>`;
      out += `<line class="lever" x1="${a.x}" y1="${-a.h}" x2="${a.x - 0.22}" y2="${-a.h - 0.18}"/>`;
      out += `<circle class="rail-dot" cx="${a.x}" cy="${-a.h}" r="0.035"/>`;
      out += `<text class="app-label small" x="${a.x - 0.06}" y="${(-a.h * 0.55).toFixed(3)}" text-anchor="end">${a.label}</text>`;
      continue;
    }
    if (a.label) {
      const lx = a.type === 'barren' ? a.x + a.len / 2 : a.x;
      out += `<text class="app-label" x="${lx}" y="0.22">${a.label}</text>`;
    }
  }
  return out;
}

/* Stirnansicht eines Barrens: Blick in Längsrichtung (von hinten, in Blickrichtung der Turner).
 * Die beiden Holme sind Punkte; links/rechts aus Sicht der Turner. */
const FRONT_APPS = {
  L: { type: 'rail', x: -0.23, h: 1.7 },
  R: { type: 'rail', x: 0.23, h: 1.7 },
};

function sceneFrontSVG(apps) {
  let out = '<line class="floor" x1="-50" y1="0" x2="50" y2="0"/>';
  out += '<rect class="mat" x="-1.5" y="-0.08" width="3" height="0.08"/>';
  for (const [id, a] of Object.entries(apps)) {
    out += `<line class="post" x1="${a.x * 1.6}" y1="0" x2="${a.x}" y2="${-a.h}"/>`;
    out += `<circle class="rail-dot" cx="${a.x}" cy="${-a.h - 0.03}" r="0.035"/>`;
    out += `<text class="app-label" x="${a.x * 4}" y="0.22">${id === 'L' ? 'links' : 'rechts'}</text>`;
  }
  return out;
}
