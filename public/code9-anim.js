/* Code9 exercise animations — original, brand-styled SVG demos (no third-party media).
   Usage: <div class="c9-anim" data-anim="squat"></div>  → animated loop while on screen. */
(function(){
const L = {torso:50, ua:27, fa:25, th:36, sh:36, neck:5, head:11, foot:13};
const G = 178;
const INK = '#13201C', FAR = '#B9AE9C', GOLD = '#B8915A', LINE = '#E3DDD2';
const R = d => d*Math.PI/180;
const S = () => ({hip:[95,104], phi:0,
  arms:{far:{t:[93,104],b:1}, near:{t:[98,105],b:1}},
  legs:{far:{t:[90,175],b:-1}, near:{t:[100,175],b:-1}}});
function P(o){ const s = S(); return merge(s, o); }
function merge(a,b){ for(const k in b){ if(b[k] && typeof b[k]==='object' && !Array.isArray(b[k])) a[k] = merge(a[k]||{}, b[k]); else a[k] = b[k]; } return a; }
const H = (x,y) => ({t:[x,y], b:1});
const K = (x,y) => ({t:[x,y], b:-1});

const EX = {
 squat:{dur:2.6, f:[P({arms:{far:H(146,58),near:H(146,56)}}), P({hip:[78,138],phi:38,arms:{far:H(156,95),near:H(158,92)}})]},
 chairSquat:{dur:2.8, props:['chair'], chair:{x1:36,x2:80,y:150,back:true}, f:[P({arms:{far:H(146,58),near:H(146,56)}}), P({hip:[74,141],phi:40,arms:{far:H(154,96),near:H(156,93)}})]},
 pushup:{dur:2.4, f:[
   {hip:[101,144],phi:67,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(34,174),near:K(30,174)}},
   {hip:[101,158],phi:79,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(34,174),near:K(30,174)}}]},
 pushupKnee:{dur:2.4, f:[
   {hip:[92.8,154.3],phi:53,arms:{far:H(134,176),near:H(136,176)},legs:{far:K(37,154.4),near:K(35.2,154.4)}},
   {hip:[98.2,164.9],phi:72,arms:{far:H(134,176),near:H(136,176)},legs:{far:K(37,154.4),near:K(35.2,154.4)}}]},
 wallPush:{dur:2.4, props:['wall'], wall:{x:162}, f:[
   {hip:[97,109],phi:22,arms:{far:H(158,70),near:H(160,66)},legs:{far:K(74,175),near:K(70,175)}},
   {hip:[109,116],phi:35,arms:{far:H(158,70),near:H(160,66)},legs:{far:K(74,175),near:K(70,175)}}]},
 inclinePush:{dur:2.4, props:['bench'], bench:{x1:140,x2:186,y:140}, f:[
   {hip:[103,128],phi:52,arms:{far:H(150,140),near:H(154,140)},legs:{far:K(50,175),near:K(46,175)}},
   {hip:[110,142],phi:63,arms:{far:H(150,140),near:H(154,140)},legs:{far:K(50,175),near:K(46,175)}}]},
 row:{dur:2.4, props:['dumbbells'], f:[
   {hip:[80,114],phi:50,arms:{far:H(119,134),near:H(123,134)},legs:{far:K(90,175),near:K(98,175)}},
   {hip:[80,114],phi:50,arms:{far:H(100,112),near:H(104,110)},legs:{far:K(90,175),near:K(98,175)}}]},
 press:{dur:2.4, props:['band'], f:[P({arms:{far:H(110,52),near:H(114,50)}}), P({arms:{far:H(98,8),near:H(100,6)}})]},
 curl:{dur:2.2, props:['dumbbells'], f:[P({arms:{far:H(96,106),near:H(100,106)}}), P({arms:{far:H(110,62),near:H(114,60)}})]},
 dips:{dur:2.6, props:['chair'], chair:{x1:28,x2:72,y:128,back:false}, f:[
   {hip:[80,124],phi:-2,arms:{far:H(66,126),near:H(70,126)},legs:{far:K(130,175),near:K(134,175)}},
   {hip:[83,150],phi:0,arms:{far:H(66,126),near:H(70,126)},legs:{far:K(130,175),near:K(134,175)}}]},
 calf:{dur:2, toeGround:true, f:[P({}), P({hip:[95,96],legs:{far:K(90,167),near:K(100,167)}})]},
 heelBounce:{dur:.75, toeGround:true, f:[P({}), P({hip:[95,97],legs:{far:K(90,168),near:K(100,168)}})]},
 heelDrop:{dur:2.4, toeGround:true, f:[P({}), P({hip:[95,96.5],legs:{far:K(90,167.5),near:K(100,167.5)}}), P({hip:[95,96],legs:{far:K(90,167),near:K(100,167)}}), P({hip:[95,96],legs:{far:K(90,167),near:K(100,167)}}), P({}), P({})]},
 sideRaise:{dur:2.4, front:true, f:[
   {hip:[100,104],phi:0,arms:{far:{t:[82,102],b:1},near:{t:[118,102],b:-1}},legs:{far:{t:[92,175],b:1},near:{t:[108,175],b:-1}}},
   {hip:[97,104],phi:-6,arms:{far:{t:[80,102],b:1},near:{t:[116,100],b:-1}},legs:{far:{t:[90,175],b:1},near:{t:[156,148],b:-1}}}]},
 bridge:{dur:2.4, f:[
   {hip:[95,168],phi:-90,arms:{far:H(92,174),near:H(96,174)},legs:{far:K(124,175),near:K(128,175)}},
   {hip:[95,140],phi:-121,arms:{far:H(92,174),near:H(96,174)},legs:{far:K(124,175),near:K(128,175)}}]},
 plank:{dur:3, f:[
   {hip:[100,150],phi:80,arms:{far:H(166,174),near:H(170,174)},legs:{far:K(36,174),near:K(32,174)}},
   {hip:[100,147],phi:80,arms:{far:H(166,174),near:H(170,174)},legs:{far:K(36,174),near:K(32,174)}}]},
 birddog:{dur:3, f:[
   {hip:[85,140],phi:70,arms:{far:H(128,175),near:H(132,175)},legs:{far:K(54,175),near:K(50,175)}},
   {hip:[85,140],phi:70,arms:{far:H(128,175),near:{t:[184,112],b:1}},legs:{far:{t:[14,134],b:-1},near:K(50,175)}}]},
 kneeTuck:{trail:['near.toe'], dur:2.2, f:[
   {hip:[92,168],phi:-32,arms:{far:H(52,175),near:H(48,175)},legs:{far:K(160,156),near:K(162,152)}},
   {hip:[92,168],phi:-36,arms:{far:H(52,175),near:H(48,175)},legs:{far:K(114,144),near:K(116,140)}}]},
 crunch:{trail:['near.hand'], dur:2.2, f:[
   {hip:[96,168],phi:-90,arms:{far:H(92,173),near:H(96,173)},legs:{far:K(124,175),near:K(128,175)}},
   {hip:[96,168],phi:-62,arms:{far:H(116,154),near:H(118,150)},legs:{far:K(124,175),near:K(128,175)}}]},
 bicycle:{trail:['near.knee','far.knee'], dur:2.2, f:[
   {hip:[96,168],phi:-62,arms:{far:{r:[15,-10],b:1},near:{r:[16,-9],b:1}},legs:{far:K(164,150),near:K(116,140)}},
   {hip:[96,168],phi:-58,arms:{far:{r:[15,-10],b:1},near:{r:[16,-9],b:1}},legs:{far:K(116,140),near:K(164,150)}}]},
 heelTouch:{trail:['near.hand','far.hand'], dur:2, f:[
   {hip:[96,168],phi:-70,arms:{far:H(100,168),near:H(120,174)},legs:{far:K(124,175),near:K(128,175)}},
   {hip:[96,168],phi:-66,arms:{far:H(120,174),near:H(100,168)},legs:{far:K(124,175),near:K(128,175)}}]},
 vsit:{dur:2.6, f:[
   {hip:[100,168],phi:-38,arms:{far:H(118,124),near:H(120,120)},legs:{far:K(160,132),near:K(162,128)}},
   {hip:[100,168],phi:-34,arms:{far:H(120,120),near:H(122,116)},legs:{far:K(161,126),near:K(163,122)}}]},
 twist:{trail:['near.hand'], dur:2.2, f:[
   {hip:[100,168],phi:-34,arms:{far:H(124,134),near:H(126,130)},legs:{far:K(138,170),near:K(142,170)}},
   {hip:[100,168],phi:-40,arms:{far:H(92,146),near:H(94,142)},legs:{far:K(138,170),near:K(142,170)}}]},
 legExt:{dur:2.4, props:['chair','band'], chair:{x1:44,x2:92,y:140,back:true}, f:[
   {hip:[80,134],phi:0,arms:{far:H(72,138),near:H(76,138)},legs:{far:K(110,175),near:K(114,175)}},
   {hip:[80,134],phi:-3,arms:{far:H(72,138),near:H(76,138)},legs:{far:K(110,175),near:K(150,128)}}]},
 walk:{dur:1.6, f:[
   P({hip:[100,106],arms:{far:H(116,98),near:H(84,100)},legs:{near:K(124,175),far:K(76,175)}}),
   P({hip:[100,103],arms:{far:H(100,105),near:H(100,105)},legs:{near:K(102,175),far:K(106,160)}}),
   P({hip:[100,106],arms:{far:H(84,100),near:H(116,98)},legs:{near:K(76,175),far:K(124,175)}}),
   P({hip:[100,103],arms:{far:H(100,105),near:H(100,105)},legs:{near:K(106,160),far:K(102,175)}})]},
 march:{dur:1.4, f:[
   P({hip:[95,104],arms:{far:H(118,84),near:H(78,98)},legs:{near:K(112,140),far:K(92,175)}}),
   P({hip:[95,104],arms:{far:H(78,98),near:H(118,84)},legs:{near:K(100,175),far:K(108,140)}})]},
 lungeReach:{dur:3.4, f:[
   {hip:[92,116],phi:0,arms:{far:H(100,150),near:H(104,148)},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[92,128],phi:-3,arms:{far:{t:[140,96],b:0},near:{t:[144,94],b:0}},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[92,138],phi:-6,arms:{far:{t:[86,40],b:-1},near:{t:[92,38],b:-1}},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[92,128],phi:-3,arms:{far:{t:[140,96],b:0},near:{t:[144,94],b:0}},legs:{far:K(44,170),near:K(140,175)}}]},
 bandLunge:{dur:3, props:['bandAnchor'], f:[
   {hip:[92,116],phi:0,arms:{far:H(110,90),near:H(114,88)},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[92,138],phi:-6,arms:{far:{t:[86,40],b:-1},near:{t:[92,38],b:-1}},legs:{far:K(44,170),near:K(140,175)}}]},
 springLunge:{dur:.9, f:[
   {hip:[92,128],phi:0,arms:{far:H(80,116),near:H(84,114)},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[92,140],phi:4,arms:{far:H(116,110),near:H(120,108)},legs:{far:K(44,170),near:K(140,175)}}]},
 spiralLunge:{dur:3.2, f:[
   {hip:[92,138],phi:-2,arms:{far:H(150,92),near:H(154,88)},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[92,138],phi:-5,arms:{far:H(104,142),near:H(108,140)},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[92,138],phi:-8,arms:{far:H(36,96),near:H(40,92)},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[92,138],phi:-5,arms:{far:H(104,142),near:H(108,140)},legs:{far:K(44,170),near:K(140,175)}}]},
 sideBend:{dur:3.6, front:true, f:[
   {hip:[100,106],phi:0,arms:{far:{t:[86,106],b:1},near:{t:[114,106],b:-1}},legs:{far:{t:[86,175],b:1},near:{t:[114,175],b:-1}}},
   {hip:[100,106],phi:-22,arms:{far:{t:[70,112],b:1},near:{t:[62,18],b:1}},legs:{far:{t:[86,175],b:1},near:{t:[114,175],b:-1}}},
   {hip:[100,106],phi:0,arms:{far:{t:[86,106],b:1},near:{t:[114,106],b:-1}},legs:{far:{t:[86,175],b:1},near:{t:[114,175],b:-1}}},
   {hip:[100,106],phi:22,arms:{far:{t:[138,18],b:-1},near:{t:[130,112],b:-1}},legs:{far:{t:[86,175],b:1},near:{t:[114,175],b:-1}}}]},
 fig8:{dur:3.2, front:true, f:(function(){ const out=[]; for(let i=0;i<8;i++){ const a=i*Math.PI/4, x=100+38*Math.sin(a), y=78+14*Math.sin(2*a);
   out.push({hip:[100,106],phi:7*Math.sin(a),arms:{far:{t:[x-3,y],b:1},near:{t:[x+3,y],b:-1}},legs:{far:{t:[90,175],b:1},near:{t:[110,175],b:-1}}}); } return out; })(), linear:true},
 singleLeg:{dur:3.4, f:[
   P({arms:{far:H(58,76),near:H(62,74)},legs:{far:K(96,175),near:K(146,150)}}),
   P({arms:{far:H(138,74),near:H(142,72)},legs:{far:K(96,175),near:K(46,150)}})]},
 hipFlexor:{dur:3.4, f:[
   {hip:[92,138],phi:0,arms:{far:{t:[94,40],b:-1},near:H(128,138)},legs:{far:K(40,168),near:K(138,175)}},
   {hip:[102,142],phi:-10,arms:{far:{t:[86,40],b:-1},near:H(132,140)},legs:{far:K(40,168),near:K(138,175)}}]},
 gluteRoll:{dur:3, props:['roller'], f:[
   {hip:[84,152],phi:-58,arms:{far:H(46,175),near:H(42,175)},legs:{near:K(140,175),far:K(128,138)}},
   {hip:[92,153],phi:-56,arms:{far:H(46,175),near:H(42,175)},legs:{near:K(140,175),far:K(128,138)}}]},
 miniJump:{dur:.8, f:[
   P({hip:[95,111],arms:{far:H(82,104),near:H(84,104)},legs:{far:K(90,175),near:K(100,175)}}),
   P({hip:[95,92],arms:{far:H(108,98),near:H(110,96)},legs:{far:K(90,163),near:K(100,163)}})]},
 foldReach:{dur:3.4, f:[
   P({arms:{far:{t:[98,6],b:-1},near:{t:[100,4],b:-1}}}),
   P({hip:[80,104],phi:128,arms:{far:H(110,174),near:H(114,174)}})]},
 lateralLunge:{dur:3, front:true, f:[
   {hip:[100,112],phi:0,arms:{far:{t:[86,112],b:1},near:{t:[114,112],b:-1}},legs:{far:{t:[58,175],b:1},near:{t:[142,175],b:-1}}},
   {hip:[74,138],phi:-8,arms:{far:{t:[60,140],b:1},near:{t:[150,72],b:-1}},legs:{far:{t:[58,175],b:1},near:{t:[142,175],b:-1}}}]},
 shakeSquat:{dur:.32, f:[
   P({hip:[78,138],phi:38,arms:{far:H(156,95),near:H(158,92)}}),
   P({hip:[78,134],phi:37,arms:{far:H(156,93),near:H(158,90)}})]},
 warmup:{dur:1.6, props:['treadmill'], f:[
   P({hip:[96,106],phi:6,arms:{far:H(112,98),near:H(82,100)},legs:{near:K(120,175),far:K(74,175)}}),
   P({hip:[96,103],phi:6,arms:{far:H(98,105),near:H(98,105)},legs:{near:K(98,175),far:K(102,160)}}),
   P({hip:[96,106],phi:6,arms:{far:H(82,100),near:H(112,98)},legs:{near:K(74,175),far:K(120,175)}}),
   P({hip:[96,103],phi:6,arms:{far:H(98,105),near:H(98,105)},legs:{near:K(102,160),far:K(98,175)}})]},
 sprint:{dur:.62, f:[
   P({hip:[98,100],phi:14,arms:{far:{t:[132,70],b:1},near:{t:[74,104],b:1}},legs:{near:K(128,160),far:K(66,168)}}),
   P({hip:[98,100],phi:14,arms:{far:{t:[74,104],b:1},near:{t:[132,70],b:1}},legs:{near:K(66,168),far:K(128,160)}})]},
 steadyRun:{dur:.9, f:[
   P({hip:[98,102],phi:8,arms:{far:{t:[124,80],b:1},near:{t:[80,104],b:1}},legs:{near:K(124,170),far:K(72,172)}}),
   P({hip:[98,102],phi:8,arms:{far:{t:[80,104],b:1},near:{t:[124,80],b:1}},legs:{near:K(72,172),far:K(124,170)}})]},
 skiErg:{dur:1.8, f:[
   P({hip:[95,104],phi:-2,arms:{far:H(106,12),near:H(110,10)},legs:{far:K(90,175),near:K(100,175)}}),
   {hip:[84,113],phi:42,arms:{far:H(110,118),near:H(114,116)},legs:{far:K(90,175),near:K(100,175)}}]},
 sledPull:{dur:1.6, f:[
   {hip:[86,124],phi:18,arms:{far:H(146,106),near:H(150,100)},legs:{far:K(70,175),near:K(104,175)}},
   {hip:[82,126],phi:6,arms:{far:H(108,118),near:H(150,100)},legs:{far:K(70,175),near:K(104,175)}},
   {hip:[86,124],phi:18,arms:{far:H(150,100),near:H(146,106)},legs:{far:K(70,175),near:K(104,175)}},
   {hip:[82,126],phi:6,arms:{far:H(150,100),near:H(108,118)},legs:{far:K(70,175),near:K(104,175)}}]},
 ninetyNinety:{dur:3.6, f:[
   {hip:[96,166],phi:-8,arms:{far:H(112,146),near:H(116,144)},legs:{far:K(132,150),near:K(130,174)}},
   {hip:[96,166],phi:-6,arms:{far:H(112,146),near:H(116,144)},legs:{far:K(128,140),near:K(128,140)}},
   {hip:[96,166],phi:-8,arms:{far:H(112,146),near:H(116,144)},legs:{far:K(130,174),near:K(132,150)}},
   {hip:[96,166],phi:-6,arms:{far:H(112,146),near:H(116,144)},legs:{far:K(128,140),near:K(128,140)}}]},
 scorpion:{dur:3.4, f:[
   {hip:[80,170],phi:90,arms:{far:H(150,174),near:H(152,174)},legs:{far:K(12,172),near:K(10,172)}},
   {hip:[80,166],phi:92,arms:{far:H(150,174),near:H(152,174)},legs:{far:K(12,172),near:{t:[64,128],b:-1}}},
   {hip:[80,170],phi:90,arms:{far:H(150,174),near:H(152,174)},legs:{far:K(12,172),near:K(10,172)}},
   {hip:[80,166],phi:92,arms:{far:H(150,174),near:H(152,174)},legs:{far:{t:[64,128],b:-1},near:K(10,172)}}]},
 rockBack:{dur:3.2, freeTorso:true, f:[
   {hip:[85,140],phi:75,arms:{far:H(121,175),near:H(126,175)},legs:{far:K(58,175),near:K(58,175)}},
   {hip:[62,160],phi:54,arms:{far:H(121,175),near:H(126,175)},legs:{far:K(58,175),near:K(58,175)}}]},
 threadNeedle:{dur:4, freeTorso:true, trail:['near.hand'], f:[
   {hip:[85,140],phi:75,arms:{far:H(125,175),near:H(126,175)},legs:{far:K(54,175),near:K(50,175)}},
   {hip:[82,143],phi:77,arms:{far:H(125,175),near:{t:[98,164],b:1}},legs:{far:K(54,175),near:K(50,175)}},
   {hip:[85,140],phi:75,arms:{far:H(125,175),near:H(126,175)},legs:{far:K(54,175),near:K(50,175)}},
   {hip:[86,139],phi:71,arms:{far:H(125,175),near:{t:[133,69],b:1}},legs:{far:K(54,175),near:K(50,175)}}]},
 inchworm:{dur:6.4, f:[
   {hip:[60,104],phi:0,arms:{far:{t:[58,152],b:1},near:{t:[62,152],b:1}},legs:{far:K(56,175),near:K(64,175)}},
   {hip:[48,106],phi:124,arms:{far:H(78,174),near:H(82,174)},legs:{far:K(56,175),near:K(64,175)}},
   {hip:[88,120],phi:104,arms:{far:H(138,174),near:H(142,174)},legs:{far:K(57,175),near:K(63,175)}},
   {hip:[122,150],phi:80,arms:{far:H(188,174),near:H(192,174)},legs:{far:K(60,174),near:K(58,174)}},
   {hip:[88,120],phi:104,arms:{far:H(138,174),near:H(142,174)},legs:{far:K(57,175),near:K(63,175)}},
   {hip:[48,106],phi:124,arms:{far:H(78,174),near:H(82,174)},legs:{far:K(56,175),near:K(64,175)}}]},
 legSwing:{dur:1.6, trail:['near.toe'], f:[
   {hip:[96,104],phi:-2,arms:{far:{t:[140,96],b:1},near:{t:[100,150],b:1}},legs:{far:K(92,175),near:{t:[161,134],b:-1}}},
   {hip:[98,104],phi:4,arms:{far:{t:[140,96],b:1},near:{t:[100,150],b:1}},legs:{far:K(92,175),near:{t:[44,152],b:-1}}}]},
 deadHang:{dur:3.2, front:true, props:['pullbar','noGround'], f:[
   {hip:[100,106],phi:0,arms:{far:{t:[82,10],b:1},near:{t:[118,10],b:-1}},legs:{far:{t:[97,177],b:1},near:{t:[103,177],b:-1}}},
   {hip:[100,103],phi:0,arms:{far:{t:[82,10],b:1},near:{t:[118,10],b:-1}},legs:{far:{t:[97,174],b:1},near:{t:[103,174],b:-1}}}]},
 torsoSwing:{dur:2.2, front:true, trail:['near.hand'], f:[
   {hip:[103,106],phi:3,yaw:25,arms:{far:{t:[140,116],b:1},near:{t:[144,112],b:-1}},legs:{far:{t:[76,175],b:1},near:{t:[124,175],b:-1}}},
   {hip:[97,106],phi:-3,yaw:25,arms:{far:{t:[56,84],b:1},near:{t:[60,80],b:-1}},legs:{far:{t:[76,175],b:1},near:{t:[124,175],b:-1}}}]},
 kbSwing:{dur:1.5, props:['kettlebell'], f:[
   {hip:[80,112],phi:58,arms:{far:H(98,136),near:H(100,134)},legs:{far:K(92,175),near:K(100,175)}},
   {hip:[95,104],phi:-4,arms:{far:H(144,62),near:H(146,60)},legs:{far:K(92,175),near:K(100,175)}}]},
 gobletSquat:{dur:2.6, props:['kettlebell'], f:[
   P({arms:{far:H(110,68),near:H(112,66)}}),
   P({hip:[78,138],phi:30,arms:{far:H(118,106),near:H(120,104)}})]},
 pushPress:{dur:2, props:['dumbbells'], f:[
   P({hip:[93,112],arms:{far:H(110,54),near:H(112,52)},legs:{far:K(90,175),near:K(100,175)}}),
   P({hip:[95,104],arms:{far:{t:[98,8],b:1},near:{t:[100,6],b:1}}})]},
 shoulderTaps:{dur:1.6, f:[
   {hip:[101,144],phi:67,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(36,174),near:K(28,174)}},
   {hip:[101,143],phi:67,arms:{far:H(146,176),near:H(140,132)},legs:{far:K(36,174),near:K(28,174)}}]},
 deadBug:{trail:['near.hand','far.toe'], dur:2.4, f:[
   {hip:[100,168],phi:-90,arms:{far:{t:[48,118],b:1},near:{t:[52,118],b:1}},legs:{far:K(126,140),near:K(130,138)}},
   {hip:[100,168],phi:-90,arms:{far:{t:[48,118],b:1},near:{t:[6,158],b:1}},legs:{far:K(170,160),near:K(130,138)}}]},
 legRaise:{trail:['near.toe'], dur:2.4, f:[
   {hip:[100,168],phi:-90,arms:{far:H(94,174),near:H(98,174)},legs:{far:K(166,172),near:K(168,172)}},
   {hip:[100,168],phi:-90,arms:{far:H(94,174),near:H(98,174)},legs:{far:K(106,98),near:K(108,98)}}]},
 superman:{dur:2.8, f:[
   {hip:[80,170],phi:90,arms:{far:H(178,164),near:H(180,162)},legs:{far:K(12,172),near:K(10,170)}},
   {hip:[80,170],phi:80,arms:{far:H(176,146),near:H(178,144)},legs:{far:K(14,160),near:K(12,158)}}]},
 dbRow:{dur:2.2, props:['bench','dbNear'], bench:{x1:128,x2:186,y:132}, f:[
   {hip:[84,110],phi:62,arms:{far:H(140,130),near:H(128,138)},legs:{far:K(92,175),near:K(100,175)}},
   {hip:[84,110],phi:62,arms:{far:H(140,130),near:H(110,110)},legs:{far:K(92,175),near:K(100,175)}}]},
 walkLunge:{dur:3.2, f:[
   {hip:[92,138],phi:0,arms:{far:H(90,140),near:H(94,140)},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[94,106],phi:0,arms:{far:H(92,106),near:H(96,106)},legs:{far:K(90,175),near:K(100,175)}},
   {hip:[92,138],phi:0,arms:{far:H(90,140),near:H(94,140)},legs:{far:K(140,175),near:K(44,170)}},
   {hip:[94,106],phi:0,arms:{far:H(92,106),near:H(96,106)},legs:{far:K(100,175),near:K(90,175)}}]},
 mtnClimber:{trail:['near.knee','far.knee'], dur:.62, f:[
   {hip:[101,136],phi:78,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(40,174),near:K(120,158)}},
   {hip:[101,136],phi:78,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(120,158),near:K(40,174)}}]},
 deadlift:{dur:2.6, props:['barbell'], f:[
   {hip:[76,128],phi:62,arms:{far:H(114,158),near:H(118,158)},legs:{far:K(92,175),near:K(100,175)}},
   P({arms:{far:H(96,105),near:H(100,105)}})]},
 kbDeadlift:{dur:2.6, props:['kettlebell'], f:[
   {hip:[76,128],phi:62,arms:{far:H(112,160),near:H(114,160)},legs:{far:K(92,175),near:K(100,175)}},
   P({arms:{far:H(98,106),near:H(100,106)}})]},
 boxJump:{dur:1.6, props:['box'], box:{x1:112,x2:176,y:140}, f:[
   {hip:[66,128],phi:34,arms:{far:H(52,120),near:H(54,118)},legs:{far:K(66,175),near:K(72,175)}},
   {hip:[132,70],phi:4,arms:{far:H(152,64),near:H(154,62)},legs:{far:K(130,139),near:K(138,139)}}]},
 burpee:{dur:3.2, f:[
   P({hip:[95,96],arms:{far:{t:[96,2],b:-1},near:{t:[100,2],b:-1}},legs:{far:K(90,167),near:K(100,167)}}),
   P({hip:[93,108],arms:{far:{t:[140,62],b:-.2},near:{t:[144,60],b:-.2}},legs:{far:K(90,175),near:K(100,175)}}),
   {hip:[84,136],phi:78,arms:{far:H(138,176),near:H(142,176)},legs:{far:K(92,175),near:K(100,175)}},
   {hip:[84,134],phi:80,arms:{far:H(138,176),near:H(142,176)},legs:{far:K(44,144),near:K(50,144)}},
   {hip:[101,146],phi:68,arms:{far:H(138,176),near:H(142,176)},legs:{far:K(36,174),near:K(30,174)}},
   {hip:[84,134],phi:80,arms:{far:H(138,176),near:H(142,176)},legs:{far:K(44,144),near:K(50,144)}},
   {hip:[84,136],phi:78,arms:{far:H(138,176),near:H(142,176)},legs:{far:K(92,175),near:K(100,175)}},
   P({hip:[93,108],arms:{far:{t:[140,62],b:-.2},near:{t:[144,60],b:-.2}},legs:{far:K(90,175),near:K(100,175)}})]},
 jumpRope:{dur:.6, props:['rope'], f:[
   P({hip:[95,100],rope:1,arms:{far:H(114,108),near:H(118,106)},legs:{far:K(90,170),near:K(100,170)}}),
   P({hip:[95,104],rope:-1,arms:{far:H(114,108),near:H(118,106)}})]},
 pullup:{dur:2.6, props:['pullbar','noGround'], f:[
   {hip:[98,112],phi:2,arms:{far:{t:[94,10],b:1},near:{t:[102,10],b:1}},legs:{far:K(84,174),near:K(88,174)}},
   {hip:[98,70],phi:6,arms:{far:{t:[94,10],b:1},near:{t:[102,10],b:1}},legs:{far:K(84,132),near:K(88,132)}}]},
 overheadSquat:{dur:2.8, props:['barbell'], f:[
   P({arms:{far:{t:[96,6],b:-1},near:{t:[100,4],b:-1}}}),
   P({hip:[80,140],phi:18,arms:{far:{t:[102,44],b:-1},near:{t:[106,42],b:-1}}})]},
 tgu:{dur:7, props:['kettlebell'], linear:false, f:[
   {hip:[100,168],phi:-90,arms:{far:H(80,174),near:{t:[52,118],b:1}},legs:{far:K(168,172),near:K(130,175)}},
   {hip:[100,166],phi:-45,arms:{far:H(44,176),near:{t:[72,80],b:1}},legs:{far:K(168,172),near:K(130,175)}},
   {hip:[92,138],phi:0,arms:{far:H(80,140),near:{t:[94,38],b:-1}},legs:{far:K(40,168),near:K(138,175)}},
   P({arms:{far:H(93,104),near:{t:[97,4],b:-1}}}),
   {hip:[92,138],phi:0,arms:{far:H(80,140),near:{t:[94,38],b:-1}},legs:{far:K(40,168),near:K(138,175)}},
   {hip:[100,166],phi:-45,arms:{far:H(44,176),near:{t:[72,80],b:1}},legs:{far:K(168,172),near:K(130,175)}}]},
 sidePlankLift:{dur:2.4, f:[
   {hip:[100,150],phi:70,arms:{far:H(168,176),near:H(112,146)},legs:{far:K(30,176),near:K(32,170)}},
   {hip:[100,148],phi:70,arms:{far:H(168,176),near:H(112,144)},legs:{far:K(30,176),near:K(38,132)}}]},
 hangLegRaise:{trail:['near.toe'], dur:2.6, props:['pullbar','noGround'], f:[
   {hip:[98,110],phi:0,arms:{far:{t:[96,10],b:1},near:{t:[100,10],b:1}},legs:{far:K(98,180),near:K(102,180)}},
   {hip:[96,110],phi:-6,arms:{far:{t:[96,10],b:1},near:{t:[100,10],b:1}},legs:{far:K(166,104),near:K(168,102)}}]},
 hangKneeTuck:{trail:['near.knee'], dur:2.2, props:['pullbar','noGround'], f:[
   {hip:[98,110],phi:0,arms:{far:{t:[96,10],b:1},near:{t:[100,10],b:1}},legs:{far:K(98,180),near:K(102,180)}},
   {hip:[97,108],phi:-4,arms:{far:{t:[96,10],b:1},near:{t:[100,10],b:1}},legs:{far:K(122,96),near:K(126,94)}}]},
 plankToPush:{dur:2.6, f:[
   {hip:[100,150],phi:80,arms:{far:H(166,174),near:H(170,174)},legs:{far:K(36,174),near:K(32,174)}},
   {hip:[101,144],phi:67,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(36,174),near:K(30,174)}}]},
 hollowHold:{dur:2.8, f:[
   {hip:[100,170],phi:-80,arms:{far:H(10,152),near:H(8,150)},legs:{far:K(168,156),near:K(170,154)}},
   {hip:[100,170],phi:-83,arms:{far:H(10,156),near:H(8,154)},legs:{far:K(168,160),near:K(170,158)}}]},
 barbellSquat:{dur:2.8, props:['barbell'], bar:[-6,-8], f:[
   {sz:10,hip:[95,104],phi:6,arms:{far:{r:[-6,-8],b:-1},near:{r:[-6,-8],b:-1}},legs:{far:K(89,175),near:K(96,175)}},
   {sz:10,hip:[68,140],phi:40,arms:{far:{r:[-6,-8],b:-1},near:{r:[-6,-8],b:-1}},legs:{far:K(89,175),near:K(96,175)}}]},
 frontSquat:{dur:2.8, props:['barbell'], bar:[-1,7], f:[
   {sz:8,hip:[93,104],phi:2,arms:{far:{r:[6,4],b:1},near:{r:[6,4],b:1}},legs:{far:K(91,175),near:K(99,175)}},
   {sz:8,hip:[76,146],phi:16,arms:{far:{r:[6,4],b:1},near:{r:[6,4],b:1}},legs:{far:K(91,175),near:K(99,175)}}]},
 cleanPress:{dur:4, props:['barbell'], f:[
   {hip:[76,128],phi:62,arms:{far:H(114,158),near:H(118,158)},legs:{far:K(92,175),near:K(100,175)}},
   P({arms:{far:{t:[110,54],b:-1},near:{t:[114,52],b:-1}}}),
   P({arms:{far:{t:[98,6],b:1},near:{t:[100,4],b:1}}}),
   P({arms:{far:{t:[110,54],b:-1},near:{t:[114,52],b:-1}}})]},
 renegadeRow:{dur:2.2, props:['dumbbells'], f:[
   {hip:[101,144],phi:67,arms:{far:H(146,174),near:H(150,174)},legs:{far:K(40,174),near:K(26,174)}},
   {hip:[101,143],phi:67,arms:{far:H(146,174),near:H(130,148)},legs:{far:K(40,174),near:K(26,174)}}]},
 dlHighPull:{dur:2.2, props:['barbell'], f:[
   {hip:[76,128],phi:62,arms:{far:H(114,158),near:H(118,158)},legs:{far:K(92,175),near:K(100,175)}},
   P({hip:[95,100],arms:{far:{t:[106,62],b:-1},near:{t:[110,60],b:-1}},legs:{far:K(90,170),near:K(100,170)}})]},
 pushupT:{dur:3.4, f:[
   {hip:[101,144],phi:67,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(36,174),near:K(30,174)}},
   {hip:[101,158],phi:79,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(36,174),near:K(30,174)}},
   {hip:[101,144],phi:67,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(36,174),near:K(30,174)}},
   {hip:[101,144],phi:67,arms:{far:H(146,176),near:{t:[188,132],b:.3}},legs:{far:K(36,174),near:K(30,174)}},
   {hip:[101,144],phi:67,arms:{far:H(146,176),near:{t:[150,72],b:1}},legs:{far:K(36,174),near:K(30,174)}},
   {hip:[101,144],phi:67,arms:{far:H(146,176),near:{t:[188,132],b:.3}},legs:{far:K(36,174),near:K(30,174)}}]},
 dbSnatch:{dur:2.4, props:['dbNear'], f:[
   {hip:[78,132],phi:56,arms:{far:H(110,140),near:H(116,162)},legs:{far:K(92,175),near:K(100,175)}},
   P({hip:[95,100],arms:{far:H(93,104),near:{t:[124,62],b:-1}},legs:{far:K(90,170),near:K(100,170)}}),
   P({arms:{far:H(93,104),near:{t:[100,4],b:-1}}}),
   P({hip:[95,100],arms:{far:H(93,104),near:{t:[124,62],b:-1}},legs:{far:K(90,170),near:K(100,170)}})]},
 jumpSquat:{dur:1.1, f:[
   P({hip:[80,136],phi:35,arms:{far:H(80,120),near:H(82,118)}}),
   P({hip:[95,92],arms:{far:H(132,60),near:H(134,58)},legs:{far:K(90,163),near:K(100,163)}})]},
 sledPush:{dur:1.2, props:['sled'], f:[
   {hip:[72,120],phi:58,arms:{far:H(146,100),near:H(150,98)},legs:{near:K(104,175),far:K(40,172)}},
   {hip:[72,120],phi:58,arms:{far:H(146,100),near:H(150,98)},legs:{near:K(40,172),far:K(104,175)}}]},
 benchPress:{dur:2.6, props:['bench','barbell'], bench:{x1:36,x2:150,y:142}, f:[
   {hip:[110,134],phi:-90,arms:{far:{t:[60,84],b:1},near:{t:[64,84],b:1}},legs:{far:K(146,175),near:K(150,175)}},
   {hip:[110,134],phi:-90,arms:{far:{t:[64,118],b:1},near:{t:[68,118],b:1}},legs:{far:K(146,175),near:K(150,175)}}]},
 inclineBench:{dur:2.6, props:['inclineBench','barbell'], f:[
   {hip:[104,138],phi:-60,arms:{far:{t:[68,64],b:1},near:{t:[72,64],b:1}},legs:{far:K(142,175),near:K(146,175)}},
   {hip:[104,138],phi:-60,arms:{far:{t:[72,102],b:1},near:{t:[76,100],b:1}},legs:{far:K(142,175),near:K(146,175)}}]},
 ohPress:{dur:2.4, props:['barbell'], f:[
   P({arms:{far:{t:[108,56],b:1},near:{t:[112,54],b:1}}}),
   P({arms:{far:{t:[98,6],b:1},near:{t:[100,4],b:1}}})]},
 dbPress:{dur:2.4, props:['dumbbells'], f:[
   P({arms:{far:{t:[102,48],b:1},near:{t:[106,46],b:1}}}),
   P({arms:{far:{t:[98,6],b:1},near:{t:[100,4],b:1}}})]},
 arnoldPress:{dur:2.8, props:['dumbbells'], f:[
   P({arms:{far:{t:[112,42],b:-1},near:{t:[116,40],b:-1}}}),
   P({arms:{far:{t:[98,6],b:0},near:{t:[100,4],b:0}}})]},
 tricepPushdown:{dur:2, props:['cable'], f:[
   P({phi:8,arms:{far:{t:[118,80],b:1},near:{t:[122,78],b:1}}}),
   P({phi:8,arms:{far:{t:[114,114],b:1},near:{t:[118,112],b:1}}})]},
 legPress:{dur:2.8, props:['legPress'], f:[
   {hip:[66,148],phi:-52,arms:{far:H(74,156),near:H(76,156)},legs:{far:K(103,113),near:K(105,111)}},
   {hip:[66,148],phi:-52,arms:{far:H(74,156),near:H(76,156)},legs:{far:K(112,101),near:K(114,99)}}]},
 bulgarianSplit:{dur:2.8, props:['bench','dumbbells'], bench:{x1:8,x2:50,y:138}, f:[
   {hip:[92,110],phi:4,arms:{far:H(92,112),near:H(96,112)},legs:{far:K(42,134),near:K(128,175)}},
   {hip:[92,140],phi:8,arms:{far:H(94,142),near:H(98,142)},legs:{far:K(42,134),near:K(128,175)}}]},
 skullCrusher:{dur:2.4, props:['bench','barbell'], bench:{x1:36,x2:150,y:142}, f:[
   {hip:[110,134],phi:-90,arms:{far:{t:[60,84],b:1},near:{t:[64,84],b:1}},legs:{far:K(146,175),near:K(150,175)}},
   {hip:[110,134],phi:-90,arms:{far:{t:[40,102],b:1},near:{t:[44,100],b:1}},legs:{far:K(146,175),near:K(150,175)}}]},
 latPulldown:{dur:2.6, props:['bench','cableHigh'], bench:{x1:64,x2:122,y:138}, f:[
   {hip:[94,132],phi:-4,arms:{far:{t:[100,34],b:1},near:{t:[104,32],b:1}},legs:{far:K(126,175),near:K(130,175)}},
   {hip:[94,132],phi:-12,arms:{far:{t:[100,90],b:1},near:{t:[104,88],b:1}},legs:{far:K(126,175),near:K(130,175)}}]},
 cableRow:{dur:2.6, props:['rowSeat','cableLow'], f:[
   {hip:[74,146],phi:16,arms:{far:{t:[138,126],b:1},near:{t:[142,124],b:1}},legs:{far:K(140,164),near:K(144,164)}},
   {hip:[74,146],phi:-6,arms:{far:{t:[96,118],b:1},near:{t:[100,116],b:1}},legs:{far:K(140,164),near:K(144,164)}}]},
 dbBench:{dur:2.6, props:['bench','dumbbells'], bench:{x1:36,x2:150,y:142}, f:[
   {hip:[110,134],phi:-90,arms:{far:{t:[60,84],b:1},near:{t:[64,84],b:1}},legs:{far:K(146,175),near:K(150,175)}},
   {hip:[110,134],phi:-90,arms:{far:{t:[64,118],b:1},near:{t:[68,118],b:1}},legs:{far:K(146,175),near:K(150,175)}}]},
 dbRdl:{dur:2.8, props:['dumbbells'], f:[
   P({arms:{far:H(96,105),near:H(100,105)}}),
   {hip:[74,106],phi:75,arms:{far:H(116,146),near:H(120,146)},legs:{far:K(92,175),near:K(100,175)}}]},
 farmerWalk:{dur:1.6, props:['dumbbells'], f:[
   P({hip:[100,106],arms:{far:H(98,110),near:H(102,110)},legs:{near:K(124,175),far:K(76,175)}}),
   P({hip:[100,103],arms:{far:H(98,107),near:H(102,107)},legs:{near:K(102,175),far:K(106,160)}}),
   P({hip:[100,106],arms:{far:H(98,110),near:H(102,110)},legs:{near:K(76,175),far:K(124,175)}}),
   P({hip:[100,103],arms:{far:H(98,107),near:H(102,107)},legs:{near:K(106,160),far:K(102,175)}})]},
 swim:{dur:1.8, props:['water','noGround'], trail:['near.hand'], f:[
   {hip:[92,124],phi:86,arms:{far:{t:[110,146],b:1},near:{t:[192,128],b:1}},legs:{far:{t:[24,124],b:-.2},near:{t:[24,134],b:-.2}}},
   {hip:[92,125],phi:86,arms:{far:{t:[128,98],b:-1},near:{t:[150,152],b:1}},legs:{far:{t:[24,134],b:-.2},near:{t:[24,124],b:-.2}}},
   {hip:[92,124],phi:86,arms:{far:{t:[192,128],b:1},near:{t:[110,146],b:1}},legs:{far:{t:[24,124],b:-.2},near:{t:[24,134],b:-.2}}},
   {hip:[92,125],phi:86,arms:{far:{t:[150,152],b:1},near:{t:[128,98],b:-1}},legs:{far:{t:[24,134],b:-.2},near:{t:[24,124],b:-.2}}}]},
 legCurl:{dur:2.6, props:['bench','ankleRoller'], bench:{x1:58,x2:172,y:144}, trail:['near.ankle'], f:[
   {hip:[100,136],phi:90,arms:{far:H(166,152),near:H(170,152)},legs:{far:{t:[28,136],b:-1},near:{t:[26,138],b:-1}}},
   {hip:[100,136],phi:90,arms:{far:H(166,152),near:H(170,152)},legs:{far:{t:[58,102],b:-1},near:{t:[60,100],b:-1}}}]},
 woodchop:{dur:2.4, front:true, trail:['near.hand'], f:[
   {hip:[102,108],phi:0,arms:{far:{t:[144,44],b:1},near:{t:[148,42],b:-1}},legs:{far:{t:[76,175],b:1},near:{t:[124,175],b:-1}}},
   {hip:[97,114],phi:0,arms:{far:{t:[64,138],b:1},near:{t:[68,136],b:-1}},legs:{far:{t:[76,175],b:1},near:{t:[124,175],b:-1}}}]},
 windshield:{dur:3.6, front:true, props:['pullbar','noGround'], trail:['near.toe'], f:[
   {hip:[100,104],phi:0,arms:{far:{t:[84,10],b:1},near:{t:[116,10],b:-1}},legs:{far:{t:[96,176],b:1},near:{t:[104,176],b:-1}}},
   {hip:[105,98],phi:0,arms:{far:{t:[84,10],b:1},near:{t:[116,10],b:-1}},legs:{far:{t:[38,60],b:1},near:{t:[42,68],b:1}}},
   {hip:[100,96],phi:0,arms:{far:{t:[84,10],b:1},near:{t:[116,10],b:-1}},legs:{far:{t:[94,26],b:1},near:{t:[106,26],b:-1}}},
   {hip:[95,98],phi:0,arms:{far:{t:[84,10],b:1},near:{t:[116,10],b:-1}},legs:{far:{t:[158,68],b:-1},near:{t:[162,60],b:-1}}},
   {hip:[100,96],phi:0,arms:{far:{t:[84,10],b:1},near:{t:[116,10],b:-1}},legs:{far:{t:[94,26],b:1},near:{t:[106,26],b:-1}}}]},
 bbRow:{dur:2.4, props:['barbell'], f:[
   {hip:[76,114],phi:74,arms:{far:H(126,150),near:H(128,150)},legs:{far:K(88,175),near:K(96,175)}},
   {hip:[76,114],phi:74,arms:{far:H(110,124),near:H(112,122)},legs:{far:K(88,175),near:K(96,175)}}]},
 inclineDb:{dur:2.6, props:['inclineBench','dumbbells'], f:[
   {hip:[104,138],phi:-60,arms:{far:{t:[68,64],b:1},near:{t:[72,64],b:1}},legs:{far:K(142,175),near:K(146,175)}},
   {hip:[104,138],phi:-60,arms:{far:{t:[72,102],b:1},near:{t:[76,100],b:1}},legs:{far:K(142,175),near:K(146,175)}}]},
 seatedDbPress:{dur:2.4, props:['bench','dumbbells'], bench:{x1:54,x2:112,y:140}, f:[
   {hip:[86,134],phi:0,arms:{far:H(100,80),near:H(104,78)},legs:{far:K(118,175),near:K(122,175)}},
   {hip:[86,134],phi:0,arms:{far:{t:[90,36],b:1},near:{t:[92,34],b:1}},legs:{far:K(118,175),near:K(122,175)}}]},
 bike:{dur:1.1, props:['bike'], linear:true, f:[
   {hip:[82,108],phi:32,arms:{far:H(138,90),near:H(140,90)},legs:{near:K(120,150),far:K(88,150)}},
   {hip:[82,108],phi:32,arms:{far:H(138,90),near:H(140,90)},legs:{near:K(104,166),far:K(104,134)}},
   {hip:[82,108],phi:32,arms:{far:H(138,90),near:H(140,90)},legs:{near:K(88,150),far:K(120,150)}},
   {hip:[82,108],phi:32,arms:{far:H(138,90),near:H(140,90)},legs:{near:K(104,134),far:K(104,166)}}]},
 toesToBar:{trail:['near.toe'], dur:2.6, props:['pullbar','noGround'], f:[
   {hip:[98,110],phi:0,arms:{far:{t:[96,10],b:1},near:{t:[100,10],b:1}},legs:{far:K(98,180),near:K(102,180)}},
   {hip:[90,96],phi:-14,arms:{far:{t:[96,10],b:1},near:{t:[100,10],b:1}},legs:{far:{t:[116,22],b:-.3},near:{t:[118,20],b:-.3}}}]},
 situp:{trail:['near.hand'], dur:2.4, f:[
   {hip:[96,168],phi:-90,arms:{far:{t:[46,166],b:1},near:{t:[48,166],b:1}},legs:{far:K(124,175),near:K(128,175)}},
   {hip:[96,168],phi:-4,arms:{far:H(140,132),near:H(142,130)},legs:{far:K(124,175),near:K(128,175)}}]},
 hspu:{dur:2.6, props:['wall'], wall:{x:74}, f:[
   {hip:[100,70],phi:180,arms:{far:{t:[96,176],b:1},near:{t:[104,176],b:1}},legs:{far:{t:[88,2],b:-.2},near:{t:[92,0],b:-.2}}},
   {hip:[100,98],phi:180,arms:{far:{t:[96,176],b:1},near:{t:[104,176],b:1}},legs:{far:{t:[88,28],b:-.2},near:{t:[92,26],b:-.2}}}]},
 broadJump:{dur:2.4, f:[
   {hip:[60,130],phi:40,arms:{far:H(34,126),near:H(36,124)},legs:{far:K(58,175),near:K(66,175)}},
   {hip:[104,94],phi:18,arms:{far:H(146,70),near:H(148,68)},legs:{far:K(112,142),near:K(118,140)}},
   {hip:[138,130],phi:38,arms:{far:H(170,112),near:H(172,110)},legs:{far:K(142,175),near:K(150,175)}},
   {hip:[100,106],phi:4,arms:{far:H(98,106),near:H(100,106)},legs:{far:K(96,175),near:K(104,175)}}]},
 tuckJump:{dur:1.2, trail:['near.knee'], f:[
   {hip:[88,124],phi:24,arms:{far:H(78,122),near:H(80,120)},legs:{far:K(90,175),near:K(100,175)}},
   {hip:[95,72],phi:8,arms:{far:H(128,84),near:H(130,82)},legs:{far:{t:[100,112],b:-1},near:{t:[104,110],b:-1}}}]},
 medBallToss:{dur:1.6, props:['ball'], f:[
   {hip:[90,112],phi:12,arms:{far:{t:[114,66],b:1},near:{t:[116,64],b:1}},legs:{far:K(80,175),near:K(106,175)}},
   {hip:[98,104],phi:4,arms:{far:{t:[148,56],b:1},near:{t:[150,54],b:1}},legs:{far:K(80,175),near:K(106,175)}}]},
 suitcaseDl:{dur:2.6, props:['dbNear'], f:[
   {hip:[82,126],phi:44,arms:{far:H(108,124),near:H(100,164)},legs:{far:K(92,175),near:K(100,175)}},
   P({arms:{far:H(96,105),near:H(100,110)}})]},
 cableCrunch:{dur:2.4, props:['cableHigh'], f:[
   {hip:[92,130],phi:8,arms:{far:{r:[14,-8],b:1},near:{r:[15,-7],b:1}},legs:{far:{t:[54,174],b:-1},near:{t:[56,174],b:-1}}},
   {hip:[94,132],phi:52,arms:{far:{r:[14,-8],b:1},near:{r:[15,-7],b:1}},legs:{far:{t:[54,174],b:-1},near:{t:[56,174],b:-1}}}]},
 lateralRaise:{dur:2.4, front:true, props:['dumbbells'], f:[
   {hip:[100,106],phi:0,arms:{far:{t:[84,108],b:1},near:{t:[116,108],b:-1}},legs:{far:{t:[90,175],b:1},near:{t:[110,175],b:-1}}},
   {hip:[100,106],phi:0,arms:{far:{t:[42,62],b:.2},near:{t:[158,62],b:-.2}},legs:{far:{t:[90,175],b:1},near:{t:[110,175],b:-1}}}]},
 dbShrug:{dur:2, front:true, props:['dumbbells'], trail:['near.hand'], f:[
   {hip:[100,104],phi:0,shr:0,arms:{far:{t:[89,107],b:.05},near:{t:[111,107],b:-.05}},legs:{far:{t:[92,175],b:.05},near:{t:[108,175],b:-.05}}},
   {hip:[100,104],phi:0,shr:8,arms:{far:{t:[89,99],b:.05},near:{t:[111,99],b:-.05}},legs:{far:{t:[92,175],b:.05},near:{t:[108,175],b:-.05}}}]},
 toeTouch:{trail:['near.hand'], dur:2, f:[
   {hip:[100,168],phi:-90,sz:0,arms:{far:{t:[92,118],b:1},near:{t:[96,116],b:1}},legs:{far:{t:[104,98],b:-.2},near:{t:[106,98],b:-.2}}},
   {hip:[100,168],phi:-62,sz:0,arms:{far:{t:[104,100],b:1},near:{t:[106,98],b:1}},legs:{far:{t:[104,98],b:-.2},near:{t:[106,98],b:-.2}}}]},
 dbFly:{dur:2.8, props:['bench','dumbbells'], bench:{x1:36,x2:150,y:142}, f:[
   {hip:[110,134],phi:-90,sz:0,arms:{far:{t:[62,84],b:1},near:{t:[66,84],b:1}},legs:{far:K(146,175),near:K(150,175)}},
   {hip:[110,134],phi:-90,sz:34,arms:{far:{t:[62,124],b:1},near:{t:[66,124],b:1}},legs:{far:K(146,175),near:K(150,175)}}]},
 legExtMachine:{dur:2.4, props:['chair'], chair:{x1:44,x2:92,y:140,back:true}, f:[
   {hip:[80,134],phi:0,arms:{far:H(72,138),near:H(76,138)},legs:{far:K(110,175),near:K(114,175)}},
   {hip:[80,134],phi:-3,arms:{far:H(72,138),near:H(76,138)},legs:{far:K(110,175),near:K(150,128)}}]},
 hyperext:{dur:2.6, props:['hyperBench'], f:[
   {hip:[96,120],phi:132,arms:{far:{r:[14,-8],b:1},near:{r:[15,-7],b:1}},legs:{far:{t:[46,172],b:-.2},near:{t:[44,170],b:-.2}}},
   {hip:[96,120],phi:44,arms:{far:{r:[14,-8],b:1},near:{r:[15,-7],b:1}},legs:{far:{t:[46,172],b:-.2},near:{t:[44,170],b:-.2}}}]},
 cableKickback:{dur:2.2, props:['cableAnkle'], trail:['near.ankle'], f:[
   {hip:[92,106],phi:22,arms:{far:H(158,84),near:H(160,82)},legs:{far:K(100,175),near:{t:[94,172],b:-1}}},
   {hip:[92,106],phi:26,arms:{far:H(158,84),near:H(160,82)},legs:{far:K(100,175),near:{t:[34,138],b:-.2}}}]},
 uprightRow:{dur:2.2, props:['dumbbells'], f:[
   P({arms:{far:H(96,110),near:H(100,110)}}),
   P({arms:{far:{t:[102,68],b:-1},near:{t:[106,66],b:-1}}})]},
 sumoSquat:{dur:2.6, front:true, props:['kettlebell'], f:[
   {hip:[100,108],phi:0,arms:{far:{t:[97,122],b:1},near:{t:[103,122],b:-1}},legs:{far:{t:[54,175],b:1},near:{t:[146,175],b:-1}}},
   {hip:[100,138],phi:0,arms:{far:{t:[97,152],b:1},near:{t:[103,152],b:-1}},legs:{far:{t:[54,175],b:1},near:{t:[146,175],b:-1}}}]},
 curtsyLunge:{dur:2.8, front:true, f:[
   {hip:[100,106],phi:0,arms:{far:{t:[84,108],b:1},near:{t:[116,108],b:-1}},legs:{far:{t:[88,175],b:1},near:{t:[112,175],b:-1}}},
   {hip:[94,132],phi:-4,arms:{far:{t:[80,134],b:1},near:{t:[110,134],b:-1}},legs:{far:{t:[84,175],b:1},near:{t:[64,172],b:-1}}}]},
 bandAbduction:{dur:1.6, front:true, props:['bench','bandKnees'], bench:{x1:70,x2:130,y:142}, f:[
   {hip:[100,134],phi:0,arms:{far:{t:[72,142],b:1},near:{t:[128,142],b:-1}},legs:{far:{t:[92,175],b:.2},near:{t:[108,175],b:-.2}}},
   {hip:[100,134],phi:0,arms:{far:{t:[72,142],b:1},near:{t:[128,142],b:-1}},legs:{far:{t:[86,175],b:1},near:{t:[114,175],b:-1}}}]},
 frogPump:{dur:1.6, f:[
   {hip:[95,168],phi:-90,kz:22,arms:{far:H(92,174),near:H(96,174)},legs:{far:K(116,175),near:K(118,175)}},
   {hip:[95,146],phi:-116,kz:22,arms:{far:H(92,174),near:H(96,174)},legs:{far:K(116,175),near:K(118,175)}}]},
 sidePlankHip:{dur:2.4, trail:['hip'], f:[
   {hip:[100,164],phi:76,arms:{far:H(168,176),near:H(112,158)},legs:{far:K(30,176),near:K(32,172)}},
   {hip:[100,146],phi:70,arms:{far:H(168,176),near:H(112,142)},legs:{far:K(30,176),near:K(32,170)}}]},
 seatedLegCurl:{dur:2.4, props:['chair','ankleRoller'], chair:{x1:44,x2:92,y:140,back:true}, trail:['near.ankle'], f:[
   {hip:[80,134],phi:-3,arms:{far:H(72,138),near:H(76,138)},legs:{far:K(146,130),near:K(150,128)}},
   {hip:[80,134],phi:0,arms:{far:H(72,138),near:H(76,138)},legs:{far:K(100,170),near:K(104,168)}}]},
 adductor:{dur:1.8, front:true, props:['bench'], bench:{x1:70,x2:130,y:142}, f:[
   {hip:[100,134],phi:0,arms:{far:{t:[72,142],b:1},near:{t:[128,142],b:-1}},legs:{far:{t:[80,175],b:1.2},near:{t:[120,175],b:-1.2}}},
   {hip:[100,134],phi:0,arms:{far:{t:[72,142],b:1},near:{t:[128,142],b:-1}},legs:{far:{t:[94,175],b:.1},near:{t:[106,175],b:-.1}}}]},
 chestPressMachine:{dur:2.4, props:['chair'], chair:{x1:44,x2:92,y:140,back:true}, trail:['near.hand'], f:[
   {hip:[80,134],phi:0,arms:{far:{t:[96,94],b:1},near:{t:[100,92],b:1}},legs:{far:K(112,175),near:K(116,175)}},
   {hip:[80,134],phi:0,arms:{far:{t:[134,92],b:1},near:{t:[138,90],b:1}},legs:{far:K(112,175),near:K(116,175)}}]},
 machineShoulderPress:{dur:2.4, props:['chair'], chair:{x1:44,x2:92,y:140,back:true}, trail:['near.hand'], f:[
   {hip:[80,134],phi:0,arms:{far:H(94,80),near:H(98,78)},legs:{far:K(112,175),near:K(116,175)}},
   {hip:[80,134],phi:0,arms:{far:{t:[86,36],b:1},near:{t:[88,34],b:1}},legs:{far:K(112,175),near:K(116,175)}}]},
 weightedPullup:{dur:2.8, props:['pullbar','noGround','dipBelt'], f:[
   {hip:[98,112],phi:2,arms:{far:{t:[94,10],b:1},near:{t:[102,10],b:1}},legs:{far:K(78,170),near:K(82,170)}},
   {hip:[98,72],phi:6,arms:{far:{t:[94,10],b:1},near:{t:[102,10],b:1}},legs:{far:K(78,130),near:K(82,130)}}]},
 weightedDips:{dur:2.6, props:['dipbars','dipBelt'], f:[
   {hip:[108,98],phi:0,arms:{far:{t:[108,98],b:1},near:{t:[112,98],b:1}},legs:{far:K(90,150),near:K(94,150)}},
   {hip:[110,122],phi:10,arms:{far:{t:[108,98],b:1},near:{t:[112,98],b:1}},legs:{far:K(92,168),near:K(96,168)}}]},
 dbLunge:{dur:3.2, props:['dumbbells'], f:[
   {hip:[92,138],phi:0,arms:{far:H(90,140),near:H(94,140)},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[94,106],phi:0,arms:{far:H(92,108),near:H(96,108)},legs:{far:K(90,175),near:K(100,175)}},
   {hip:[92,138],phi:0,arms:{far:H(90,140),near:H(94,140)},legs:{far:K(140,175),near:K(44,170)}},
   {hip:[94,106],phi:0,arms:{far:H(92,108),near:H(96,108)},legs:{far:K(100,175),near:K(90,175)}}]},
 barbellLunge:{dur:3.2, props:['barbell'], bar:[-6,-8], f:[
   {sz:10,hip:[92,138],phi:2,arms:{far:{r:[-6,-8],b:-1},near:{r:[-6,-8],b:-1}},legs:{far:K(44,170),near:K(140,175)}},
   {sz:10,hip:[94,106],phi:2,arms:{far:{r:[-6,-8],b:-1},near:{r:[-6,-8],b:-1}},legs:{far:K(90,175),near:K(100,175)}},
   {sz:10,hip:[92,138],phi:2,arms:{far:{r:[-6,-8],b:-1},near:{r:[-6,-8],b:-1}},legs:{far:K(140,175),near:K(44,170)}},
   {sz:10,hip:[94,106],phi:2,arms:{far:{r:[-6,-8],b:-1},near:{r:[-6,-8],b:-1}},legs:{far:K(100,175),near:K(90,175)}}]},
 rdl:{dur:2.8, props:['barbell'], f:[
   P({arms:{far:H(96,105),near:H(100,105)}}),
   {hip:[74,106],phi:75,arms:{far:H(116,146),near:H(120,146)},legs:{far:K(92,175),near:K(100,175)}}]},
 seatedCalf:{dur:1.8, toeGround:true, props:['bench'], bench:{x1:40,x2:90,y:140}, f:[
   {hip:[76,134],phi:0,arms:{far:H(106,132),near:H(110,130)},legs:{far:K(108,175),near:K(112,175)}},
   {hip:[76,134],phi:0,arms:{far:H(106,126),near:H(110,124)},legs:{far:K(108,167),near:K(112,167)}}]},
 wallBall:{dur:2, props:['wall','ball'], wall:{x:172}, f:[
   P({hip:[80,138],phi:28,arms:{far:{t:[118,98],b:1},near:{t:[122,96],b:1}}}),
   P({hip:[95,100],arms:{far:{t:[118,12],b:1},near:{t:[122,10],b:1}},legs:{far:K(90,170),near:K(100,170)}})]},
 battleRopes:{dur:.7, props:['ropes'], f:[
   {hip:[84,124],phi:22,wave:0,arms:{far:H(132,124),near:H(138,102)},legs:{far:K(70,175),near:K(112,175)}},
   {hip:[84,124],phi:22,wave:1,arms:{far:H(132,102),near:H(138,124)},legs:{far:K(70,175),near:K(112,175)}}]},
 rower:{dur:2.4, props:['rower'], f:[
   {hip:[106,156],phi:28,arms:{far:H(150,140),near:H(152,138)},legs:{far:K(140,164),near:K(142,162)}},
   {hip:[72,156],phi:-24,arms:{far:{t:[92,124],b:1},near:{t:[94,122],b:1}},legs:{far:K(140,164),near:K(142,162)}}]},
 thruster:{dur:2.2, props:['barbell'], f:[
   P({hip:[80,140],phi:22,arms:{far:{t:[116,98],b:-1},near:{t:[120,96],b:-1}}}),
   P({arms:{far:{t:[98,6],b:.6},near:{t:[100,4],b:.6}},legs:{far:K(90,173),near:K(100,173)}})]},
 powerClean:{dur:2.4, props:['barbell'], f:[
   {hip:[76,128],phi:62,arms:{far:H(114,158),near:H(118,158)},legs:{far:K(92,175),near:K(100,175)}},
   P({hip:[95,100],arms:{far:{t:[110,88],b:0},near:{t:[114,86],b:0}},legs:{far:K(90,170),near:K(100,170)}}),
   P({hip:[90,114],phi:6,arms:{far:{t:[112,58],b:-1},near:{t:[116,56],b:-1}}}),
   P({hip:[95,100],arms:{far:{t:[110,88],b:0},near:{t:[114,86],b:0}},legs:{far:K(90,170),near:K(100,170)}})]},
 bbSnatch:{dur:2.6, props:['barbell'], f:[
   {hip:[76,128],phi:62,arms:{far:H(114,158),near:H(118,158)},legs:{far:K(92,175),near:K(100,175)}},
   P({hip:[95,100],arms:{far:{t:[110,84],b:0},near:{t:[114,82],b:0}},legs:{far:K(90,170),near:K(100,170)}}),
   P({hip:[86,128],phi:14,arms:{far:{t:[96,26],b:-1},near:{t:[100,24],b:-1}}}),
   P({hip:[95,100],arms:{far:{t:[110,84],b:0},near:{t:[114,82],b:0}},legs:{far:K(90,170),near:K(100,170)}})]},
 sidePlank:{dur:3, f:[
   {hip:[100,150],phi:70,arms:{far:H(168,176),near:H(112,146)},legs:{far:K(30,176),near:K(32,170)}},
   {hip:[100,147],phi:70,arms:{far:H(168,176),near:H(112,143)},legs:{far:K(30,176),near:K(32,170)}}]},
 vUp:{trail:['near.hand','near.toe'], dur:2.2, f:[
   {hip:[100,170],phi:-90,arms:{far:{t:[6,168],b:1},near:{t:[4,166],b:1}},legs:{far:K(166,174),near:K(168,173)}},
   {hip:[100,170],phi:-42,arms:{far:{t:[134,104],b:1},near:{t:[136,102],b:1}},legs:{far:K(142,110),near:K(144,108)}}]},
 barDips:{dur:2.4, props:['dipbars'], f:[
   {hip:[108,98],phi:0,arms:{far:{t:[108,98],b:1},near:{t:[112,98],b:1}},legs:{far:K(90,150),near:K(94,150)}},
   {hip:[110,122],phi:10,arms:{far:{t:[108,98],b:1},near:{t:[112,98],b:1}},legs:{far:K(92,168),near:K(96,168)}}]},
 hipThrust:{dur:2.4, props:['bench','barbell'], bench:{x1:14,x2:58,y:136}, f:[
   {hip:[92,164],phi:-60,arms:{far:H(92,160),near:H(96,158)},legs:{far:K(124,175),near:K(128,175)}},
   {hip:[92,128],phi:-92,arms:{far:H(92,124),near:H(96,122)},legs:{far:K(124,175),near:K(128,175)}}]},
 medBallSlam:{dur:1.4, props:['ball'], f:[
   P({hip:[95,100],arms:{far:{t:[98,8],b:-1},near:{t:[100,6],b:-1}},legs:{far:K(90,170),near:K(100,170)}}),
   {hip:[80,128],phi:48,arms:{far:H(122,150),near:H(126,148)},legs:{far:K(92,175),near:K(100,175)}}]},
 abWheel:{trail:['near.hand'], dur:2.6, props:['wheel'], f:[
   {hip:[83.1,148.4],phi:50,arms:{far:H(119,166),near:H(121,166)},legs:{far:K(24,174),near:K(26,175)}},
   {hip:[93.8,163.7],phi:80,arms:{far:H(190,166),near:H(192,166)},legs:{far:K(24,174),near:K(26,175)}}]},
 bbCurl:{dur:2.2, props:['barbell'], f:[P({arms:{far:H(98,106),near:H(100,106)}}), P({arms:{far:H(112,62),near:H(114,60)}})]},
 russianTwist3D:{dur:11.4, rig:'russianTwist', cam:'orbit', f:[]},
 skaters3D:{dur:11.2, rig:'skaters', cam:'orbit', f:[]},
 lateralLunge3D:{dur:12, rig:'lateralLunge', cam:'orbit', f:[]},
 russianTwist:{dur:1.9, front:true, trail:['near.hand','far.hand'], f:[
   {hip:[100,164],phi:-18,yaw:-50,arms:{far:{t:[52,160],b:1},near:{t:[58,156],b:-1}},legs:{far:{t:[86,167],b:1},near:{t:[114,167],b:-1}}},
   {hip:[100,164],phi:18,yaw:50,arms:{far:{t:[142,156],b:1},near:{t:[148,160],b:-1}},legs:{far:{t:[86,167],b:1},near:{t:[114,167],b:-1}}}]},
 flutterKick:{dur:.6, trail:['near.toe','far.toe'], f:[
   {hip:[100,170],phi:-80,arms:{far:H(96,175),near:H(100,175)},legs:{far:{t:[166,162],b:-.2},near:{t:[168,146],b:-.2}}},
   {hip:[100,170],phi:-80,arms:{far:H(96,175),near:H(100,175)},legs:{far:{t:[166,146],b:-.2},near:{t:[168,162],b:-.2}}}]},
 reverseCrunch:{dur:2.2, trail:['near.knee'], f:[
   {hip:[100,168],phi:-90,arms:{far:H(94,175),near:H(98,175)},legs:{far:K(124,142),near:K(128,140)}},
   {hip:[98,160],phi:-100,arms:{far:H(94,175),near:H(98,175)},legs:{far:K(92,118),near:K(96,116)}}]},
 sidePlankRot:{dur:2.6, trail:['near.hand'], f:[
   {hip:[100,150],phi:74,arms:{far:H(168,176),near:{t:[150,84],b:1}},legs:{far:K(30,176),near:K(32,170)}},
   {hip:[100,152],phi:62,arms:{far:H(168,176),near:{t:[118,168],b:1}},legs:{far:K(30,176),near:K(32,170)}}]},
 plankLegLift:{dur:2.2, trail:['near.toe'], f:[
   {hip:[100,150],phi:80,arms:{far:H(166,174),near:H(170,174)},legs:{far:K(36,174),near:K(32,174)}},
   {hip:[100,149],phi:80,arms:{far:H(166,174),near:H(170,174)},legs:{far:K(36,174),near:K(34,136)}}]},
 bridgeMarch:{dur:2.4, trail:['near.knee','far.knee'], f:[
   {hip:[95,140],phi:-121,arms:{far:H(92,174),near:H(96,174)},legs:{far:K(124,175),near:K(116,124)}},
   {hip:[95,140],phi:-121,arms:{far:H(92,174),near:H(96,174)},legs:{far:K(124,175),near:K(128,175)}},
   {hip:[95,140],phi:-121,arms:{far:H(92,174),near:H(96,174)},legs:{far:K(112,124),near:K(128,175)}},
   {hip:[95,140],phi:-121,arms:{far:H(92,174),near:H(96,174)},legs:{far:K(124,175),near:K(128,175)}}]},
 highKnees:{dur:.55, trail:['near.knee','far.knee'], f:[
   P({hip:[95,100],arms:{far:{t:[122,80],b:1},near:{t:[76,100],b:1}},legs:{near:K(114,130),far:K(92,172)}}),
   P({hip:[95,100],arms:{far:{t:[76,100],b:1},near:{t:[122,80],b:1}},legs:{near:K(98,172),far:K(110,130)}})]},
 skaters:{dur:1.4, front:true, trail:['hip'], f:[
   {hip:[70,122],phi:-10,arms:{far:{t:[40,120],b:1},near:{t:[110,106],b:-1}},legs:{far:{t:[66,175],b:1},near:{t:[94,168],b:-1}}},
   {hip:[130,122],phi:10,arms:{far:{t:[90,106],b:1},near:{t:[160,120],b:-1}},legs:{far:{t:[106,168],b:1},near:{t:[134,175],b:-1}}}]},
 jumpLunge:{dur:1.8, trail:['hip'], f:[
   {hip:[92,138],phi:2,arms:{far:H(110,120),near:H(78,120)},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[92,98],phi:0,arms:{far:H(96,102),near:H(96,102)},legs:{far:K(84,166),near:K(104,166)}},
   {hip:[92,138],phi:2,arms:{far:H(78,120),near:H(110,120)},legs:{far:K(140,175),near:K(44,170)}},
   {hip:[92,98],phi:0,arms:{far:H(96,102),near:H(96,102)},legs:{far:K(104,166),near:K(84,166)}}]},
 invertedRow:{dur:2.4, props:['tableEdge'], f:[
   {hip:[91,160],phi:78,arms:{far:{t:[136,100],b:1},near:{t:[140,100],b:1}},legs:{far:K(24,175),near:K(20,175)}},
   {hip:[86,142],phi:64,arms:{far:{t:[136,100],b:1},near:{t:[140,100],b:1}},legs:{far:K(24,175),near:K(20,175)}}]},
 bandPullApart:{dur:2, front:true, props:['bandHands'], trail:['near.hand','far.hand'], f:[
   {hip:[100,106],phi:0,arms:{far:{t:[94,70],b:1},near:{t:[106,70],b:-1}},legs:{far:{t:[90,175],b:1},near:{t:[110,175],b:-1}}},
   {hip:[100,106],phi:0,arms:{far:{t:[46,62],b:.2},near:{t:[154,62],b:-.2}},legs:{far:{t:[90,175],b:1},near:{t:[110,175],b:-1}}}]},
 facePull:{dur:2.2, props:['bandFront'], f:[
   P({arms:{far:{t:[146,62],b:1},near:{t:[150,60],b:1}}}),
   P({arms:{far:{t:[108,40],b:-1},near:{t:[112,38],b:-1}}})]},
 bandRow:{dur:2.2, props:['bandFeet'], f:[
   {hip:[80,166],phi:-6,arms:{far:{t:[146,130],b:1},near:{t:[150,128],b:1}},legs:{far:K(158,172),near:K(162,172)}},
   {hip:[80,166],phi:-12,arms:{far:{t:[94,138],b:1},near:{t:[98,136],b:1}},legs:{far:K(158,172),near:K(162,172)}}]},
 bandCurl:{dur:2.2, props:['band'], f:[P({arms:{far:H(96,106),near:H(100,106)}}), P({arms:{far:H(110,62),near:H(114,60)}})]},
 tricepExt:{dur:2.2, props:['dbNear'], f:[
   P({arms:{far:{t:[84,30],b:1},near:{t:[86,28],b:1}}}),
   P({arms:{far:{t:[96,6],b:1},near:{t:[98,4],b:1}}})]},
 declinePush:{dur:2.4, props:['chair'], chair:{x1:6,x2:46,y:140,back:false}, f:[
   {hip:[99,129],phi:84,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(34,134),near:K(30,134)}},
   {hip:[100,144],phi:96,arms:{far:H(146,176),near:H(150,176)},legs:{far:K(34,134),near:K(30,134)}}]},
 stepUp:{dur:2.6, props:['box'], box:{x1:110,x2:162,y:140}, f:[
   {hip:[92,112],phi:6,arms:{far:H(90,114),near:H(94,114)},legs:{far:K(86,175),near:K(128,139)}},
   {hip:[124,70],phi:0,arms:{far:H(122,72),near:H(126,72)},legs:{far:K(112,124),near:K(130,139)}}]},
 weightedStepUp:{dur:2.6, props:['box','dumbbells'], box:{x1:110,x2:162,y:140}, f:[
   {hip:[92,112],phi:6,arms:{far:H(90,114),near:H(94,114)},legs:{far:K(86,175),near:K(128,139)}},
   {hip:[124,70],phi:0,arms:{far:H(122,72),near:H(126,72)},legs:{far:K(112,124),near:K(130,139)}}]},
 sLegDeadlift:{dur:3, trail:['near.toe'], f:[
   P({arms:{far:H(94,106),near:H(98,106)},legs:{far:K(94,175),near:K(86,166)}}),
   {hip:[86,104],phi:82,arms:{far:H(128,150),near:H(132,150)},legs:{far:K(94,175),near:K(16,100)}}]},
 splitSquat:{dur:2.6, f:[
   {hip:[92,116],phi:0,arms:{far:H(90,118),near:H(94,118)},legs:{far:K(44,170),near:K(140,175)}},
   {hip:[92,138],phi:2,arms:{far:H(90,140),near:H(94,140)},legs:{far:K(44,170),near:K(140,175)}}]},
 sLegChairSquat:{dur:3, props:['chair'], chair:{x1:30,x2:74,y:148,back:true}, f:[
   P({arms:{far:{t:[146,62],b:1},near:{t:[148,60],b:1}},legs:{near:K(100,175),far:K(140,150)}}),
   {hip:[72,140],phi:30,arms:{far:{t:[150,92],b:1},near:{t:[152,90],b:1}},legs:{near:K(100,175),far:K(146,156)}}]},
 sLegBridge:{dur:2.4, f:[
   {hip:[95,168],phi:-90,arms:{far:H(92,174),near:H(96,174)},legs:{far:K(124,175),near:K(160,140)}},
   {hip:[95,140],phi:-121,arms:{far:H(92,174),near:H(96,174)},legs:{far:K(124,175),near:K(158,108)}}]},
};

