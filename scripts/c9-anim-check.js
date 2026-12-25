// Code9 demo movement check — run: node scripts/c9-anim-check.js   (from the project root)
// Fails (exit 1) if any demo has: a planted hand/foot that lifts, slides or can't reach its spot; a hand/foot that misses
// its target while the limb is still bent; a knee/elbow/foot through the floor; a planted knee that slides.
const fs = require('fs'), path = require('path'), vm = require('vm');
const file = process.argv[2] || path.join(__dirname, '..', 'public', 'code9-anim.js');
const src = fs.readFileSync(file, 'utf8').replace('window.C9Anim = {scan,', 'window.__qa = {poseAt, solve, L, G, EX, RIGS}; window.C9Anim = {scan,');
const ctx = { window: {}, matchMedia: () => ({ matches: false }), document: { readyState: 'complete', querySelectorAll: () => [] }, performance: { now: () => 0 }, IntersectionObserver: function () { this.observe = () => {}; }, console };
ctx.window.matchMedia = ctx.matchMedia; vm.createContext(ctx); vm.runInContext(src, ctx);
const { poseAt, solve, L, G, EX, RIGS } = ctx.window.__qa, FL = G - 2;
const surf = ex => (ex.props || []).some(q => /bench|box|chair|cable|bar|rings|handle|machine|wall|step|rack|sled|rower|bike/i.test(q));
const same = (ex, kind, side) => ex.f.every(fr => fr[kind] && fr[kind][side] && fr[kind][side].t && fr[kind][side].t[0] === ex.f[0][kind][side].t[0] && fr[kind][side].t[1] === ex.f[0][kind][side].t[1]);
const problems = []; let n = 0;
for (const [name, ex] of Object.entries(EX)) {
  if (ex.rig || ex.orbitOf || !ex.f || !ex.f.length) continue; n++;
  const noGround = (ex.props || []).includes('noGround'); const start = {}; let k0 = null;
  for (let i = 0; i <= 80; i++) {
    const p = poseAt(ex, ex.dur * i / 80), J = solve(p, ex);
    for (const side of ['far', 'near']) {
      const l = J.limbs[side];
      // legs: the ankle reaches its target unless the knee rests on the floor
      if (l.kn[1] < FL - .1) { const t = p.legs[side].t, d = Math.hypot(l.an[0]-t[0], l.an[1]-t[1]); if (d > .5) problems.push(`${name}: ${side} foot misses its spot by ${d.toFixed(1)}`); }
      // arms: planted hands must be exact; free hands only if the arm is still bent
      const a = p.arms[side];
      if (!a.r && l.el[1] < FL - .1) { const contact = same(ex, 'arms', side) && (a.t[1] >= 170 || surf(ex)); const straight = Math.hypot(l.hand[0]-l.sRoot[0], l.hand[1]-l.sRoot[1]) > L.ua + L.fa - .6;
        const d = Math.hypot(l.hand[0]-a.t[0], l.hand[1]-a.t[1]); if ((contact || !straight) && d > .5) problems.push(`${name}: ${side} hand misses its spot by ${d.toFixed(1)}`); }
      // planted feet never move
      if (same(ex, 'legs', side)) { const k = side; if (!start[k]) start[k] = l.an; else { const d = Math.hypot(l.an[0]-start[k][0], l.an[1]-start[k][1]); if (d > .5) problems.push(`${name}: ${side} planted foot moves ${d.toFixed(1)}`); } }
      // nothing through the floor
      if (!noGround) for (const [part, pt] of Object.entries({ knee: l.kn, ankle: l.an, toe: l.toe, hand: l.hand, elbow: l.el })) if (pt && pt[1] > G + .6) problems.push(`${name}: ${side} ${part} ${(pt[1]-G).toFixed(1)} below the floor`);
    }
    const kn = J.limbs.near.kn; if (kn[1] >= G - 2.1) { if (!k0) k0 = kn; else if (Math.hypot(kn[0]-k0[0], kn[1]-k0[1]) > .6 && ex.kneeling) problems.push(`${name}: planted knee slides`); }
  }
}
for (const r of Object.keys(RIGS)) if (r === 'lateralLunge' || r === 'russianTwist') {   // planted feet in the 3D demos
  const pts = [[], []]; for (let i = 0; i <= 60; i++) RIGS[r](i * .1).limbs.forEach((m, k) => pts[k].push(m.leg[2]));
  pts.forEach((a, k) => { const span = Math.max(...[0,1,2].map(j => Math.max(...a.map(p => p[j])) - Math.min(...a.map(p => p[j])))); if (span > .5) problems.push(`${r} (3D): foot ${k} moves ${span.toFixed(1)}`); });
}
const byDemo = new Map(); problems.forEach(p => { const k = p.split(':')[0]; if (!byDemo.has(k)) byDemo.set(k, p); });
console.log(byDemo.size ? `${byDemo.size} demos need fixing (first problem each):\n` + [...byDemo.values()].join('\n') : `All ${n} demos + 3D demos pass: every planted hand/foot stays put, nothing goes through the floor.`);
process.exit(byDemo.size ? 1 : 0);
