// Information line-up: the nine figures as real 3D dolls (info/lu3d2/<name>.glb: the landing doll's head on
// a body made for each outfit, with a skeleton). They turn to watch the cursor: the body turns part of the
// way and the head the rest. The flat picture stays until its doll is ready, and if 3D fails.
// One hidden WebGL renderer draws all figures into small 2D canvases laid over the pictures.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder as MOW } from './mo-wasm.js';
import { MeshoptDecoder as MOR } from './mo-ref.js';
/* the doll files are meshopt-compressed (half the size). Fast decoder first; if the browser refuses WebAssembly here, the plain JS one */
let moUse = MOR;
const MO = { supported: true, ready: (MOW.supported && !window.__luNoWasm ? MOW.ready.then(function () { moUse = MOW; }, function () { moUse = MOR; }) : Promise.resolve()), decodeGltfBuffer: function (t, c, sz, src, mode, filter) { return moUse.decodeGltfBuffer(t, c, sz, src, mode, filter); } };

const root = document.querySelector('.lu');
const figs = root ? [].slice.call(root.querySelectorAll('.lu-f')) : [];
const row = root ? root.querySelector('.lu-row') : null;
// the doll stands with her soles at SOLE and the top of her cap at CAP (same in all nine files)
const SOLE = -3.4, CAP = .95, HT = CAP - SOLE;
const ASPECT = .86, PAD = 1.26, UP = .8, YAW = .62, PITCH = .12;
// how much of the picture's height the doll takes from soles to cap (goggles and a raised hand sit above)
const FIT = { shown: .915 };
let gl, scene, cam, started = false, mx = null, my = null, t0 = 0, CW = 0, CH = 0, GW = 0, GH = 0;
if (window.__luDbg) window.__luThree = THREE;
const solos = window.__luSolos = []; // single dolls outside the line-up (the contact page)
const items = window.__luItems = [], qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), eu = new THREE.Euler();

// soft studio light to mirror in leather, chrome and glasses
function studio() {
  const s = new THREE.Scene(), box = new THREE.BoxGeometry(1, 1, 1);
  s.add(new THREE.Mesh(new THREE.SphereGeometry(30, 24, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(.1, .1, .105), side: THREE.BackSide })));
  const lamp = function (x, y, z, w, h, d, v) { const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v) })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
  lamp(0, 26, 8, 14, 1, 10, 7); lamp(-26, 8, 12, 1, 16, 5, 5); lamp(26, 6, 10, 1, 14, 4, 3.5); lamp(-9, 11, 28, 5, 9, 1, 3); lamp(13, 3, 28, 3, 8, 1, 1.8);
  const pm = new THREE.PMREMGenerator(gl), t = pm.fromScene(s, .03).texture; pm.dispose(); return t;
}

/* Sofia 28.12: the eyes follow the cursor like the landing doll's. Same method as there: the iris is drawn in the face shader
   on an imaginary eyeball, placed by where the fragment sits on the original picture of the face, and turned by the gaze. */
let eyeT = null;
function eyeTex() {
  if (eyeT) return eyeT;
  const L = new THREE.TextureLoader(), m = L.load('eyemask.webp', redraw), i = L.load('iris.webp', redraw);
  m.flipY = false; i.flipY = false; i.colorSpace = THREE.SRGBColorSpace; i.anisotropy = 8;
  return (eyeT = { m: m, i: i });
}
function redraw() { items.concat(solos).forEach(function (x) { x.dirty = true; }); }
function eyes(it, g) {
  let mesh = null;
  g.scene.traverse(function (o) { if (!mesh && o.isSkinnedMesh && o.material && o.material.name === 'head') mesh = o; });
  if (!mesh || !mesh.skeleton) return;
  const bi = mesh.skeleton.bones.findIndex(function (b) { return b.name === 'head'; }); if (bi < 0) return;
  g.scene.updateMatrixWorld(true);
  // raw vertex -> rest pose of the figure -> the landing doll's own space (same head at the same size).
  // The files store positions packed, so the step from raw to rest pose is measured on four far-apart vertices.
  const P = mesh.geometry.attributes.position, pick = [0, 0, 0, 0], ext = [1e9, -1e9, -1e9, -1e9], v = new THREE.Vector3();
  for (let k = 0; k < P.count; k++) { v.fromBufferAttribute(P, k); if (v.x < ext[0]) { ext[0] = v.x; pick[0] = k; } if (v.x > ext[1]) { ext[1] = v.x; pick[1] = k; } if (v.y > ext[2]) { ext[2] = v.y; pick[2] = k; } if (v.z > ext[3]) { ext[3] = v.z; pick[3] = k; } }
  const A = new THREE.Matrix4(), B = new THREE.Matrix4(), ae = A.elements, be = B.elements, inv = new THREE.Matrix4().copy(g.scene.matrixWorld).invert();
  pick.forEach(function (k, c) {
    v.fromBufferAttribute(P, k); ae[c * 4] = v.x; ae[c * 4 + 1] = v.y; ae[c * 4 + 2] = v.z; ae[c * 4 + 3] = 1;
    mesh.getVertexPosition(k, v); v.applyMatrix4(mesh.matrixWorld).applyMatrix4(inv); be[c * 4] = v.x; be[c * 4 + 1] = v.y; be[c * 4 + 2] = v.z; be[c * 4 + 3] = 1;
  });
  if (Math.abs(A.determinant()) < 1e-12) return;
  const M = new THREE.Matrix4().makeScale(1.0041, 1.003, .9765).setPosition(0, .0003, 0).multiply(B.multiply(A.invert()));
  const t = eyeTex(), U = it.eu = { luM: { value: M }, luGz: { value: new THREE.Vector3(0, 0, 1) }, luHr: { value: new THREE.Matrix3() }, luLv: { value: new THREE.Vector3(.39, .06, .9).normalize() }, luMask: { value: t.m }, luIris: { value: t.i } };
  const m = mesh.material;
  m.onBeforeCompile = function (sh) {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'uniform mat4 luM;varying vec3 luDp;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nluDp=(luM*vec4(position,1.)).xyz;');
    sh.fragmentShader = 'uniform sampler2D luMask,luIris;uniform vec3 luGz,luLv;uniform mat3 luHr;varying vec3 luDp;\n' + sh.fragmentShader
      .replace('#include <map_fragment>', `#include <map_fragment>
 float luEye=0.;vec3 luEx=vec3(0.);
 {vec2 pic=vec2(2048.*(.5+luDp.x*.51422597-.00166667),2048.*(.5-luDp.y*.51422597+.02283333));vec2 mu=(pic-vec2(600.,735.))/vec2(850.,250.);
 if(luDp.z>.25&&mu.x>0.&&mu.x<1.&&mu.y>0.&&mu.y<1.){vec4 m=texture2D(luMask,mu);if(m.r>.004){bool L=pic.x<1026.;vec2 C=L?vec2(809.5,867.75):vec2(1243.02,871.5);float hf=L?66.:63.25;const float Rb=118.;
  vec3 d=vec3((pic.x-C.x)/Rb,-(pic.y-C.y)/Rb,0.);float rr=dot(d.xy,d.xy);d.z=sqrt(max(1.-rr,0.));vec3 g=normalize(luGz);vec3 e1=normalize(cross(vec3(0.,1.,0.),g));vec3 e2=cross(g,e1);
  vec2 q=vec2(dot(d,e1),dot(d,e2))*Rb/hf;vec4 ic=texture2D(luIris,vec2((clamp(q.x*.5+.5,.004,.996)+(L?0.:1.))*.5,clamp(.5-q.y*.5,.004,.996)));
  float ia=ic.a*step(max(abs(q.x),abs(q.y)),1.)*step(0.,dot(d,g))*step(rr,.999);diffuseColor.rgb=mix(diffuseColor.rgb,ic.rgb*m.g,ia*m.r);
  vec3 nv=normalize(luHr*normalize(d+g*.3*ia));vec3 h1=normalize(luLv+vec3(0.,0.,1.));float sp=smoothstep(.9978,.9991,dot(nv,h1));vec3 h2=normalize(vec3(-luLv.x*.9,-luLv.y*1.6-.1,luLv.z)+vec3(0.,0.,1.));float sp2=smoothstep(.9992,.9998,dot(nv,h2));float glow=smoothstep(.992,.9995,dot(nv,h1));
  vec3 rf=reflect(vec3(0.,0.,-1.),nv);float win=smoothstep(.35,.8,rf.y)*smoothstep(.75,.15,abs(rf.x-luLv.x*.6))*.10;float rim=pow(1.-max(nv.z,0.),2.5)*.10;
  luEye=m.r;luEx=vec3(1.,.99,.97)*(sp*.95+sp2*.35+glow*glow*.07)*m.g+vec3(.8,.86,1.)*(win+rim)*m.g;}}}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
 /* two dark studs sit on the sides of the nose in the head picture: painted over with the skin beside them (Sofia: nothing on the nose) */
 if(luDp.z>.25){vec2 pic=vec2(2048.*(.5+luDp.x*.51422597-.00166667),2048.*(.5-luDp.y*.51422597+.02283333));diffuseColor.rgb=mix(vec3(.32,.133,.089),diffuseColor.rgb,smoothstep(12.,26.,distance(pic,vec2(954.,994.))));diffuseColor.rgb=mix(vec3(.66,.31,.215),diffuseColor.rgb,smoothstep(12.,26.,distance(pic,vec2(1081.,998.))));}`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=luEx*luEye;');
  };
  m.needsUpdate = true;
}