function ik(root, tgt, l1, l2, bend){
  const dx = tgt[0]-root[0], dy = tgt[1]-root[1]; const d = Math.hypot(dx,dy) || .001; const ux = dx/d, uy = dy/d;
  const dd = Math.min(d, l1+l2-.01); const a = (l1*l1 - l2*l2 + dd*dd)/(2*dd); const h = Math.sqrt(Math.max(0, l1*l1 - a*a));
  const px = -uy*bend, py = ux*bend;
  return [[root[0]+ux*a+px*h, root[1]+uy*a+py*h], [root[0]+ux*dd, root[1]+uy*dd]];
}
function lerp(a,b,t){ if(typeof a === 'number') return a+(b-a)*t; if(Array.isArray(a)) return a.map((v,i)=>lerp(v,b[i],t)); const o={}; for(const k in a) o[k] = lerp(a[k], b[k], t); return o; }
Object.keys(EX).forEach(n => { const ex = EX[n]; if(ex.rig || EX[n + '3D']) return; const cyc = Math.max(1, Math.ceil(10/ex.dur)); EX[n + '3D'] = {orbitOf:n, dur: +(ex.dur*cyc).toFixed(3), f:[]}; });
function ik3(root, tgt, l1, l2, bend){
  // two-bone IK with a *continuous* bend value (-1..1): changing sides swings smoothly through straight
  const dx = tgt[0]-root[0], dy = tgt[1]-root[1]; const d = Math.hypot(dx,dy) || .001; const ux = dx/d, uy = dy/d;
  const dd = Math.min(Math.max(d, Math.abs(l1-l2)+.5), l1+l2-.01); const a = (l1*l1 - l2*l2 + dd*dd)/(2*dd); const h = Math.sqrt(Math.max(0, l1*l1 - a*a));
  const k = Math.max(-1, Math.min(1, bend)), px = -uy*k, py = ux*k;
  return [[root[0]+ux*a+px*h, root[1]+uy*a+py*h], [root[0]+ux*dd, root[1]+uy*dd]];
}
const nrm = v => { const l = Math.hypot(v[0],v[1]) || 1; return [v[0]/l, v[1]/l]; };
// a knee or elbow never goes through the floor: it rests on the floor, and the hand / foot follows from there
const FLOOR = G - 2;
function floorIK(root, tgt, l1, l2, bend, ex){
  const r = ik3(root, tgt, l1, l2, bend);
  if((ex.props || []).includes('noGround') || ex.front || r[0][1] <= FLOOR + .01) return r;
  const dy = FLOOR - root[1]; if(Math.abs(dy) > l1) return r;
  const dx = Math.sqrt(l1*l1 - dy*dy), s = Math.sign(r[0][0] - root[0]) || Math.sign(tgt[0] - root[0]) || 1;
  const mid = [root[0] + s*dx, FLOOR];
  const d = nrm([tgt[0]-mid[0], Math.min(0, tgt[1]-mid[1])]);       // forearm / shin along or above the floor
  return [mid, [mid[0] + d[0]*l2, mid[1] + d[1]*l2]];
}
function solve(p, ex){
  const hip = p.hip, u = [Math.sin(R(p.phi)), -Math.cos(R(p.phi))], v = [-u[1], u[0]];
  const sh = [hip[0]+u[0]*L.torso, hip[1]+u[1]*L.torso];
  const head = [sh[0]+u[0]*(L.neck+L.head), sh[1]+u[1]*(L.neck+L.head)];
  const off = ex.front ? 9*Math.cos(R(p.yaw||0)) : 0, hoff = ex.front ? 7 : 0;
  const J = {hip, sh, head, u, v, limbs:{}};
  ['far','near'].forEach((side,i) => {
    const sgn = ex.front ? (i ? 1 : -1) : 0;
    const sRoot = [sh[0]+v[0]*off*sgn+u[0]*(p.shr||0), sh[1]+v[1]*off*sgn+u[1]*(p.shr||0)], hRoot = [hip[0]+v[0]*hoff*sgn, hip[1]+v[1]*hoff*sgn];
    const a = p.arms[side]; let at = a.t;
    if(a.r) at = [sh[0]+u[0]*a.r[0]+v[0]*a.r[1], sh[1]+u[1]*a.r[0]+v[1]*a.r[1]];
    const [el, hand] = floorIK(sRoot, at, L.ua, L.fa, a.b, ex);
    const l = p.legs[side]; const [kn, an] = floorIK(hRoot, l.t, L.th, L.sh, l.b, ex);
    let toe;
    if(ex.front){ toe = [an[0] + sgn*6, Math.min(G, an[1]+4)]; }
    else {
      // foot sits at ~90° to the shin on the knee's front side, slightly pointed — continuous, can't flip
      const s = nrm([an[0]-kn[0], an[1]-kn[1]]), kb = l.b < 0 ? -1 : 1;
      const f = [-s[1]*kb, s[0]*kb];
      const dir = nrm([f[0] + s[0]*.22, f[1] + s[1]*.22]);
      toe = [an[0] + dir[0]*L.foot, an[1] + dir[1]*L.foot];
      const gy = G - an[1];
      if(toe[1] > G || (ex.toeGround && gy >= 0 && gy < L.foot)){ const dx = Math.sqrt(Math.max(0, L.foot*L.foot - gy*gy)); toe = [an[0] + Math.max(-dx, Math.min(dx, dir[0]*L.foot*2.2)), G]; }
    }
    J.limbs[side] = {sRoot, el, hand, hRoot, kn, an, toe};
  });
  if(ex.bar) J.bar = [sh[0]+u[0]*ex.bar[0]+v[0]*ex.bar[1], sh[1]+u[1]*ex.bar[0]+v[1]*ex.bar[1]];
  return J;
}
function lpGeom(J){ const q = [.648,-.761], w = [.761,.648], a = J.limbs.near.an, c = [a[0]+q[0]*5, a[1]+q[1]*5];
  const p0 = [c[0]+q[0]*6+w[0]*8, c[1]+q[1]*6+w[1]*8], t0 = (J.hip[1]+6 - p0[1])/q[1], r0 = [p0[0]+q[0]*t0, J.hip[1]+6], t1 = (52 - p0[1])/q[1], r1 = [p0[0]+q[0]*t1, 52];
  const vb = [-J.v[0], -J.v[1]], bs = [J.hip[0]+vb[0]*9, J.hip[1]+vb[1]*9], bk = [J.sh[0]+vb[0]*9 - J.u[0]*4, J.sh[1]+vb[1]*9 - J.u[1]*4];
  return {c, q, w, r0, r1, bk, bs, ss:[bs[0]-2, bs[1]+1], se:[J.hip[0]+22, J.hip[1]+4]}; }
