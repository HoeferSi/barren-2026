(function () {
  const $ = s => document.querySelector(s);
  const C = CHOREO;
  const TOTAL = C.phases[C.phases.length - 1].end;
  const person = id => C.persons.find(p => p.id === id);

  const state = { t: 0, playing: false, speed: 1, focus: null, labels: true, loop: false, tab: 'choreo', camX: null };

  for (const p of C.persons) (C.ablauf[p.id] ||= []).sort((a, b) => a.t0 - b.t0);

  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const phaseAt = t => C.phases.find(ph => t >= ph.start && t < ph.end) || C.phases[C.phases.length - 1];
  const moveName = seg => MOVES[seg.move]?.name ?? seg.move;
  const moveText = seg => seg.text ?? MOVES[seg.move]?.desc ?? '';

  function stateAt(pid, t) {
    const segs = C.ablauf[pid];
    if (!segs.length) return null;
    let seg = segs[0];
    for (const s of segs) { if (s.t0 <= t) seg = s; else break; }
    const p = seg.t0 <= t ? Math.min(1, (t - seg.t0) / (seg.t1 - seg.t0)) : 0;
    const active = t >= seg.t0 && t < seg.t1;
    const next = segs.find(s => s.t0 > t);
    return { seg, p, active, next, sk: sampleSegment(seg, p, C.apparatus) };
  }

  // ---------- Aufbau ----------
  $('#title').textContent = C.title;
  document.title = C.title;
  for (const svg of ['#stage', '#focus-stage']) $(svg + ' .scene').innerHTML = sceneSVG(C.apparatus);

  const focusBtns = $('#focus-buttons');
  focusBtns.innerHTML = `<button data-f="">Alle</button>` + C.persons.map(p =>
    `<button data-f="${p.id}" style="--pc:${p.color}"><span class="dot"></span>${esc(p.name)}</button>`).join('');
  focusBtns.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) setFocus(b.dataset.f || null);
  });

  // Timeline
  const pct = t => `${(t / TOTAL) * 100}%`;
  const tracks = $('#tl-tracks');
  $('#tl-names').innerHTML = '<div></div>' + C.persons.map(p => `<div style="color:${p.color}">${esc(p.name)}</div>`).join('');
  tracks.insertAdjacentHTML('beforeend',
    `<div class="tl-row phases">${C.phases.map((ph, i) =>
      `<div class="tl-phase" data-i="${i}" style="left:${pct(ph.start)};width:${pct(ph.end - ph.start)}">${esc(ph.name)}</div>`).join('')}</div>` +
    C.persons.map(p => `<div class="tl-row" data-p="${p.id}">${C.ablauf[p.id].map((s, i) =>
      `<div class="tl-seg" data-i="${i}" style="--pc:${p.color};left:${pct(s.t0)};width:${pct(s.t1 - s.t0)}" title="${esc(moveName(s))}">${esc(moveName(s))}</div>`).join('')}</div>`).join(''));

  function seekFromEvent(e) {
    const r = tracks.getBoundingClientRect();
    setTime(((e.clientX - r.left) / r.width) * TOTAL);
  }
  tracks.addEventListener('pointerdown', e => {
    const ph = e.target.closest('.tl-phase');
    if (ph) { setTime(C.phases[ph.dataset.i].start); return; }
    tracks.setPointerCapture(e.pointerId);
    seekFromEvent(e);
    const move = ev => seekFromEvent(ev);
    const up = () => { tracks.removeEventListener('pointermove', move); tracks.removeEventListener('pointerup', up); };
    tracks.addEventListener('pointermove', move);
    tracks.addEventListener('pointerup', up);
  });

  // Übersichtskarten
  $('#overview').addEventListener('click', e => {
    const c = e.target.closest('.card');
    if (c) setFocus(c.dataset.p);
  });

  // Fokus-Ablaufliste
  $('#focus-list').addEventListener('click', e => {
    const li = e.target.closest('li[data-t]');
    if (li) setTime(+li.dataset.t);
  });

  function buildFocusList() {
    const p = person(state.focus);
    let html = '', lastPhase = null;
    C.ablauf[p.id].forEach((s, i) => {
      const ph = phaseAt(s.t0);
      if (ph !== lastPhase) { html += `<li class="phase">${esc(ph.name)}</li>`; lastPhase = ph; }
      html += `<li data-t="${s.t0}" data-i="${i}"><span class="time">${fmt(s.t0)}–${fmt(s.t1)}</span>
        <b>${esc(moveName(s))}${s.repeat > 1 ? ` (${s.repeat}×)` : ''}</b><span class="desc">${esc(moveText(s))}</span></li>`;
    });
    $('#focus-list').innerHTML = html;
    $('#focus').style.setProperty('--pc', p.color);
  }

  // ---------- Steuerung ----------
  function setFocus(id) {
    state.focus = id && person(id) ? id : null;
    state.camX = null;
    for (const b of focusBtns.children) b.classList.toggle('active', (b.dataset.f || null) === state.focus);
    for (const row of tracks.querySelectorAll('.tl-row[data-p]')) row.classList.toggle('dim', !!state.focus && row.dataset.p !== state.focus);
    $('#focus').hidden = !state.focus;
    $('#overview').hidden = !!state.focus;
    if (state.focus) buildFocusList();
    history.replaceState(null, '', state.focus ? `#fokus=${state.focus}` : location.pathname + location.search);
    render();
  }

  function setTime(t) {
    state.t = Math.max(0, Math.min(TOTAL, t));
    render();
  }

  function setPlaying(on) {
    state.playing = on;
    if (on && state.t >= TOTAL) state.t = 0;
    $('#play').textContent = on ? '❚❚' : '▶';
    last = performance.now();
  }

  $('#play').addEventListener('click', () => setPlaying(!state.playing));
  $('#speed').addEventListener('change', e => { state.speed = +e.target.value; });
  $('#loop').addEventListener('change', e => { state.loop = e.target.checked; });
  $('#labels').addEventListener('change', e => { state.labels = e.target.checked; render(); });

  document.addEventListener('keydown', e => {
    if (e.target.matches('input, select, textarea') || state.tab !== 'choreo') return;
    if (e.key === ' ') { e.preventDefault(); setPlaying(!state.playing); }
    else if (e.key === 'ArrowLeft') setTime(state.t - 1);
    else if (e.key === 'ArrowRight') setTime(state.t + 1);
    else if (e.key === '0') setFocus(null);
    else if (/^[1-9]$/.test(e.key) && C.persons[+e.key - 1]) setFocus(C.persons[+e.key - 1].id);
    else if (e.key.toLowerCase() === 't') { state.labels = !state.labels; $('#labels').checked = state.labels; render(); }
  });

  // ---------- Zeichnen ----------
  function render() {
    const t = state.t;
    const states = Object.fromEntries(C.persons.map(p => [p.id, stateAt(p.id, t)]));
    const ph = phaseAt(t);

    // Bühne: fokussierte Person zuletzt (oben) zeichnen
    const order = [...C.persons].sort((a, b) => (a.id === state.focus) - (b.id === state.focus));
    let figs = '';
    for (const p of order) {
      const st = states[p.id];
      if (!st) continue;
      const dim = state.focus && p.id !== state.focus;
      figs += `<g class="${dim ? 'dimmed' : ''}">${figureSVG(st.sk, p.color)}` +
        (state.labels && !dim ? labelSVG(st.sk, st.active ? moveName(st.seg) : p.name, p.color) : '') + '</g>';
    }
    $('#stage .figs').innerHTML = figs;

    $('#clock').textContent = fmt(t);
    $('#phase-name').textContent = ph.name;
    $('#playhead').style.left = pct(t);
    tracks.querySelectorAll('.tl-phase').forEach((el, i) => el.classList.toggle('current', C.phases[i] === ph));
    for (const row of tracks.querySelectorAll('.tl-row[data-p]')) {
      const st = states[row.dataset.p];
      const idx = C.ablauf[row.dataset.p].indexOf(st.seg);
      row.querySelectorAll('.tl-seg').forEach((el, i) => el.classList.toggle('current', st.active && i === idx));
    }

    if (state.focus) renderFocus(states);
    else renderOverview(states);
  }

  function nowHTML(st, big) {
    if (!st.active) {
      const n = st.next;
      return `<div class="what">Pause</div><div class="desc">${n ? `Gleich: <b>${esc(moveName(n))}</b> in ${Math.ceil(n.t0 - state.t)} s` : 'Fertig!'}</div>`;
    }
    const rest = Math.ceil(st.seg.t1 - state.t);
    return `<div class="what">${esc(moveName(st.seg))}${st.seg.repeat > 1 ? ` (${st.seg.repeat}×)` : ''}</div>` +
      `<div class="desc">${esc(moveText(st.seg))}</div>` +
      (big ? `<div class="bar"><span style="width:${(st.p * 100).toFixed(1)}%"></span></div><small>noch ${rest} s</small>` : '');
  }

  function renderOverview(states) {
    $('#overview').innerHTML = C.persons.map(p => {
      const st = states[p.id];
      return `<div class="card" data-p="${p.id}" style="--pc:${p.color}"><div class="who">${esc(p.name)}</div>${st ? nowHTML(st, false) : ''}</div>`;
    }).join('');
  }

  function renderFocus(states) {
    const p = person(state.focus);
    const st = states[p.id];

    // Kamera folgt der Person, weich nachgeführt
    const target = st.sk.hip[0];
    state.camX = state.camX == null ? target : state.camX + (target - state.camX) * 0.15;
    $('#focus-stage').setAttribute('viewBox', `${(state.camX - 2.3).toFixed(3)} -3.75 4.6 4.05`);
    let figs = '';
    for (const q of C.persons) {
      if (q.id === p.id) continue;
      figs += `<g class="dimmed">${figureSVG(states[q.id].sk, q.color)}</g>`;
    }
    figs += figureSVG(st.sk, p.color) + (state.labels && st.active ? labelSVG(st.sk, moveName(st.seg), p.color) : '');
    $('#focus-stage .figs').innerHTML = figs;

    $('#focus-now').innerHTML = nowHTML(st, true);
    $('#focus-now').className = 'now';
    $('#focus-next').innerHTML = st.active && st.next ? `Danach: <b>${esc(moveName(st.next))}</b> ab ${fmt(st.next.t0)}` : '';
    $('#focus-others').innerHTML = 'Gleichzeitig: ' + C.persons.filter(q => q.id !== p.id).map(q => {
      const o = states[q.id];
      return `<span style="color:${q.color}">${esc(q.name)}</span> <b>${o.active ? esc(moveName(o.seg)) : '–'}</b>`;
    }).join(' · ');

    const idx = C.ablauf[p.id].indexOf(st.seg);
    for (const li of $('#focus-list').querySelectorAll('li[data-i]')) {
      const on = st.active && +li.dataset.i === idx;
      if (on && !li.classList.contains('current') && state.playing) li.scrollIntoView({ block: 'nearest' });
      li.classList.toggle('current', on);
    }
  }

  // ---------- Katalog ----------
  const CAT_APPS = {
    barren: { type: 'barren', x: -1.6, len: 3.2, h: 1.7 },
    ringe: { type: 'ringe', x: 0, h: 2.5 },
    boden: { type: 'boden' },
  };
  const CAT_GROUPS = { boden: 'Boden', barren: 'Barren', ringe: 'Ringe' };
  const catItems = [];

  function buildCatalog() {
    let html = '';
    for (const [app, title] of Object.entries(CAT_GROUPS)) {
      html += `<h2>${title}</h2>`;
      for (const [id, m] of Object.entries(MOVES)) {
        if (m.app !== app) continue;
        const travels = id === 'gehen' || id === 'stuetzgehen';
        const seg = { move: id, at: app, x: travels ? (app === 'barren' ? 1.0 : -0.8) : (app === 'barren' ? 1.6 : 0), dir: 1, dist: travels ? 1.4 : undefined };
        const dur = id === 'schwingen' || id === 'ringschwingen' ? 3 : (MOVES[id].frames.length > 6 ? 6 : 4);
        catItems.push({ seg, dur });
        html += `<figure><svg viewBox="-1.8 -3.7 3.6 3.95"><g class="scene">${sceneSVG({ a: CAT_APPS[app] })}</g><g class="figs" data-c="${catItems.length - 1}"></g></svg>
          <figcaption><b>${esc(m.name)}</b> <code>${id}</code><br><small>${esc(m.desc)}</small></figcaption></figure>`;
      }
    }
    $('#catalog').innerHTML = html;
  }

  function renderCatalog(now) {
    document.querySelectorAll('#catalog .figs').forEach(g => {
      const it = catItems[g.dataset.c];
      const cycle = it.dur + 0.8; // kurze Pause am Ende
      const p = Math.min(1, ((now / 1000) % cycle) / it.dur);
      g.innerHTML = figureSVG(sampleSegment({ ...it.seg, at: 'a' }, p, { a: CAT_APPS[it.seg.at] }), 'var(--accent)');
    });
  }

  document.querySelector('.tabs').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    state.tab = b.dataset.tab;
    document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('active', x === b));
    $('#tab-choreo').hidden = state.tab !== 'choreo';
    $('#tab-katalog').hidden = state.tab !== 'katalog';
    if (state.tab === 'katalog' && !catItems.length) buildCatalog();
    if (state.tab !== 'choreo') setPlaying(false);
  });

  // ---------- Loop ----------
  let last = performance.now();
  function tick(now) {
    const dt = (now - last) / 1000;
    last = now;
    if (state.tab === 'katalog') renderCatalog(now);
    else if (state.playing) {
      const ph = phaseAt(state.t);
      let t = state.t + dt * state.speed;
      if (state.loop && t >= ph.end) t = ph.start;
      if (t >= TOTAL) { t = TOTAL; setPlaying(false); }
      state.t = t;
      render();
    } else if (state.focus && Math.abs(state.camX - stateAt(state.focus, state.t).sk.hip[0]) > 0.005) {
      render(); // Kamera nachziehen
    }
    requestAnimationFrame(tick);
  }

  const m = location.hash.match(/fokus=(\w+)/);
  const mt = location.hash.match(/t=([\d.]+)/);
  if (mt) state.t = Math.min(TOTAL, +mt[1]);
  setFocus(m ? m[1] : null);
  requestAnimationFrame(tick);
})();
