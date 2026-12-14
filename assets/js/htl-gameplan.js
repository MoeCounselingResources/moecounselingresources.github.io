/* =========================================================================
   HOW TO LEARN, MODULE 10: the Weekly Game Plan card (moved here from Self-Discovery).
   All wording is in assets/data/htl-gameplan.js (HTL_GAMEPLAN).
   SAVING: the plan lives in the browser under Self-Discovery's own key ("moeller-self-discovery-v1") as
   answers.weekplan = {week:{rows:[{locked, study, down} x 7]}, film, change}, so what a student already wrote in
   Self-Discovery appears here. Every save re-reads the stored object and changes ONLY answers.weekplan, so the
   student's other Self-Discovery answers and "done" marks are never touched. try/catch everywhere, visible warning
   if saving is blocked, two-step clear.
   Printing: the sheet is shown only when the Print button was used (body class htl-gp-printing).
   ========================================================================= */
(function(){
  'use strict';
  window.HTL_EXTRAS = window.HTL_EXTRAS || {};
  window.HTL_EXTRAS.executive = function(host){
    if(!host || typeof HTL_GAMEPLAN === 'undefined' || !window.HTL) return;
    const G = HTL_GAMEPLAN, esc = window.HTL.esc, escA = window.HTL.escA;
    const ROWS = G.rowLabels.length, MAX = 500;
    const COLS = G.columns.slice(1);   // the first column is the day name
    const str = v => (typeof v === 'string' ? v : '').slice(0, MAX);
    const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o);

    /* ---------- state: read from the shared Self-Discovery record, never trusting its shape ---------- */
    const blank = () => ({ rows: Array.from({ length: ROWS }, () => ({ locked: '', study: '', down: '' })), film: '', change: '' });
    let plan = blank(), storageOK = true;
    function readStore(){
      try{ const raw = localStorage.getItem(G.storeKey); const o = raw && raw.length < 2000000 ? JSON.parse(raw) : null; return isObj(o) ? o : null; }catch(e){ return null; }
    }
    (function load(){
      try{ localStorage.setItem(G.storeKey + '-probe', '1'); localStorage.removeItem(G.storeKey + '-probe'); }catch(e){ storageOK = false; }
      const o = readStore(), a = o && isObj(o.answers) ? o.answers[G.exerciseId] : null;
      if(!isObj(a)) return;
      const w = isObj(a.week) ? a.week : null;
      if(w && Array.isArray(w.rows)) w.rows.slice(0, ROWS).forEach((r, i) => { if(isObj(r)) COLS.forEach(c => { plan.rows[i][c.key] = str(r[c.key]); }); });
      plan.film = str(a.film); plan.change = str(a.change);
    })();

    /* ---------- save (only answers.weekplan changes) ---------- */
    const $ = id => host.querySelector('#' + id);
    let timer = null;
    function setStatus(kind){
      const el = $('htl-gp-status'), warn = $('htl-gp-blocked');
      if(el) el.textContent = kind === 'saved' ? G.saved : '';
      if(warn) warn.hidden = kind !== 'blocked';
    }
    function save(){ clearTimeout(timer); timer = setTimeout(saveNow, 400); }
    function saveNow(){
      try{
        const o = readStore() || { v: 1, answers: {}, done: {} };
        if(!isObj(o.answers)) o.answers = {};
        const cur = isObj(o.answers[G.exerciseId]) ? o.answers[G.exerciseId] : {};
        cur.week = { rows: plan.rows.map(r => ({ locked: r.locked, study: r.study, down: r.down })) };
        cur.film = plan.film; cur.change = plan.change;
        o.answers[G.exerciseId] = cur;
        localStorage.setItem(G.storeKey, JSON.stringify(o));
        storageOK = true; setStatus('saved');
      }catch(e){ storageOK = false; setStatus('blocked'); }
    }

    /* ---------- markup: the colorful tool card (band + icon, bold title, description, gold button) ---------- */
    const thead = '<thead><tr>' + G.columns.map(c => '<th scope="col">' + esc(c.label) + '</th>').join('') + '</tr></thead>';
    const tbody = '<tbody>' + G.rowLabels.map((day, r) => '<tr><th scope="row" data-label="' + escA(G.columns[0].label) + '">' + esc(day) + '</th>' +
      COLS.map(c => '<td data-label="' + escA(c.label) + '"><input class="tool-input" type="text" maxlength="' + MAX + '" data-r="' + r + '" data-c="' + escA(c.key) + '" aria-label="' + escA(c.label + ', ' + day) + '"></td>').join('') + '</tr>').join('') + '</tbody>';
    host.innerHTML =
      '<article class="htl-gp-card" aria-labelledby="htl-gp-title">' +
      '<div class="htl-gp-band" aria-hidden="true"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></div>' +
      '<div class="htl-gp-body"><p class="htl-gp-eyebrow">' + esc(G.minutes) + '</p><h2 id="htl-gp-title">' + esc(G.title) + '</h2><p class="htl-gp-why">' + esc(G.why) + '</p>' +
      '<p class="htl-privacy">' + esc(G.privacy) + '</p>' +
      '<p class="htl-warn" id="htl-gp-blocked" role="alert" hidden>' + esc(G.blocked) + '</p>' +
      '<fieldset class="htl-gp-fs"><legend class="tool-label">' + esc(G.tableLabel) + '</legend><p class="htl-small">' + esc(G.tableHint) + '</p>' +
      '<div class="htl-gp-scroll"><table class="htl-gp-table">' + thead + tbody + '</table></div></fieldset>' +
      '<label class="tool-label" for="htl-gp-film">' + esc(G.filmLabel) + '</label><textarea class="tool-textarea" id="htl-gp-film" rows="3" maxlength="' + MAX + '"></textarea>' +
      '<label class="tool-label" for="htl-gp-change">' + esc(G.changeLabel) + '</label><textarea class="tool-textarea" id="htl-gp-change" rows="2" maxlength="' + MAX + '"></textarea>' +
      '<p class="htl-status" id="htl-gp-status" role="status" aria-live="polite"></p>' +
      '<div class="htl-actions"><button type="button" class="tool-btn gold" id="htl-gp-print">' + esc(G.print) + '</button><button type="button" class="tool-btn secondary" id="htl-gp-clear">' + esc(G.clear) + '</button></div>' +
      '<div class="htl-gp-confirm" id="htl-gp-confirm" role="alertdialog" aria-labelledby="htl-gp-ask" hidden><p id="htl-gp-ask">' + esc(G.clearAsk) + '</p><button type="button" class="tool-btn" id="htl-gp-yes">' + esc(G.clearYes) + '</button> <button type="button" class="tool-btn secondary" id="htl-gp-no">' + esc(G.clearNo) + '</button></div>' +
      '</div></article><div class="htl-gp-sheet" id="htl-gp-sheet"></div>';

    function fill(){
      host.querySelectorAll('input[data-r]').forEach(el => { el.value = plan.rows[+el.dataset.r][el.dataset.c]; });
      $('htl-gp-film').value = plan.film; $('htl-gp-change').value = plan.change;
    }
    fill();
    if(!storageOK) setStatus('blocked');

    host.querySelectorAll('input[data-r]').forEach(el => el.addEventListener('input', () => { plan.rows[+el.dataset.r][el.dataset.c] = str(el.value); save(); }));
    $('htl-gp-film').addEventListener('input', e => { plan.film = str(e.target.value); save(); });
    $('htl-gp-change').addEventListener('input', e => { plan.change = str(e.target.value); save(); });

    /* clear: removes only this plan (answers.weekplan and its done mark); two steps; Escape cancels */
    $('htl-gp-clear').addEventListener('click', () => { $('htl-gp-confirm').hidden = false; $('htl-gp-no').focus(); });
    $('htl-gp-no').addEventListener('click', () => { $('htl-gp-confirm').hidden = true; $('htl-gp-clear').focus(); });
    host.addEventListener('keydown', e => { if(e.key === 'Escape' && !$('htl-gp-confirm').hidden){ $('htl-gp-confirm').hidden = true; $('htl-gp-clear').focus(); } });
    $('htl-gp-yes').addEventListener('click', () => {
      plan = blank(); fill();
      try{
        const o = readStore();
        if(o){ if(isObj(o.answers)) delete o.answers[G.exerciseId]; if(isObj(o.done)) delete o.done[G.exerciseId]; localStorage.setItem(G.storeKey, JSON.stringify(o)); }
        setStatus('');
      }catch(e){ setStatus('blocked'); }
      $('htl-gp-confirm').hidden = true; $('htl-gp-status').textContent = G.cleared; $('htl-gp-clear').focus();
    });

    /* print: one sheet with the filled-in plan, only when the Print button was used */
    function buildSheet(){
      const cell = v => '<td>' + esc(v) + '</td>';
      $('htl-gp-sheet').innerHTML = '<h2>' + esc(G.printTitle) + '</h2><table class="htl-gp-ptable"><thead><tr>' + G.columns.map(c => '<th scope="col">' + esc(c.label) + '</th>').join('') + '</tr></thead><tbody>' +
        G.rowLabels.map((d, r) => '<tr><th scope="row">' + esc(d) + '</th>' + COLS.map(c => cell(plan.rows[r][c.key])).join('') + '</tr>').join('') + '</tbody></table>' +
        '<h3>' + esc(G.filmLabel) + '</h3><p>' + esc(plan.film) + '</p><h3>' + esc(G.changeLabel) + '</h3><p>' + esc(plan.change) + '</p>';
      document.body.classList.add('htl-gp-printing');
    }
    const endPrint = () => { document.body.classList.remove('htl-gp-printing'); const s = $('htl-gp-sheet') || document.getElementById('htl-gp-sheet'); if(s) s.innerHTML = ''; };
    let want = false;
    window.addEventListener('beforeprint', () => { if(want) buildSheet(); });
    window.addEventListener('afterprint', () => { want = false; endPrint(); });
    $('htl-gp-print').addEventListener('click', () => { want = true; try{ window.print(); }catch(e){ want = false; endPrint(); } });
  };
})();