const pt = p => p[0].toFixed(1)+','+p[1].toFixed(1);
const ln = (a,b,c,w) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const pl = (pts,c,w) => `<polyline points="${pts.map(pt).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function draw(J, ex, p){
  let s = '';
  const props = ex.props || [];
  // ground
  if(!props.includes('noGround')) s += `<line x1="8" y1="${G+1}" x2="192" y2="${G+1}" stroke="${LINE}" stroke-width="2" stroke-linecap="round"/>`;
  if(props.includes('wall')) s += `<rect x="${ex.wall.x}" y="20" width="10" height="${G-19}" rx="2" fill="#E9E2D6"/>`;
  if(props.includes('chair')){ const c = ex.chair; s += `<rect x="${c.x1}" y="${c.y}" width="${c.x2-c.x1}" height="7" rx="3" fill="#D8CDBB"/>` + ln([c.x1+5,c.y+6],[c.x1+5,G],'#D8CDBB',5) + ln([c.x2-5,c.y+6],[c.x2-5,G],'#D8CDBB',5) + (c.back ? ln([c.x1+3,c.y],[c.x1-2,c.y-46],'#D8CDBB',6) : ''); }
  if(props.includes('bench')){ const c = ex.bench; s += `<rect x="${c.x1}" y="${c.y}" width="${c.x2-c.x1}" height="8" rx="3" fill="#D8CDBB"/>` + ln([c.x1+6,c.y+7],[c.x1+6,G],'#D8CDBB',5) + ln([c.x2-6,c.y+7],[c.x2-6,G],'#D8CDBB',5); }
  if(props.includes('roller')) s += `<circle cx="${J.hip[0].toFixed(1)}" cy="${G-10}" r="10" fill="${GOLD}"/><circle cx="${J.hip[0].toFixed(1)}" cy="${G-10}" r="4" fill="#9C7744"/>`;
  if(props.includes('treadmill')) s += `<rect x="40" y="${G-2}" width="122" height="7" rx="3" fill="#D8CDBB"/>` + ln([156,G-2],[146,96],'#D8CDBB',5) + ln([146,96],[128,96],'#D8CDBB',5);
  if(props.includes('box')){ const c = ex.box; s += `<rect x="${c.x1}" y="${c.y}" width="${c.x2-c.x1}" height="${G-c.y}" rx="4" fill="#D8CDBB"/>`; }
  if(props.includes('cableHigh')){ const a = J.limbs.near.hand, b = J.limbs.far.hand, m = [(a[0]+b[0])/2, (a[1]+b[1])/2]; s += ln([150,G],[150,-6],'#D8CDBB',6) + ln([150,-6],[100,-6],'#D8CDBB',5) + `<circle cx="102" cy="-2" r="5" fill="#C9BBA4"/>` + ln([102,2], m, '#9C7744', 1.6) + `<rect x="${(m[0]-6).toFixed(1)}" y="${(m[1]-3).toFixed(1)}" width="12" height="6" rx="2" fill="${GOLD}"/>`; }
  if(props.includes('rowSeat')) s += `<rect x="46" y="150" width="58" height="8" rx="3" fill="#D8CDBB"/>` + ln([56,157],[56,G],'#D8CDBB',5) + ln([94,157],[94,G],'#D8CDBB',5) + `<rect x="150" y="146" width="8" height="30" rx="3" fill="#C9BBA4"/>`;
  if(props.includes('cableLow')){ const a = J.limbs.near.hand; s += ln([186,G],[186,96],'#D8CDBB',6) + `<circle cx="178" cy="124" r="5" fill="#C9BBA4"/>` + ln([178,124], a, '#9C7744', 1.6) + `<rect x="${(a[0]-4).toFixed(1)}" y="${(a[1]-4).toFixed(1)}" width="8" height="8" rx="2" fill="${GOLD}"/>`; }
  if(props.includes('water')) s += `<rect x="4" y="106" width="192" height="${G-104}" rx="10" fill="#E6EEF0"/><path d="M4 106 q12 -5 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#B9CDD3" stroke-width="2"/>`;
  if(props.includes('bike')) s += `<rect x="72" y="106" width="22" height="6" rx="3" fill="#C9BBA4"/>` + ln([86,112],[100,150],'#D8CDBB',5) + ln([100,150],[146,154],'#D8CDBB',5) + ln([146,154],[138,88],'#D8CDBB',5) + ln([130,88],[148,88],'#C9BBA4',5) + `<circle cx="148" cy="158" r="14" fill="none" stroke="#D8CDBB" stroke-width="5"/><circle cx="104" cy="150" r="5" fill="#C9BBA4"/>` + ln([80,176],[166,176],'#D8CDBB',5) + ln([100,150],[100,176],'#D8CDBB',5) + ln([148,158],[148,176],'#D8CDBB',5);
  if(props.includes('hyperBench')) s += ln([34,176],[104,126],'#D8CDBB',6) + ln([96,118],[110,104],'#C9BBA4',9) + ln([30,176],[58,176],'#D8CDBB',5) + ln([104,126],[104,176],'#D8CDBB',5);
  if(props.includes('cableAnkle')){ const a = J.limbs.near.an; s += ln([172,G],[172,60],'#D8CDBB',6) + `<circle cx="166" cy="170" r="5" fill="#C9BBA4"/>` + ln([166,170], a, '#9C7744', 1.6); }
  if(props.includes('bandKnees')) s += ln(J.limbs.far.kn, J.limbs.near.kn, GOLD, 3);
  if(props.includes('sled')) s += `<rect x="150" y="128" width="40" height="48" rx="4" fill="#D8CDBB"/>` + ln([152,128],[150,96],'#C9BBA4',5) + `<rect x="160" y="140" width="22" height="18" rx="3" fill="${GOLD}" opacity=".8"/>`;
  if(props.includes('pullbar')) s += ln([56,10],[150,10],'#B9AE9C',5) + ln([60,10],[60,0],'#D8CDBB',4) + ln([146,10],[146,0],'#D8CDBB',4);
  if(props.includes('cable')) s += ln([168,G],[168,8],'#D8CDBB',6) + `<circle cx="160" cy="18" r="6" fill="#C9BBA4"/>` + ln([160,22], J.limbs.near.hand, GOLD, 2);
  if(props.includes('legPress')){ const LP = lpGeom(J); const {c, q, w, r0, r1, bk, bs, ss, se} = LP;
    s += ln([14,G-1],[164,G-1],'#D8CDBB',6) + ln(r0, r1, '#E3DACB', 6) + ln(r0,[r0[0],G-1],'#E3DACB',5) + ln([r1[0]-6,r1[1]+8],[r1[0]-6,G-1],'#E3DACB',4)
       + ln(bs, bk, '#D8CDBB', 10) + ln(ss, se, '#D8CDBB', 9) + ln([(ss[0]+se[0])/2, (ss[1]+se[1])/2+4], [(ss[0]+se[0])/2, G-1], '#D8CDBB', 5) + ln([bk[0]+3, bk[1]+6], [bk[0]+3, G-1], '#E3DACB', 4)
       + ln([c[0]+q[0]*4+w[0]*2, c[1]+q[1]*4+w[1]*2], [c[0]+q[0]*13+w[0]*2, c[1]+q[1]*13+w[1]*2], '#B9AE9C', 3)
       + `<ellipse cx="${(c[0]+q[0]*11+w[0]*2).toFixed(1)}" cy="${(c[1]+q[1]*11+w[1]*2).toFixed(1)}" rx="12" ry="3.6" transform="rotate(40.4 ${(c[0]+q[0]*11+w[0]*2).toFixed(1)} ${(c[1]+q[1]*11+w[1]*2).toFixed(1)})" fill="${GOLD}"/>`
       + ln([c[0]-w[0]*18, c[1]-w[1]*18], [c[0]+w[0]*9, c[1]+w[1]*9], '#9C9283', 7); }
  if(props.includes('inclineBench')) s += ln([J.hip[0]+8, J.hip[1]+9],[J.sh[0]+2, J.sh[1]+11],'#D8CDBB',8) + ln([J.hip[0]-2,J.hip[1]+12],[J.hip[0]+30,J.hip[1]+12],'#D8CDBB',7) + ln([J.hip[0]+14,J.hip[1]+14],[J.hip[0]+14,G],'#D8CDBB',5);
  if(props.includes('dipbars')) s += ln([88,101],[146,101],'#B9AE9C',5) + ln([140,101],[140,G],'#D8CDBB',5);
  if(props.includes('rower')) s += ln([20,168],[176,168],'#D8CDBB',5) + `<circle cx="174" cy="146" r="16" fill="#E3DACB"/><circle cx="174" cy="146" r="5" fill="#C9BBA4"/><rect x="${(J.hip[0]-14).toFixed(1)}" y="160" width="28" height="7" rx="3" fill="#C9BBA4"/>` + ln([146,170],[146,150],'#D8CDBB',5) + ln([170,140], J.limbs.near.hand, '#9C7744', 1.6);
  if(props.includes('tableEdge')) s += `<rect x="112" y="92" width="84" height="8" rx="3" fill="#D8CDBB"/>` + ln([188,100],[188,G],'#D8CDBB',5);
  const limb = (side, col, w) => { const m = J.limbs[side]; return pl([m.hRoot, m.kn, m.an], col, w) + ln(m.an, m.toe, col, w*.8); };
  const arm = (side, col, w) => { const m = J.limbs[side]; return pl([m.sRoot, m.el, m.hand], col, w); };
  const farC = ex.front ? INK : FAR;
  s += limb('far', farC, 10) + arm('far', farC, 9);
  // torso + head
  if(ex.front){ const a = J.limbs.far, b = J.limbs.near; s += pl([a.sRoot, b.sRoot], INK, 12) + pl([a.hRoot, b.hRoot], INK, 12); }
  s += ln(J.hip, J.sh, INK, 15);
  s += `<circle cx="${J.head[0].toFixed(1)}" cy="${J.head[1].toFixed(1)}" r="${L.head}" fill="${INK}"/>`;
  const rollerAt = () => { const m = J.limbs.near, sv = nrm([m.an[0]-m.kn[0], m.an[1]-m.kn[1]]), f = nrm([m.toe[0]-m.an[0], m.toe[1]-m.an[1]]); return [m.an[0] - f[0]*6.5 - sv[0]*3, m.an[1] - f[1]*6.5 - sv[1]*3]; };
  if(props.includes('ankleRoller')) s += ln(J.limbs.near.kn, rollerAt(), '#B9AE9C', 5);
  s += limb('near', INK, 11) + arm('near', INK, 10);
  if(props.includes('dipBelt')){ const c = [J.hip[0]+15, J.hip[1]+29]; s += ln([J.hip[0]+4, J.hip[1]+2], [c[0], c[1]-9], '#9C7744', 1.6) + ln([J.hip[0]-4, J.hip[1]+2], [c[0], c[1]-9], '#9C7744', 1.6) + `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="11" fill="${GOLD}"/><circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="3" fill="#9C7744"/>`; }
  if(props.includes('ankleRoller')){ const c = rollerAt(); s += `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="7" fill="${GOLD}"/><circle cx="${J.limbs.near.kn[0].toFixed(1)}" cy="${J.limbs.near.kn[1].toFixed(1)}" r="3" fill="#9C7744"/>`; }
  if(props.includes('band')){ const m = J.limbs.near; const f = props.includes('chair') ? [ex.chair.x2-5, G-2] : [m.toe[0]-4, G-1]; s += ln(f, m.an[1] < 150 && props.includes('chair') ? m.an : m.hand, GOLD, 2.5); }
  if(props.includes('bandAnchor')){ const m = J.limbs.near; s += ln([186,G-2], m.hand, GOLD, 2.5); }
  if(props.includes('dumbbells')) ['far','near'].forEach(sd => { const h = J.limbs[sd].hand; s += `<rect x="${(h[0]-7).toFixed(1)}" y="${(h[1]-3.5).toFixed(1)}" width="14" height="7" rx="2.5" fill="${sd==='near'?GOLD:'#D8C3A0'}"/>`; });
  if(props.includes('ball')){ const a = J.limbs.near.hand, b = J.limbs.far.hand; s += `<circle cx="${((a[0]+b[0])/2+4).toFixed(1)}" cy="${((a[1]+b[1])/2-2).toFixed(1)}" r="10" fill="${GOLD}"/>`; }
  if(props.includes('wheel')){ const h = J.limbs.near.hand; s += `<circle cx="${h[0].toFixed(1)}" cy="${(G-8).toFixed(1)}" r="8" fill="none" stroke="${GOLD}" stroke-width="4"/>`; }
  if(props.includes('ropes')){ const w = (p.wave||0) - .5; ['near','far'].forEach((sd,i) => { const h = J.limbs[sd].hand, k = (i ? -w : w)*34; s += `<path d="M${h[0].toFixed(1)} ${h[1].toFixed(1)} Q ${(h[0]+20).toFixed(1)} ${(h[1]+k).toFixed(1)}, ${(h[0]+32).toFixed(1)} ${(h[1]+12).toFixed(1)} T 196 ${G-4}" fill="none" stroke="${i?'#D8C3A0':GOLD}" stroke-width="3" stroke-linecap="round"/>`; }); }
  if(props.includes('bandHands')){ const a = J.limbs.near.hand, b = J.limbs.far.hand; s += ln(a, b, GOLD, 3); }
  if(props.includes('bandFront')){ const h = J.limbs.near.hand; s += `<circle cx="192" cy="58" r="3" fill="#C9BBA4"/>` + ln([192,58], h, GOLD, 2.5); }
  if(props.includes('bandFeet')){ const t = J.limbs.near.toe, h = J.limbs.near.hand; s += ln(t, h, GOLD, 2.5); }
  if(props.includes('kettlebell')){ const h = J.limbs.near.hand; s += `<path d="M${(h[0]-5).toFixed(1)} ${(h[1]+2).toFixed(1)} q5 -8 10 0" fill="none" stroke="${GOLD}" stroke-width="2.5"/><circle cx="${h[0].toFixed(1)}" cy="${(h[1]+9).toFixed(1)}" r="8" fill="${GOLD}"/>`; }
  if(props.includes('barbell')){ const h = J.bar || J.limbs.near.hand; s += `<circle cx="${h[0].toFixed(1)}" cy="${h[1].toFixed(1)}" r="${J.bar ? 12 : 15}" fill="${GOLD}" opacity=".92"/><circle cx="${h[0].toFixed(1)}" cy="${h[1].toFixed(1)}" r="4" fill="#9C7744"/>`; }
  if(props.includes('dbNear')){ const h = J.limbs.near.hand; s += `<rect x="${(h[0]-7).toFixed(1)}" y="${(h[1]-3.5).toFixed(1)}" width="14" height="7" rx="2.5" fill="${GOLD}"/>`; }
  if(props.includes('rope')){ const a = J.limbs.near.hand, b = J.limbs.far.hand, r = p.rope; const y = r > 0 ? 182 + 0*r : 0; const cy = 100 + r*86; s += `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} C ${(a[0]+26).toFixed(1)} ${cy.toFixed(1)}, ${(b[0]-38).toFixed(1)} ${cy.toFixed(1)}, ${b[0].toFixed(1)} ${b[1].toFixed(1)}" fill="none" stroke="${GOLD}" stroke-width="2.5" stroke-linecap="round"/>`; }
  return s;
}
const ease = t => .5 - .5*Math.cos(Math.PI*t);
function poseAt(ex, time){
  const p = poseRaw(ex, time), v = ex.pivot;
  if(v){ const d = Math.hypot(p.hip[0]-v.c[0], p.hip[1]-v.c[1]) || 1; p.hip = [v.c[0] + (p.hip[0]-v.c[0])*v.r/d, v.c[1] + (p.hip[1]-v.c[1])*v.r/d]; }
  return p;
}
function poseRaw(ex, time){
  const f = ex.f, n = f.length, cyc = (((time / ex.dur) % 1) + 1) % 1;
  if(n === 2){ const t = cyc < .5 ? cyc*2 : 2 - cyc*2; return lerp(f[0], f[1], ease(t)); }
  const x = cyc * n, i = Math.floor(x) % n, t = x - Math.floor(x);
  return lerp(f[i], f[(i+1)%n], ex.linear ? t : ease(t));
}
/* ---------- 3D rigs with an orbiting camera ----------
   X = forward (the way the figure faces), Y = up, Z = the figure's left.
   cam = 0° → side view (as the 2D demos), cam = 90° → face-on. */