function build(it, g) {
  const p = new THREE.Group(); p.add(g.scene); p.visible = false; scene.add(p); p.updateMatrixWorld(true);
  it.p = p;
  g.scene.traverse(function (o) {
    if (o.isMesh) {
      o.frustumCulled = false; const m = o.material;
      if (m && m.transparent) { m.depthWrite = false; }
      // leather is not metal: without this its packed map makes it mirror the room and turn grey
      if (m && (m.name === 'leather' || m.name === 'leathergrain' || m.name === 'glossysuit')) { m.metalnessMap = null; m.metalness = 0; m.needsUpdate = true; }
    }
    if (o.name === 'head' && (o.isBone || !o.isMesh) && !it.head) it.head = o;
  });
  if (it.head && it.head.parent) {
    it.q0 = it.head.quaternion.clone();
    it.pq = it.head.parent.getWorldQuaternion(new THREE.Quaternion()); it.pqi = it.pq.clone().invert();
  }
  // bones that move a little: each keeps its starting turn, motion is added on top of it
  it.b = {};
  g.scene.traverse(function (o) {
    if (!o.isBone || !o.parent || MOVE.indexOf(o.name) < 0) return;
    const pq = o.parent.getWorldQuaternion(new THREE.Quaternion());
    it.b[o.name] = { o: o, q0: o.quaternion.clone(), pq: pq, pqi: pq.clone().invert() };
  });
  it.sw = 0; it.sv = 0; it.ph = 0; it.amp = 0; it.py = 0; it.gx = 0; it.gy = 0;
  try { legs0(it, g); } catch (e) { it.lg = null; }
  try { air0(it, g); } catch (e) { it.ar = null; }
  if (!window.__luNoEyes) try { eyes(it, g); } catch (e) { }
}
const MOVE = ['hips', 'spine', 'chest', 'braidL', 'braidR', 'braidTipL', 'braidTipR', 'flapL', 'flapR', 'scarfTails', 'bag', 'legUpperL', 'legUpperR', 'legLowerL', 'legLowerR', 'footL', 'footR', 'neck', 'armUpperL', 'armUpperR', 'armLowerL', 'armLowerR', 'suitcase'];
// turn one bone by x, y, z as seen from the front, on top of its starting pose
function turn(it, n, x, y, z) {
  const b = it.b[n]; if (!b) return;
  qb.setFromEuler(eu.set(x, y, z, 'YXZ'));
  b.o.quaternion.copy(b.pqi).multiply(qb).multiply(b.pq).multiply(b.q0);
}
// very gentle life: breathing, hat flaps, braids, scarf ends and bags swing after a turn, and a small
// step while she turns
function life(it, t, dt, vel) {
  const tt = (it.solo ? t - it.o : t) / 1000 + it.i * 1.7; // a single doll starts from her rest pose
  // loose parts lag behind the turn, then settle (a soft spring)
  const want = Math.max(-.3, Math.min(.3, -vel * .32));
  it.sv += ((want - it.sw) * 30 - it.sv * 10.5) * dt; it.sw += it.sv * dt;
  const idle = Math.sin(tt * .9) * .006, s = window.__luDbg ? window.__luDbg.sw : it.sw + idle;
  // Sofia 28.12: hat, braids and jacket are solid, one never passes through another. While her head turns and nods the braids lie on
  // the jacket and slide over it (HANG), and a hat flap is lifted by the shoulder below it
  const hg = HANG[it.n], hl = hang(it, hg && hg.L, 4, h1), hr = hang(it, hg && hg.R, 4, h2), hf = hang(it, hg && hg.F, 2, h3), fk = hg && hg.F ? Math.pow(1 - Math.min(1, shownArm(tt, (window.__luDbg || {}).g) / .3), 1.2) : 0;
  const lay = function (a) { return s / (1 + 5 * (Math.abs(a[0]) + Math.abs(a[1]))); }, sl = lay(hl), sr = lay(hr); // a braid that lies on her swings less
  turn(it, 'flapL', 0, 0, s * .55); turn(it, 'flapR', hf[0] * fk, 0, hf[1] * fk + s * .55 * (1 - fk));
  turn(it, 'braidL', hl[0], 0, hl[1] + sl * .5); turn(it, 'braidR', hr[0], 0, hr[1] + sr * .5);
  turn(it, 'braidTipL', hl[2], 0, hl[3] + sl * .6); turn(it, 'braidTipR', hr[2], 0, hr[3] + sr * .6);
  turn(it, 'scarfTails', HEAD[it.n] ? -.10 - .25 * Math.min(HEAD[it.n][0], Math.abs(it.yaw - it.by)) - .9 * Math.max(0, Math.min(HEAD[it.n][1], it.pit)) : 0, 0, s * .45);
  // Sofia 28.12: breathing you can see. The chest fills and lifts, the shoulders go with it, the head gives most of it back so she does not
  // bob; the body does not sway, and each doll has one clear small gesture
  const R = it.ar, DB = window.__luDbg || {}, pin = PIN[it.n] || '';
  const c = (tt / 4.4) % 1, sm = function (a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * x * (x * (x * 6 - 15) + 10); };
  const br = DB.br !== undefined ? DB.br : sm(0, .44, c) * (1 - sm(.46, 1, c)); // in a little quicker than out
  const lean = DB.ln !== undefined ? DB.ln : 0 /* no side to side lean: Sofia 28.12 does not want the body swaying */, w = Math.sin(tt * .8), w2 = Math.sin(tt * .55 + 1.1);
  const ph = (tt / GAP + it.i * .37) % 1, ge = DB.g !== undefined ? DB.g : sm(.1, .3, ph) * (1 - sm(.5, .74, ph)); // the gesture: comes, rests, goes back
  turn(it, 'spine', -br * .008, 0, lean * .011); turn(it, 'chest', -br * .02, 0, lean * .006);
  turn(it, 'neck', br * .026, 0, -lean * .007);
  const up = function (o, y) { if (R && R[o]) R[o].o.position.copy(R[o].p).addScaledVector(R[o].u, y); };
  const sw = 1 + br * SWELL; if (R) { R.chest.o.scale.setScalar(sw); R.neck.o.scale.setScalar(1 / sw); R.armUpperL.o.scale.setScalar(1 / sw); R.armUpperR.o.scale.setScalar(1 / sw); }
  up('chest', br * RISE); up('neck', -br * RISE * .75); const so = it.n === 'make' || it.n === 'about' ? 0 : br * .008; up('armUpperL', so); up('armUpperR', so);
  // L is the arm on the viewer's right, R on the left. [x, y, z] as seen from the front
  const uL = [0, 0, 0], uR = [0, 0, 0], lL = [0, 0, 0], lR = [0, 0, 0];
  let fL = 0, fR = 0; // how far the fingers curl
  switch (it.n) {
    case 'shown': uR[2] += .5 * (1 - shownArm(tt, DB.g)); lR[2] -= .3 * (1 - shownArm(tt, DB.g)); /* she waves with a lower shoulder, clear of the hat flap */ uR[2] += shownArm(tt, DB.g) * 1.5; lR[2] += shownArm(tt, DB.g) * .75 + (1 - shownArm(tt, DB.g)) * Math.sin(tt * 2.4) * .05; uL[0] += w2 * .03; fL = .1 + w * .1; break; // waves, rests the arm, waves again
    case 'talk': lL[0] -= ge * .13; uL[0] += w * .012; turn(it, 'bag', w2 * .03, 0, s * .5 - w * .02); break; // lifts the phone to look at it
    case 'languages': turn(it, 'suitcase', -w * .022, 0, 0); uR[0] += w2 * .05; lR[0] -= ge * .12; fR = ge * .3; break; // rocks the case on its wheels
    case 'education': lL[0] -= ge * .2; uL[0] -= ge * .04; turn(it, 'bag', w2 * .025, 0, s * .3 + w2 * .012); break; // the coffee comes up and goes down again
    case 'make': fR = Math.max(0, Math.sin(tt * 1.6)) * .12 * ge; break; // the pen hand moves
    case 'work': uL[0] += w * .03; lL[0] -= ge * .06; break;
    case 'programs': uL[0] += w * .03; lL[0] -= ge * .06; break;
    case 'dropset': uL[0] += w * .05; lL[0] -= ge * .16; fL = .08 + ge * .3; break; // the free arm swings and the hand closes a little
  }
  turn(it, 'armUpperL', uL[0], uL[1], uL[2]); turn(it, 'armUpperR', uR[0], uR[1], uR[2]);
  turn(it, 'armLowerL', lL[0], lL[1], lL[2]); turn(it, 'armLowerR', lR[0], lR[1], lR[2]);
  if (R) {
    const tap = it.n === 'about' ? ge : 0;
    R.fin.forEach(function (f) { // crossed arms: the fingers tap one after another on the sleeve
      const v = f.s === 'L' ? (tap ? -tap * Math.max(0, Math.sin(tt * 5.2 - f.k * .75)) * .2 : fL) : fR;
      f.o.quaternion.copy(f.q); if (v) f.o.quaternion.multiply(qb.setFromAxisAngle(f.ax, v));
    });
  }
  legs(it, tt);
  if (R) for (let k = 0; k < pin.length; k++) keepHand(it, pin[k]); // hands in a pocket, on the hip or on the suitcase stay exactly there
  it.py = 0; // Sofia 28.12: the dolls never lift off the floor or bob. The feet stay down; only a stepping foot leaves it
}


