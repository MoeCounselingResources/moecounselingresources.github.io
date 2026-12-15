/* =========================================================================
   SITE TOUR — adds a "Take a tour" button under the page title and runs a step-by-step guide.
   Wording: assets/data/tour.js. Look: assets/css/tour.css. Nothing is saved or sent anywhere.
   Keyboard: Tab moves between the buttons, Enter selects, Escape closes. Focus stays inside the tour while it is open.
   ========================================================================= */
(function(){
  'use strict';
  if(typeof SITE_TOUR === 'undefined') return;
  const T = SITE_TOUR;
  const kind = (document.body.dataset.kind || 'topic');
  const kindKey = ['landing','hub','grade','topic','tool'].includes(kind) ? kind : 'topic';
  const fmt = (t, o) => Object.keys(o).reduce((s, k) => s.split('{' + k + '}').join(o[k]), t);
  const visible = el => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  const firstVisible = sel => Array.from(document.querySelectorAll(sel)).find(visible) || null;
  const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let steps = [], i = 0, ui = null, opener = null;

  function buildSteps(){
    const h1 = document.querySelector('h1');
    const title = h1 ? h1.textContent.trim() : document.title;
    const blurbEl = document.querySelector('.hero p, .cp-hero-sub');
    const blurb = blurbEl ? blurbEl.textContent.trim() : '';
    const out = [];
    out.push({el:null, title:fmt(T.welcome, {title}), text:[blurb, T.intro[kindKey]].filter(Boolean).join(' ')});
    const add = list => (list || []).forEach(s => { const el = firstVisible(s.selector); if(el) out.push({el, title:s.title, text:s.text}); });
    add(T.steps.common);
    add(T.steps[kindKey]);
    // headings of the page's sections, taken from the page itself
    const main = document.getElementById('main') || document.body;
    const names = Array.from(main.querySelectorAll('h2')).filter(visible).map(h => h.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const uniq = names.filter((n, k) => names.indexOf(n) === k).slice(0, 8);
    if(uniq.length > 1) out.push({el:null, title:T.onThisPage, text:fmt(T.onThisPageText, {list:uniq.join('; ')})});
    const pol = firstVisible(T.policySelector);
    if(pol) out.push({el:pol, title:T.policyTitle, text:T.policyText});
    out.push({el:null, title:T.endTitle, text:T.endText});
    return out;
  }

  function open(btn){
    opener = btn || document.activeElement;
    steps = buildSteps(); i = 0;
    const wrap = document.createElement('div');
    wrap.className = 'tour-root';
    wrap.innerHTML =
      '<div class="tour-shield"></div><div class="tour-spot" hidden></div>' +
      '<div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-title" aria-label="' + T.dialogLabel + '" tabindex="-1">' +
      '<p class="tour-count" id="tour-count"></p><h2 class="tour-title" id="tour-title"></h2><p class="tour-text" id="tour-text"></p>' +
      '<div class="tour-actions"><button type="button" class="tool-btn secondary small" id="tour-back"></button>' +
      '<button type="button" class="tool-btn gold small" id="tour-next"></button>' +
      '<button type="button" class="tour-close" id="tour-close"></button></div></div>';
    document.body.appendChild(wrap);
    ui = {wrap, card:wrap.querySelector('.tour-card'), spot:wrap.querySelector('.tour-spot'), count:wrap.querySelector('#tour-count'),
      title:wrap.querySelector('#tour-title'), text:wrap.querySelector('#tour-text'), back:wrap.querySelector('#tour-back'),
      next:wrap.querySelector('#tour-next'), close:wrap.querySelector('#tour-close')};
    ui.back.textContent = T.back; ui.close.textContent = T.close;
    ui.back.addEventListener('click', () => go(i - 1));
    ui.next.addEventListener('click', () => (i >= steps.length - 1 ? end() : go(i + 1)));
    ui.close.addEventListener('click', end);
    wrap.querySelector('.tour-shield').addEventListener('click', end);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', place);
    document.documentElement.classList.add('tour-on');
    go(0);
  }
  function end(){
    if(!ui) return;
    document.removeEventListener('keydown', onKey, true);
    window.removeEventListener('resize', place);
    ui.wrap.remove(); ui = null;
    document.documentElement.classList.remove('tour-on');
    if(opener && document.contains(opener)) opener.focus();
  }
  function onKey(e){
    if(!ui) return;
    if(e.key === 'Escape'){ e.preventDefault(); end(); return; }
    if(e.key === 'Tab'){   // keep focus inside the tour card
      const f = Array.from(ui.card.querySelectorAll('button')).filter(b => !b.disabled);
      if(!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
      else if(!ui.card.contains(document.activeElement)){ e.preventDefault(); first.focus(); }
    }
  }
  function go(n){
    if(!ui) return;
    i = Math.max(0, Math.min(steps.length - 1, n));
    const s = steps[i];
    ui.count.textContent = fmt(T.stepOf, {n:i + 1, total:steps.length});
    ui.title.textContent = s.title; ui.text.textContent = s.text;
    ui.back.disabled = i === 0;
    ui.next.textContent = i >= steps.length - 1 ? T.done : T.next;
    if(s.el){ s.el.style.scrollMarginTop = '96px'; s.el.scrollIntoView({block:(s.el.getBoundingClientRect().height < window.innerHeight * 0.55) ? 'center' : 'start', behavior:reduce() ? 'auto' : 'smooth'}); }
    setTimeout(place, reduce() ? 0 : 320);
    place();
    ui.next.focus({preventScroll:true});
  }
  function place(){
    if(!ui) return;
    const s = steps[i], card = ui.card, spot = ui.spot;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    if(!s.el || !visible(s.el)){
      spot.hidden = true; card.classList.remove('is-sheet'); card.classList.add('is-center');
      card.style.left = card.style.top = ''; return;
    }
    const r = s.el.getBoundingClientRect(), pad = 6;
    spot.hidden = false;
    spot.style.left = (r.left - pad) + 'px'; spot.style.top = (r.top - pad) + 'px';
    spot.style.width = (r.width + pad * 2) + 'px'; spot.style.height = (r.height + pad * 2) + 'px';
    if(vw <= 640){ card.classList.remove('is-center'); card.classList.add('is-sheet'); card.style.left = card.style.top = ''; return; }
    card.classList.remove('is-center', 'is-sheet');
    const cw = card.offsetWidth, ch = card.offsetHeight, gap = 14;
    let top = r.bottom + gap;
    if(top + ch > vh - 12) top = r.top - ch - gap;
    top = Math.min(Math.max(12, top), Math.max(12, vh - ch - 12));   // never off the screen (next to a tall part, the card sits over its lower edge)
    let left = Math.min(Math.max(12, r.left), vw - cw - 12);
    card.style.top = top + 'px'; card.style.left = left + 'px';
  }

  function addButton(){
    const hero = document.querySelector('.hero, .cp-hero-in');
    if(!hero || hero.querySelector('.tour-btn')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tour-btn';
    b.innerHTML = '<span aria-hidden="true">?</span> ' + T.button;
    b.setAttribute('aria-label', T.button + '. ' + T.buttonHint);
    b.addEventListener('click', () => open(b));
    const p = hero.querySelector('p');
    (p || hero.querySelector('h1') || hero).insertAdjacentElement('afterend', b);
  }
  function init(){
    addButton();
    // hero text is filled in by the page script; add the button again if it gets replaced
    const hero = document.querySelector('.hero, .cp-hero-in');
    if(hero && window.MutationObserver) new MutationObserver(() => { if(!hero.querySelector('.tour-btn')) addButton(); }).observe(hero, {childList:true});
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(init, 0)); else setTimeout(init, 0);
})();