const V3 = {add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],
  cross:(a,b)=>[a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]], nrm:a=>{ const l=Math.hypot(a[0],a[1],a[2])||1; return [a[0]/l,a[1]/l,a[2]/l]; }};
function ik3d(root, tgt, l1, l2, hint){
  const d = V3.sub(tgt, root), dl = Math.hypot(d[0],d[1],d[2]) || .001, u = V3.mul(d, 1/dl);
  const dd = Math.min(Math.max(dl, Math.abs(l1-l2)+.5), l1+l2-.01), a = (l1*l1 - l2*l2 + dd*dd)/(2*dd), h = Math.sqrt(Math.max(0, l1*l1 - a*a));
  let w = V3.sub(hint, V3.mul(u, hint[0]*u[0]+hint[1]*u[1]+hint[2]*u[2])); w = V3.nrm(w);
  return [V3.add(V3.add(root, V3.mul(u, a)), V3.mul(w, h)), V3.add(root, V3.mul(u, dd))];
}
const RIGS = {
  russianTwist(t){
    const psi = R(46) * Math.sin(2*Math.PI*t/1.9);                 // spine rotation
    const lean = R(32), sp = [-Math.sin(lean), Math.cos(lean), 0]; // spine leans back
    const hip = [0, 14, 0], shc = V3.add(hip, V3.mul(sp, 50));
    const Z = [0,0,1], sz = V3.cross(sp, Z);                       // axis perpendicular to spine & Z
    const lat = V3.add(V3.mul(Z, Math.cos(psi)), V3.mul(sz, Math.sin(psi)));
    const fwd = V3.nrm(V3.cross(sp, lat));   // in front of the chest
    const head = V3.add(shc, V3.mul(sp, 16));
    const hand = V3.add(V3.add(shc, V3.mul(fwd, 30)), V3.mul(sp, -26));
    const J = {head, shc, hip, limbs:[]};
    [[1,'l'],[-1,'r']].forEach(([sg, nm]) => {
      const sh = V3.add(shc, V3.mul(lat, 9*sg)), hp = V3.add(hip, V3.mul(Z, 7*sg));
      const hd = V3.add(hand, V3.mul(lat, 3*sg));
      const [el, hn] = ik3d(sh, hd, L.ua, L.fa, V3.add(V3.mul(lat, sg), V3.mul(sp, -.6)));
      const an = [56, 8, 6*sg]; const [kn, an2] = ik3d(hp, an, L.th, L.sh, [0, 1, .15*sg]);
      const toe = V3.add(an2, [9, -4, 0]);
      J.limbs.push({nm, arm:[sh, el, hn], leg:[hp, kn, an2, toe]});
    });
    J.trail = [J.limbs[0].arm[2], J.limbs[1].arm[2]];
    return J;
  },
  skaters(t){
    const k = Math.sin(2*Math.PI*t/1.4), ak = Math.abs(k), w = (1 - k)/2;          // k: +1 on left leg, -1 on right leg
    const hip = [0, 56 + 16*Math.pow(1-ak, 1.5), 30*k];
    const sp = V3.nrm([.45, .9, -.12*k]), shc = V3.add(hip, V3.mul(sp, 50)), Z = [0,0,1];
    const head = V3.add(shc, V3.mul(sp, 16)); const lerp3 = (a,b,x) => V3.add(a, V3.mul(V3.sub(b,a), x));
    const footL = lerp3([10, 3, hip[2]+9], [-24, 16, hip[2]-16], w), footR = lerp3([-24, 16, hip[2]+16], [10, 3, hip[2]-9], w);
    const handL = lerp3([-18, 40, hip[2]+20], [30, 62, hip[2]-6], w), handR = lerp3([30, 62, hip[2]+6], [-18, 40, hip[2]-20], w);
    const J = {head, shc, hip, limbs:[]};
    [[1, footL, handL], [-1, footR, handR]].forEach(([sg, ft, hn0]) => {
      const sh = V3.add(shc, V3.mul(Z, 9*sg)), hp = V3.add(hip, V3.mul(Z, 7*sg));
      const [el, hn] = ik3d(sh, hn0, L.ua, L.fa, [-.6, -.4, sg]);
      const [kn, an] = ik3d(hp, ft, L.th, L.sh, [1, 0, .25*sg]);
      J.limbs.push({arm:[sh, el, hn], leg:[hp, kn, an, V3.add(an, [11, -2, 0])]});
    });
    J.trail = [hip]; return J;
  },
  lateralLunge(t){
    const k = Math.sin(2*Math.PI*t/3), ak = Math.abs(k);
    const hip = [0, 68 - 26*ak, 24*k];                    // standing tall still keeps both feet planted (legs 72 long)
    const sp = V3.nrm([.32, .95, 0]), shc = V3.add(hip, V3.mul(sp, 50)), Z = [0,0,1];
    const head = V3.add(shc, V3.mul(sp, 16));
    const J = {head, shc, hip, limbs:[]};
    [[1, [6, 3, 36]], [-1, [6, 3, -36]]].forEach(([sg, ft]) => {
      const sh = V3.add(shc, V3.mul(Z, 9*sg)), hp = V3.add(hip, V3.mul(Z, 7*sg));
      const reach = [34, 64 - 6*ak, -34*k + 4*sg];                                   // reach toward the straight leg
      const [el, hn] = ik3d(sh, reach, L.ua, L.fa, [-.4, -.7, sg*.5]);
      const [kn, an] = ik3d(hp, ft, L.th, L.sh, [1, .1, .5*sg]);
      J.limbs.push({arm:[sh, el, hn], leg:[hp, kn, an, V3.add(an, [11, -2, 2*sg])]});
    });
    J.trail = [J.limbs[0].arm[2], J.limbs[1].arm[2]]; return J;
  }
};
const CAMS = {
  // hold side-on, swing round to face-on, hold, swing back (seconds)
  orbit(t, T){ const k = (t % T) / T, e = x => .5 - .5*Math.cos(Math.PI*x);
    if(k < .25) return 0; if(k < .4) return 90*e((k-.25)/.15); if(k < .75) return 90; if(k < .9) return 90*(1 - e((k-.75)/.15)); return 0; }
};
function proj(p, cam){ const c = Math.cos(R(cam)), s = Math.sin(R(cam)); return {x: 96 + p[0]*c - p[2]*s, y: G - p[1], d: p[0]*s + p[2]*c}; }
function mixC(a, b, k){ const pa = [1,3,5].map(i=>parseInt(a.substr(i,2),16)), pb = [1,3,5].map(i=>parseInt(b.substr(i,2),16)); return '#' + pa.map((v,i)=>Math.round(v+(pb[i]-v)*k).toString(16).padStart(2,'0')).join(''); }
function rigSVG(ex, time){
  const T = ex.dur, cam = CAMS[ex.cam](time, T), J = RIGS[ex.rig](time);
  const P = p => proj(p, cam), seg = pts => pts.map(P);
  let s = `<line x1="8" y1="${G+1}" x2="192" y2="${G+1}" stroke="${LINE}" stroke-width="2" stroke-linecap="round"/>`;
  s += `<ellipse cx="${(96+20*Math.cos(R(cam))).toFixed(1)}" cy="${G+1}" rx="${(34+10*Math.sin(R(cam))).toFixed(1)}" ry="3" fill="#E9E2D6"/>`;
  const parts = [];
  J.limbs.forEach(m => { const a = seg(m.arm), l = seg(m.leg);
    parts.push({d:(a[0].d+a[1].d+a[2].d)/3, kind:'arm', p:a}); parts.push({d:(l[0].d+l[1].d+l[2].d)/3, kind:'leg', p:l}); });
  const tor = seg([J.hip, J.shc]), hd = P(J.head), sl = seg([J.limbs[0].arm[0], J.limbs[1].arm[0]]), hl = seg([J.limbs[0].leg[0], J.limbs[1].leg[0]]);
  parts.push({d:(tor[0].d+tor[1].d)/2 + .01, kind:'torso'});
  parts.sort((a,b) => a.d - b.d);
  const depths = parts.filter(x=>x.kind!=='torso').map(x=>x.d), dmin = Math.min(...depths), dmax = Math.max(...depths);
  const col = d => { const k = dmax - dmin < 4 ? 1 : Math.min(1, Math.max(0, (d - dmin)/(dmax - dmin))); return mixC(FAR, INK, .25 + .75*k); };
  const pl2 = (pts, c, w) => `<polyline points="${pts.map(q=>q.x.toFixed(1)+','+q.y.toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  parts.forEach(pt => {
    if(pt.kind === 'torso'){
      s += pl2(hl, INK, 12) + pl2(sl, INK, 12) + pl2(tor, INK, 15) + `<circle cx="${hd.x.toFixed(1)}" cy="${hd.y.toFixed(1)}" r="${L.head}" fill="${INK}"/>`;
    } else if(pt.kind === 'arm') s += pl2(pt.p, col(pt.d), 9.5);
    else s += pl2(pt.p.slice(0,3), col(pt.d), 10.5) + pl2(pt.p.slice(2), col(pt.d), 8.5);
  });
  // motion arrows for the hands
  const K = 9, dt = .055;
  J.trail.forEach((_, i) => { const pts = []; for(let k=0;k<=K;k++) pts.push(P(RIGS[ex.rig](time - k*dt).trail[i]));
    for(let k=0;k<K;k++){ const a = pts[k], b = pts[k+1]; s += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${GOLD}" stroke-width="${(3.4-k*.25).toFixed(2)}" stroke-opacity="${(.6*(1-k/K)).toFixed(2)}" stroke-linecap="round"/>`; }
    const a = pts[0], b = pts[2], dx = a.x-b.x, dy = a.y-b.y, len = Math.hypot(dx,dy);
    if(len > 1.2){ const ux = dx/len, uy = dy/len, x = a.x+ux*7, y = a.y+uy*7, op = Math.min(1,len/7)*.9;
      s += `<path d="M${(x+ux*7).toFixed(1)} ${(y+uy*7).toFixed(1)} L${(x-uy*5).toFixed(1)} ${(y+ux*5).toFixed(1)} L${(x+uy*5).toFixed(1)} ${(y-ux*5).toFixed(1)} Z" fill="${GOLD}" fill-opacity="${op.toFixed(2)}"/>`; } });
  // small camera indicator
  s += `<g opacity=".55"><circle cx="186" cy="-4" r="7" fill="none" stroke="${GOLD}" stroke-width="1.5"/><line x1="186" y1="-4" x2="${(186+6*Math.cos(R(cam-90))).toFixed(1)}" y2="${(-4+6*Math.sin(R(cam-90))).toFixed(1)}" stroke="${GOLD}" stroke-width="2" stroke-linecap="round"/></g>`;
  return s;
}