// how braids (L, R: braid forward, braid sideways, end forward, end sideways) and the flap over a raised arm (F: forward, sideways) must lie so
// they stay on top of the clothes, in 1/100 radian: measured on each doll for head turns -.42 -.21 0 .21 .42 (rows) and nods -.12 0 .12
const HEAD = { languages: [.26, .05] }; // in the thick fur jacket and scarf she turns and nods her head a little less than the others
const HANG = {
  shown: { L: [0,0,0,0,0,0,-1,1,-1,1,-10,12,0,0,0,0,-3,0,1,2,-8,3,-1,8,-4,0,3,0,-14,0,11,1,-22,2,14,2,-16,-4,13,2,-30,-4,24,2,-39,-3,31,2,-24,-16,19,10,-38,-16,31,10,-50,-12,40,7], R: [-50,12,40,-7,-50,21,40,-12,-57,13,45,-8,-25,-1,20,0,-32,-4,26,2,-46,-9,37,5,-7,4,6,-2,-17,-5,13,3,-33,-14,26,9,-1,2,1,-1,-6,-2,5,1,-17,-2,12,1,0,0,0,0,-1,-1,1,0,-3,1,-3,-4], F: [0,0,0,0,0,0,2,11,7,16,14,25,26,20,22,26,18,30,40,16,32,19,26,18,14,14,8,14,-5,11] },
  dropset: { L: [0,0,0,0,0,0,0,0,0,0,-1,1,0,0,0,0,0,0,0,0,0,0,-7,4,0,0,0,-5,0,0,-3,-5,0,0,-16,3,0,0,-7,-12,0,0,-14,-14,-1,0,-25,-2,0,0,-29,7,0,0,-19,-5,-4,1,-39,-9], R: [0,0,0,0,0,0,-21,8,-9,0,-26,8,0,0,0,0,0,0,-5,2,-2,0,-16,0,0,0,0,0,0,0,0,0,0,0,-7,-8,0,0,0,0,0,0,0,0,0,1,-6,-7,0,0,0,0,0,0,0,0,0,4,-5,-7] },
  about: { L: [0,0,0,0,0,0,-6,5,-2,0,-3,4,0,0,0,0,-2,0,0,-6,-8,1,-2,4,-2,1,2,-1,-10,1,8,-3,-20,1,7,2,-10,3,8,-2,-20,4,16,-3,-31,6,22,-3,-17,3,14,-2,-28,3,22,-2,-38,10,31,-6], R: [-22,-9,18,5,-32,-17,26,11,-41,-22,33,13,-17,-5,13,3,-26,-9,21,6,-34,-16,27,9,-8,-2,6,1,-13,-6,11,4,-22,-11,16,5,-2,0,1,-1,-2,-2,3,-1,-10,-5,7,1,0,0,-2,-4,0,0,2,-8,-2,-1,15,-2] },
  education: { L: [0,0,0,0,0,0,0,0,0,0,-1,2,0,0,0,0,0,0,0,0,0,0,-2,6,0,0,0,0,0,0,0,0,0,0,-7,5,0,0,0,0,-1,0,-3,-2,-3,0,-16,-2,0,0,0,0,-4,0,-14,-9,-12,0,-19,-14], R: [0,0,0,0,-2,-4,-17,0,-6,-9,-37,-3,0,0,0,0,-1,-1,-4,0,-4,-5,-11,-1,0,0,0,0,0,0,0,0,-1,-1,-4,-2,0,0,0,0,0,0,0,0,0,0,-3,-2,0,0,0,0,0,0,0,0,0,0,-1,0] },
  talk: { L: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,1,1,0,0,0,0,0,0,0,0,0,-3,2,1,-2,0,0,0,0,-2,1,0,-2,-7,3,-1,-7,0,0,0,0,-6,2,0,-10,-15,3,-1,-14], R: [0,0,-3,1,-8,-3,-6,0,-15,-12,-14,6,0,0,-1,0,-2,-1,-3,-3,-10,-9,-4,2,0,0,0,0,0,0,-1,-1,-4,-4,-3,-8,0,0,0,0,0,0,0,0,-1,-1,-2,-10,0,0,0,0,0,0,0,0,0,0,2,-10] },
  work: { L: [0,0,0,0,0,0,0,0,0,0,-1,1,0,0,0,0,0,0,0,0,0,0,-5,4,0,0,0,0,0,0,-2,1,0,0,-17,7,0,0,-2,0,-2,0,-8,1,-3,1,-27,10,0,0,-6,1,-6,1,-14,-3,-14,3,-20,2], R: [0,0,-6,-1,-7,-1,-10,-1,-17,-2,-14,-5,0,0,-2,0,-2,0,-5,-2,-9,-2,-11,-6,0,0,0,0,0,0,-1,-1,-2,-1,-12,-6,0,0,0,0,0,0,0,0,0,0,-7,-5,0,0,0,0,0,0,0,0,0,0,-5,-3] },
  make: { L: [0,0,0,0,0,3,0,-2,-1,3,-2,3,0,0,0,0,-2,1,2,-1,-7,2,2,7,-1,1,1,-1,-10,3,8,-2,-13,12,8,-5,-6,3,4,-2,-13,8,6,-6,-13,19,-1,-10,-9,4,7,-2,-9,12,-12,-10,-15,16,-20,-4], R: [-5,-1,4,1,-12,-5,-3,3,-12,-14,-31,9,-1,0,1,0,-9,-5,4,3,-15,-10,1,6,0,0,0,0,-4,-3,3,2,-12,-6,7,3,0,0,0,0,-1,-1,1,0,-5,-3,-2,0,0,0,0,0,0,0,0,0,-1,-1,-7,-2] },
  programs: { L: [0,0,0,0,0,0,0,2,-1,-1,-17,18,0,0,0,0,0,0,-2,7,-3,-2,-15,16,0,0,0,0,-2,0,-4,6,-8,2,-7,10,-2,0,2,0,-8,0,0,2,-19,1,1,5,-8,-1,6,1,-18,-1,2,0,-29,0,2,-1], R: [-6,0,-15,19,-16,0,-16,20,-27,0,-33,12,-2,0,-4,5,-7,-1,-8,10,-17,-2,-15,9,0,0,0,0,-1,0,-4,-1,-5,-3,-13,-3,0,0,0,0,0,0,-4,-2,-1,-1,-15,-11,0,0,0,0,0,0,-1,0,0,0,-14,-14] },
  languages: { L: [-2,1,-9,6,-3,2,-13,8,-3,3,-15,11,-1,1,-5,4,-1,1,-6,6,-1,2,-6,10,0,0,-2,1,-1,0,-3,1,-1,1,-7,3,-1,0,-5,-2,-2,-1,-10,-4,-3,-1,-16,-4,-2,-1,-12,-5,-3,-2,-16,-9,-5,-2,-23,-9], R: [-3,0,-13,1,-4,0,-20,2,-5,1,-25,3,-1,0,-5,1,-2,0,-10,2,-3,0,-16,2,0,0,-2,0,-1,0,-4,-1,-1,-1,-7,-3,-1,0,-5,-1,-2,-1,-8,-4,-2,-2,-8,-7,-2,-1,-8,-2,-2,-1,-12,-5,-3,-1,-16,-6] }
};
const h1 = [0, 0, 0, 0], h2 = [0, 0, 0, 0], h3 = [0, 0];
function hang(it, a, n, o) {
  if (!a) { for (let k = 0; k < n; k++) o[k] = 0; return o; }
  const hd = HEAD[it.n] || [.42, .12], y = (Math.max(-hd[0], Math.min(hd[0], it.yaw - it.by)) + .42) / .21, p = (Math.max(-hd[1], Math.min(hd[1], it.pit)) + .12) / .12, i = Math.min(3, Math.floor(y)), j = Math.min(1, Math.floor(p)), u = y - i, v = p - j;
  for (let k = 0; k < n; k++) { const q = function (r, c) { return a[(r * 3 + c) * n + k]; }; o[k] = ((q(i, j) * (1 - v) + q(i, j + 1) * v) * (1 - u) + (q(i + 1, j) * (1 - v) + q(i + 1, j + 1) * v) * u) / 100; }
  return o;
}
const PIN = { talk: 'R', programs: 'R', work: 'R', dropset: 'R', languages: 'L' }, RISE = .03, SWELL = .022, GAP = 9;
function shownArm(tt, g) { if (g !== undefined) return g; const p = (tt * .1) % 1, f = function (a, b) { const x = Math.max(0, Math.min(1, (p - a) / (b - a))); return x * x * (3 - 2 * x); }; return f(.52, .64) * (1 - f(.8, .92)); }
function air0(it, g) {
  const B = {}, R = {}; g.scene.traverse(function (o) { if (o.isBone) B[o.name] = o; });
  const wp = function (o) { return o.getWorldPosition(new THREE.Vector3()); }, wq = function (o) { return o.getWorldQuaternion(new THREE.Quaternion()); };
  ['chest', 'neck', 'armUpperL', 'armUpperR'].forEach(function (n) { const o = B[n]; R[n] = { o: o, p: o.position.clone(), u: new THREE.Vector3(0, 1, 0).applyQuaternion(wq(o.parent).invert()) }; });
  R.hold = {}; ['L', 'R'].forEach(function (s) {
    const h = B['hand' + s], to = it.n === 'languages' && s === 'L' && B.suitcase ? B.suitcase : B.hips;
    R.hold[s] = { u: B['armUpper' + s], l: B['armLower' + s], h: h, to: to, p: to.worldToLocal(wp(h)), q: wq(to).invert().multiply(wq(h)), lp: B['armLower' + s].position.clone(), hp: h.position.clone() };
  });
  R.fin = []; ['L', 'R'].forEach(function (s) { ['index', 'middle', 'ring', 'pinky'].forEach(function (n, k) {
    const a = B['fin' + s + '_' + n + '1'], b = B['fin' + s + '_' + n + '2'], h = B['hand' + s]; if (!a || !b) return;
    // a finger bends round the line across the knuckles
    const i1 = wp(B['fin' + s + '_index1']), p1 = wp(B['fin' + s + '_pinky1']), d = wp(b).sub(wp(a)), ax = p1.sub(i1).normalize(), q = wq(a), t = wp(B['fin' + s + '_thumb2'] || a).sub(wp(h));
    const bent = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0).applyQuaternion(wq(b))); if (bent.lengthSq() > 1e-8 ? bent.dot(ax) < 0 : new THREE.Vector3().crossVectors(ax, d).dot(t) < 0) ax.negate();
    R.fin.push({ o: a, s: s, k: k, q: a.quaternion.clone(), ax: ax.applyQuaternion(q.clone().invert()).normalize() });
  }); });
  it.ar = R;
}
// keeps a hand where it rests while the shoulder above it moves: elbow and wrist share the difference
function keepHand(it, s) {
  const g = it.ar.hold[s], V = function (o) { return o.getWorldPosition(new THREE.Vector3()); }, Q = function (o) { return o.getWorldQuaternion(new THREE.Quaternion()); };
  g.l.position.copy(g.lp); g.h.position.copy(g.hp); g.to.updateWorldMatrix(true, false); g.h.updateWorldMatrix(true, false);
  const T = g.to.localToWorld(g.p.clone()), S = V(g.u), E = V(g.l), W = V(g.h), a = S.distanceTo(E), b = E.distanceTo(W), E2 = E.clone().add(T.clone().sub(W).multiplyScalar(a / (a + b)));
  const qu = new THREE.Quaternion().setFromUnitVectors(E.clone().sub(S).normalize(), E2.clone().sub(S).normalize()).multiply(Q(g.u)), ql = new THREE.Quaternion().setFromUnitVectors(W.clone().sub(E).normalize(), T.clone().sub(E2).normalize()).multiply(Q(g.l)), qh = Q(g.to).multiply(g.q);
  g.u.quaternion.copy(Q(g.u.parent).invert().multiply(qu)); g.l.quaternion.copy(qu.clone().invert().multiply(ql)); g.h.quaternion.copy(ql.clone().invert().multiply(qh));
  g.l.position.multiplyScalar(E2.distanceTo(S) / a); g.h.position.multiplyScalar(T.distanceTo(E2) / b);
}

