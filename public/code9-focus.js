/* Code9 · Coach's focus — shows the focus sessions your coach assigned, on the day he assigned them.
   Data comes from /api/c9/access (C9_CONFIG.focus). Online plans only; nothing shows when nothing is assigned. */
(function(){
  var css = '.c9 .c9fx{margin:14px 0 0;border:1px solid var(--c9-gold);border-radius:16px;background:linear-gradient(180deg,#FBF7EF,#fff);padding:14px 18px}'
    + '.c9 .c9fx[hidden]{display:none}.c9 .c9fx .fh{display:flex;align-items:center;gap:12px;flex-wrap:wrap}'
    + '.c9 .c9fx .fb{font-size:11.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--c9-gold-d,#94703F)}'
    + '.c9 .c9fx h4{font-family:"Space Grotesk",Arial,sans-serif;color:var(--c9-ink,#13201C);font-size:19px;margin:2px 0 0}'
    + '.c9 .c9fx .fm{font-size:13.5px;color:var(--c9-muted,#5C605B)}.c9 .c9fx .fn{font-size:14px;margin:8px 0 0;color:var(--c9-ink,#13201C)}'
    + '.c9 .c9fx button{min-height:40px;padding:0 16px;border-radius:99px;border:1px solid var(--c9-line,#E3DDD2);background:#fff;font:inherit;font-weight:600;font-size:14px;color:var(--c9-ink,#13201C);cursor:pointer;margin-left:auto}'
    + '.c9 .c9fx button.p{background:var(--c9-ink,#13201C);border-color:var(--c9-ink,#13201C);color:#fff;margin-left:0}'
    + '.c9 .c9fx ol{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}'
    + '.c9 .c9fx li{display:grid;grid-template-columns:64px 1fr auto;gap:12px;align-items:center;background:#fff;border:1px solid var(--c9-line,#E3DDD2);border-radius:12px;padding:6px 12px 6px 6px}'
    + '.c9 .c9fx li .g{width:64px;height:64px;border-radius:10px;background:#F9F6F0;position:relative;overflow:hidden}.c9 .c9fx li .g .c9-anim,.c9 .c9fx li .g svg{position:absolute;inset:0;width:100%;height:100%}'
    + '.c9 .c9fx li b{color:var(--c9-ink,#13201C);font-size:15px}.c9 .c9fx li small{display:block;font-size:13px}.c9 .c9fx li .t{font-weight:600;color:var(--c9-gold-d,#94703F);white-space:nowrap}'
    + '.c9 .c9fx .ff{display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap}.c9 .c9fx .ok{color:#3C6B52;font-weight:600}'
    + '.c9 .dchip.c9f::before{content:"";position:absolute;left:-2px;top:-2px;width:10px;height:10px;border-radius:50%;background:#fff;border:2px solid var(--c9-gold,#B8915A)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var U = {reps:'', s:' sec', min:' min', m:' m'};
  var esc = function(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]; }); };
  var dose = function(e){ return (e[2] > 1 ? e[2] + ' × ' : '') + e[3] + (U[e[4]] || '') + (e[5] ? ' each' : ''); };
  var rd = function(k){ try{ return JSON.parse(localStorage.getItem(k) || 'null'); }catch(e){ return null; } };
  var wr = function(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
  var box = null, open = false;
  function list(){ var C = window.C9_CONFIG || {}; return Array.isArray(C.focus) ? C.focus : []; }
  function pid(){ try{ return PROGRAM.id; }catch(e){ return ''; } }
  function doneKey(f){ return 'c9-focusdone-' + pid() + '-w' + f.week + '-d' + f.day; }
  function show(v){
    var F = list(); if(!F.length || !v) { if(box) box.hidden = true; return; }
    document.querySelectorAll('#days .dchip').forEach(function(b){ var d = +b.dataset.d; b.classList.toggle('c9f', F.some(function(f){ return f.week === v.w && f.day === d; })); });
    var f = F.filter(function(x){ return x.week === v.w && x.day === v.d; })[0];
    if(!box){ var g = document.querySelector('.c9 .tgrid'); if(!g) return; box = document.createElement('section'); box.className = 'c9fx'; box.setAttribute('aria-label', 'Coach’s focus'); g.parentNode.insertBefore(box, g); }
    if(!f){ box.hidden = true; return; }
    var done = f.done || !!rd(doneKey(f));
    box.hidden = false;
    box.innerHTML = '<div class="fh"><div><div class="fb">Coach’s focus · from Michael</div><h4>' + f.title + '</h4><div class="fm">~' + f.minutes + ' min · '
      + (f.mode === 'addon' ? 'add it after today’s session' : 'today’s extra session — easy and short') + '</div></div><button type="button" class="tg">' + (open ? 'Hide' : 'Show') + '</button></div>'
      + (f.note ? '<p class="fn">“' + esc(f.note) + '”</p>' : '')
      + (open ? '<ol>' + f.ex.map(function(e){ return '<li><span class="g"><span class="c9-anim" data-anim="' + esc(e[6]) + '" data-label="' + esc(e[0]) + '"></span></span><span><b>' + esc(e[0]) + '</b><small>' + esc(e[1]) + '</small></span><span class="t">' + dose(e) + '</span></li>'; }).join('') + '</ol>'
        + '<div class="ff">' + (done ? '<span class="ok">✓ Done — nice work.</span>' : '<button type="button" class="p dn">Mark focus done</button><span class="fm">Listen to your body: skip it if you feel run down.</span>') + '</div>' : '');
    box.querySelector('.tg').onclick = function(){ open = !open; show(window.C9_VIEW); };
    var b = box.querySelector('.dn'); if(b) b.onclick = function(){
      var C = window.C9_CONFIG || {}; wr(doneKey(f), new Date().toISOString()); f.done = true;
      var ev = {type:'focus_done', programId: pid(), clientId: C.clientId || null, week: f.week, day: f.day, focus: f.title, eventId: 'focus-w' + f.week + '-d' + f.day, sentAt: new Date().toISOString()};
      try{ if(C.webhookUrl && window.c9Outbox) window.c9Outbox.send(C.webhookUrl, ev); }catch(e){}
      try{ window.dispatchEvent(new CustomEvent('c9:focus_done', {detail: ev})); }catch(e){}
      show(window.C9_VIEW);
    };
    if(open && window.C9Anim) window.C9Anim.scan(box);
  }
  window.addEventListener('c9:view', function(e){ show(e.detail); });
  if(window.C9_VIEW) show(window.C9_VIEW);
})();
