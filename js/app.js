(function () {
  const $ = s => document.querySelector(s);
  const C = CHOREO;
  const person = id => C.persons.find(p => p.id === id);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const poseName = e => POSES[e.pose]?.name ?? e.pose;
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

  // ---------- Bilder auflösen: fehlende Angaben vom Bild davor übernehmen ----------
  const PLACE_KEYS = ['pose', 'at', 'x', 'dir', 'anchor', 'y', 'queue', 'slot'];
  const BILDER = [];
  {
    const prev = {};
    // Geräte-Änderungen (z.B. Ringhöhe) gelten ab ihrem Bild weiter
    let apps = C.apparatus;
    C.phases.forEach((ph, pi) => ph.bilder.forEach((b, bi) => {
      if (b.geraete) {
        apps = { ...apps };
        for (const [k, v] of Object.entries(b.geraete)) apps[k] = { ...apps[k], ...v };
      }
      const entries = {};
      for (const p of C.persons) {
        const own = b.p?.[p.id];
        const e = {};
        for (const k of PLACE_KEYS) e[k] = own?.[k] !== undefined ? own[k] : prev[p.id]?.[k];
        if (own?.at && own.at !== prev[p.id]?.at && own.x === undefined) e.x = undefined;
        if (own && (own.at !== undefined || own.x !== undefined) && own.queue === undefined) e.queue = e.slot = undefined;
        e.text = own?.text;
        e.label = own?.label;
        // Stirnansicht: bleibt bestehen, bis sie mit front: null beendet wird
        e.front = own?.front !== undefined ? own.front : prev[p.id]?.front;
        if (e.front) e.frontSk = placeEntry(e.front, FRONT_APPS);
        e.decke = own?.decke !== undefined ? own.decke : prev[p.id]?.decke;
        if (e.pose) entries[p.id] = e;
      }
      // Schlange hinter dem Barren (Bildtiefe), hinter dem Sitzer in seiner Blickrichtung.
      // Platz 1 = direkt hinter dem Sitzer.
      for (const e of Object.values(entries)) {
        const lead = e.queue && entries[e.queue];
        if (!lead) continue;
        lead.sk ??= placeEntry(lead, apps);
        e.dir = lead.dir ?? 1;
        e.at = 'boden';
        e.x = lead.sk.hip[0] - e.dir * (QUEUE.first + QUEUE.gap * ((e.slot ?? 1) - 1));
      }
      for (const p of C.persons) {
        const e = entries[p.id];
        if (!e) continue;
        e.changed = !prev[p.id] || PLACE_KEYS.some(k => e[k] !== prev[p.id][k]);
        e.sk ??= placeEntry(e, apps);
        prev[p.id] = e;
      }
      BILDER.push({ pi, bi, phase: ph, ...b, apps, entries });
    }));
  }

  const state = { cur: 0, focus: null, labels: true, ghost: false, tab: 'choreo' };

  // ---------- Aufbau ----------
  $('#title').textContent = C.title;
  document.title = C.title;
  $('#front-stage .scene').innerHTML = sceneFrontSVG(FRONT_APPS);

  // Bühnenbreite und -höhe aus allen Geräten und allen Figuren aller Bilder (plus Platz für Beschriftungen)
  let stageTop = 4.05;
  {
    const xs = [];
    for (const a of Object.values(C.apparatus)) xs.push(a.x - 1, a.x + (a.len ?? 0) + 1);
    for (const b of BILDER) for (const e of Object.values(b.entries)) {
      for (const pt of Object.values(e.sk)) xs.push(pt[0]);
      xs.push(e.sk.hip[0] - 0.6, e.sk.hip[0] + 0.6);
      stageTop = Math.max(stageTop, topOf(e.sk) + 0.15);
    }
    const x0 = Math.min(...xs) - 0.2, w = Math.max(...xs) + 0.2 - x0, h = stageTop + 0.3;
    $('#stage').setAttribute('viewBox', `${x0.toFixed(2)} ${(-stageTop).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`);
    $('#stage').style.aspectRatio = `${w.toFixed(2)} / ${h.toFixed(2)}`;
    $('#focus-stage').style.aspectRatio = `4.6 / ${h.toFixed(2)}`;
  }

  const focusBtns = $('#focus-buttons');
  focusBtns.innerHTML = `<button data-f="">Alle</button>` + C.persons.map(p =>
    `<button data-f="${p.id}" style="--pc:${p.color}"><span class="dot"></span>${esc(p.name)}</button>`).join('');
  focusBtns.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) setFocus(b.dataset.f || null);
  });

  // Storyboard: aktuelle Phase aufgeklappt mit nummerierten Bildern, die anderen zugeklappt
  function renderBoard() {
    const curPi = BILDER[state.cur].pi;
    $('#board').innerHTML = C.phases.map((ph, pi) => {
      const time = ph.start != null ? ` <small>${fmt(ph.start)}–${fmt(ph.end)}</small>` : '';
      const first = BILDER.findIndex(b => b.pi === pi);
      if (pi !== curPi) {
        return `<button class="board-phase closed" data-i="${first}" title="Zu ${esc(ph.name)} springen">${esc(ph.name)}${time}<small>${ph.bilder.length} Bilder</small></button>`;
      }
      return `<div class="board-phase open"><div class="board-name">${esc(ph.name)}${time}</div><div class="board-bilder">${
        BILDER.map((b, i) => b.pi === pi
          ? `<button data-i="${i}" class="${i === state.cur ? 'active' : ''}" title="${esc(b.title ?? '')}">${b.bi + 1}</button>` : '').join('')
      }</div></div>`;
    }).join('');
    const active = $('#board .board-bilder .active');
    if (active) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  $('#board').addEventListener('click', e => {
    const b = e.target.closest('button[data-i]');
    if (b) go(+b.dataset.i);
  });

  $('#prev').addEventListener('click', () => go(state.cur - 1));
  $('#next').addEventListener('click', () => go(state.cur + 1));
  // Schalter gibt es doppelt (Desktop-Leiste und Handy-Menü)
  function setOpt(key, on) {
    state[key] = on;
    $('#' + key).checked = $('#m-' + key).checked = on;
    render();
  }
  for (const key of ['labels', 'ghost']) {
    for (const id of ['#' + key, '#m-' + key]) $(id).addEventListener('change', e => setOpt(key, e.target.checked));
  }
  $('#overview').addEventListener('click', e => {
    const c = e.target.closest('.card');
    if (c) setFocus(c.dataset.p);
  });
  $('#focus-list').addEventListener('click', e => {
    const li = e.target.closest('li[data-i]');
    if (li) go(+li.dataset.i);
  });

  document.addEventListener('keydown', e => {
    if (e.target.matches('input, select, textarea') || state.tab !== 'choreo') return;
    const k = e.key.toLowerCase();
    if (k === 'arrowleft') go(state.cur - 1);
    else if (k === 'arrowright') go(state.cur + 1);
    else if (k === '0') setFocus(null);
    else if (/^[1-9]$/.test(k) && C.persons[+k - 1]) setFocus(C.persons[+k - 1].id);
    else if (k === 't') setOpt('labels', !state.labels);
    else if (k === 'g') setOpt('ghost', !state.ghost);
  });

  // ---------- Handy ----------
  const MOBILE = matchMedia('(max-width: 700px), (max-height: 500px)');

  $('#m-phase').innerHTML = C.phases.map((ph, pi) => `<option value="${pi}">${esc(ph.name)}</option>`).join('');
  $('#m-phase').addEventListener('change', e => go(BILDER.findIndex(b => b.pi === +e.target.value)));
  $('#m-bild').addEventListener('change', e => go(+e.target.value));
  $('#m-person').innerHTML = `<option value="">Alle</option>` + C.persons.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('');
  $('#m-person').addEventListener('change', e => setFocus(e.target.value || null));
  $('#m-prev').addEventListener('click', () => go(state.cur - 1));
  $('#m-next').addEventListener('click', () => go(state.cur + 1));
  $('#m-back').addEventListener('click', () => setTab('choreo'));

  const panel = $('#m-panel');
  const showPanel = on => { panel.hidden = !on; $('#m-menu').setAttribute('aria-expanded', on); };
  $('#m-menu').addEventListener('click', e => { e.stopPropagation(); showPanel(panel.hidden); });
  document.addEventListener('click', e => { if (!panel.hidden && !panel.contains(e.target)) showPanel(false); });
  panel.addEventListener('click', e => {
    const b = e.target.closest('button[data-tab]');
    if (b) { setTab(b.dataset.tab); showPanel(false); }
  });

  // Vollbild (Android); iPhone kann das für Webseiten nicht, dort bleibt der Knopf versteckt
  const root = document.documentElement;
  const canFull = !!root.requestFullscreen;
  function fullscreen() {
    root.requestFullscreen().then(() => screen.orientation?.lock?.('landscape')).catch(() => {});
  }
  if (canFull) {
    $('#m-full').hidden = $('#rotate-full').hidden = false;
    $('#m-full').addEventListener('click', () => { showPanel(false); document.fullscreenElement ? document.exitFullscreen() : fullscreen(); });
    $('#rotate-full').addEventListener('click', fullscreen);
  }
  // Hinweis zum Drehen: einmal weggeklickt bleibt er weg (für diesen Tab)
  try { if (sessionStorage.getItem('hochkant')) root.classList.add('hochkant'); } catch (e) {}
  $('#rotate-ok').addEventListener('click', () => {
    root.classList.add('hochkant');
    try { sessionStorage.setItem('hochkant', '1'); } catch (e) {}
  });

  // Wischen auf den Bühnen: nach links = nächstes Bild
  for (const id of ['#stage', '#front-stage', '#focus-stage']) {
    let t0 = null;
    $(id).addEventListener('touchstart', e => { t0 = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
    $(id).addEventListener('touchend', e => {
      if (!t0) return;
      const t = e.changedTouches[0], dx = t.clientX - t0.clientX, dy = t.clientY - t0.clientY;
      t0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(state.cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  function renderMobileBar() {
    const b = BILDER[state.cur];
    $('#m-phase').value = b.pi;
    const sel = $('#m-bild');
    if (sel.dataset.pi !== String(b.pi)) {
      sel.dataset.pi = b.pi;
      sel.innerHTML = BILDER.map((x, i) => x.pi === b.pi
        ? `<option value="${i}">${x.bi + 1}/${b.phase.bilder.length} · ${esc(x.title ?? '')}</option>` : '').join('');
    }
    sel.value = state.cur;
    $('#m-prev').disabled = state.cur === 0;
    $('#m-next').disabled = state.cur === BILDER.length - 1;
  }

  // ---------- Steuerung ----------
  function updateHash() {
    const parts = [`bild=${state.cur + 1}`];
    if (state.focus) parts.push(`fokus=${state.focus}`);
    history.replaceState(null, '', '#' + parts.join('&'));
  }

  function go(i) {
    state.cur = Math.max(0, Math.min(BILDER.length - 1, i));
    updateHash();
    render();
  }

  function setFocus(id) {
    state.focus = id && person(id) ? id : null;
    for (const b of focusBtns.children) b.classList.toggle('active', (b.dataset.f || null) === state.focus);
    $('#m-person').value = state.focus ?? '';
    $('#m-person').style.setProperty('--pc', state.focus ? person(state.focus).color : null);
    $('#focus').hidden = !state.focus;
    $('#overview').hidden = !!state.focus;
    if (state.focus) buildFocusList();
    updateHash();
    render();
  }

  function buildFocusList() {
    const p = person(state.focus);
    let html = '', lastPhase = -1;
    BILDER.forEach((b, i) => {
      const e = b.entries[p.id];
      if (!e) return;
      if (b.pi !== lastPhase) { html += `<li class="phase">${esc(b.phase.name)}</li>`; lastPhase = b.pi; }
      html += `<li data-i="${i}" class="${e.changed ? '' : 'same'}">
        <span class="time">Bild ${b.bi + 1}${b.count ? `<br>${esc(b.count)}` : ''}</span>
        <b>${esc(poseName(e))}${e.changed ? '' : ' <small>(bleibt)</small>'}</b>
        ${e.text ? `<span class="desc">${esc(e.text)}</span>` : ''}</li>`;
    });
    $('#focus-list').innerHTML = html;
    $('#focus').style.setProperty('--pc', p.color);
  }

  // ---------- Zeichnen ----------
  const labelOf = e => e.label ?? (e.queue ? '' : poseName(e));

  function figures(bild, focus, withLabels) {
    // fokussierte Person zuletzt, damit sie oben liegt
    const order = [...C.persons].sort((a, b) => (a.id === focus) - (b.id === focus));
    let out = '';
    const labels = [];
    for (const p of order) {
      const e = bild.entries[p.id];
      if (!e) continue;
      const dim = focus && p.id !== focus;
      out += `<g class="${dim ? 'dimmed' : ''}">${figureSVG(e.sk, p.color)}${e.decke ? deckeSVG(e.sk, p.color) : ''}</g>`;
      if (withLabels && !dim && labelOf(e)) labels.push({ text: labelOf(e), sk: e.labelSk ?? e.sk, color: p.color, byName: !!e.labelSk });
    }
    // gleiche Beschriftungen dicht nebeneinander nur einmal, mittig über der Gruppe
    labels.sort((a, b) => a.sk.hip[0] - b.sk.hip[0]);
    const groups = [];
    for (const l of labels) {
      const prevX = g => g.items[g.items.length - 1].sk.hip[0];
      const same = groups.find(g => g.text === l.text && l.sk.hip[0] - prevX(g) < 0.9);
      const stacked = l.byName && groups.find(g => g.items[0].byName && Math.abs(l.sk.hip[0] - prevX(g)) < 0.1);
      if (same) same.items.push(l);
      else if (stacked) { stacked.items.push(l); stacked.names = true; }
      else groups.push({ text: l.text, items: [l] });
    }
    for (const g of groups) {
      if (g.items.length === 1) { out += labelSVG(g.items[0].sk, g.text, g.items[0].color); continue; }
      if (g.names) { out += labelSVG(g.items[0].sk, g.items.map(l => l.text).join(' + '), 'var(--ink)'); continue; }
      const xs = g.items.map(l => l.sk.hip[0]);
      const sk = { ...g.items[0].sk, hip: [(Math.min(...xs) + Math.max(...xs)) / 2, 0] };
      for (const k of ['head', 'el1', 'el2', 'ha1', 'ha2', 'kn1', 'kn2', 'ft1', 'ft2']) {
        sk[k] = [0, Math.max(...g.items.map(l => l.sk[k][1]))];
      }
      out += labelSVG(sk, `${g.text} (${g.items.length}×)`, 'var(--ink)');
    }
    return out;
  }

  // Beschriftung in der Stirnansicht auf die Seite der Figur (mittig sitzend: Seite der Beine)
  const frontSide = sk => Math.abs(sk.hip[0]) > 0.05 ? Math.sign(sk.hip[0]) : Math.sign(sk.ft1[0] - sk.hip[0]) || 1;

  // Stirnansicht nur, wenn im Bild jemand eine Querbewegung macht
  const frontBild = b => ({
    entries: Object.fromEntries(Object.entries(b.entries)
      .filter(([, e]) => e.frontSk).map(([id, e]) => [id, { pose: e.front.pose, sk: e.frontSk, label: person(id).name,
        labelSk: { ...e.frontSk, hip: [frontSide(e.frontSk) * Math.max(Math.abs(e.frontSk.hip[0]), 0.6), 0] } }])),
  });

  function renderFront(b, prev) {
    const fb = frontBild(b);
    const show = Object.keys(fb.entries).length > 0;
    $('#front').hidden = !show;
    if (!show) return;
    $('#front-stage .figs').innerHTML = figures(fb, state.focus, state.labels);
    $('#front-stage .ghost').innerHTML = prev ? figures(frontBild(prev), state.focus, false) : '';
  }

  function render() {
    const b = BILDER[state.cur];
    const prev = state.ghost ? BILDER[state.cur - 1] : null;

    $('#bild-where').textContent = `${b.phase.name} · Bild ${b.bi + 1} von ${b.phase.bilder.length}` + (b.time != null ? ` · ${fmt(b.time)}` : '') + (b.count ? ` · Zählzeit ${b.count}` : '');
    $('#bild-title').textContent = b.title ?? '';
    $('#prev').disabled = state.cur === 0;
    $('#next').disabled = state.cur === BILDER.length - 1;
    renderBoard();
    renderMobileBar();
    $('#bild-note').hidden = !b.note;
    $('#bild-note').textContent = b.note ?? '';

    // Geräte können sich von Bild zu Bild ändern (Ringhöhe)
    if (b.apps !== state.apps) {
      state.apps = b.apps;
      for (const svg of ['#stage', '#focus-stage']) $(svg + ' .scene').innerHTML = sceneSVG(b.apps);
    }
    $('#stage .figs').innerHTML = figures(b, state.focus, state.labels);
    $('#stage .ghost').innerHTML = prev ? figures(prev, state.focus, false) : '';
    renderFront(b, prev);

    if (state.focus) renderFocus(b, prev);
    else renderOverview(b);
  }

  function entryHTML(e) {
    if (!e) return '<div class="what">–</div>';
    return `<div class="what">${esc(poseName(e))}${e.changed ? '' : ' <small>(bleibt)</small>'}</div>` +
      (e.text ? `<div class="desc">${esc(e.text)}</div>` : '');
  }

  function renderOverview(b) {
    $('#overview').innerHTML = C.persons.map(p =>
      `<div class="card" data-p="${p.id}" style="--pc:${p.color}"><div class="who">${esc(p.name)}</div>${entryHTML(b.entries[p.id])}</div>`).join('');
  }

  function renderFocus(b, prev) {
    const p = person(state.focus);
    const e = b.entries[p.id];
    const cx = e ? e.sk.hip[0] : 5.5;
    $('#focus-stage').setAttribute('viewBox', `${(cx - 2.3).toFixed(3)} ${(-stageTop).toFixed(2)} 4.6 ${(stageTop + 0.3).toFixed(2)}`);
    $('#focus-stage .figs').innerHTML = figures(b, p.id, state.labels);
    $('#focus-stage .ghost').innerHTML = prev ? figures(prev, p.id, false) : '';

    $('#focus-now').innerHTML = entryHTML(e);
    $('#focus-others').innerHTML = 'Gleichzeitig: ' + C.persons.filter(q => q.id !== p.id).map(q => {
      const o = b.entries[q.id];
      return `<span style="color:${q.color}">${esc(q.name)}</span> <b>${o ? esc(poseName(o)) : '–'}</b>`;
    }).join(' · ');

    const list = $('#focus-list');
    for (const li of list.querySelectorAll('li[data-i]')) {
      const on = +li.dataset.i === state.cur;
      if (on && !li.classList.contains('current')) {
        // Handy: nur in der Liste scrollen, nicht die Seite (sonst rutscht die Bühne weg)
        if (MOBILE.matches) list.scrollTop += li.getBoundingClientRect().top - list.getBoundingClientRect().top - list.clientHeight / 3;
        else li.scrollIntoView({ block: 'nearest' });
      }
      li.classList.toggle('current', on);
    }
  }

  // ---------- Posen-Katalog ----------
  const CAT_APPS = {
    barren: { type: 'barren', x: -1.6, len: 3.2, h: 1.7 },
    ringe: { type: 'ringe', x: 0, h: 2.5 },
    boden: { type: 'boden' },
  };
  const CAT_GROUPS = { boden: 'Boden', barren: 'Barren', ringe: 'Ringe', quer: 'Stirnansicht (Querbewegungen am Barren)' };

  function buildCatalog() {
    const used = {};
    for (const b of BILDER) for (const e of Object.values(b.entries)) if (e.changed) {
      used[e.pose] = (used[e.pose] ?? 0) + 1;
      if (e.front) used[e.front.pose] = (used[e.front.pose] ?? 0) + 1;
    }
    let html = '';
    for (const [app, title] of Object.entries(CAT_GROUPS)) {
      html += `<h2>${title}</h2>`;
      for (const [id, pose] of Object.entries(POSES)) {
        if (pose.app !== app) continue;
        const sk = app === 'quer'
          ? placeEntry({ pose: id, at: 'L', dir: 1 }, FRONT_APPS)
          : placeEntry({ pose: id, at: 'a', x: app === 'barren' ? 1.6 : 0, dir: 1 }, { a: CAT_APPS[app] });
        const scene = app === 'quer' ? sceneFrontSVG(FRONT_APPS) : sceneSVG({ a: CAT_APPS[app] });
        html += `<figure class="${used[id] ? 'used' : 'unused'}"><svg viewBox="-1.8 -3.7 3.6 3.95"><g class="scene">${scene}</g>${figureSVG(sk, 'var(--accent)')}</svg>
          <figcaption><b>${esc(pose.name)}</b> <code>${id}</code><br><small>${used[id] ? `verwendet in ${used[id]} Bild${used[id] > 1 ? 'ern' : ''}` : 'nicht verwendet'}</small></figcaption></figure>`;
      }
    }
    $('#catalog').innerHTML = html;
  }

  function setTab(tab) {
    state.tab = tab;
    document.querySelectorAll('button[data-tab]').forEach(x => x.classList.toggle('active', x.dataset.tab === tab));
    document.body.classList.toggle('katalog', tab === 'katalog');
    $('#tab-choreo').hidden = tab !== 'choreo';
    $('#tab-katalog').hidden = tab !== 'katalog';
    if (tab === 'katalog' && !$('#catalog').children.length) buildCatalog();
    scrollTo(0, 0);
  }
  document.querySelector('.tabs').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) setTab(b.dataset.tab);
  });

  // ---------- Start ----------
  const mb = location.hash.match(/bild=(\d+)/);
  const mf = location.hash.match(/fokus=(\w+)/);
  if (mb) state.cur = Math.max(0, Math.min(BILDER.length - 1, +mb[1] - 1));
  if (location.hash.includes('katalog')) setTab('katalog');
  setFocus(mf ? mf[1] : null);
})();