/* Sofia 28.12: she turns by stepping. Her shoes stay where they stand on the floor; when she wants to face another way her head
   goes first, one foot lifts, turns and lands, the other follows, and the body comes round with the feet. Nothing slides or rocks. */
const LONG = { talk: .09, about: .05 }; // long coats: a lower step, a touch forward, so the calf never meets the hem
const KNEE = 2.2; // how far a knee comes forward, times the height of the step
const UPV = new THREE.Vector3(0, 1, 0), ry = function (a) { return new THREE.Quaternion().setFromAxisAngle(UPV, a); };
const ez = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10); };
function legs0(it, g) {
  const B = {}; g.scene.traverse(function (o) { if (o.isBone) B[o.name] = o; });
  const wp = function (o) { return o.getWorldPosition(new THREE.Vector3()); }, wq = function (o) { return o.getWorldQuaternion(new THREE.Quaternion()); };
  const leg = function (s) {
    const u = B['legUpper' + s], l = B['legLower' + s], f = B['foot' + s], H = wp(u), K = wp(l), A = wp(f), ax = A.clone().sub(H).normalize(), kh = K.clone().sub(H);
    return { u: u, l: l, f: f, H: H, A: A, qu: wq(u), ql: wq(l), qf: wq(f), du: K.clone().sub(H).normalize(), dl: A.clone().sub(K).normalize(), l1: H.distanceTo(K), l2: K.distanceTo(A), pp: kh.sub(ax.multiplyScalar(kh.dot(ax))), lp: l.position.clone(), fp: f.position.clone(), yaw: 0 };
  };
  it.lg = { L: leg('L'), R: leg('R'), hips: B.hips, hp: B.hips.position.clone(), hq: wq(B.hips), hpi: wq(B.hips.parent).invert() };
  it.by = 0; it.bv = 0; it.stp = null; it.wait = 0; it.prev = 'R'; it.rest = .12 + (it.i * 37 % 10) * .028; // each doll reacts a moment apart
}
// where her feet go. aim = the way she should face, fast = how quickly she is being spun
function walk(it, dt, aim, av, spinning) {
  const G = it.lg, s = it.stp;
  if (s) {
    s.t += dt / s.d; const F = G[s.s];
    if (s.t < .55) { const o = G[s.s === 'L' ? 'R' : 'L'].yaw; s.b += (Math.max(o - .75, Math.min(o + .75, aim + av * s.d * .6)) - s.b) * Math.min(1, dt * 10); } // she can still change her mind while the foot is up
    F.yaw = s.a + (s.b - s.a) * ez((s.t - .12) / .76);
    if (s.t >= 1) { F.yaw = s.b; it.prev = s.s; it.stp = null; it.wait = spinning ? 0 : .05; }
  }
  if (!it.stp) {
    const eL = aim - G.L.yaw, eR = aim - G.R.yaw, m = Math.max(Math.abs(eL), Math.abs(eR)), th = spinning ? .2 : .085;
    if (m < th) { it.wait = Math.max(it.wait, 0); it.hold = 0; }
    else {
      it.hold = (it.hold || 0) + dt; it.wait -= dt;
      const first = Math.abs(eL - eR) < .03;
      if (it.wait <= 0 && (spinning || !first || it.hold > it.rest)) {
        const side = first ? ((eL + eR) > 0 ? 'L' : 'R') : Math.abs(eL) > Math.abs(eR) ? 'L' : 'R'; // the foot on the side she turns to opens first
        it.stp = { s: side, t: 0, d: spinning ? Math.max(.2, .46 - Math.abs(av) * .07) : .62, a: G[side].yaw, b: G[side].yaw + (side === 'L' ? eL : eR), h: it.n === 'talk' ? .022 : LONG[it.n] ? .032 : spinning ? .07 : .06 }; it.hold = 0;
      }
    }
  }
  // spun faster than she can step: the standing foot is carried round rather than twisting her leg
  ['L', 'R'].forEach(function (n) { const F = G[n], e = it.by + it.spin - F.yaw; if (Math.abs(e) > .7) { const c = e - Math.sign(e) * .7; F.yaw += c; if (it.stp && it.stp.s === n) { it.stp.a += c; it.stp.b += c; } } });
  // the body comes round with the feet
  const mid = spinning ? aim - it.spin : (G.L.yaw + G.R.yaw) / 2 - it.spin;
  it.bv += ((mid - it.by) * 42 - it.bv * 13) * dt; it.by += it.bv * dt;
}
// puts the shoes on their spots on the floor. Sofia 28.12: calm knees. Her legs are nearly straight, so solving the bend from the
// distance made the knees jump at every tiny change. Now a knee has its own path: straight forward a little while its foot is up, then
// back. The standing knee does not bend at all. The small rest of the distance is taken up along the leg (a few percent, not visible)
function legs(it, tt) {
  const G = it.lg; if (!G) return;
  const by = it.by + it.spin, s = it.stp, up = s ? Math.pow(Math.sin(Math.PI * Math.max(0, Math.min(1, s.t))), 1.5) : 0, qb0 = ry(by);
  const bend = s ? Math.pow(Math.sin(Math.PI * Math.max(0, Math.min(1, s.t))), 2) : 0;
  const sh = new THREE.Vector3(s && it.n !== 'languages' ? (s.s === 'L' ? -1 : 1) * .01 * bend : 0, 0, 0); // weight over the standing leg
  G.hips.position.copy(G.hp).add(sh.clone().applyQuaternion(G.hpi));
  const hw = qb0.clone().multiply(G.hq);
  ['L', 'R'].forEach(function (n) {
    const g = G[n], on = s && s.s === n, mv = on ? up : 0, bd = on ? bend : 0, qf = ry(g.yaw);
    const A = g.A.clone(); if (LONG[it.n]) A.z += mv * LONG[it.n]; A.applyQuaternion(qf); A.y += mv * (s ? s.h : 0);
    const H = g.H.clone().add(sh).applyQuaternion(qb0), ax = A.clone().sub(H), qm = ry(by * .5 + g.yaw * .5);
    const K = H.clone().add(ax.multiplyScalar(g.l1 / (g.l1 + g.l2))).add(g.pp.clone().add(new THREE.Vector3(0, 0, bd * (s ? s.h : 0) * KNEE)).applyQuaternion(qm));
    const qt = function (yaw, q0, d0, to) { const y = ry(yaw); return new THREE.Quaternion().setFromUnitVectors(d0.clone().applyQuaternion(y), to).multiply(y).multiply(q0); };
    const U = K.clone().sub(H), W = A.clone().sub(K), a = U.length(), b = W.length();
    const QU = qt(by * .6 + g.yaw * .4, g.qu, g.du, U.divideScalar(a)), QL = qt(by * .3 + g.yaw * .7, g.ql, g.dl, W.divideScalar(b));
    const QF = qf.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), mv * .16)).multiply(g.qf);
    g.u.quaternion.copy(hw.clone().invert().multiply(QU)); g.l.quaternion.copy(QU.clone().invert().multiply(QL)); g.f.quaternion.copy(QL.clone().invert().multiply(QF));
    g.l.position.copy(g.lp).multiplyScalar(a / g.l1); g.f.position.copy(g.fp).multiplyScalar(b / g.l2);
  });
}

