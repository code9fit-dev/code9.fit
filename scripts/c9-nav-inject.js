// Code9 site navigation — run: node scripts/c9-nav-inject.js   (from the project root)
// Injects (or updates) the shared navigation block in every HTML page of the add-on:
//   1. CODE9 FITNESS logo = HOME on every page (header and footer).
//   2. A round ← Back button next to the header logo: one page back, or HOME when the visitor arrived from outside the site.
//   3. In-page section links (#overview, #phases …) scroll without adding browser-history entries,
//      so the browser back arrow always leaves the page instead of bouncing between sections.
// Change the home address in one place: HOME below (or set window.C9_HOME before this block).
// Re-run after regenerating any page (program pages, admin pages, auth pages). Idempotent.
const fs = require('fs'), path = require('path');
const HOME = '/';
const ROOT = path.join(__dirname, '..');
const DIRS = ['public', 'src/c9-admin-pages'];

const BLOCK = `<!--c9nav--><style>
.c9brand{display:inline-flex;align-items:center;gap:10px;min-width:0}
.c9back{flex:0 0 auto;width:34px;height:34px;border-radius:50%;border:1px solid #E4DDD1;background:transparent;color:#13201C;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:border-color .2s,color .2s,background .2s}
.c9back:hover,.c9back:focus-visible{border-color:#B8915A;color:#94703F;background:rgba(184,145,90,.08);outline:none}
.c9back svg{width:16px;height:16px}
@media (max-width:460px){.c9brand{gap:7px}.c9back{width:30px;height:30px}.c9back svg{width:14px;height:14px}.c9 .c9brand .logo{font-size:18px}}
@media (max-width:370px){.c9 .c9brand .logo{font-size:16px}}
@media print{.c9back{display:none}}
</style>
<script>(function(){
  var HOME = window.C9_HOME || ${JSON.stringify(HOME)};
  function sameSite(u){ try { return new URL(u, location.href).origin === location.origin; } catch(e){ return false; } }
  function goBack(){
    var ref = document.referrer, here = location.href.split('#')[0];
    if(ref && sameSite(ref) && ref.split('#')[0] !== here && history.length > 1){ history.back(); return; }
    location.href = HOME;
  }
  function init(){
    // 1. logo = home, everywhere
    document.querySelectorAll('a.logo').forEach(function(a){ a.setAttribute('href', HOME); a.setAttribute('aria-label', 'Code9 Fitness — home'); });
    // 2. back button next to the header logo
    var logo = document.querySelector('header a.logo');
    if(logo && !document.querySelector('.c9back')){
      var wrap = document.createElement('span'); wrap.className = 'c9brand';
      var b = document.createElement('button'); b.type = 'button'; b.className = 'c9back'; b.setAttribute('aria-label', 'Back'); b.title = 'Back';
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
      b.addEventListener('click', goBack);
      logo.parentNode.insertBefore(wrap, logo); wrap.appendChild(b); wrap.appendChild(logo);
    }
  }
  // 3. in-page links scroll without piling up history entries
  document.addEventListener('click', function(e){
    if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if(!a) return;
    var id = a.getAttribute('href').slice(1);
    if(!id) return;                                   // href="#" = a JS button, leave it alone
    var t = document.getElementById(id);
    if(!t) return;
    e.preventDefault();
    t.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
    try { history.replaceState(history.state, '', '#' + id); } catch(err){}
  });
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();</script><!--/c9nav-->`;

let n = 0, files = 0;
for (const d of DIRS) {
  const dir = path.join(ROOT, d);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.html'))) {
    const p = path.join(dir, f);
    let t = fs.readFileSync(p, 'utf8'), o = t;
    t = t.replace(/<!--c9nav-->[\s\S]*?<!--\/c9nav-->\n?/, '');
    // static fallback (no-JS, crawlers): every logo link points home
    t = t.replace(/(<a class="logo"[^>]*?href=")[^"]*(")/g, `$1${HOME}$2`);
    if (!/<\/body>/i.test(t)) continue;
    t = t.replace(/<\/body>/i, BLOCK + '\n</body>');
    files++;
    if (t !== o) { fs.writeFileSync(p, t); n++; }
  }
}
console.log(`c9-nav: ${files} pages checked, ${n} updated · home = ${HOME}`);
