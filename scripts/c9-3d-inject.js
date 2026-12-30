// Adds the 3D exercise demo to every program page's demo window (public/ + src/c9-admin-pages/).
// Safe to run any time: pages already done are skipped.  node scripts/c9-3d-inject.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OLD = "const box = dm.querySelector('.dmanim'); box.innerHTML = `<div class=\"gifwrap\">${c9Gif(animFor(e) + '3D', e[0])}</div>`;\n  dm.hidden = false; if(window.C9Anim) C9Anim.scan(box); dm.querySelector('.dmclose').focus();";
const NEW = "const box = dm.querySelector('.dmanim'); box.innerHTML = `<div class=\"gifwrap\">${c9Gif(animFor(e) + '3D', e[0])}</div>`;\n  dm.hidden = false; if(window.C9Anim) C9Anim.scan(box); dm.querySelector('.dmclose').focus(); c93d(box, e[0]);";
const HELPER = `
/* -------- 3D demo (TalktoFit 3D Exercises, MIT · /c9-3d/LICENSES.txt) · c9-3d -------- */
function c93d(box, name){
  const go = () => window.C9_3D && C9_3D.mount(box, name, {sex: /menopause/.test(location.pathname) ? 'female' : undefined}).catch(() => false);
  if(window.C9_3D) return go();
  if(!window.__c93dLoading){ window.__c93dLoading = new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/c9-3d/c9-3d.js'; s.async = true; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  window.__c93dLoading.then(() => { if(!dm.hidden && dm.querySelector('.dmname').textContent === name) go(); }).catch(() => {});
}
`;
const CLOSE_OLD = "dm.addEventListener('click', ev => { if(ev.target === dm || ev.target.closest('.dmclose')) dm.hidden = true; });\naddEventListener('keydown', ev => { if(ev.key === 'Escape') dm.hidden = true; });";
const CLOSE_NEW = "dm.addEventListener('click', ev => { if(ev.target === dm || ev.target.closest('.dmclose')) { dm.hidden = true; if(window.C9_3D) C9_3D.stop(); } });\naddEventListener('keydown', ev => { if(ev.key === 'Escape') { dm.hidden = true; if(window.C9_3D) C9_3D.stop(); } });";
let done = 0, skipped = 0, failed = [];
for (const dir of ['public', 'src/c9-admin-pages']) {
  for (const f of fs.readdirSync(path.join(ROOT, dir)).filter((x) => /^code9-.*\.html$/.test(x))) {
    const p = path.join(ROOT, dir, f); let s = fs.readFileSync(p, 'utf8');
    if (!s.includes('function openDemo(e)')) continue;
    if (s.includes('· c9-3d --------')) { skipped++; continue; }
    if (!s.includes(OLD) || !s.includes(CLOSE_OLD)) { failed.push(dir + '/' + f); continue; }
    s = s.replace(OLD, NEW).replace(CLOSE_OLD, CLOSE_NEW + HELPER);
    fs.writeFileSync(p, s); done++;
  }
}
console.log(`3D demo: ${done} pages updated, ${skipped} already done${failed.length ? ', NOT matched: ' + failed.join(', ') : ''}`);