/* the nine files are fetched together in the background soon after the site opens, so they are already here when information opens */
const PRE = {};
// phones and tablets take lighter copies of the dolls (info/lu3d2/m/) and draw only the ones on the screen; small laptops do not
const PHONE = matchMedia('(pointer:coarse)').matches || Math.min(screen.width, screen.height) <= 600;
function grab(n) { return PRE[n] || (PRE[n] = fetch('info/lu3d2/' + (PHONE ? 'm/' : '') + n + '.glb').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })); }
function prefetch() { figs.forEach(function (f) { const m = /lu\/([a-z]+)\.webp/.exec(f.querySelector('img').getAttribute('src')); if (m && !(window.__luOnly && window.__luOnly.indexOf(m[1]) < 0)) grab(m[1]).catch(function () { delete PRE[m[1]]; }); }); }

/* Sofia 28.12: no swapping one by one. The line-up waits behind a short loader and all nine appear together */
let revealed = false, ld = null, ldT = 0;
function hold() {
  root.classList.add('w3');
  ld = document.createElement('div'); ld.className = 'lu-ld'; ld.innerHTML = '<span>Loading</span><i><u></u></i>';
  root.appendChild(ld);
}
// on a phone the row appears as soon as every doll on the screen is ready; the others are finished before they slide in
function need() { return PHONE ? items.filter(function (x) { return x.f.getBoundingClientRect().left < innerWidth; }) : items; }
function full() { return items.length > 0 && need().every(function (x) { return x.shown || x.fail; }) && (!PHONE || items.every(function (x) { return x.img.complete; })); }
function prog() { if (ld) { const n = need(); ld.querySelector('u').style.width = Math.round(100 * n.filter(function (x) { return x.shown; }).length / Math.max(1, n.length)) + '%'; } }
function reveal() {
  if (revealed) return; revealed = true;
  items.forEach(function (x) { if (x.shown) x.f.classList.add('d3'); });
  root.classList.remove('w3');
  if (ld) { const d = ld; ld = null; d.classList.add('off'); setTimeout(function () { d.remove(); }, 500); }
}