/* ---------- automatic 3D: lift any 2D demo into 3D and orbit the camera ---------- */
const ZO = {sRoot:13, el:16, hand:13, hRoot:8, kn:10, an:9, toe:9};
function lift(J, ex, pose){
  const to3 = (p, z) => ex.front ? [0, G - p[1], 96 - p[0]] : [p[0] - 96, G - p[1], z];
  const F = {hip: to3(J.hip, 0), shc: to3(J.sh, 0), head: to3(J.head, 0), limbs: []};
  ['far','near'].forEach(sd => { const m = J.limbs[sd], sg = sd === 'far' ? -1 : 1, spr = (pose && pose.sz) || 0, kspr = (pose && pose.kz) || 0, z = k => ex.front ? 0 : sg*(ZO[k] + (k === 'hand' ? spr : k === 'el' ? spr*.8 : k === 'kn' ? kspr : 0));
    const an = to3(m.an, z('an'));
    F.limbs.push({sd, arm:[to3(m.sRoot, z('sRoot')), to3(m.el, z('el')), to3(m.hand, z('hand'))],
      leg:[to3(m.hRoot, z('hRoot')), to3(m.kn, z('kn')), an, ex.front ? V3.add(an, [11, -3, 0]) : to3(m.toe, z('toe'))]}); });
  F.trail = (ex.trail || []).map(spec => { if(spec === 'hip') return F.hip; const [sd, jt] = spec.split('.'), L2 = F.limbs[sd === 'far' ? 0 : 1];
    return {hand: L2.arm[2], elbow: L2.arm[1], knee: L2.leg[1], ankle: L2.leg[2], toe: L2.leg[3]}[jt]; });
  return F;
}
function hull(pts){ pts = pts.slice().sort((a,b) => a.x - b.x || a.y - b.y); const cr = (o,a,b) => (a.x-o.x)*(b.y-o.y) - (a.y-o.y)*(b.x-o.x);
  const lo = [], up = []; for(const p of pts){ while(lo.length >= 2 && cr(lo[lo.length-2], lo[lo.length-1], p) <= 0) lo.pop(); lo.push(p); }
  for(let i = pts.length-1; i >= 0; i--){ const p = pts[i]; while(up.length >= 2 && cr(up[up.length-2], up[up.length-1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0,-1).concat(up.slice(0,-1)); }
function props3(ex, J, F, cam, pose){
  const P = p => proj(p, cam), X = x => x - 96, Y = y => G - y, out = [];
  const poly = (pts3, col) => { const h = hull(pts3.map(P)), d = pts3.reduce((a,p) => a + P(p).d, 0)/pts3.length;
    out.push({d, svg:`<polygon points="${h.map(q => q.x.toFixed(1)+','+q.y.toFixed(1)).join(' ')}" fill="${col}" stroke="${col}" stroke-width="1.5" stroke-linejoin="round"/>`}); };
  const box = (x1,x2,y1,y2,z1,z2,col) => { const c = []; [x1,x2].forEach(x => [y1,y2].forEach(y => [z1,z2].forEach(z => c.push([X(x), Y(y), z])))); poly(c, col); };
  const line = (a, b, col, w, dd) => { const pa = P(a), pb = P(b); out.push({d: dd != null ? dd : (pa.d+pb.d)/2, svg:`<line x1="${pa.x.toFixed(1)}" y1="${pa.y.toFixed(1)}" x2="${pb.x.toFixed(1)}" y2="${pb.y.toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`}); };
  const W = (x, y, z) => [X(x), Y(y), z];
  const disc = (c3, r, col, inner) => { const q = P(c3), rx = Math.max(1.5, r*Math.abs(Math.cos(R(cam)))); out.push({d:q.d, svg:`<ellipse cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${r}" fill="${col}"/>` + (inner ? `<ellipse cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" rx="${(rx*.27).toFixed(1)}" ry="${(r*.27).toFixed(1)}" fill="${inner}"/>` : '')}); };
  const ball = (c3, r, col) => { const q = P(c3); out.push({d:q.d, svg:`<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${r}" fill="${col}"/>`}); };
  const pr = ex.props || [], hN = F.limbs[1].arm[2], hF = F.limbs[0].arm[2], mid = J.bar ? (ex.front ? [0, G - J.bar[1], 96 - J.bar[0]] : [J.bar[0] - 96, G - J.bar[1], 0]) : V3.mul(V3.add(hN, hF), .5);
  const WOOD = '#D8CDBB', WOOD2 = '#E3DACB', MET = '#B9AE9C';
  if(pr.includes('wall')) box(ex.wall.x, ex.wall.x + 10, 20, G, -46, 46, '#E9E2D6');
  if(pr.includes('chair')){ const c = ex.chair; box(c.x1, c.x2, c.y, c.y + 7, -16, 16, WOOD);
    [c.x1+5, c.x2-5].forEach(x => [-13, 13].forEach(z => line(W(x, c.y+6, z), W(x, G, z), WOOD, 4)));
    if(c.back) box(c.x1 - 3, c.x1 + 3, c.y - 46, c.y, -16, 16, WOOD); }
  if(pr.includes('bench')){ const c = ex.bench; box(c.x1, c.x2, c.y, c.y + 8, -14, 14, WOOD);
    [c.x1+6, c.x2-6].forEach(x => [-10, 10].forEach(z => line(W(x, c.y+7, z), W(x, G, z), WOOD, 4))); }
  if(pr.includes('box')){ const c = ex.box; box(c.x1, c.x2, c.y, G, -20, 20, WOOD); }
  if(pr.includes('treadmill')){ box(40, 162, G-2, G+4, -20, 20, WOOD); [-16, 16].forEach(z => line(W(156, G-2, z), W(146, 96, z), WOOD, 4)); line(W(146, 96, -16), W(146, 96, 16), WOOD, 4); }
  if(pr.includes('cableHigh')){ line(W(150, G, 0), W(150, -6, 0), WOOD, 6); line(W(150, -6, 0), W(102, -6, 0), WOOD, 5); ball(W(102, -2, 0), 5, '#C9BBA4'); line(W(102, 2, 0), mid, '#9C7744', 1.6); line(V3.add(mid, [0, 0, -30]), V3.add(mid, [0, 0, 30]), MET, 4); }
  if(pr.includes('rowSeat')){ box(46, 104, 150, 158, -12, 12, WOOD); [56, 94].forEach(x => line(W(x, 157, 0), W(x, G, 0), WOOD, 5)); box(150, 158, 146, 176, -18, 18, '#C9BBA4'); }
  if(pr.includes('cableLow')){ line(W(186, G, 0), W(186, 96, 0), WOOD, 6); ball(W(178, 124, 0), 5, '#C9BBA4'); line(W(178, 124, 0), mid, '#9C7744', 1.6); line(hN, hF, MET, 4); }
  if(pr.includes('water')){ out.push({d:-60, svg:''}); poly([W(8,106,-40), W(192,106,-40), W(192,106,40), W(8,106,40)], '#E6EEF0'); }
  if(pr.includes('bike')){ box(72, 94, 106, 112, -8, 8, '#C9BBA4'); line(W(86,112,0), W(100,150,0), WOOD, 5); line(W(100,150,0), W(146,154,0), WOOD, 5); line(W(146,154,0), W(138,88,0), WOOD, 5); line(W(138,88,-14), W(138,88,14), '#C9BBA4', 5); disc(W(148,158,0), 14, WOOD2); line(W(80,176,-16), W(166,176,-16), WOOD, 4); line(W(80,176,16), W(166,176,16), WOOD, 4); }
  if(pr.includes('hyperBench')){ line(W(34,176,-12), W(104,126,-12), WOOD, 5); line(W(34,176,12), W(104,126,12), WOOD, 5); box(94, 112, 104, 120, -14, 14, '#C9BBA4'); line(W(104,126,0), W(104,176,0), WOOD, 5); }
  if(pr.includes('cableAnkle')){ line(W(172,G,0), W(172,60,0), WOOD, 6); ball(W(166,170,0), 5, '#C9BBA4'); line(W(166,170,0), F.limbs[1].leg[2], '#9C7744', 1.6); }
  if(pr.includes('bandKnees')) line(F.limbs[0].leg[1], F.limbs[1].leg[1], GOLD, 3);
  if(pr.includes('sled')){ box(150, 190, 128, 176, -18, 18, WOOD); [-12, 12].forEach(z => line(W(152, 128, z), W(150, 96, z), '#C9BBA4', 4)); }
  if(pr.includes('tableEdge')){ box(112, 196, 92, 100, -34, 34, WOOD); [-30, 30].forEach(z => line(W(188, 100, z), W(188, G, z), WOOD, 4)); }
  if(pr.includes('pullbar')){ const x = (hN[0] + hF[0])/2 + 96; line(W(x, 10, -48), W(x, 10, 48), MET, 5); [-48, 48].forEach(z => line(W(x, 10, z), W(x, -8, z), WOOD, 4)); }
  if(pr.includes('dipbars')) [-19, 19].forEach(z => { line(W(88, 101, z), W(146, 101, z), MET, 5); line(W(140, 101, z), W(140, G, z), WOOD, 4); });
  if(pr.includes('cable')){ line(W(168, G, 0), W(168, 8, 0), WOOD, 6); ball(W(160, 18, 0), 6, '#C9BBA4'); line(W(160, 22, 0), mid, GOLD, 2); }
  if(pr.includes('legPress')){ const {c, q, w, r0, r1, bk, bs, ss, se} = lpGeom(J);
    [-16, 16].forEach(z => { line(W(r0[0], r0[1], z), W(r1[0], r1[1], z), WOOD2, 4); line(W(r0[0], r0[1], z), W(r0[0], G-1, z), WOOD2, 4); line(W(14, G-1, z), W(164, G-1, z), WOOD, 4); });
    poly([W(bs[0], bs[1], -15), W(bs[0], bs[1], 15), W(bk[0], bk[1], -15), W(bk[0], bk[1], 15)], WOOD);
    poly([W(ss[0], ss[1], -15), W(ss[0], ss[1], 15), W(se[0], se[1], -15), W(se[0], se[1], 15)], WOOD);
    line(W((ss[0]+se[0])/2, (ss[1]+se[1])/2+4, 0), W((ss[0]+se[0])/2, G-1, 0), WOOD, 5);
    poly([W(c[0]-w[0]*18, c[1]-w[1]*18, -22), W(c[0]-w[0]*18, c[1]-w[1]*18, 22), W(c[0]+w[0]*9, c[1]+w[1]*9, -22), W(c[0]+w[0]*9, c[1]+w[1]*9, 22)], '#9C9283');
    [-26, 26].forEach(z => disc(W(c[0]+q[0]*11+w[0]*2, c[1]+q[1]*11+w[1]*2, z), 11, GOLD, '#9C7744')); }
  if(pr.includes('dipBelt')){ const h = F.hip, c = [h[0] + 15, h[1] - 29, 0]; line(V3.add(h, [3, -2, -6]), V3.add(c, [0, 9, 0]), '#9C7744', 1.6); line(V3.add(h, [3, -2, 6]), V3.add(c, [0, 9, 0]), '#9C7744', 1.6);
    const q = P(c), rx = 11*Math.max(.35, Math.abs(Math.sin(R(cam)))); out.push({d:q.d, keep:1, svg:`<ellipse cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="11" fill="${GOLD}"/><ellipse cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" rx="${(rx*.3).toFixed(1)}" ry="3" fill="#9C7744"/>`}); }
  if(pr.includes('ankleRoller')){ const m = J.limbs.near, sv = nrm([m.an[0]-m.kn[0], m.an[1]-m.kn[1]]), f = nrm([m.toe[0]-m.an[0], m.toe[1]-m.an[1]]), c = [m.an[0] - f[0]*6.5 - sv[0]*3, m.an[1] - f[1]*6.5 - sv[1]*3];
    line(W(m.kn[0], m.kn[1], 18), W(c[0], c[1], 18), '#C9BBA4', 4); line(W(c[0], c[1], -15), W(c[0], c[1], 15), GOLD, 13); }
  if(pr.includes('inclineBench')){ poly([V3.add(F.hip, [6, -9, -14]), V3.add(F.hip, [6, -9, 14]), V3.add(F.shc, [2, -11, -14]), V3.add(F.shc, [2, -11, 14])], WOOD);
    box(J.hip[0] - 2, J.hip[0] + 30, J.hip[1] + 10, J.hip[1] + 15, -14, 14, WOOD); line(W(J.hip[0] + 14, J.hip[1] + 14, 0), W(J.hip[0] + 14, G, 0), WOOD, 5); }
  if(pr.includes('rower')){ box(20, 176, 166, 170, -6, 6, WOOD); disc(W(174, 146, 0), 16, WOOD2, '#C9BBA4'); box(J.hip[0] - 14, J.hip[0] + 14, 160, 167, -10, 10, '#C9BBA4');
    line(W(170, 140, 0), mid, '#9C7744', 1.6); }
  if(pr.includes('roller')){ const x = J.hip[0]; line(W(x, G - 10, -20), W(x, G - 10, 20), GOLD, 20); }
  const held = out.length;
  if(pr.includes('band')){ const a = pr.includes('chair') ? W(ex.chair.x2 - 5, G - 2, -10) : F.limbs[1].leg[3]; line(a, hN, GOLD, 2.5); }
  if(pr.includes('bandAnchor')) line(W(186, G - 2, 0), mid, GOLD, 2.5);
  if(pr.includes('bandHands')) line(hN, hF, GOLD, 3);
  if(pr.includes('bandFront')){ line(W(192, 58, 0), hN, GOLD, 2.5); line(W(192, 58, 0), hF, GOLD, 2.5); }
  if(pr.includes('bandFeet')) F.limbs.forEach(L2 => line(L2.leg[3], L2.arm[2], GOLD, 2.5));
  if(pr.includes('dumbbells') || pr.includes('dbNear')) F.limbs.forEach((L2, i) => { if(pr.includes('dbNear') && i === 0) return; const h = L2.arm[2];
    line(V3.add(h, [0, 0, -7]), V3.add(h, [0, 0, 7]), i ? GOLD : '#D8C3A0', 4); disc(V3.add(h, [0, 0, -7]), 5, i ? GOLD : '#D8C3A0'); disc(V3.add(h, [0, 0, 7]), 5, i ? GOLD : '#D8C3A0'); });
  if(pr.includes('kettlebell')){ ball(V3.add(mid, [0, -9, 0]), 8, GOLD); }
  if(pr.includes('barbell')){ line(V3.add(mid, [0, 0, -48]), V3.add(mid, [0, 0, 48]), MET, 3.5); [-38, 38].forEach(z => disc(V3.add(mid, [0, 0, z]), 15, GOLD, '#9C7744')); }
  if(pr.includes('ball')) ball(V3.add(mid, [3, 2, 0]), 10, GOLD);
  if(pr.includes('wheel')) disc([hN[0], 8, 0], 8, GOLD, '#F9F6F0');
  if(pr.includes('rope')){ const r = pose.rope || 0, a = hN, b = hF, pts = []; for(let i = 0; i <= 12; i++){ const u = i/12, z = a[2] + (b[2] - a[2])*u, k = Math.sin(Math.PI*u);
      pts.push([ (a[0]+b[0])/2 + 26*k*Math.cos(R(r*90)) , (a[1]+b[1])/2 - 90*k*r, z*(1+1.4*k) ]); }
    const q = pts.map(P); out.push({d: q.reduce((x,p)=>x+p.d,0)/q.length, svg:`<polyline points="${q.map(p=>p.x.toFixed(1)+','+p.y.toFixed(1)).join(' ')}" fill="none" stroke="${GOLD}" stroke-width="2.5" stroke-linecap="round"/>`}); }
  if(pr.includes('ropes')){ const w = (pose.wave || 0) - .5; F.limbs.forEach((L2, i) => { const h = L2.arm[2], pts = []; for(let k = 0; k <= 12; k++){ const u = k/12;
      pts.push([h[0] + (100 - h[0])*u, h[1] + (4 - h[1])*u + (i ? -w : w)*30*Math.sin(Math.PI*u*1.6)*(1-u*.5), h[2]*(1 - u*.4)]); }
    const q = pts.map(P); out.push({d: q[2].d, svg:`<polyline points="${q.map(p=>p.x.toFixed(1)+','+p.y.toFixed(1)).join(' ')}" fill="none" stroke="${i ? GOLD : '#D8C3A0'}" stroke-width="3" stroke-linecap="round"/>`}); }); }
  out.slice(held).forEach(x => x.keep = 1);
  return out;
}
function draw3(F, cam, extras){
  const P = p => proj(p, cam), seg = pts => pts.map(P);
  const pl2 = (pts, c, w) => `<polyline points="${pts.map(q=>q.x.toFixed(1)+','+q.y.toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const parts = extras.slice();
  const lp = [];
  F.limbs.forEach(m => { const a = seg(m.arm), l = seg(m.leg); lp.push({d:(a[0].d+a[1].d+a[2].d)/3, kind:'arm', p:a}, {d:(l[0].d+l[1].d+l[2].d)/3, kind:'leg', p:l}); });
  const tdd = (P(F.hip).d + P(F.shc).d)/2;
  const col = d => { const k = Math.min(1, Math.max(0, .78 + (d - tdd)/15)); return mixC(FAR, INK, .2 + .8*k); };
  lp.forEach(x => parts.push({d:x.d, svg: x.kind === 'arm' ? pl2(x.p, col(x.d), 9.5) : pl2(x.p.slice(0,3), col(x.d), 10.5) + pl2(x.p.slice(2), col(x.d), 8.5)}));
  const tor = seg([F.hip, F.shc]), hd = P(F.head), sl = seg([F.limbs[0].arm[0], F.limbs[1].arm[0]]), hl = seg([F.limbs[0].leg[0], F.limbs[1].leg[0]]);
  parts.push({d:(tor[0].d + tor[1].d)/2 + .01, svg: pl2(hl, INK, 12) + pl2(sl, INK, 12) + pl2(tor, INK, 15) + `<circle cx="${hd.x.toFixed(1)}" cy="${hd.y.toFixed(1)}" r="${L.head}" fill="${INK}"/>`});
  const td = (tor[0].d + tor[1].d)/2;
  extras.forEach(x => { if(x.d > td + 6 && !x.keep) x.svg = `<g opacity=".32">${x.svg}</g>`; });
  parts.sort((a,b) => a.d - b.d);
  return parts.map(x => x.svg).join('');
}
function trail3(getF, cam, time, dur){
  const K = 9, dt = dur*.03, P = p => proj(p, cam), n = getF(time).trail.length; let s = '';
  for(let i = 0; i < n; i++){ const pts = []; for(let k = 0; k <= K; k++) pts.push(P(getF(time - k*dt).trail[i]));
    for(let k = 0; k < K; k++){ const a = pts[k], b = pts[k+1]; s += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${GOLD}" stroke-width="${(3.4-k*.25).toFixed(2)}" stroke-opacity="${(.6*(1-k/K)).toFixed(2)}" stroke-linecap="round"/>`; }
    const a = pts[0], b = pts[2], dx = a.x-b.x, dy = a.y-b.y, len = Math.hypot(dx,dy);
    if(len > 1.2){ const ux = dx/len, uy = dy/len, x = a.x+ux*7, y = a.y+uy*7, op = Math.min(1,len/7)*.9;
      s += `<path d="M${(x+ux*7).toFixed(1)} ${(y+uy*7).toFixed(1)} L${(x-uy*5).toFixed(1)} ${(y+ux*5).toFixed(1)} L${(x+uy*5).toFixed(1)} ${(y-ux*5).toFixed(1)} Z" fill="${GOLD}" fill-opacity="${op.toFixed(2)}"/>`; } }
  return s;
}
const camDial = cam => `<g opacity=".55"><circle cx="186" cy="-4" r="7" fill="none" stroke="${GOLD}" stroke-width="1.5"/><line x1="186" y1="-4" x2="${(186+6*Math.cos(R(cam-90))).toFixed(1)}" y2="${(-4+6*Math.sin(R(cam-90))).toFixed(1)}" stroke="${GOLD}" stroke-width="2" stroke-linecap="round"/></g>`;
function liftSVG(ex, time){
  const base = EX[ex.orbitOf], o = CAMS.orbit(time, ex.dur), cam = base.front ? 90 - o*.55 : o;
  const pose = poseAt(base, time), J = solve(pose, base), F = lift(J, base, pose);
  let s = (base.props || []).includes('noGround') ? '' : `<line x1="8" y1="${G+1}" x2="192" y2="${G+1}" stroke="${LINE}" stroke-width="2" stroke-linecap="round"/>`;
  s += `<ellipse cx="${(96 + (F.hip[0])*Math.cos(R(cam)) - F.hip[2]*Math.sin(R(cam))).toFixed(1)}" cy="${G+1}" rx="${(30 + 10*Math.abs(Math.sin(R(cam)))).toFixed(1)}" ry="3" fill="#E9E2D6"/>`;
  s += draw3(F, cam, props3(base, J, F, cam, pose));
  if(base.trail) s += trail3(t => { const q = poseAt(base, t); return lift(solve(q, base), base, q); }, cam, time, base.dur);
  return s + camDial(cam);
}

function pick(J, spec){ if(spec === 'hip') return J.hip; const [sd, jt] = spec.split('.'); const m = J.limbs[sd]; return {toe:m.toe, hand:m.hand, knee:m.kn, elbow:m.el, ankle:m.an}[jt]; }
function trails(ex, time){
  if(!ex.trail) return '';
  const K = 9, dt = ex.dur * .03; let out = '';
  ex.trail.forEach(spec => {
    const pts = []; for(let i = 0; i <= K; i++) pts.push(pick(solve(poseAt(ex, time - i*dt), ex), spec));
    for(let i = 0; i < K; i++){ const a = pts[i], b = pts[i+1]; out += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${GOLD}" stroke-width="${(3.4 - i*.25).toFixed(2)}" stroke-opacity="${(.6*(1 - i/K)).toFixed(2)}" stroke-linecap="round"/>`; }
    const a = pts[0], b = pts[2], dx = a[0]-b[0], dy = a[1]-b[1], len = Math.hypot(dx,dy);
    if(len > 1.2){ const ux = dx/len, uy = dy/len, x = a[0] + ux*7, y = a[1] + uy*7, op = Math.min(1, len/7)*.9;
      out += `<path d="M${(x+ux*7).toFixed(1)} ${(y+uy*7).toFixed(1)} L${(x-uy*5).toFixed(1)} ${(y+ux*5).toFixed(1)} L${(x+uy*5).toFixed(1)} ${(y-ux*5).toFixed(1)} Z" fill="${GOLD}" fill-opacity="${op.toFixed(2)}"/>`; }
  });
  return out;
}
function frameSVG(name, time){ const ex = EX[name]; if(!ex) return ''; if(ex.rig) return rigSVG(ex, time); if(ex.orbitOf) return liftSVG(ex, time); const p = poseAt(ex, time); return draw(solve(p, ex), ex, p) + trails(ex, time); }

const items = new Set(); let raf = null; const t0 = performance.now();
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function mount(el){
  const name = el.dataset.anim; if(!EX[name] || el.__c9) return; el.__c9 = true;
  el.innerHTML = `<svg viewBox="0 -16 200 216" role="img" aria-label="${el.dataset.label || name} demonstration"></svg>`;
  const svg = el.firstChild; el.__svg = svg;
  svg.innerHTML = frameSVG(name, EX[name].dur * .25);
  if(reduce) return;
  if('IntersectionObserver' in window){ io.observe(el); } else { items.add(el); loop(); }
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting) items.add(e.target); else items.delete(e.target); if(items.size) loop(); }), {rootMargin:'80px'}) : null;
function loop(){ if(raf) return; const step = now => { const t = (now - t0)/1000; items.forEach(el => { if(el.isConnected) el.__svg.innerHTML = frameSVG(el.dataset.anim, t + (+el.dataset.offset||0)); else items.delete(el); }); raf = items.size ? requestAnimationFrame(step) : null; }; raf = requestAnimationFrame(step); }
function scan(root){ (root||document).querySelectorAll('[data-anim]').forEach(mount); }

