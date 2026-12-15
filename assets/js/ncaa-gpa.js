/* =========================================================================
   NCAA CORE GPA CALCULATOR. Wording: assets/data/ncaa-gpa.js. Courses: assets/data/course-catalog.js.
   Quality points = grade points x units, for every course with a grade. Core GPA = total quality points / total units.
   Saves on this device only (localStorage "moeller-ex-ncaa-core-gpa"). Nothing is sent anywhere.
   ========================================================================= */
(function(){
  'use strict';
  const D = NCAA_GPA, T = D.text;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = (t, o) => Object.keys(o).reduce((s, k) => s.split('{' + k + '}').join(o[k]), t);
  const CAT = (typeof COURSE_CATALOG !== 'undefined' ? COURSE_CATALOG : []);
  const byId = {}; CAT.forEach(c => { byId[c.id] = c; });
  const pts = g => { const s = D.scale.find(x => x.grade === g); return s ? s.points : null; };
  const num = x => Math.round(x * 1000) / 1000;
  const R = (typeof COURSE_RULES !== 'undefined' && COURSE_RULES.programs) ? COURSE_RULES.programs.find(p => p.id === 'ncaa') : null;
  const root = document.getElementById('nc-root');
  if(!root) return;

  let state = {v: 1, rows: []}, storageOK = true, saveTimer = 0;
  function load(){
    let raw = null;
    try{ localStorage.setItem(D.storeKey + '-probe', '1'); localStorage.removeItem(D.storeKey + '-probe'); raw = localStorage.getItem(D.storeKey); }catch(e){ storageOK = false; }
    if(!raw) return;
    try{ const o = JSON.parse(raw); if(o && Array.isArray(o.rows)) state.rows = o.rows.filter(r => r && typeof r.b === 'string').map(r => ({b:r.b, c:typeof r.c === 'string' ? r.c : '', n:typeof r.n === 'string' ? r.n : '', g:typeof r.g === 'string' ? r.g : '', u:typeof r.u === 'number' ? r.u : 1})); }catch(e){}
  }
  function save(){
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      if(!storageOK){ status(T.blocked, true); return; }
      try{
        if(!state.rows.length) localStorage.removeItem(D.storeKey); else localStorage.setItem(D.storeKey, JSON.stringify({v:1, rows:state.rows}));
        status(T.saved, false);
      }catch(e){ storageOK = false; status(T.blocked, true); }
    }, 250);
  }
  function status(t, warn){ const el = document.getElementById('nc-status'); if(el){ el.textContent = t; el.className = 'nc-status' + (warn ? ' is-warn' : ''); } }

  const blockById = id => D.blocks.find(b => b.id === id);
  const courseName = r => r.c && byId[r.c] ? byId[r.c].title : (r.n || '');
  const approved = c => /approved by ncaa/i.test(c.note || '');
  function options(b){
    const groups = {};
    CAT.filter(c => b.depts.includes(c.dept) && (c.dept !== 'Religion' || approved(c))).forEach(c => { (groups[c.dept] = groups[c.dept] || []).push(c); });
    return b.depts.filter(d => groups[d]).map(d => '<optgroup label="' + esc(d) + '">' + groups[d].map(c => '<option value="' + esc(c.id) + '">' + esc(c.title) + (approved(c) ? ' (' + esc(T.ncaaApproved) + ')' : '') + '</option>').join('') + '</optgroup>').join('');
  }

  function blockTotals(bid){
    let u = 0, q = 0;
    state.rows.forEach(r => { if(r.b === bid && pts(r.g) != null){ u += r.u; q += pts(r.g) * r.u; } });
    return {u, q};
  }

  function render(){
    const html = D.blocks.map(b => {
      const rows = state.rows.map((r, i) => ({r, i})).filter(x => x.r.b === b.id);
      const t = blockTotals(b.id);
      const rowHtml = rows.map(({r, i}) => {
        const p = pts(r.g), name = courseName(r);
        return '<div class="nc-row" data-i="' + i + '">' +
          '<div class="nc-cname">' + (r.c ? '<span>' + esc(name) + '</span>' : '<input type="text" class="nc-name" data-f="n" data-i="' + i + '" value="' + esc(r.n) + '" aria-label="' + esc(T.otherLabel) + '" placeholder="' + esc(T.otherName) + '">') + '</div>' +
          '<div class="f"><label for="nc-g' + i + '">' + esc(T.grade) + '</label><select id="nc-g' + i + '" data-f="g" data-i="' + i + '"><option value="">' + esc(T.choose) + '</option>' + D.scale.map(s => '<option' + (r.g === s.grade ? ' selected' : '') + ' value="' + s.grade + '">' + s.grade + '</option>').join('') + '</select></div>' +
          '<div class="pts"><span>' + esc(T.points) + '</span><b>' + (p == null ? '–' : p) + '</b></div>' +
          '<div class="f"><label for="nc-u' + i + '">' + esc(T.units) + '</label><select id="nc-u' + i + '" data-f="u" data-i="' + i + '">' + D.unitChoices.map(u => '<option' + (r.u === u ? ' selected' : '') + ' value="' + u + '">' + u + '</option>').join('') + '</select></div>' +
          '<div class="pts"><span>' + esc(T.quality) + '</span><b>' + (p == null ? '–' : num(p * r.u)) + '</b></div>' +
          '<button type="button" class="del" data-act="del" data-i="' + i + '" aria-label="' + esc(fmt(T.remove, {course: name || b.title})) + '">&times;</button></div>';
      }).join('');
      const ok = t.u >= b.min;
      return '<section class="nc-block" aria-labelledby="nc-h-' + b.id + '"><div class="panel-head"><h2 id="nc-h-' + b.id + '">' + esc(b.title) + '</h2>' +
        '<p class="nc-bu' + (ok ? ' is-ok' : '') + '">' + (ok ? '<span aria-hidden="true">&#10003;</span> ' : '') + esc(fmt(T.blockUnits, {n: num(t.u), min: b.min})) + '</p></div>' +
        '<p class="hint">' + esc(b.note) + '</p>' +
        '<div class="rows">' + (rowHtml || '<p class="nc-empty">' + esc(T.empty) + '</p>') + '</div>' +
        '<div class="nc-add"><label class="sr-only" for="nc-add-' + b.id + '">' + esc(b.title) + ': ' + esc(T.addPlaceholder) + '</label>' +
        '<select id="nc-add-' + b.id + '" data-add="' + b.id + '"><option value="">' + esc(T.addPlaceholder) + '</option>' + options(b) + '<option value="__other">' + esc(T.other) + '</option></select></div></section>';
    }).join('');
    const keep = document.activeElement && document.activeElement.id;
    document.getElementById('nc-blocks').innerHTML = html;
    if(keep){ const el = document.getElementById(keep); if(el && el.focus) el.focus({preventScroll:true}); }
    readout();
  }
  function readout(){
    let u = 0, q = 0;
    state.rows.forEach(r => { if(pts(r.g) != null){ u += r.u; q += pts(r.g) * r.u; } });
    const gpa = u > 0 ? (q / u).toFixed(3) : '–';
    document.getElementById('nc-readout').innerHTML =
      '<p class="ro-head">' + esc(T.totalCore) + '</p><div class="big"><b>' + gpa + '</b></div>' +
      '<div class="nums"><div class="num"><b>' + num(u) + '</b><span>' + esc(fmt(T.unitsLabel, {total: D.guideMin.total})) + '</span></div><div class="num w"><b>' + num(q) + '</b><span>' + esc(T.qualityPoints) + '</span></div></div>' +
      '<div class="ro-body"><p>' + esc(D.guideMin.text) + '</p>' + (u === 0 ? '<p class="hint">' + esc(T.gradeFirst) + '</p>' : '') + '</div>';
  }

  // add, remove, change
  function addRow(bid, cid){
    if(cid === '__other') state.rows.push({b:bid, c:'', n:'', g:'', u:1});
    else { const c = byId[cid]; if(!c) return; state.rows.push({b:bid, c:cid, n:'', g:'', u:c.credits > 0 && D.unitChoices.includes(c.credits) ? c.credits : 1}); }
    save(); render();
  }
  root.addEventListener('change', e => {
    const t = e.target;
    if(t.dataset.add){ const v = t.value; t.value = ''; if(v) addRow(t.dataset.add, v); return; }
    const i = +t.dataset.i, f = t.dataset.f; if(f == null || !state.rows[i]) return;
    state.rows[i][f] = f === 'u' ? +t.value : t.value; save(); render();
  });
  root.addEventListener('input', e => { const t = e.target; if(t.dataset.f === 'n' && state.rows[+t.dataset.i]){ state.rows[+t.dataset.i].n = t.value; save(); } });
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if(!b) return;
    const a = b.dataset.act;
    if(a === 'del'){ state.rows.splice(+b.dataset.i, 1); save(); render(); }
    else if(a === 'print') window.print();
    else if(a === 'clear'){ if(window.confirm(T.confirmClear)){ state.rows = []; save(); render(); } }
    else if(a === 'fill') fill();
  });

  // Fill from the Course Planner's saved plan: each course goes to its block; extras overflow to the additional blocks
  function fill(){
    const msg = document.getElementById('nc-fillmsg');
    let plan = null;
    try{ plan = JSON.parse(localStorage.getItem(D.plannerKey) || 'null'); }catch(e){}
    if(!plan || !Array.isArray(plan.courses) || !plan.courses.length){ msg.textContent = T.noPlan; return; }
    const have = new Set(state.rows.map(r => r.c).filter(Boolean));
    const homes = {English:'english', Mathematics:'math', Science:'science', 'Social Studies':'social'};
    const units = bid => state.rows.filter(r => r.b === bid).reduce((s, r) => s + r.u, 0);
    let added = 0, skipped = 0;
    plan.courses.slice().sort((a, b) => (a.grade || 0) - (b.grade || 0)).forEach(pc => {
      const c = byId[pc.id]; if(!c || have.has(c.id)) return;
      const u = D.unitChoices.includes(c.credits) ? c.credits : 1;
      const ems = ['English', 'Mathematics', 'Science'].includes(c.dept);
      const inCore = ['English', 'Mathematics', 'Science', 'Social Studies', 'World Languages'].includes(c.dept) || (c.dept === 'Religion' && approved(c));
      if(!inCore){ skipped++; return; }
      let bid = homes[c.dept];
      if(bid && units(bid) >= blockById(bid).min) bid = ems && units('addcore') < blockById('addcore').min ? 'addcore' : 'addacad';
      if(!bid) bid = 'addacad';
      state.rows.push({b:bid, c:c.id, n:'', g:'', u}); have.add(c.id); added++;
    });
    msg.textContent = (added ? fmt(T.filled, {n: added}) : T.filledNone) + (skipped ? ' ' + fmt(T.skipped, {n: skipped}) : '');
    save(); render();
  }

  // page frame
  document.getElementById('nc-title').textContent = D.title;
  document.getElementById('nc-intro').textContent = D.intro;
  const back = document.getElementById('nc-back'); back.textContent = D.back.text; back.href = D.back.href;
  const dis = R && R.download ? R.download.disclaimer : '';
  const listLink = R && Array.isArray(R.items) ? R.items.find(i => /approved courses/i.test(i.title)) : null;
  const sheet = R && R.download && R.download.file ? R.download.file : '';
  root.innerHTML =
    '<div class="callout"><p>' + esc(T.listNote) + (listLink ? ' <a href="' + esc(listLink.link) + '" target="_blank" rel="noopener">' + esc(T.listLink) + '</a>' : '') + '</p>' + (dis ? '<p>' + esc(dis) + '</p>' : '') + '</div>' +
    '<div class="actions nc-top"><button type="button" class="btn" data-act="fill">' + esc(T.fill) + '</button><button type="button" class="btn ghost" data-act="print">' + esc(T.print) + '</button><button type="button" class="btn ghost" data-act="clear">' + esc(T.clear) + '</button>' + (sheet ? '<a class="btn ghost" href="' + esc(sheet) + '">' + esc(T.sheetLink) + '</a>' : '') + '</div>' +
    '<p class="hint nc-msg" id="nc-fillmsg" role="status" aria-live="polite"></p><p class="nc-status" id="nc-status" role="status"></p>' +
    '<div class="calc-grid"><div id="nc-blocks"></div><aside class="readout" id="nc-readout" aria-live="polite"></aside></div>';
  load();
  if(!storageOK) status(T.blocked, true);
  render();
})();