/* Sofia 28.12: Information did not open on her iPhone. The nine dolls' pictures took about 800 MB there.
   On phones and tablets every picture is made smaller as it arrives (the dolls are small on those screens). */
const SMALL = matchMedia('(pointer:coarse)').matches || Math.min(screen.width, screen.height) <= 820;
function slim(g) {
  if (!SMALL) return;
  const seen = new Set();
  g.scene.traverse(function (o) {
    if (!o.isMesh) return;
    (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) {
      const cap = m.name === 'head' ? 1024 : 512;
      ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'alphaMap'].forEach(function (k) {
        const t = m[k]; if (!t || !t.image || seen.has(t)) return; seen.add(t);
        const im = t.image, w = im.width, h = im.height, f = Math.min(1, cap / Math.max(w, h));
        if (!w || f >= 1) return;
        const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * f)); c.height = Math.max(1, Math.round(h * f));
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        if (im.close) im.close();
        t.image = c; t.needsUpdate = true;
      });
    });
  });
}

// the hidden renderer, lights and camera, shared by the line-up and the single doll on the contact page
let booted = 0, loader = null, hand = false;
function boot() {
  if (booted) return booted > 0; booted = -1;
  // phones: Safari waits for the graphics chip each time a drawing is copied to its place on the page. Where it can, the finished drawing is handed over instead of copied
  if (PHONE && !window.__luCopy) try { if (window.OffscreenCanvas && OffscreenCanvas.prototype.transferToImageBitmap && document.createElement('canvas').getContext('bitmaprenderer')) { gl = new THREE.WebGLRenderer({ canvas: new OffscreenCanvas(8, 8), antialias: true, alpha: true }); hand = true; } } catch (e) { gl = null; hand = false; }
  if (!gl) try { gl = new THREE.WebGLRenderer({ canvas: document.createElement('canvas'), antialias: true, alpha: true }); } catch (e) { return false; }
  gl.setClearColor(0, 0);
  scene = new THREE.Scene();
  try { scene.environment = studio(); scene.environmentIntensity = 1; } catch (e) { scene.add(new THREE.HemisphereLight(0xffffff, 0x777777, 2.4)); }
  const key = new THREE.DirectionalLight(0xffffff, 1.15); key.position.set(-2.5, 5, 8); scene.add(key);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9a9a9a, 1.35));
  cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 60); cam.position.z = 20;
  loader = new GLTFLoader(); loader.setMeshoptDecoder(MO);
  addEventListener('resize', function () { size(); solos.forEach(sizeSolo); });
  booted = 1; requestAnimationFrame(tick);
  return true;
}
// where the cursor is, known from the first move on, also before any doll is ready
addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; mx = e.clientX; my = e.clientY; }, { passive: true });