/* ---------- reach guard: every hand and foot lands exactly where the keyframes put it ----------
   Planted contacts (feet on the floor, hands on the floor/bench/handles, fixed in every keyframe) are moved once to a
   spot the limb can really reach in every frame, so they never bounce, lift or slide. Free limbs aim within reach. */
function guardReach(ex){
  if(ex.rig || ex.orbitOf || !ex.f || ex.f.length < 1 || ex.__guarded) return; ex.__guarded = true;
  const surf = (ex.props || []).some(p => /bench|box|chair|cable|bar|rings|handle|machine|wall|step|rack|sled|rower|bike|dumbbell|kettlebell|ball/i.test(p));
  const limbs = [['legs','far',L.th,L.sh],['legs','near',L.th,L.sh],['arms','far',L.ua,L.fa],['arms','near',L.ua,L.fa]];
  const rootOf = (J, kind, side) => kind === 'legs' ? J.limbs[side].hRoot : J.limbs[side].sRoot;
  // planks and push-ups: feet planted, legs meant to be straight → the hips pivot around the feet (one straight line, heels to head)
  const legT = s => ex.f.map(F => F.legs && F.legs[s] && F.legs[s].t);
  const lf = legT('far'), ln = legT('near');
  const near3 = (arr) => arr.every(t => Math.abs(t[0]-arr[0][0]) <= 3 && Math.abs(t[1]-arr[0][1]) <= 3);
  if(lf.every(Boolean) && ln.every(Boolean) && near3(lf) && near3(ln)
     && lf.concat(ln).every(t => t[1] >= 125)
     && ex.f.every(F => Math.abs(F.hip[0] - lf[0][0]) > Math.abs(F.hip[1] - lf[0][1]))   // body lies along the floor (not standing)
     && ex.f.every(F => Math.abs(F.phi) >= 50 && Math.abs(F.phi) <= 110)
     && ex.f.every(F => Math.min(Math.hypot(F.hip[0]-lf[0][0], F.hip[1]-lf[0][1]), Math.hypot(F.hip[0]-ln[0][0], F.hip[1]-ln[0][1])) >= .9*(L.th+L.sh))){
    const foot = [(lf[0][0]+ln[0][0])/2, (lf[0][1]+ln[0][1])/2], want = L.th + L.sh - .03;
    lf.forEach(t => { t[0] = foot[0]; t[1] = foot[1]; }); ln.forEach(t => { t[0] = foot[0]; t[1] = foot[1]; });   // feet together, legs locked straight
    // straight body line, unless the move itself bends at the hips (e.g. side-plank hip dips): then only the legs are locked
    const lineAng = F => { const d = nrm([F.hip[0]-foot[0], F.hip[1]-foot[1]]); return Math.atan2(d[0], -d[1]) * 180/Math.PI; };
    const aligned = ex.f.every(F => Math.abs(F.phi - lineAng(F)) <= 16);
    ex.f.forEach(F => { const d = nrm([F.hip[0]-foot[0], F.hip[1]-foot[1]]); F.hip = [foot[0] + d[0]*want, foot[1] + d[1]*want]; if(aligned) F.phi = lineAng(F); });
    ex.straightLegs = true; ex.pivot = {c: foot, r: want};
  }
  // kneeling (knee push-up, ab wheel, quadruped): the knee is the pivot on the floor → it stays put, the hips move around it
  if(lf.every(Boolean) && ln.every(Boolean) && lf.every(t => t[0] === lf[0][0] && t[1] === lf[0][1]) && ln.every(t => t[0] === ln[0][0] && t[1] === ln[0][1])){
    const knees = ex.f.map(F => solve(Object.assign({}, F, {yaw: F.yaw || 0}), ex).limbs.near.kn);
    if(knees.every(k => k[1] >= FLOOR - 1.5)){
      const k0 = knees[0];
      ex.f.forEach(F => { const d = nrm([F.hip[0]-k0[0], F.hip[1]-k0[1]]); F.hip = [k0[0] + d[0]*(L.th - .01), k0[1] + d[1]*(L.th - .01)]; if(Math.abs(F.phi) >= 45 && !(ex.props || []).includes('wheel') && !ex.freeTorso) F.phi = Math.atan2(d[0], -d[1]) * 180/Math.PI; });
      ex.kneeling = true; ex.pivot = {c: k0, r: L.th - .01};
    }
  }
  for(let it = 0; it < 40; it++){
    let changed = false;
    for(const [kind, side, l1, l2] of limbs){
      if(kind === 'legs' && (ex.straightLegs || ex.kneeling)) continue;   // already exact: straight-locked or knee-pivoted
      const fr = ex.f.map(x => x[kind] && x[kind][side]).filter(Boolean);
      if(fr.length !== ex.f.length || fr.some(x => x.r || !x.t)) continue;
      const max = l1 + l2 - .45, min = Math.abs(l1 - l2) + .9;
      const same = fr.every(x => x.t[0] === fr[0].t[0] && x.t[1] === fr[0].t[1]);
      const floor = fr.every(x => x.t[1] >= 170);
      if(same && (floor || surf)){
        // one shared contact point: worst case over the whole cycle
        let worst = 0, dir = [0,0];
        for(let i = 0; i <= 48; i++){
          const p = poseAt(ex, ex.dur * i / 48), J = solve(p, ex), r = rootOf(J, kind, side), t = fr[0].t;
          const d = Math.hypot(t[0]-r[0], t[1]-r[1]), e = d - max;
          if(e > worst){ worst = e; dir = [(r[0]-t[0])/d, (r[1]-t[1])/d]; }
        }
        // body too high above a floor contact in some keyframe (handstand top, T-rotation, seated on a roller): lower that keyframe
        if(floor){ ex.f.forEach(F => { const J = solve(Object.assign({}, F, {yaw: F.yaw || 0}), ex), r = rootOf(J, kind, side), gap = fr[0].t[1] - r[1];
          if(Math.abs(gap) > max - 1){ F.hip = [F.hip[0], F.hip[1] + Math.sign(gap) * (Math.abs(gap) - (max - 1))]; changed = true; } }); if(changed) continue; }
        if(worst > 0){
          const t = fr[0].t, k = worst + .15;
          if(floor){ const s = Math.sign(dir[0]) || 1; t[0] += s * k / Math.max(.35, Math.abs(dir[0])); }
          else { t[0] += dir[0]*k; t[1] += dir[1]*k; }
          fr.forEach(x => { x.t[0] = t[0]; x.t[1] = t[1]; }); changed = true;
        }
      } else {
        // free (or stepping) limb: each keyframe aims within reach
        ex.f.forEach((F, i) => {
          const x = F[kind][side], J = solve(Object.assign({}, F, {yaw: F.yaw || 0}), ex), r = rootOf(J, kind, side);
          const d = Math.hypot(x.t[0]-r[0], x.t[1]-r[1]);
          if(d > max){ const k = max / d;
            if(x.t[1] >= 170 && kind === 'legs'){ const dy = x.t[1]-r[1], dx = Math.sqrt(Math.max(0, max*max - dy*dy)); x.t[0] = r[0] + Math.sign(x.t[0]-r[0]) * dx; }
            else { x.t[0] = r[0] + (x.t[0]-r[0])*k; x.t[1] = r[1] + (x.t[1]-r[1])*k; }
            changed = true; }
          else if(d < min && d > .01){ const k = min / d; x.t[0] = r[0] + (x.t[0]-r[0])*k; x.t[1] = r[1] + (x.t[1]-r[1])*k; changed = true; }
        });
      }
    }
    if(!changed) break;
  }
  for(const [kind, side] of limbs){
    const fr = ex.f.map(x => x[kind] && x[kind][side]).filter(Boolean);
    if(fr.length !== ex.f.length || fr.some(x => x.r || !x.t) || !fr.every(x => x.t[0] === fr[0].t[0] && x.t[1] === fr[0].t[1]) || fr[0].t[1] < 170) continue;
    for(let k = 0; k < 6; k++){
      const J = solve(poseAt(ex, 0), ex), l = J.limbs[side], end = kind === 'legs' ? l.an : l.hand, mid = kind === 'legs' ? l.kn : l.el;
      if(mid[1] < FLOOR - .01 || Math.hypot(end[0]-fr[0].t[0], end[1]-fr[0].t[1]) < .2) break;
      const nt = [end[0], end[1]]; fr.forEach(x => { x.t[0] = nt[0]; x.t[1] = nt[1]; });
    }
  }
}

Object.values(EX).forEach(guardReach);   // see guardReach: planted hands/feet never bounce, lift or slide
window.C9Anim = {scan, list: Object.keys(EX), frameSVG, exercises: EX, joints: (n,t) => { const ex = EX[n]; if(ex.rig || ex.orbitOf) return null; return solve(poseAt(ex, t), ex); }};
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => scan()); else scan();
})();
