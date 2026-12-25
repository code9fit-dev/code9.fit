// Builds public/code9-match.js from Find Your Program, so onboarding and the quiz always match programs the same way.
// Run after changing the quiz programs or scoring:  node scripts/c9-match-extract.js
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../public/code9-find-your-program.html'), 'utf8');
const grab = (re, what) => { const m = src.match(re); if (!m) throw new Error('could not find ' + what); return m[1]; };
function fn(name) {                       // the whole function, by brace matching
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('no function ' + name);
  let d = 0, j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}' && --d === 0) return src.slice(i, k + 1); }
  throw new Error('unbalanced ' + name);
}
const P = grab(/const P = (\[[\s\S]*?\]);\n/, 'P');
const SMAX = grab(/const SMAX = (\{[^}]*\})/, 'SMAX');
const GN = grab(/GN = (\{[^}]*\})/, 'GN');
const out = `/* Code9 · program matching, generated from code9-find-your-program.html by scripts/c9-match-extract.js — do not edit by hand. */
(function(){
var P = ${P};
var SMAX = ${SMAX}, GN = ${GN};
${fn('score')}
${fn('why')}
/** a = {goal, exp, days, place:'gym'|'home'|'', age:'u25'|'25'|'40'|'55', meno:'yes'|'no'} → best first */
function match(a){ return P.map(function(p){ return [score(p, a), p]; }).filter(function(x){ return x[0] < 999; }).sort(function(x, y){ return x[0] - y[0]; }).map(function(x){ return {p: x[1], score: x[0], why: why(x[1], a)}; }); }
window.C9Match = { P: P, score: score, why: why, match: match };
})();
`;
fs.writeFileSync(path.join(__dirname, '../public/code9-match.js'), out);
console.log('code9-match.js: ' + JSON.parse(P).length + ' programs');