function start() {
  if (started) return; started = true;
  if (!boot()) { reveal(); return; }
  let chain = Promise.resolve();
  figs.forEach(function (f, i) {
    const img = f.querySelector('img'), m = /lu\/([a-z]+)\.webp/.exec(img.getAttribute('src'));
    if (!m) return;
    if (window.__luOnly && window.__luOnly.indexOf(m[1]) < 0) return;
    const it = { f: f, img: img, i: i, n: m[1], k: FIT[m[1]] || 1, yaw: 0, pit: 0, ready: false, dirty: true, spin: 0, spv: 0, drag: null };
    items.push(it);
    // Sofia 28.12: drag a doll sideways to spin her; she keeps turning a little, then comes back to face you
    f.addEventListener('pointerdown', function (e) {
      // on a phone the row slides sideways, so there only the picked doll spins
      if (!it.ready || (e.pointerType === 'touch' && row && row.scrollWidth > row.clientWidth + 4 && !f.classList.contains('on'))) return;
      it.drag = { x: e.clientX, m: 0, id: e.pointerId, t: performance.now() }; it.spv = 0;
    });
    f.addEventListener('pointermove', function (e) {
      const d = it.drag; if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x; d.x = e.clientX; d.m += Math.abs(dx);
      if (d.m > 6) { if (!d.on) { d.on = true; try { f.setPointerCapture(e.pointerId); } catch (er) { } f.classList.add('spin'); } const w = Math.max(60, it.img.offsetWidth); const nw = performance.now(), a = dx / w * 2.6; it.spin += a; it.spv = Math.max(-9, Math.min(9, a / Math.max(.008, (nw - d.t) / 1000))); d.t = nw; it.dirty = true; }
    });
    const end = function (e) { const d = it.drag; if (!d) return; it.drag = null; if (performance.now() - d.t > 120) it.spv = 0; f.classList.remove('spin'); if (d.on) it.noClick = performance.now(); };
    f.addEventListener('pointerup', end); f.addEventListener('pointercancel', end);
    f.addEventListener('click', function (e) { if (it.noClick && performance.now() - it.noClick < 350) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
    // one after another, so the page stays smooth while they arrive
    chain = chain.then(function () {
      return grab(it.n).then(function (b) { return loader.parseAsync(b, 'info/lu3d2/'); }).then(function (g) {
        slim(g); build(it, g);
        const cv = document.createElement('canvas'); cv.className = 'lu-c'; f.insertBefore(cv, img.nextSibling);
        it.cv = cv; it.cx = cv.getContext(hand ? 'bitmaprenderer' : '2d'); it.ready = true;
        size();
      }).catch(function () { it.fail = true; if (!revealed && full()) reveal(); });
    });
  });
}

/* Sofia 28.12: the Let's talk doll also stands on the contact page, alive like in the line-up. Put <div class="ct-doll3d" data-doll="talk">
   there, as big as the still picture (soles on its bottom edge, top of the cap on its top edge, doll in the middle). It gets its own canvas
   and the class "on" once she is really drawn, standing exactly as in the still picture; only then may the picture go. Nothing is drawn
   while the page is hidden, and the line-up knows nothing about it. */
function solo(box) {
  const it = { solo: true, box: box, img: box, f: box, i: 0, n: box.getAttribute('data-doll'), yaw: 0, pit: 0, ready: false, dirty: true, spin: 0, spv: 0, drag: null, o: 0 };
  it.k = FIT[it.n] || 1; solos.push(it);
  const seen = function () { return box.getClientRects().length && box.offsetHeight; };
  // ready beforehand on a computer, once the line-up is done; on a phone only when the page is opened, to save its memory
  const look = function () { if (!it.go && (seen() || (!SMALL && items.length && items.every(function (x) { return x.ready || x.fail; })))) { it.go = true; clearInterval(iv); load(); } };
  const load = function () {
    if (!boot()) return;
    grab(it.n).then(function (b) { return loader.parseAsync(b, 'info/lu3d2/'); }).then(function (g) {
      slim(g); build(it, g);
      const cv = document.createElement('canvas'); cv.className = 'ct-c'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;pointer-events:none;max-width:none';
      box.appendChild(cv); it.cv = cv; it.cx = cv.getContext(hand ? 'bitmaprenderer' : '2d'); it.ready = true;
    }).catch(function () { delete PRE[it.n]; }); // the still picture simply stays
  };
  const iv = setInterval(look, 400); addEventListener('hashchange', function () { setTimeout(look, 0); }); look();
}
function sizeSolo(it) {
  const h = it.box.offsetHeight, w = it.box.offsetWidth; if (!it.ready || !h) return;
  const dpr = Math.min(devicePixelRatio || 1, 2), ch = Math.round(h * PAD * dpr), cw = Math.round(ch * ASPECT), st = it.cv.style;
  if (it.cv.width !== cw || it.cv.height !== ch) { it.cv.width = cw; it.cv.height = ch; }
  st.height = h * PAD + 'px'; st.width = h * PAD * ASPECT + 'px'; st.top = -h * (PAD - 1) * UP + 'px'; st.left = w / 2 - h * PAD * ASPECT / 2 + 'px';
  it.h = h; it.w = w; it.dirty = true;
}
function soloTick(it, t) {
  if (!it.ready || !it.box.getClientRects().length) return;
  const h = it.box.offsetHeight; if (!h) return;
  if (h !== it.h || it.box.offsetWidth !== it.w) sizeSolo(it);
  if (!it.shown) { // wait for the eye pictures, so nothing changes in her face after the still has gone
    it.w0 = it.w0 || t; if (it.eu && t - it.w0 < 4000 && !(eyeT && eyeT.m.image && eyeT.i.image)) return;
    it.o = t;
  }
  const dt = Math.min(.05, (t - (it.t0 || 0)) / 1000 || .016); it.t0 = t;
  move(it, t, dt, 0, t - it.o < 500); // half a second at rest while the still picture fades
}

function size() {
  let mh = 0; items.forEach(function (it) { mh = Math.max(mh, it.img.offsetHeight); });
  if (!mh) return;
  const dpr = Math.min(devicePixelRatio || 1, 2), ch = Math.round(mh * PAD * dpr), cw = Math.round(ch * ASPECT);
  CH = ch; CW = cw;
  items.forEach(function (it) {
    if (!it.ready) return;
    if (it.cv.width !== cw || it.cv.height !== ch) { it.cv.width = cw; it.cv.height = ch; }
    const h = it.img.offsetHeight, w = it.img.offsetWidth, st = it.cv.style;
    st.height = h * PAD + 'px'; st.width = h * PAD * ASPECT + 'px';
    st.top = it.img.offsetTop - h * (PAD - 1) * UP + 'px'; st.left = it.img.offsetLeft + w / 2 - h * PAD * ASPECT / 2 + 'px';
    it.dirty = true;
  });
}

/* 29.12 phones: the soft shadow used to be blurred again by the browser for every single drawing of every doll, the heaviest thing on the page.
   Now it is a small soft picture of its own behind her (same offset, softness and darkness), made again only when her outline really changes */
const SHM = 64, SHQ = .5;
function shadow(it, t) {
  const w = parseFloat(it.cv.style.width), h = parseFloat(it.cv.style.height), key = it.by + it.spin + it.yaw * .6;
  if (it.sh && it.shw === w && (Math.abs(key - it.shk) < .035 || t - it.sht < 110)) return;
  if (!it.sh) { const c = it.sh = document.createElement('canvas'); c.className = 'lu-s'; it.f.insertBefore(c, it.cv); it.cv.classList.add('ns'); }
  const R = it.i === figs.length - 1 ? 0 : SHM; // the last doll's shadow may not make the row longer
  const c = it.sh, W = Math.round((w + SHM + R) * SHQ), H = Math.round((h + SHM * 2) * SHQ), st = c.style;
  if (it.shw !== w || c.width !== W) { c.width = W; c.height = H; }
  st.width = w + SHM + R + 'px'; st.height = h + SHM * 2 + 'px'; st.left = parseFloat(it.cv.style.left) - SHM + 'px'; st.top = parseFloat(it.cv.style.top) - SHM + 'px';
  const x = c.getContext('2d'), far = W * 2; x.clearRect(0, 0, W, H);
  x.shadowColor = 'rgba(0,0,0,.18)'; x.shadowBlur = 28 * SHQ; x.shadowOffsetX = far; x.shadowOffsetY = 18 * SHQ;
  x.drawImage(gl.domElement, SHM * SHQ - far, SHM * SHQ, w * SHQ, h * SHQ);
  it.shw = w; it.shk = key; it.sht = t;
}

function frame(it) {
  // world units per picture height, then the window the canvas shows: soles on the picture's bottom edge
  const u = HT / it.k, vh = PAD * u, b = SOLE - (PAD - 1) * (1 - UP) * u;
  cam.left = -vh * ASPECT / 2; cam.right = vh * ASPECT / 2; cam.bottom = b; cam.top = b + vh; cam.updateProjectionMatrix();
}

let slide = 0, slX = 0; if (row) row.addEventListener('scroll', function () { const x = row.scrollLeft, d = x - slX; slX = x; slide = Math.max(-1, Math.min(1, slide + d / 60)); }, { passive: true });
let lastH = 0, fr = 0; const mh = new THREE.Matrix4();
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
function tick(t) {
  slide *= Math.pow(.12, Math.min(.05, (t - t0) / 1000 || .016)); if (Math.abs(slide) < .003) slide = 0;
  requestAnimationFrame(tick); fr++;
  solos.forEach(function (it) { soloTick(it, t); });
  if (!root || !root.getClientRects().length || !items.length) return;
  if (!revealed && !ldT) ldT = setTimeout(reveal, SMALL ? 20000 : 45000); // never wait longer than this once the page is open
  if (PHONE && !revealed && full()) reveal();
  const h0 = items[0].img.offsetHeight; if (!h0) return;
  if (h0 !== lastH) { lastH = h0; size(); }
  const dt = Math.min(.05, (t - t0) / 1000 || .016); t0 = t;
  // phones: only the dolls you can see are moved and drawn (a hair beyond the edges, so they are alive as they slide in)
  for (let i = 0; i < items.length; i++) {
    const it = items[i]; if (!it.ready) continue;
    if (PHONE && it.shown) { const r = it.f.getBoundingClientRect(); if (r.right < -innerWidth * .08 || r.left > innerWidth * 1.08) { it.dirty = true; continue; } }
    move(it, t, dt, i, false);
  }
}
// one doll, one moment: where she looks, her steps, her breathing, and the drawing
function move(it, t, dt, i, rest) {
    const W = innerWidth, H = innerHeight;
    let ty, tp, ex = 0, ey = 0;
    if (rest) ty = tp = 0;
    else if (mx === null) {
      // Sofia 28.12, phone: no cursor there. The eyes and head go the way the row is sliding, and now and then each doll glances somewhere by herself
      const gl = it.gl || (it.gl = { n: t + 1500 + Math.random() * 5000, u: 0, x: 0, y: 0 });
      if (t > gl.n) { gl.x = (Math.random() * 2 - 1) * .34; gl.y = Math.random() * .2 - .07; gl.u = t + 700 + Math.random() * 1500; gl.n = gl.u + 1800 + Math.random() * 5200; }
      const on = t < gl.u ? 1 : 0;
      // Sofia 28.12: standing dolls jiggled like car dolls. The body no longer sways by itself: it only turns a little with the sliding, a glance moves the head a touch
      ty = slide * .32 + on * gl.x * .22; tp = 0;
      ex = Math.max(-.42, Math.min(.42, slide * .42 + on * gl.x)); ey = on * gl.y;
    }
    else {
      const r = it.img.getBoundingClientRect(), hx = r.left + r.width / 2, hy = r.top + r.height * .17;
      ty = Math.max(-1, Math.min(1, (mx - hx) / (W * .38))) * YAW;
      tp = Math.max(-1, Math.min(1, (my - hy) / (H * .6))) * PITCH;
      ex = Math.max(-.42, Math.min(.42, (mx - hx) / (W * .38) * .55)); ey = Math.max(-.16, Math.min(.22, -(my - hy) / (H * .6) * .3));
    }
    const dy = ty - it.yaw, dp = tp - it.pit, y0 = it.yaw;
    // Sofia 28.12: turns must be gentle, never a zap. The turn is a soft spring: it starts slowly, flows, and settles slowly
    it.yv = it.yv || 0;
    if (Math.abs(dy) > .0006 || Math.abs(it.yv) > .002 || Math.abs(dp) > .0006) { it.yv += (dy * 7.8 - it.yv * 5.6) * dt; it.yaw += it.yv * dt; it.pit += dp * (1 - Math.exp(-dt * 2.6)); if (!PHONE || Math.abs(it.yaw - (it.dY || 0)) + Math.abs(it.pit - (it.dP || 0)) > .004) it.dirty = true; } // phones: a turn too small to see waits for the next idle drawing, 1/30 s later at most
    // the eyes run ahead of the head, like the landing doll's
    if (it.eu) { const ke = Math.min(1, dt * 12), gx0 = it.gx, gy0 = it.gy; it.gx += (ex - it.gx) * ke; it.gy += (ey - it.gy) * ke; if (PHONE ? Math.abs(it.gx - (it.dX || 0)) + Math.abs(it.gy - (it.dZ || 0)) > .012 : Math.abs(it.gx - gx0) + Math.abs(it.gy - gy0) > .0004) it.dirty = true; }
    const s0 = it.spin;
    if (!it.drag || !it.drag.on) {
      if (Math.abs(it.spv) > .05) { it.spv = Math.max(-3.4, Math.min(3.4, it.spv)); it.spin += it.spv * dt; it.spv *= Math.pow(.06, dt); it.bk = Math.abs(it.spv); }
      else { const tg = Math.round(it.spin / (2 * Math.PI)) * 2 * Math.PI; const df = tg - it.spin, w = Math.min(1.9, Math.abs(df) * 2.6); it.bk = Math.min(w, (it.bk || 0) + dt * 3); it.spin += Math.sign(df) * Math.min(Math.abs(df), it.bk * dt); if (Math.abs(tg - it.spin) < 1e-3) { it.spin = tg; it.bk = 0; if (tg) { it.spin = 0; if (it.lg) { it.lg.L.yaw -= tg; it.lg.R.yaw -= tg; if (it.stp) { it.stp.a -= tg; it.stp.b -= tg; } } } } }
    }
    if (it.spin !== s0) it.dirty = true;
    if (it.lg) { const sp = !!(it.drag && it.drag.on) || Math.abs(it.spin - s0) > 1e-5 || Math.abs(it.spin) > .02, av = Math.abs(it.spin - s0) < 1 ? (it.spin - s0) / dt : 0; it.av = (it.av || 0) + (av - (it.av || 0)) * Math.min(1, dt * 9); walk(it, dt, ty * .55 + it.spin, sp ? it.av : 0, sp); if (it.stp || Math.abs(it.bv) > .002) it.dirty = true; }
    else it.by = it.yaw * .55;
    const vel = (it.yaw - y0 + Math.max(-.12, Math.min(.12, it.spin - s0))) / dt;
    // when nothing turns, the small idle motion is drawn at half rate
    if (!calm && (it.dirty || Math.abs(it.sv) > .01 || it.stp || (fr + i) % 2 === 0)) { life(it, t, dt * (it.dirty ? 1 : 2), vel); it.dirty = true; }
    if (!it.dirty) return;
    it.dirty = false; it.dY = it.yaw; it.dP = it.pit; it.dX = it.gx; it.dZ = it.gy;
    it.p.position.y = it.py || 0;
    // the body turns part of the way, the head the rest and looks up or down
    it.p.rotation.y = it.by + it.spin; // the body follows her feet, the head leads
    if (it.head && it.q0) {
      const hl = HEAD[it.n]; qa.setFromEuler(eu.set(hl ? Math.max(-hl[1], Math.min(hl[1], it.pit)) : it.pit, Math.max(-(hl ? hl[0] : .42), Math.min(hl ? hl[0] : .42, it.yaw - it.by)), 0, 'YXZ'));
      it.head.quaternion.copy(it.pqi).multiply(qa).multiply(it.pq).multiply(it.q0);
    }
    if (it.eu) {
      const ang = it.by + Math.max(-.42, Math.min(.42, it.yaw - it.by)) + it.spin, fr0 = Math.min(1, Math.max(0, Math.cos(ang)) * 2.5);
      it.eu.luGz.value.set(Math.max(-.4, Math.min(.4, (it.gx - Math.sin(ang) * .85) * fr0)), Math.max(-.14, Math.min(.2, it.gy + Math.sin(it.pit) * .6)), 1).normalize();
      it.eu.luHr.value.setFromMatrix4(mh.makeRotationFromEuler(eu.set(it.pit, ang, 0, 'YXZ')));
    }
    frame(it);
    const cw = it.cv.width, ch = it.cv.height; if (cw !== GW || ch !== GH) { GW = cw; GH = ch; gl.setSize(cw, ch, false); }
    // phones: only this doll's bones are worked out, not all nine for every drawing (same picture, less heat)
    if (PHONE) { scene.matrixWorldAutoUpdate = false; if (!scene.userData.set) { scene.userData.set = 1; scene.updateMatrixWorld(true); } it.p.updateMatrixWorld(true); }
    it.p.visible = true; gl.render(scene, cam); it.p.visible = false;
    if (PHONE && !it.solo) shadow(it, t);
    if (hand) it.cx.transferFromImageBitmap(gl.domElement.transferToImageBitmap());
    else { it.cx.clearRect(0, 0, cw, ch); it.cx.drawImage(gl.domElement, 0, 0); }
    if (!it.shown) { it.shown = true; if (it.solo) it.box.classList.add('on'); else if (revealed) it.f.classList.add('d3'); else { prog(); if (full()) reveal(); } }
}

if (figs.length) {
  hold();
  /* 29.12: phones were slow and laggy on the first page: there the nine dolls are fetched and built only when information opens */
  if (!SMALL) setTimeout(prefetch, 1500);
  // build them quietly while the first page is showing, so information opens ready
  if (!SMALL) setTimeout(function () { Promise.all(Object.keys(PRE).map(function (k) { return PRE[k]; })).then(function () { (window.requestIdleCallback || setTimeout)(start); }, function () { }); }, 1800);
  const go = function () { if (root.getClientRects().length && root.getBoundingClientRect().height) start(); };
  go();
  if (!started) { const iv = setInterval(function () { go(); if (started) clearInterval(iv); }, 400); }
}
[].slice.call(document.querySelectorAll('.ct-doll3d[data-doll]')).forEach(solo);
