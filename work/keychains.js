/* The projects page: engraved silver keychains on steel chains. */
import * as PP from './projects.js';
import * as THREE from './three.module.min.js';
import { BOOKS, BOOK_ORDER } from './book.js';

/* ---- THE PROJECTS: swap, rename or reorder here ----
   art   = the engraved tag (a name in tags.json, with its .png beside it)
   plate = a second small tag on the same ring, or nothing
   hook  = true hangs it from a carabiner
   say   = what stands under the title once it is open, link = where it leads */
const PROJECTS = [
  { art: 'dropset', name: 'Dropset', plate: ['p-dropset', 'p-creative'], size: 1.24, color: '#c8161d', say: 'Open the case study', link: '' },
  { art: 'museum', name: 'Burna Museum', hook: true, plate: 'p-ar', size: 1.3, color: '#9a6420' },
  { art: 'toni', name: 'Toni Novielli', tip: 'Toni Novielli web', plate: 'p-web', size: 1.16, color: '#101012', say: 'Open the website', link: 'https://strokinasofia.github.io/toni-novielli-v2/' },
  { art: 'typeg', name: 'Type G', hook: true, plate: 'p-press', size: 1.24, color: '#5c0f22' },
  { art: 'burnamag', name: 'Burna Magazine', plate: 'p-editorial', size: 1.2, color: '#e0301a' },
  { art: 'dormant', name: 'Dormant', plate: 'p-magazine', size: 1.05, color: '#c98aa8' },   /* 16:56 Sofia: Dormant is a charm too */
  { art: 'sn', name: 'Everything else', hook: true, plate: 'p-motto', size: 1.36, color: '#3d55a5' }
];
const PAGES = { reel: ['Showreel', '#101012'], about: ['About me', '#5c0f22'], contact: ['Let’s talk', '#d4577a'] };

const $ = s => document.querySelector(s), root = document.documentElement, stage = $('#stage'), tip = $('#tip');
const test = location.search === '?t', still = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const VIEW = 10, FOV = 20, STEP = 1 / 180;          /* the screen is always 10 units high */

const renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.NeutralToneMapping;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 1, 80);
camera.position.z = VIEW / 2 / Math.tan(FOV / 2 * Math.PI / 180);

/* ---- light: a bright studio, so the silver stays silver, with dark gaps that draw its edges ---- */
function studio() {
  const s = new THREE.Scene(); s.background = new THREE.Color().setScalar(.1);
  const box = (x, y, z, w, h, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(p), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  const g = new THREE.PlaneGeometry(17, 13, 48, 40), P = g.attributes.position, c = [];
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), u = y * .8 - x * .6, S = THREE.MathUtils.smoothstep, v = .42 + .75 * S(u, -5, 3) + .55 * S(u, .3, 1.6) * (1 - S(u, 2, 3.2)) - .34 * S(u, -2.6, -1.8) * (1 - S(u, -1.2, -.2)); c.push(v, v, v); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  const wall = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: 2 })); wall.position.set(0, .4, 9.5); s.add(wall);
  box(0, 9, 2, 10, 4, 5); box(-8, 2, 2, 1.4, 8, 7); box(8, 1, 1.4, 1.2, 8, 6); box(-7, 1, -5, 3, 7, 3); box(7, 2, -5, 3, 7, 3); box(0, -8, 3, 8, 2.4, 1.1); box(-3.2, 4.4, 8.4, 2.2, 1.1, 3);
  const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, .012, .1, 60, { size: 512 }).texture; pm.dispose(); return t;
}
scene.environment = studio();

/* ---- metal ---- */
const load = (u, srgb) => new Promise((ok, no) => new THREE.TextureLoader().load(u, t => { t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; ok(t); }, undefined, no));
const [TAGS, scratch] = await Promise.all([fetch('tags.json').then(r => r.json()), load('metal.jpg')]);
scratch.wrapS = scratch.wrapT = THREE.RepeatWrapping;
const steel = new THREE.MeshStandardMaterial({ color: 0xb9babd, metalness: 1, roughness: .17 });
const steelDark = new THREE.MeshStandardMaterial({ color: 0x9fa0a4, metalness: 1, roughness: .26 });

/* Antique silver. The engraving is a real recess: each pixel looks down into the groove and finds its wall or its floor. */
function silver(sdf, scale) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: .4 });
  m.customProgramCacheKey = () => sdf ? 'cut' : 'plain';
  m.onBeforeCompile = s => {
    s.uniforms.uCut = { value: sdf }; s.uniforms.uMetal = { value: scratch }; s.uniforms.uScale = { value: scale };
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec2 suv;attribute float face;varying vec2 vS;varying float vFace;varying vec3 vP,vC,vX,vY,vZ;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vS=suv;vFace=face;vP=position;vC=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;vX=normalize(normalMatrix*vec3(1,0,0));vY=normalize(normalMatrix*vec3(0,1,0));vZ=normalize(normalMatrix*vec3(0,0,1));`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      ${sdf ? '#define CUT' : ''}
      uniform sampler2D uCut,uMetal;uniform float uScale;varying vec2 vS;varying float vFace;varying vec3 vP,vC,vX,vY,vZ;
      const float RNG=.0390625,WALL=.026,DEEP=.046;
      float sd(vec2 p){return (texture2D(uCut,p*.5+.5).r*2.-1.)*RNG;}
      float dip(float d){float t=clamp((d+.004)/WALL,0.,1.);return DEEP*t*(2.-t);}
      float kOx,kEdge;vec3 kN,kM;`)
      .replace('#include <color_fragment>', `
      kM=texture2D(uMetal,vS*uScale*.30).rgb*2.-1.;vec3 kM2=texture2D(uMetal,vS.yx*uScale*.41+.37).rgb*2.-1.;
      kN=vec3(0,0,1);kOx=0.;kEdge=0.;
      #ifdef CUT
      if(vFace>.5){
        vec3 v=normalize(vC-vP);vec2 run=-v.xy/max(v.z,.25)*DEEP,ax=dFdx(vP.xy),ay=dFdy(vP.xy),gs=vec2(0);float px=max(length(ax)+length(ay),.001)*.5,e=1./512.,ts=0.;
        for(int q=0;q<4;q++){                       /* four looks per pixel keep the cut edges crisp */
          vec2 o=q==0?vec2(-.125,-.375):q==1?vec2(.375,-.125):q==2?vec2(.125,.375):vec2(-.375,.125),s0=vP.xy+ax*o.x+ay*o.y,p=s0;float h=0.,ph=0.,pg=0.;
          for(int i=0;i<9;i++){float g=dip(sd(p))-h;if(g<=1e-5){h=mix(ph,h,pg/max(pg-g,1e-5));break;}ph=h;pg=g;h+=DEEP/8.;p=s0+run*h/DEEP;}
          p=s0+run*min(h,DEEP)/DEEP;float d=sd(p),t=clamp((d+.004)/WALL,0.,1.);
          gs+=vec2(sd(p+vec2(e,0))-sd(p-vec2(e,0)),sd(p+vec2(0,e))-sd(p-vec2(0,e)))/(2.*e)*2.*(1.-t)*smoothstep(.001,.007,d);
          float x=smoothstep(-px*.6,px*.6,d-.0035+kM.b*.003);kOx+=x*.25;kEdge+=(1.-smoothstep(0.,.014,-d))*(1.-x)*.25;
        }
        kEdge/=1.+px*70.;kN=normalize(vec3(gs*.25*DEEP/WALL/(1.+px*70.),1.));
      }
      #endif
      float grit=kM.b*.8+kM2.b*.4,side=vFace*vFace<.5?1.:0.,worn=smoothstep(.40,1.,grit+.25*kM2.b);
      vec3 sil=vec3(.89,.885,.875)*(1.+.34*smoothstep(.05,.7,grit)-.66*smoothstep(-.08,-.85,grit));
      sil=mix(sil,vec3(.97,.965,.955),kEdge*.8);sil*=1.-.22*side;
      
      #ifdef CUT
      if(side<.5&&kOx<.5){float seep=smoothstep(.030,.004,-sd(vP.xy))*smoothstep(.1,-.6,grit);sil*=1.-.35*seep*(1.-kEdge);}
      #endif
      vec3 ox=mix(vec3(.012,.012,.014),vec3(.62),worn*.55);
      diffuseColor.rgb=mix(sil,ox,kOx);`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=mix(mix(.29-.09*grit,.16,kEdge*.7),.32-.1*kM.b,kOx);roughnessFactor=mix(roughnessFactor,.62,clamp(length(fwidth(kN))*1.3-.05,0.,1.));`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor=mix(1.,.55,kOx);`)
      .replace('#include <normal_fragment_maps>', `
      {vec3 b=vFace>.5?normalize(vX*(kN.x+vS.x*.17)+vY*(kN.y+vS.y*.15)+vZ*kN.z):normal;float a=mix(.10,.12,kOx);
      normal=normalize(b+(vX*kM.x+vY*kM.y)*a*(vFace>.5||vFace<-.5?1.:.5));}`);
  };
  return m;
}

/* A plate of metal cut along an outline, with softly rounded edges. Outlines run counter-clockwise. */
const pairs = f => { const p = []; for (let i = 0; i < f.length; i += 2) p.push([f[i], f[i + 1]]); return p; };
function slab(outer, holes, thick, r) {
  const pos = [], nor = [], suv = [], face = [], idx = [], caps = [];
  [outer, ...holes].forEach((c, h) => {
    const n = c.length, sg = h ? -1 : 1, N = c.map((p, i) => { const a = c[(i + n - 1) % n], b = c[(i + 1) % n], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [y / l * sg, -x / l * sg]; });
    const prof = []; for (let k = 0; k <= 5; k++) { const a = k / 5 * Math.PI / 2; prof.push([-thick / 2 + r - Math.cos(a) * r, r - Math.sin(a) * r, Math.sin(a), -Math.cos(a)]); }
    for (let k = 5; k >= 0; k--) { const a = k / 5 * Math.PI / 2; prof.push([thick / 2 - r + Math.cos(a) * r, r - Math.sin(a) * r, Math.sin(a), Math.cos(a)]); }
    const base = pos.length / 3; let len = 0;
    for (let i = 0; i <= n; i++) { const p = c[i % n], q = N[i % n]; if (i) len += Math.hypot(p[0] - c[i - 1][0], p[1] - c[i - 1][1]);
      for (const [z, ins, c1, s1] of prof) { pos.push(p[0] - q[0] * ins, p[1] - q[1] * ins, z); nor.push(q[0] * c1, q[1] * c1, s1); suv.push(len, z); face.push(0); } }
    const m = prof.length;
    for (let i = 0; i < n; i++) for (let k = 0; k < m - 1; k++) { const a = base + i * m + k, b = a + m; h ? idx.push(a, a + 1, b, b, a + 1, b + 1) : idx.push(a, b, a + 1, b, b + 1, a + 1); }
    caps.push(c.map((p, i) => new THREE.Vector2(p[0] - N[i][0] * r, p[1] - N[i][1] * r)));
  });
  const tri = THREE.ShapeUtils.triangulateShape(caps[0], caps.slice(1)), all = caps.flat();
  for (const s of [1, -1]) { const base = pos.length / 3; for (const p of all) { pos.push(p.x, p.y, s * thick / 2); nor.push(0, 0, s); suv.push(p.x, p.y); face.push(s); } for (const [a, b, c] of tri) { const A = all[a], B = all[b], C = all[c], up = (B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y) > 0; (up === s > 0) ? idx.push(base + a, base + b, base + c) : idx.push(base + a, base + c, base + b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('suv', new THREE.Float32BufferAttribute(suv, 2)); g.setAttribute('face', new THREE.Float32BufferAttribute(face, 1)); g.setIndex(idx); return g;
}
const round = (pts, r) => { const o = []; pts.forEach((p, i) => { const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), d = Math.min(r, la * .48, lb * .48), A = [p[0] + (a[0] - p[0]) / la * d, p[1] + (a[1] - p[1]) / la * d], B = [p[0] + (b[0] - p[0]) / lb * d, p[1] + (b[1] - p[1]) / lb * d]; for (let k = 0; k <= 8; k++) { const t = k / 8, u = 1 - t; o.push([u * u * A[0] + 2 * u * t * p[0] + t * t * B[0], u * u * A[1] + 2 * u * t * p[1] + t * t * B[1]]); } }); return o; };
const circle = (x, y, r, n = 40) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI)]);

/* ---- hardware ---- */
const WIRE = .03, PITCH = .215;
const stadium = (len, half, wire, seg = 72) => { const pts = [], s = len / 2 - half; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI; pts.push(V(half * Math.cos(a), s + half * Math.sin(a), 0)); } for (let i = 0; i <= 14; i++) { const a = Math.PI + i / 14 * Math.PI; pts.push(V(half * Math.cos(a), -s + half * Math.sin(a), 0)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true, 'centripetal'), seg, wire, 12, true); };
const linkGeo = stadium(PITCH + WIRE * 2, .088, WIRE);
const jumpGeo = new THREE.TorusGeometry(.142, WIRE, touch ? 9 : 14, touch ? 36 : 56);
function splitRing(R) {
  const g = new THREE.Group(), w = .042, h = .034, prof = round([[R - w, -h], [R + w, -h], [R + w, h], [R - w, h]], .016).map(p => new THREE.Vector2(p[0], p[1])); prof.push(prof[0].clone());
  const coil = new THREE.LatheGeometry(prof, touch ? 64 : 120).rotateX(Math.PI / 2);
  for (const z of [-1, 1]) { const m = new THREE.Mesh(coil, steel); m.position.z = z * (h + .003); g.add(m); } return g;
}
const hookGeo = slab(round([[.17, -.80], [.17, -.40], [.35, -.2], [.35, -.02], [.21, -.02], [.21, -.12], [.09, -.23], [-.11, -.23], [-.205, -.12], [-.205, .5], [-.09, .63], [.09, .63], [.21, .5], [.21, .4], [.35, .4], [.35, .60], [.17, .80], [-.17, .80], [-.35, .60], [-.35, -.2], [-.17, -.40], [-.17, -.80]], .05), [circle(0, -.62, .085)], .15, .018);
const gateGeo = stadium(.66, .1, .026).rotateY(Math.PI / 2 - .5).translate(.275, .19, 0);
const plain = silver(null, 1.1);
const hook = () => { const g = new THREE.Group(); g.add(new THREE.Mesh(hookGeo, plain), new THREE.Mesh(gateGeo, steel)); return g; };

const art = Object.fromEntries(TAGS.map(t => [t.name, t]));
const used = [...new Set(PROJECTS.flatMap(p => [p.art, p.plate].flat()).filter(Boolean))];
const cuts = Object.fromEntries(await Promise.all(used.map(async n => [n, await load(n + '.png')])));
/* a tag turns about the top of its own hole */
function tag(name, size, thick) {
  const t = art[name], g = new THREE.Group(), m = new THREE.Mesh(slab(pairs(t.out), t.holes.map(pairs), thick / size, .026), silver(cuts[name], size));
  m.scale.setScalar(size); m.position.set(-t.hang[0] * size, -(t.hang[1] + .035) * size, 0); g.add(m); g.mesh = m; g.drop = (t.hang[1] - t.com[1]) * size; return g;
}

/* ---- one keychain = a string of points; pieces of metal sit between them ---- */
const chains = PROJECTS.map((p, i) => {
  const c = { p, i, group: new THREE.Group(), pts: [], segs: [], yaw: 0, vyaw: 0, tilt: 0, vtilt: 0, phase: i * 1.7 };
  c.tag = tag(p.art, p.size, .17); c.tag.mesh.userData.c = c; c.group.add(c.tag);
  c.plates = [p.plate].flat().filter(Boolean).map((n, j) => { const o = tag(n, .56, .075), link = new THREE.Mesh(jumpGeo, steel); c.group.add(o, link); return { o, link, py: 0, pv: 0, j }; }); c.plate = c.plates.length;
  scene.add(c.group); return c;
});
const RING = .43;
/* A charm is one loose piece: [hook,] ring, jump rings, tag. Its points lie on its own upright line; the middle of the tag is its origin. */
function build(c, k, small) {
  for (const s of c.segs) c.group.remove(s.o);
  c.segs = []; c.k = k; c.tag.scale.setScalar(k); c.plates.forEach(q => { q.o.scale.setScalar(k); q.link.scale.setScalar(k); q.o.visible = q.link.visible = !small; });
  const hooked = c.p.hook && !small, drop = c.tag.drop * k, J = .228 * k, R = 2 * (RING - .035) * k, H = 1.27 * k, m = (c.p.plate && !small ? 6 /* 28.12 Sofia: the small plates and their links reached down over the top of the logo. One more link: a plate now ends above the logo and cannot lie across it */ : 3) + (small ? 0 : c.p.more || 0);
  const add = (o, len, at, yaw, soft) => { o.scale.setScalar(k); c.group.add(o); c.segs.push({ o, len, at, yaw, soft }); };
  if (hooked) { add(hook(), H, .5, 0, .55); add(new THREE.Mesh(jumpGeo, steel), J, .5, 1.05, .6); }
  add(splitRing(RING), R, .5, c.i % 2 ? .3 : -.34, .7); c.ring = c.segs.length - 1;
  for (let i = 0; i < m; i++) add(new THREE.Mesh(jumpGeo, steel), J, .5, i % 2 ? -.35 : 1.1, .8 + i * .2 / m);
  c.segs.push({ o: c.tag, len: drop, at: 0, yaw: 0, soft: 1 }); c.group.add(c.tag);
  c.len = c.segs.reduce((a, s) => a + s.len, 0); c.drop = drop; let y = c.len; c.pts = [{ p: V(0, y), y }];
  for (const s of c.segs) { y -= s.len; c.pts.push({ p: V(0, y), y }); }
}

/* ---- the fluid behind them: slow dark bands with a rainbow edge, pushed by the cursor ---- */
const fluid = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  depthTest: false, depthWrite: false,
  uniforms: { uT: { value: 0 }, uA: { value: 1 }, uM: { value: new THREE.Vector2(9, 9) }, uL: { value: new THREE.Vector2(9, 9) }, uBg: { value: new THREE.Color() }, uInk: { value: new THREE.Color() }, uAmt: { value: .8 } },
  vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}',
  fragmentShader: `precision highp float;varying vec2 vU;uniform float uT,uA,uAmt;uniform vec2 uM,uL;uniform vec3 uBg,uInk;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float field(vec2 p){
      vec2 d=p-uL;float dd=dot(d,d);p+=d*.3*exp(-dd*6.)+(uL-uM)*1.6*exp(-dd*4.);
      p+=.20*vec2(sin(p.y*2.1+uT*.21),cos(p.x*1.7-uT*.17));p+=.10*vec2(sin(p.y*4.3-uT*.27+1.7),cos(p.x*3.9+uT*.23));
      vec2 c=vec2(max(uA*.5,.34)+.2,-.16);float r=length((p-c)*vec2(1.,1.25));
      float bands=.5+.5*sin(r*7.6-uT*.24+p.y*1.1);
      return smoothstep(.34,.95,bands)*smoothstep(1.75,.5,r)*smoothstep(-.9,-.2,p.x-c.x+1.5);
    }
    void main(){vec2 p=(vU-.5)*vec2(uA,1.),o=vec2(.024,.015);
      vec3 a=vec3(field(p+o),field(p),field(p-o));a=a*a*(3.-2.*a);
      vec3 col=mix(uBg,uInk,a*uAmt);col+=(hash(gl_FragCoord.xy+fract(uT)*61.)-.5)*.035;gl_FragColor=vec4(col,1.);}`
}));
fluid.frustumCulled = false; fluid.renderOrder = -1; scene.add(fluid);
fluid.visible = false;   /* 27.12 02:47 Sofia: no fluid background. The page's plain colour shows through; kept here in case she wants it back */
const LOOK = { light: ['#e6e6e7', '#44444a', .78], dark: ['#1b1b1c', '#8a8a94', .5] }, cA = new THREE.Color(), cB = new THREE.Color();
let shade = root.classList.contains('dark') ? 1 : 0;
function paint(dt) {
  const u = fluid.material.uniforms, d = root.classList.contains('dark') ? 1 : 0; shade += (d - shade) * Math.min(1, dt * 5);
  u.uBg.value.copy(cA.set(LOOK.light[0])).lerp(cB.set(LOOK.dark[0]), shade); u.uInk.value.copy(cA.set(LOOK.light[1])).lerp(cB.set(LOOK.dark[1]), shade); u.uAmt.value = LOOK.light[2] + (LOOK.dark[2] - LOOK.light[2]) * shade;
  if (!still) u.uT.value += dt; u.uA.value = W / VIEW;
  if (ptr.on) { if (u.uM.value.x > 8) { u.uM.value.set(ptr.x / VIEW, ptr.y / VIEW); u.uL.value.copy(u.uM.value); } u.uM.value.x += (ptr.x / VIEW - u.uM.value.x) * Math.min(1, dt * 7); u.uM.value.y += (ptr.y / VIEW - u.uM.value.y) * Math.min(1, dt * 7); }
  u.uL.value.lerp(u.uM.value, Math.min(1, dt * 1.6));
}

/* ---- the layout: where each charm likes to float ---- */
let W = 1, wide = true, sharp = 2;   /* phones have 3 pixels per point and show one charm: draw it at full sharpness */
const names = chains.map(c => { const s = document.createElement('span'); s.className = 'name'; s.textContent = c.p.name; stage.append(s); return s; });
const HOME = [[-.385, .25], [-.2, .07], [-.02, .26], [.17, .06], [.385, .23], [.3, -.25]], LEAN = [-.16, .1, -.07, .17, -.12, .09];
const box = { l: 0, r: 0, t: 0, b: 0 };
/* 13:20 Sofia: selected work = ONE keychain with all six charms hanging from one ring. Each charm swings round that ring like a real key: drag it, fling it */
window.kcId = c => c.p.art;
/* 13:52 Sofia is not convinced by the LAYOUT of selected work: three layouts to try live (kcLay in this browser): 1 keychain over a row, 2 keychain left + work right, 3 work orbits the keychain */
let LAYM = 3;   /* 15:10 Sofia: fixed on layout 3 for everyone, the try-out buttons are gone */
let allMode = false; const hub = { x: 0, y: 0, ring: splitRing(RING * 1.9) }; scene.add(hub.ring); hub.ring.visible = false;
/* 29.12 Sofia, phones: the space Selected work really has, from under the section list to above the bottom text */
const band = () => { const h = innerHeight, q = x => { const e = document.querySelector(x), b = e && e.getBoundingClientRect(); return b && b.height ? b : null; }, a = q('#secs'), b = q('.wk'); return { t: a ? a.bottom : h * .173, b: b && b.top > h * .4 ? b.top : h * .76 }; };
function layout() {
  const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, sharp)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); W = VIEW * w / h; wide = w / h > 1.05;
  hub.y = VIEW * (wide ? (LAYM === 3 ? .355 : .385) : (LAYM === 3 ? .29 : .31)); hub.x = allMode && wide && LAYM === 2 ? -W * .2 : 0; hub.f = 1; if (!wide && LAYM === 3 && innerWidth <= 760 && h > 0) { const b = band(), sc = w / 390, room = b.b - b.t, more = Math.max(0, room - 390 * sc); hub.b = b.b; hub.f = Math.min(1, Math.max(.48, (room - 165 * sc) / (222 * sc)));   /* a very short phone gets a smaller keychain, so the ring never covers the charms */ hub.y = VIEW / 2 - (b.t + 27 * sc * hub.f + 4 + more * .28) / h * VIEW; }
  box.t = VIEW / 2 - (wide ? 70 : 128) / h * VIEW; box.b = -VIEW / 2; box.l = -W / 2; box.r = W / 2;
  chains.forEach((c, i) => {
    build(c, 1, false); const unit = c.len + .92 * c.p.size, low = wide ? -VIEW * .23 : VIEW * .03, room = VIEW * (wide ? .27 : .31) - low, k = Math.min(wide ? 3 : W / 3.6, room / unit), x = 0;
    build(c, k, false); c.r = .92 * c.p.size * k; c.hx = x; c.hy = low + c.r + (room - unit * k) * .35; c.hz = 0; c.lean = LEAN[i % 6] * .6;
    if (c.x === undefined) { c.x = x; c.y = c.hy; c.vx = c.vy = 0; c.rl = c.lean; c.ya = c.ti = c.wr = c.wy = c.wt = c.sw = c.yaw = 0; c.s = 0; }
    names[i].hidden = true;
    if (allMode) { const kk = wide ? (LAYM === 2 ? .72 : .66) : W / 12 * hub.f, th = -.87 + 1.74 * i / Math.max(1, chains.length - 1); build(c, kk, false); c.r = .92 * c.p.size * kk; hub.px = hub.x; hub.py = hub.y - RING * 1.9 * kk; { const ph = (i - (chains.length - 1) / 2) * .75 / Math.max(5, chains.length - 1), Rb = RING * 1.9 * kk; c.ax = hub.x + Rb * Math.sin(ph) * Math.cos(.5); c.ay = hub.y - Rb * Math.cos(ph); c.az = -Rb * Math.sin(ph) * Math.sin(.5); }   /* 14:39 Sofia: they must look hooked. Each charm has its own spot on the big ring's wire, side by side along the bottom, and its top ring always goes round the wire there */ c.L = c.len - .1 * kk; c.lean = th; c.hx = c.ax + c.L * Math.sin(th); c.hy = c.ay - c.L * Math.cos(th); c.hz = (i % 2 ? -.34 : .34) + i * .012; }   /* every charm hangs from the same point: the bottom of the big ring. Rest angles are spaced so the six tags never overlap */
  });
  hub.ring.visible = allMode; hub.ring.position.set(hub.x, hub.y, 0); hub.k = wide ? (LAYM === 2 ? .72 : .66) : W / 12 * hub.f; hub.ring.scale.setScalar(hub.k); hub.ring.rotation.set(0, .5, 0);
  if (window.fit) window.fit();
}

/* ---- motion: no gravity. Each charm drifts round its own spot, leans, turns, and gets out of the cursor's way ---- */
const ptr = { x: 99, y: 99, vx: 0, vy: 0, lx: 0, ly: 0, on: false, sx: 0, sy: 0 };
let over = null, hold = null, focus = null, time = 0, active = null;
const tmp = V(), tmp2 = V(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), UP = V(0, 1, 0), DOWN = V(0, -1, 0);
/* the top of the tag stays exactly one chain length from the charm's spot on the wire: nothing can pull it off the hook */
function hang(c, bounce) {
  const Lc = c.L - c.drop, px = c.ax + c.drop * Math.sin(c.rl), py = c.ay - c.drop * Math.cos(c.rl); let dx = c.x - px, dy = c.y - py, d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d; c.x = px + dx * Lc; c.y = py + dy * Lc; c.lean = Math.atan2(dx, -dy);
  if (bounce) { const vr = c.vx * dx + c.vy * dy; c.vx -= vr * dx; c.vy -= vr * dy; }
  const LM = 1.4; if (Math.abs(c.lean) > LM) { const a = LM * Math.sign(c.lean); c.lean = a; c.x = px + Lc * Math.sin(a); c.y = py - Lc * Math.cos(a); const tx = Math.cos(a), ty = Math.sin(a), vt = c.vx * tx + c.vy * ty; if (bounce && vt * a > 0) { c.vx -= 1.5 * vt * tx; c.vy -= 1.5 * vt * ty; } }
}
function step(t) {
  time += t;
  for (const c of chains) {
    const a = still ? 0 : 1, f = c.phase, amp = (wide ? .22 : .1) * a * (allMode ? .15 : 1), lit = allMode || c === active; c.s += ((lit ? 1 : 0) - c.s) * Math.min(1, (lit ? 5 : 12) * t); if (!lit && c.s < .01) continue;
    const K = allMode ? 26 / (c.L || 2.4) : 1.5, D = allMode ? .3 : 1.3;   /* on the shared ring a charm is a real pendulum: it swings back and forth many times before it rests */
    let ax = (c.hx + Math.sin(time * .23 + f) * amp + Math.sin(time * .11 + f * 2.3) * amp * .5 - c.x) * K - c.vx * D, ay = (c.hy + Math.cos(time * .19 + f * 1.7) * amp * .8 - c.y) * K - c.vy * D, near = 0;
    if (hold === c && c.go) { const dk = allMode ? 38 : 70, dd = allMode ? 8 : 15; ax = (c.tx - c.x) * dk - c.vx * dd; ay = (c.ty - c.y) * dk - c.vy * dd; }
    else if (false && ptr.on) { const dx = c.x - ptr.x, dy = c.y - ptr.y, d2 = dx * dx + dy * dy, R = c.r * 1.7; near = Math.exp(-d2 / (R * R));
      if (near > .02) { const d = Math.sqrt(d2) || 1, px = clamp(ptr.vx, -26, 26), py = clamp(ptr.vy, -26, 26); ax += (dx / d * 5 + px * 1.5) * near; ay += (dy / d * 5 + py * 1.5) * near; c.wr += (dx * py - dy * px) * near * .5 * t; c.wy += px * near * 1.1 * t; c.wt -= py * near * .5 * t; } }
    const r = c.r; if (c.x < box.l + r) ax += (box.l + r - c.x) * 30; if (c.x > box.r - r) ax += (box.r - r - c.x) * 30; if (c.y > box.t - r) ay += (box.t - r - c.y) * 30; if (c.y < box.b + r) ay += (box.b + r - c.y) * 30;
    c.vx += ax * t; c.vy += ay * t; c.x += c.vx * t; c.y += c.vy * t;
    if (allMode && c.L) hang(c, true);   /* a charm can never swing up over the ring to the other side */
    c.wy += ((near * clamp((ptr.x - c.x) * .34, -.5, .5) + Math.sin(time * .5 + f * 1.3) * .34 * a - c.ya) * 12 - c.wy * 2.2 + c.vx * .5) * t; c.ya = clamp(c.ya + c.wy * t, -1.25, 1.25); if (Math.abs(c.ya) >= 1.25) c.wy *= -.4; if (allMode) c.ya = clamp(c.ya, -.4, .4);
    c.wr += ((c.lean + Math.sin(time * .37 + f) * .11 * a - c.vx * .07 - c.rl) * 9 - c.wr * 2) * t; c.rl += c.wr * t; if (allMode && c.L) { /* 14:32 Sofia: not stiff rods. The tag dangles at the end of its chain: it hangs half way toward straight down, trails behind when the charm moves, and the chain bends to stay hooked on the ring */ const vt = c.vx * Math.cos(c.lean) + c.vy * Math.sin(c.lean); c.wr += ((c.lean * .55 - vt * .11 - c.rl) * 16 - c.wr * 1.2) * t; c.rl = clamp(c.rl, c.lean - .7, c.lean + .7); }
    c.wt += ((Math.sin(time * .43 + f * 2.1) * .13 * a + c.vy * .05 - c.ti) * 9 - c.wt * 2) * t; c.ti = clamp(c.ti + c.wt * t, -.6, .6); if (allMode) c.ti = clamp(c.ti, -.2, .2);   /* on the shared ring the tags stay nearly flat, in two depth layers, so one never cuts through another */
    c.sw += ((-c.vx * .05 - c.wr * .16 + Math.sin(time * .6 + f) * .035 * a) - c.sw) * 3 * t; c.yaw += (-c.wy * .22 - c.yaw) * 4 * t;
    for (const q of c.plates) { q.pv += (-q.py * (9 - q.j * 2) - q.pv * 1.2 - c.wr * (2.4 - q.j * .6) - c.vx * (1.1 - q.j * .3) + Math.sin(time * .8 + f + q.j * 2) * .6 * a) * t; q.py += q.pv * t; }
  }
  /* they knock into each other instead of passing through */
  for (let i = 0; i < chains.length; i++) for (let j = i + 1; j < chains.length; j++) { const a = chains[i], b = chains[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = a.r + b.r; if (allMode && (j - i) % 2 === 0 && d < m * 1.02 && d > .01) {   /* charms hang in two depth layers, like keys on a real ring: one layer swings in front of the other, and within a layer they are solid */ const o = (m * 1.02 - d) / d * .5, rvx = b.vx - a.vx, rvy = b.vy - a.vy, vn = (rvx * dx + rvy * dy) / d; a.x -= dx * o; a.y -= dy * o; b.x += dx * o; b.y += dy * o; if (vn < 0) { const k = vn * .58 / d; a.vx += dx * k; a.vy += dy * k; b.vx -= dx * k; b.vy -= dy * k; } }   /* selected work: solid tags. Overlap is pushed out and they bounce off each other (Sofia 13:40) */
    else if (!allMode && d < m && d > .01 && a.s > .6 && b.s > .6) { const s = (m - d) / d * 22 * t; a.vx -= dx * s; a.vy -= dy * s; b.vx += dx * s; b.vy += dy * s; a.wr += (m - d) * 3 * t; b.wr -= (m - d) * 3 * t; } }
  if (allMode) for (const c of chains) if (c.L) hang(c, false);   /* after the knocks, back on the hook before anything is drawn */
}
const inv = new THREE.Matrix4(), kA = V(), kB = V(), kC = V(), line = Array.from({ length: 17 }, () => V()), arc = [];
const seg = (s, a, b, yaw) => { tmp.copy(b.p).sub(a.p).normalize(); qa.setFromUnitVectors(DOWN, tmp); qb.setFromAxisAngle(UP, yaw); s.o.quaternion.copy(qa).multiply(qb); s.o.position.copy(a.p).lerp(b.p, s.at); };
/* 28.12 Sofia: going from the ring of six charms to one charm (and back) glitched: the charms were rebuilt at the new size in one frame and sat in a pile. Now the old ones shrink away first, the switch happens while nothing shows, then the new ones grow in */
let gate = 1, gateTo = 1, gateFn = null, gateT = 0;
function place() {
  const h = innerHeight, w = innerWidth;
  { const now = performance.now(), gdt = Math.min(.05, (now - gateT) / 1000); gateT = now; gate = gateTo > gate ? Math.min(gateTo, gate + 4.5 * gdt) : Math.max(gateTo, gate - 6.5 * gdt); if (gateTo === 0 && gate <= 0) { const f = gateFn; gateFn = null; gateTo = 1; if (f) f(); } }
  const gs = gate * gate * (3 - 2 * gate); hub.ring.scale.setScalar((hub.k || 1) * gs);
  chains.forEach((c, i) => {
    c.group.visible = c.s > .01 && gs > .001; if (!c.group.visible) return; c.group.position.set(c.x, c.y, c.hz); c.group.rotation.set(c.ti, c.ya, c.rl, 'ZYX'); c.group.scale.setScalar(c.s * c.s * (3 - 2 * c.s) * gs);
    const up = c.len - c.drop || 1;
    if (allMode && c.L) {   /* the chain is drawn as a real hanging line from the spot on the wire to the top of the tag, with its links at their true spacing */
      c.group.updateMatrix(); inv.copy(c.group.matrix).invert(); const A = kA.set(c.ax, c.ay, c.az), B = kB.set(0, c.drop, 0).applyMatrix4(c.group.matrix), Lc = c.L - c.drop, d = A.distanceTo(B), sag = Math.sqrt(.375 * d * Math.max(0, Lc - d));
      kC.copy(A).add(B).multiplyScalar(.5); kC.y -= 2 * sag; let T = 0; for (let n = 0; n <= 16; n++) { const u = n / 16, v = 1 - u, q = line[n]; q.set(v * v * A.x + 2 * v * u * kC.x + u * u * B.x, v * v * A.y + 2 * v * u * kC.y + u * u * B.y, v * v * A.z + 2 * v * u * kC.z + u * u * B.z); if (n) T += q.distanceTo(line[n - 1]); arc[n] = T; }
      for (const a of c.pts) { if (a.y <= c.drop) { a.p.set(0, a.y, 0); continue; } const sd = (c.L - a.y) * T / Lc; if (sd <= 0) a.p.copy(line[0]).sub(line[1]).normalize().multiplyScalar(-sd).add(A); else { let n = 1; while (n < 16 && arc[n] < sd) n++; a.p.copy(line[n - 1]).lerp(line[n], (sd - arc[n - 1]) / (arc[n] - arc[n - 1] || 1)); } a.p.applyMatrix4(inv); }
    } else for (const a of c.pts) { const u = Math.max(0, a.y - c.drop) / up; a.p.set(c.sw * u * u * up * 2.2, a.y, 0); }
    c.segs.forEach((s, j) => seg(s, c.pts[j], c.pts[j + 1], (allMode && c.L && !j ? (c.p.hook ? -.6 : -.95 + (i % 3) * .15) : s.yaw) + c.yaw * (1 - s.soft) * 3));
    for (const q of c.plates) { const r = c.segs[c.ring].o, sd = q.j ? -1 : 1; tmp2.set(-RING * .80 * sd, -RING * .60, .07).multiplyScalar(c.k).applyQuaternion(r.quaternion).add(r.position);
      const a = q.py + .05 * sd; q.link.position.set(tmp2.x + Math.sin(a) * .115 * c.k, tmp2.y - Math.cos(a) * .115 * c.k, tmp2.z + .02); q.link.rotation.set(0, 1.05 * sd, a);
      q.o.position.set(tmp2.x + Math.sin(a) * .235 * c.k, tmp2.y - Math.cos(a) * .235 * c.k, tmp2.z + .3 * c.k); q.o.rotation.set(0, -.14 * sd, a, 'ZYX');   /* 19:32 Sofia: chain links cut through the small tags. They hang clear in front of the chain now */ }
    if (!wide) names[i].style.transform = `translate(${(c.x / W + .5) * w}px,${(.5 - (c.y - c.r * 1.25) / VIEW) * h + 10}px) translate(-50%,-50%)`;
  });
}

/* ---- the cursor ---- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function hit(x, y, slack) {
  ndc.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(ndc, camera);
  const h = ray.intersectObjects(chains.filter(c => allMode || c === active).map(c => c.tag.mesh), false)[0]; if (h) return h.object.userData.c;
  if (slack) { let best = null, bd = slack; for (const c of chains) { if (!allMode && c !== active) continue; const p = at(c), d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = c; } } return best; } return null;
}
const at = c => { tmp.copy(c.group.position).project(camera); return { x: (tmp.x + 1) / 2 * innerWidth, y: (1 - tmp.y) / 2 * innerHeight }; };
const world = e => [(e.clientX / innerWidth - .5) * W, (.5 - e.clientY / innerHeight) * VIEW];
let lastT = 0;
function move(e) {
  const [x, y] = world(e), dt = Math.max(4, e.timeStamp - lastT) / 1000; lastT = e.timeStamp;
  if (ptr.on) { ptr.vx = ptr.vx * .5 + (x - ptr.x) / dt * .5; ptr.vy = ptr.vy * .5 + (y - ptr.y) / dt * .5; } ptr.x = x; ptr.y = y; ptr.sx = e.clientX; ptr.sy = e.clientY; ptr.on = true;
  if (hold) { if (!hold.go && Math.hypot(e.clientX - hold.dx, e.clientY - hold.dy) > 6) { hold.go = true; stage.classList.add('grab'); } hold.tx = x + hold.ox; hold.ty = y + hold.oy; }
}
addEventListener('pointermove', move);
root.addEventListener('pointerleave', () => { ptr.on = false; });
stage.addEventListener('pointerdown', e => { if (e.button) return; ptr.on = false; move(e); const c = (window.tapC && window.tapC()) || hit(e.clientX, e.clientY, e.pointerType === 'mouse' ? 0 : 70); if (!c) return; hold = c; c.go = false; c.dx = e.clientX; c.dy = e.clientY; c.ox = c.x - ptr.x; c.oy = c.y - ptr.y; c.tx = c.x; c.ty = c.y; });
/* 29.12 phones: the tap that opens a piece or a project also pressed whatever button came up under the finger (Next, Close), so the wrong piece showed. That one tap is now used up by the opening */
const oneTap = () => { const f = e => { if (!e.detail) return; e.preventDefault(); e.stopImmediatePropagation(); }; addEventListener('click', f, true); setTimeout(() => removeEventListener('click', f, true), 350); };   /* a double tap must not press anything on what has just opened either */
addEventListener('pointerup', e => { const c = hold; hold = null; stage.classList.remove('grab'); if (c && !c.go && (e.pointerType === 'mouse' || c === window.tapC())) { oneTap(); open(c.p, ptr.sx, ptr.sy); } if (c) c.go = false; if (e.pointerType !== 'mouse') ptr.on = false; });
addEventListener('pointercancel', () => { if (hold) hold.go = false; hold = null; ptr.on = false; });

/* the label under the cursor; under the tag itself on a touch screen or from the keyboard */
let tx = 0, ty = 0;
function label(snap) {
  over = hold || (ptr.on && !from && !root.classList.contains('inproj') ? hit(ptr.sx, ptr.sy) : null); const c = over || focus; stage.classList.toggle('on', !!over); tip.classList.toggle('on', !!c && !from); if (!c) return;
  const lab = allMode ? 'Open ' + c.p.name + ' →' : c.p.tip || c.p.name; if (tip.textContent !== lab) { tip.textContent = lab; snap = true; }
  const p = over && !touch ? { x: ptr.sx, y: ptr.sy + 26 } : (q => ({ x: q.x, y: q.y + c.r * innerHeight / VIEW + 8 }))(at(c)), w = tip.offsetWidth, h = tip.offsetHeight;
  const X = clamp(p.x - w / 2, 8, innerWidth - w - 8), Y = clamp(p.y, 8, innerHeight - h - 8); snap = snap || !tip.dataset.on; tx = snap ? X : tx + (X - tx) * .45; ty = snap ? Y : ty + (Y - ty) * .45; tip.style.transform = `translate(${tx}px,${ty}px)`;
}

/* ---- opening a project ---- */
let from = null;
function open(p, x, y, el) {
  if (p.art && PP.show(p.art, x, y)) { tip.classList.remove('on'); return; }
  const f = $('#flood'); from = el || document.body; f.style.setProperty('--x', x + 'px'); f.style.setProperty('--y', y + 'px'); f.style.background = p.color; f.children[1].textContent = p.name;
  const say = f.children[2]; say.textContent = ''; if (p.link) { const a = document.createElement('a'); a.href = p.link; a.target = '_blank'; a.rel = 'noopener'; a.textContent = p.say; say.append(a); } else say.textContent = 'This page comes next';
  f.classList.add('on'); tip.classList.remove('on'); stage.inert = true; $('#back').focus({ preventScroll: true, focusVisible: !!el });
}
function close() { if (!from) return; $('#flood').classList.remove('on'); stage.inert = false; const el = from; from = null; if (el !== document.body) el.focus({ preventScroll: true }); else $('#back').blur(); ptr.on = false; }
$('#back').onclick = close; addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
document.querySelectorAll('[data-go]').forEach(b => b.onclick = e => { const r = b.getBoundingClientRect(), [name, color] = PAGES[b.dataset.go]; open({ name, color }, r.left + r.width / 2, r.top + r.height / 2, b); });
$('#light').onclick = () => { root.classList.toggle('dark'); try { localStorage.setItem('dollDark', root.classList.contains('dark') ? 1 : 0); } catch (e) {} };

/* ---- clock ---- */
layout();
/* ---- 27.12 12:50 work page after Sofia's reference (6G Studio): every piece floats round the charm in the middle, sections at the side pick which pieces, the project names stay bottom left ---- */
{
  const works = $('.works'), note = $('.wnote'), wk = $('.wk'), wf = $('.wf'), secs = $('#secs'), cloud = $('#cloud');
  const N = chains.length, idx = {}; chains.forEach((c, i) => { idx[c.p.art] = i; });
  chains.forEach((c, i) => { const l = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = c.p.name.replace(' ', '\u00a0'); b.onclick = () => { const r = b.getBoundingClientRect(); open(c.p, r.left + 20, r.top + r.height / 2, b); }; b.onmouseenter = () => charm(i); l.append(b); works.append(l); });
  let cur = -1; function charm(i) { if (allMode || i === undefined) return; if (i === cur) return; const dir = i > cur ? 1 : -1; cur = i; const c = active = chains[i]; c.x = c.hx; c.y = c.hy; c.vx = c.vy = 0; c.s = Math.max(c.s || 0, .6); c.wy = dir * 2.6; c.wr = -dir * .35; }   /* 18:01 Sofia: switching must be smooth, no spazz: the new charm eases in with a small swing instead of popping from nothing with a big kick */
  /* every piece of every project, sorted into sections by what it is */
  const all = []; for (const id of PP.ORDER) { const p = PP.PAGES[id]; if (id === 'dormant') continue; const dir = 'w/' + (p.dir || id) + '/'; const add = (f, cap, size, about) => all.push([dir + f, cap, size || '', about || '', id]); (p.lead || []).forEach(x => add(x[0], x[1])); if (p.film) add(p.film[0], p.film[1]); p.pieces.forEach(x => { add(x[0], x[1], x[2], x[3]); if (x[7]) all[all.length - 1][7] = x[7].map(f => dir + f); });   /* a carousel carries its slides */ }
  /* extras that are not on a project page: screenshots and 3D charms of Toni's site (Sofia 13:15), Dormant pages for editorial (13:18) */
  const T = 'w/toni/', D = 'w/others/';
  [['10-home.jpg', 'Home, the chain is the menu'], ['objects/obj-head-1.webp', '3D charm, his head'], ['11-work.jpg', 'Work, 11 projects'], ['objects/obj-cap-1.webp', '3D charm, his cap'], ['12-about.jpg', 'About'], ['objects/obj-phone-1.webp', '3D charm, his phone'], ['15-project-dropset.jpg', 'A project page'], ['objects/obj-logo-1.webp', '3D charm of his logo'], ['13-video.jpg', 'Video'], ['objects/obj-light-1.webp', '3D charm, his flash'], ['14-contact.jpg', 'Contact'], ['objects/obj-glasses-1.webp', '3D charm, his shades'], ['18-home-light.jpg', 'Home, light mode'], ['objects/obj-head-3.webp', '3D charm, his head'], ['19-phone-home.jpg', 'Home on a phone'], ['17-project-la-velada.jpg', 'A project page'], ['objects/obj-head-5.webp', '3D charm, his head'], ['20-phone-work.jpg', 'Work on a phone'], ['16-project-shark.jpg', 'A project page'], ['21-phone-project.jpg', 'A project on a phone']].forEach(x => all.push([T + x[0], x[1], '', /obj-logo/.test(x[0]) ? 'The TN logo is not my design. I made the chrome 3D model of it for the menu of toninovielli.com.' : /obj-/.test(x[0]) ? 'One of the 3D charms I modelled for the menu of toninovielli.com.' : 'toninovielli.com. I designed and built it.', 'toni']));
  [['01-dormant-cover.jpg', 'Dormant, cover'], ['02-dormant-spread.jpg', 'Dormant, spread'], ['17-dormant-pages-16-17.jpg', 'Dormant, pages 16 and 17'], ['47-dormant-pages-30-31.jpg', 'Dormant, pages 30 and 31'], ['52-dormant-pages-40-41.jpg', 'Dormant, pages 40 and 41'], ['78-dormant-pages-98-99.jpg', 'Dormant, pages 98 and 99'], ['86-dormant-pages-114-115.jpg', 'Dormant, pages 114 and 115'], ['26-dormant-pages-76-77.jpg', 'Dormant, pages 76 and 77'], ['22-dormant-pages-18-19.jpg', 'Dormant, pages 18 and 19'], ['27-dormant-pages-82-83.jpg', 'Dormant, pages 82 and 83'], ['23-dormant-pages-24-25.jpg', 'Dormant, pages 24 and 25'], ['28-dormant-pages-84-85.jpg', 'Dormant, pages 84 and 85'], ['24-dormant-pages-26-27.jpg', 'Dormant, pages 26 and 27'], ['25-dormant-pages-28-29.jpg', 'Dormant, pages 28 and 29']].forEach(x => all.push([D + x[0], x[1], '', 'Dormant magazine, issue 01, spring 2026. Made with Anastasiia Zarva and Mariia Burmistrova.', 'dormant', 'Editorial', 'Dormant']));
  all.push([D + '29-spiky-mirror.mp4', 'Dormant, 3D frame', '', '3D frame I built for a bedtime story in Dormant magazine, 2026. One full turn.', null, '3D + motion', 'Dormant']);   /* 14:14 Sofia asked for this piece in her 3D work */
  [['31-noma-emotional-concept.mp4', 'NOMA, the five flavours', 'tap', 'NOMA, chocolate brand. Story ad, 2026. Branding, packaging, type and edit by me. Found footage.'], ['32-noma-emotional-community.mp4', 'NOMA, around the table', '', 'NOMA, chocolate brand. Story ad, 2026. Branding, type and edit by me. Found footage.'], ['33-noma-logo.mp4', 'NOMA, logo film', '', 'NOMA, logo film, 2026. Logo and edit by me. Found footage.']].forEach(x => all.push([D + x[0], x[1], x[2], x[3], null, '3D + motion', 'NOMA']));   /* 14:24 Sofia: all NOMA videos except the chocolate flow one */
  /* 15:17 Sofia: 3D + motion like Web: her own 3D objects with no background between fewer pictures */
  [["objects/obj-sn-avatar-2.webp", "First sn. avatar", "My first sn. avatar, in a fluffy black coat and shield glasses. Sculpted and rendered in Blender, 2026.", "sn", "sn."], ["objects/obj-dormant-house.webp", "Dormant, the house", "House I sculpted for Dormant magazine, issue 01, 2026. Blender.", "dormant", "Dormant"], ["objects/obj-museum-head.webp", "Burna Museum, the head", "The sculpted head you walk through to enter the museum. Blender and Nomad Sculpt.", "museum", null], ["objects/obj-spiky-frame.webp", "Dormant, 3D frame", "3D frame I built for a bedtime story in Dormant magazine, 2026.", "dormant", "Dormant"], ["objects/obj-dice.webp", "Name dice", "One die from my name dice animation. Blender.", "sn", "sn."], ["objects/obj-museum-angel.webp", "Burna Museum, an angel", "One of the angels in the museum garden.", "museum", null], ["objects/obj-metal-shape.webp", "Dormant, metal shape", "Woven metal shape I made for Dormant magazine, 2026.", null, "Dormant"], ["objects/obj-sn-model.webp", "sn. logo in 3D", "My logo as a black liquid 3D shape. Blender, 2026.", "sn", "sn."], ["objects/obj-pillow.webp", "sn. velvet pillow", "A velvet pillow from the end of my showreel. Blender.", "sn", "sn."], ["objects/obj-dormant-pills.webp", "Dormant, capsules", "Capsules I made for Dormant magazine, 2026.", "dormant", "Dormant"], ["objects/obj-vata-cushion.webp", "VATA, cushion", "A cushion from the VATA logo animation.", "sn", "VATA"], ["objects/obj-globe.webp", "sn. chrome globe", "Chrome globe from my showreel. Blender.", "sn", "sn."]].forEach(x => all.push([D + x[0], x[1], '', x[2], x[3], '3D + motion', x[4] || undefined]));
  all.push([D + '34-pink-keyboard.mp4', 'Pink keyboard', '', 'A glossy pink keyboard with stickers from my projects. 3D loop made in Blender for my showreel, 2026.', 'sn', '3D + motion', 'sn.'], ['w/dropset/48-chrome-tree.mp4', '3D loop, chrome logo and tree', '', 'The chrome Dropset logo flying out of a green Christmas tree. 3D loop made in Blender, December 2026.', 'dropset', '3D + motion']);   /* 15:56 Sofia picked these two in her 3D + motion picker */
  if (!all.find(it => it[0] === 'w/typeg/07-get-in-touch.jpg')) all.push(['w/typeg/07-get-in-touch.jpg', 'Get in touch', '', 'Type G press kit, 2025. The contact page.', 'typeg']);   /* 14:52 Sofia picked this page for Editorial */
  const kind = it => it[5] ? it[5] : it[4] === 'dropset' ? (/led-screen/.test(it[0]) ? 'DJ screens' : /3d-loop/.test(it[0]) ? '3D + motion' : 'Socials') : it[4] === 'toni' ? 'Web' : it[4] === 'typeg' || it[4] === 'burnamag' ? 'Editorial' : '3D + motion';
  const pick = ['01-led-screen-simone', '03-sorley-reel', '23-red-3d-loop-rings', '13-best-head-fly-in', 'site-recording', 'typeg/01-cover', 'typeg/02-logo', 'burnamag/01-front-cover', 'burnamag/04-spread', '09-name-dice.', '18-vata-puffy', '13-chaos-peace-film'];
  /* 13:35 Sofia: a picker for the pieces in the Selected work row. Her ticks are kept in this browser (kcPick) and replace the default list; the picker shows the list to copy so it can be made permanent */
  /* 14:17 Sofia: a picker for EVERY section. Her ticks are kept in this browser (kcSecs: section name -> ordered list of files) and replace the default lists; the picker shows the lists to copy so they can be made permanent */
  const NAMES = ['Selected work', 'DJ screens', '3D + motion', 'Socials', 'Editorial', 'Web'];
  let saved = {}; try { saved = JSON.parse(localStorage.getItem('kcSecs3') || '{}') || {}; const o = JSON.parse(localStorage.getItem('kcPick') || 'null'); if (o && o.length && !saved[NAMES[0]]) saved[NAMES[0]] = o; } catch (e) { saved = {}; }
  /* 14:52 Sofia sent her picks for every section from her picker: these are the lists now, in her order */
  const MINE = {"Selected work": ["dropset/01-led-screen-simone-liberali.mp4", "museum/13-best-head-fly-in.mp4", "dropset/03-sorley-reel.mp4", "dropset/17-led-screen-kaeru.mp4", "typeg/01-cover.jpg", "toni/site-recording.mp4", "dropset/23-red-3d-loop-rings.mp4", "others/34-pink-keyboard.mp4", "others/13-chaos-peace-film.mp4", "dropset/09-led-screen-crusy-3d-stage.mp4", "typeg/02-logo-behind-decks.jpg", "burnamag/01-front-cover.jpg", "dropset/24-red-3d-loop-letter-wall.mp4", "museum/06-zone-i-told-them.jpg", "burnamag/04-spread-its-plenty.jpg", "dropset/20-led-screen-crusy-type.mp4", "dropset/12-winter-barcelona-reel.mp4", "others/01-dormant-cover.jpg", "dropset/21-led-screen-mecha.mp4", "others/09-name-dice.mp4"], "DJ screens": ["dropset/01-led-screen-simone-liberali.mp4", "dropset/17-led-screen-kaeru.mp4", "dropset/18-led-screen-sorley.mp4", "dropset/09-led-screen-crusy-3d-stage.mp4", "dropset/19-led-screen-fran-hernandez.mp4", "dropset/02-led-screen-3d-room.mp4", "dropset/20-led-screen-crusy-type.mp4", "dropset/21-led-screen-mecha.mp4", "dropset/22-led-screen-val-thorens-type.mp4", "dropset/23-red-3d-loop-rings.mp4", "dropset/24-red-3d-loop-letter-wall.mp4", "dropset/25-red-3d-loop-jelly-snowboards.mp4"], "3D + motion": ["dropset/48-chrome-tree.mp4", "others/objects/obj-sn-avatar-2.webp", "others/13-chaos-peace-film.mp4", "others/objects/obj-dice.webp", "museum/13-best-head-fly-in.mp4", "others/objects/obj-dormant-house.webp", "others/34-pink-keyboard.mp4", "dropset/24-red-3d-loop-letter-wall.mp4", "others/objects/obj-spiky-frame.webp", "others/09-name-dice.mp4", "others/objects/obj-metal-shape.webp", "museum/05-zone-love-damini.jpg", "others/objects/obj-sn-model.webp", "others/21-sn-pillows-falling.mp4", "others/objects/obj-dormant-pills.webp", "museum/17-best-garden-pool.mp4", "others/objects/obj-globe.webp", "others/15-name-sweets.mp4", "dropset/09-led-screen-crusy-3d-stage.mp4", "others/objects/obj-museum-head.webp", "others/10-name-dice-wall.mp4", "others/objects/obj-museum-angel.webp", "others/14-chaos-peace-letters.mp4", "others/objects/obj-pillow.webp", "museum/06-zone-i-told-them.jpg"], "Socials": ["dropset/c-sorley-01.jpg", "dropset/03-sorley-reel.mp4", "dropset/c-simone-liberali-01.jpg", "dropset/04-simone-liberali-reel.mp4", "dropset/c-sera-de-villalta-01.jpg", "dropset/05-val-thorens-gta-reel.mp4", "dropset/c-val-thorens-01.jpg", "dropset/r-coming-soon.mp4", "dropset/c-mecha-01.jpg", "dropset/11-crusy-reel.mp4", "dropset/c-three-strips-24-10-01.jpg", "dropset/39-post-red-flyer-24-10.jpg", "dropset/r-red-recap.mp4", "dropset/c-recap-24-10-01.jpg", "dropset/p-tonight-24-10.jpg", "dropset/s-24-10-2.mp4", "dropset/g-26-crusy-meet-the-artist-red-scribble.jpg", "dropset/g-15-fran-hernandez-film-credits-24-10.jpg", "dropset/c-neon-21-11-01.jpg", "dropset/41-thank-you-21-11-reel.mp4", "dropset/s-drop-2-sold-out.mp4", "dropset/g-21-dress-up-show-up-21-11.jpg", "dropset/43-barcelona-luz-de-gas-reel.mp4", "dropset/c-roro-tiramisu-01.jpg", "dropset/s-madrid-30-10.mp4", "dropset/s-val-thorens-abstract-1.mp4", "dropset/12-winter-barcelona-reel.mp4", "dropset/47-story-loud-year-done.jpg", "dropset/s-xmas-video-1.mp4", "dropset/s-xmas-10.jpg", "dropset/s-xmas-11.jpg"], "Editorial": ["typeg/01-cover.jpg", "typeg/02-logo-behind-decks.jpg", "typeg/03-bio.jpg", "typeg/04-media-showcase.jpg", "typeg/05-promo-cassettes.jpg", "typeg/06-resources.jpg", "typeg/08-closing-page.jpg", "burnamag/01-front-cover.jpg", "burnamag/04-spread-its-plenty.jpg", "burnamag/02-spread-portrait-lyrics.jpg", "burnamag/05-spread-london-stadium.jpg", "burnamag/07-back-cover.jpg", "burnamag/03-spread-love-damini.jpg", "burnamag/06-spread-the-rise.jpg", "burnamag/08-promo-poster.jpg", "others/01-dormant-cover.jpg", "others/17-dormant-pages-16-17.jpg", "others/47-dormant-pages-30-31.jpg", "others/52-dormant-pages-40-41.jpg", "others/78-dormant-pages-98-99.jpg", "others/86-dormant-pages-114-115.jpg", "others/27-dormant-pages-82-83.jpg", "typeg/07-get-in-touch.jpg"], "Web": ["toni/site-recording.mp4", "toni/objects/obj-head-1.webp", "toni/11-work.jpg", "toni/objects/obj-cap-1.webp", "toni/12-about.jpg", "toni/objects/obj-phone-1.webp", "toni/15-project-dropset.jpg", "toni/objects/obj-logo-1.webp", "toni/13-video.jpg", "toni/objects/obj-light-1.webp", "toni/14-contact.jpg", "toni/objects/obj-glasses-1.webp", "toni/18-home-light.jpg", "toni/objects/obj-head-3.webp", "toni/19-phone-home.jpg", "toni/17-project-la-velada.jpg", "toni/objects/obj-head-5.webp", "toni/20-phone-work.jpg", "toni/16-project-shark.jpg", "toni/21-phone-project.jpg"]};
  const lists = {}; for (const n of NAMES) lists[n] = (saved[n] || MINE[n].map(f => 'w/' + f)).map(f => all.find(it => it[0] === f)).filter(Boolean); window.kcGeo = () => [geo.R, W]; window.kcMiss = NAMES.flatMap(n => MINE[n].filter(f => !all.find(it => it[0] === 'w/' + f)));
  const first = lists[NAMES[0]];
  {
    const mk = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
    const ov = mk('div', 'pick'); ov.hidden = true; document.body.append(ov);
    const btn = mk('button', 'wp', 'Choose the pieces');   /* 14:52 her lists are in: the button is no longer shown (her own picker page on the Mac replaces it) */
    { const row = mk('p', 'wl', 'Layout '); [1, 2, 3].forEach(n => { const b = mk('button', 'wp' + (n === LAYM ? ' on' : ''), String(n)); b.onclick = () => { try { localStorage.setItem('kcLay', n); } catch (e) {} location.reload(); }; row.append(b); }); }
    let sel = {}, cur = NAMES[0], grid, tabs;
    const draw = () => { ov.querySelectorAll('.pk-t').forEach(b => { const n = sel[cur].indexOf(b.dataset.f); b.classList.toggle('on', n >= 0); b.querySelector('i').textContent = n >= 0 ? n + 1 : ''; }); ov.querySelector('.pk-n').textContent = sel[cur].length + ' picked'; tabs.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b.dataset.n === cur); b.textContent = b.dataset.n + ' ' + sel[b.dataset.n].length; }); ov.querySelector('textarea').value = NAMES.map(n => n + ':\n' + sel[n].join('\n')).join('\n\n'); };
    const tile = it => { const b = mk('button', 'pk-t'); b.dataset.f = it[0]; const im = mk('img'); im.loading = 'lazy'; im.alt = it[1]; im.src = it[0].replace(/\.mp4$/, '-poster.jpg'); b.append(im, mk('i'), mk('span', '', (it[6] || PP.PAGES[it[4]].name) + ' · ' + it[1] + (/\.mp4$/.test(it[0]) ? ' · video' : ''))); b.onclick = () => { const l = sel[cur], n = l.indexOf(it[0]); if (n >= 0) l.splice(n, 1); else l.push(it[0]); draw(); }; return b; };
    const fill = () => { grid.textContent = ''; const groups = cur === NAMES[0] ? NAMES.slice(1).map(n => [n, all.filter(it => kind(it) === n)]) : [['In this section now', all.filter(it => kind(it) === cur || sel[cur].includes(it[0]))], ['More you could add here', all.filter(it => kind(it) !== cur && !sel[cur].includes(it[0]))]];
      for (const [name, list] of groups) { if (!list.length) continue; grid.append(mk('h3', 'pk-s', name)); const g = mk('div', 'pk-g'); list.forEach(it => g.append(tile(it))); grid.append(g); } draw(); ov.scrollTop = 0; };
    btn.onclick = () => {
      if (!ov.firstChild) {
        const top = mk('div', 'pk-top'); top.append(mk('strong', 'pk-h', 'Pick the pieces for each section'), mk('span', 'pk-n'), mk('button', 'pk-b pk-clear', 'Clear this section'), mk('button', 'pk-b pk-reset', 'Back to my list'), mk('button', 'pk-b pk-save', 'Use my picks'), mk('button', 'pk-b pk-x', 'Close ×'));
        tabs = mk('div', 'pk-tabs'); NAMES.forEach(n => { const b = mk('button', 'pk-b'); b.dataset.n = n; b.onclick = () => { cur = n; fill(); }; tabs.append(b); }); top.append(tabs); ov.append(top);
        ov.append(mk('p', 'pk-p', 'Choose a section at the top. Tap a piece to pick it, tap again to drop it. The number is its place in the ring. Press "Use my picks" when all sections are right.'));
        grid = mk('div'); ov.append(grid);
        ov.append(mk('p', 'pk-p', 'Your picks stay in this browser. To make them the real lists for everyone, copy this and send it to me:')); const ta = mk('textarea'); ta.readOnly = true; ta.rows = 8; ov.append(ta);
        ov.querySelector('.pk-x').onclick = () => { ov.hidden = true; };
        ov.querySelector('.pk-clear').onclick = () => { sel[cur] = []; draw(); };
        ov.querySelector('.pk-reset').onclick = () => { try { localStorage.removeItem('kcSecs3'); localStorage.removeItem('kcPick'); } catch (e) {} location.reload(); };
        ov.querySelector('.pk-save').onclick = () => { try { localStorage.removeItem('kcPick'); localStorage.setItem('kcSecs3', JSON.stringify(sel)); } catch (e) {} location.reload(); };
      }
      sel = {}; NAMES.forEach(n => { sel[n] = lists[n].map(it => it[0]); }); cur = SECS[sec] ? SECS[sec][0] : NAMES[0]; fill(); ov.hidden = false;
    };
  }
  const SECS = NAMES.map(n => [n, lists[n]]).filter(s => s[1].length);
  /* 27.12 13:15 Sofia: the pieces must wrap round a cylinder (bent, not flat squares) and fade smoothly with depth, no pop. So the cards are real curved 3D surfaces in the same scene as the charm */
  let cards = [], rot = 0, vel = 0, sec = -1, drag = null, moved = 0, hov = null, down = null, items = [];
  const phone = () => innerWidth <= 760, loader = new THREE.TextureLoader(), ring = new THREE.Group(); scene.add(ring);
  const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
  const FS = 'uniform sampler2D map; uniform vec3 bg; uniform float fade, ar, has, lin; uniform vec2 cv, co; varying vec2 vUv; void main(){ vec2 u = vUv; if (!gl_FrontFacing) u.x = 1. - u.x; vec2 q = abs(vUv - .5) * vec2(ar, 1.), b = vec2(ar, 1.) * .5 - .028; if (length(max(q - b, 0.)) > .028) discard; u = co + (u - .5) * cv; vec4 t4 = texture2D(map, u); if (has > .5 && t4.a < .06) discard; if (lin > .5) t4.rgb = pow(t4.rgb, vec3(2.2)); vec3 c = mix(vec3(.02), t4.rgb, has); gl_FragColor = vec4(mix(bg, mix(c, bg, fade), has > .5 ? t4.a : 1.), 1.); \n#include <colorspace_fragment>\n }';
  const geo = { R: 0, h: 0 };
  /* 15:06 Sofia: it must be evident which piece the cursor is on. The piece comes forward, gets a little bigger, shows its full colour and has a soft neon lime glow behind it */
  let glowOn = null; const glow = new THREE.Mesh(undefined, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { k: { value: 0 }, sz: { value: new THREE.Vector2(1, 1) }, inn: { value: new THREE.Vector2(1, 1) }, pad: { value: .1 } }, vertexShader: VS, fragmentShader: 'uniform float k, pad; uniform vec2 sz, inn; varying vec2 vUv; void main(){ vec2 p = abs(vUv - .5) * sz; float d = length(max(p - inn * .5 + pad * .15, 0.)); float a = pow(1. - clamp(d / (pad * 1.1), 0., 1.), 2.2); gl_FragColor = vec4(.843, .953, .318, a * k * .95); }' })); glow.geometry = null; glow.visible = false; glow.renderOrder = 2; ring.add(glow);
  function shape(t) { const hh = t.h || geo.h, w = hh * t.ar, th = w / geo.R; if (t.m.geometry) t.m.geometry.dispose(); t.m.geometry = new THREE.CylinderGeometry(geo.R, geo.R, hh, 24, 1, true, -th / 2, th); t.m.material.uniforms.ar.value = t.ar; }
  /* 13:17 Sofia: "dont overlap". Every piece gets its own stretch of the ring: its width plus a gap. If one row is too short for them all, another row is added (and the pieces get a little smaller) */
  const RSEC = .37, ARS = {};
  function lay() { const ph = phone(), L2 = allMode && !ph && LAYM === 2, L3 = allMode && LAYM === 3; let R = ph ? W * .7 : L2 ? Math.min(W * .2, 4) : Math.min(W * .37, 7); const base = (ph ? 1.15 : 1.5) * (L2 ? .9 : L3 ? .64 : allMode && !focusP ? .68 : 1), TAU = Math.PI * 2; let rows = 1, h = base, sums;
    /* 15:13 Sofia: still not well organised as four staggered rows. Now: at most two rows (three on a phone), the pieces stand in straight columns, one kind of shape per row, every row at one height, equal steps round the ring */
    const n = cards.length; const sAr = cards.reduce((x, c) => x + c.ar, 0); rows = 1;   /* 19:32 Sofia: the phone showed scattered rows over the charm. One band there too, under the charm */ /* 28.12 Sofia: on the phone the ring ran far out of the frame. The whole ring now fits the screen; a long section gets up to three rows under the charm instead of a wider ring */ if (ph) { R = W * .43; const mh = allMode ? .5 : .62; while (rows < (allMode ? 2 : 3) && TAU * R * .84 / (sAr / rows) < mh) rows++; }
    /* 17:00 Sofia: one band of work like Web and Socials everywhere, two rows hide the keychain. A long section gets a wider ring instead of a second row */
    if (!ph && !allMode) R = Math.min(W * RSEC, 7);   /* 18:02 Sofia: every section's ring finishes in the same place, where Web finishes. One fixed radius; a long section gets smaller pieces instead of a wider ring */ else if (!ph && !L2) { const need = sAr * base * .62 / (TAU * .84); if (need > R) R = Math.min(need, W * .62); } const cols = Math.ceil(n / rows) || 1, cell = TAU / cols, order = sec === 2 ? cards.map((c, j) => j) : cards.map((c, j) => j).sort((p, q) => cards[q].ar - cards[p].ar || p - q), hr = [], ry = [];
    const groups = Array.from({ length: rows }, (x, r) => order.slice(r * cols, (r + 1) * cols).sort((p, q) => p - q));
    /* 29.12 Sofia: the two rows of Selected work on the phone were uneven, the second one half empty. The widest pieces now fill the upper row and all the others the lower one, split where both rows come out equally high, with one and the same gap everywhere */
    const even = ph && allMode && rows === 2; let eg = 0;
    if (even) { const C = TAU * R, A = order.map(j => cards[j].ar), all = A.reduce((x, y) => x + y, 0); eg = W * .036; let bk = 1, bd = 1e9, up = 0; for (let k = 1; k < n; k++) { up += A[k - 1]; const d = Math.abs((C - k * eg) / up - (C - (n - k) * eg) / (all - up)); if (d < bd) { bd = d; bk = k; } } groups[0] = order.slice(0, bk).sort((p, q) => p - q); groups[1] = order.slice(bk).sort((p, q) => p - q); }
    groups.forEach((g, r) => { const sa = g.reduce((x, j) => x + cards[j].ar, 0); hr[r] = Math.min(base, TAU * R * .84 / sa); if (ph && rows > 1) hr[r] = Math.min(hr[r], (allMode ? 2.2 : 3.2) / (rows * 1.22)); if (even) hr[r] = Math.min((TAU * R - g.length * eg) / sa, W * .19); });
    { const sp = even ? eg : Math.max(...hr) * .22; let tot = hr.reduce((x, y) => x + y, 0) + sp * (rows - 1), y = tot / 2; geo.tot = tot; hr.forEach((hh, r) => { ry[r] = y - hh / 2; y -= hh + sp; }); }
    if (even) { /* the ring stands a clear gap above the bottom text on every phone, short or tall */ const b = band(), sc = innerWidth / 390, more = Math.max(0, b.b - b.t - 390 * sc), D = VIEW / 2 / Math.tan(FOV * Math.PI / 360), c = Math.cos(.34), q = Math.sin(.34), ys = VIEW / 2 - (b.b - 17 * sc - more * .2) / innerHeight * VIEW; geo.yT = (ys * (D - R * c) + D * R * q) / (D * c + ys * q) + geo.tot / 2; } else geo.yT = -.2;
    h = Math.max(...hr); const re = R !== geo.R || h !== geo.h; geo.R = R; geo.h = h; geo.rows = rows; geo.W = W;
    /* 15:18 Sofia: equal cells left holes (a short row, narrow pieces in wide cells). Now every row is packed by the real widths with one equal gap all round */
    groups.forEach((g, r) => { const nh = hr[r], ws = g.map(j => nh * cards[j].ar / R), gp = (TAU - ws.reduce((x, y) => x + y, 0)) / g.length; let cur = r * gp * .5; g.forEach((j, k) => { const c = cards[j], ch = c.h !== nh; c.row = r; c.h = nh; c.ry = ry[r]; c.ta = cur + ws[k] / 2; cur += ws[k] + gp; if (c.a === undefined) c.a = c.ta; if (re || ch || !c.m.geometry) shape(c); }); }); }
  function size() { if (geo.W !== W) lay(); }
  function say(t) { if (!t && focusP) { wk.textContent = PP.PAGES[focusP].name + ' · ' + items.length + ' pieces'; wf.textContent = 'Press the charm to open the project. Press a piece to see it big.'; return; } if (!t) { wk.textContent = SECS[sec][0] + ' · ' + SECS[sec][1].length + ' pieces'; wf.textContent = sec ? 'Drag to spin. Press a piece to see it big and open its project.' : 'Press a charm to open its project. Press a piece to see it big.'; return; } wk.textContent = (t.it[6] || PP.PAGES[t.it[4]].name) + ' · ' + kind(t.it); wf.textContent = t.it[1]; }
  function unvid(t) { if (!t.v) return; t.v.pause(); t.v.removeAttribute('src'); t.v.load(); t.vt.dispose(); t.v = t.vt = null; t.m.material.uniforms.map.value = t.tex; t.m.material.uniforms.lin.value = 0; }
  function over(t) {
    if (t === hov) return; if (hov) unvid(hov); hov = t; say(t); stage.style.cursor = t ? 'pointer' : ''; if (!t) return; charm(idx[t.it[4] || 'sn']);   /* pieces without a project page of their own (Dormant, NOMA) belong to Everything else: its sn. charm hangs there */
    if (/\.mp4$/.test(t.it[0]) && !/tap/.test(t.it[2])) { const v = t.v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.crossOrigin = 'anonymous'; window.kcChain(v, t.it[0], 1);   /* 18:19 Sofia: no soft videos. The hovered piece plays the whole sharp file when there is one */ v.play().catch(() => {}); const vt = t.vt = new THREE.VideoTexture(v); vt.colorSpace = THREE.SRGBColorSpace; v.addEventListener('playing', () => { if (t.v === v) { t.m.material.uniforms.map.value = vt; t.m.material.uniforms.lin.value = 1; }   /* a playing video comes in un-decoded: without this it looked washed out and the wrong colour (Sofia 15:06) */ }, { once: true }); }
  }
  /* 16:22 Sofia: Editorial gets three titles under the ring; each opens its flipbook */
  const booksEl = $('#books'); for (const id of BOOK_ORDER) { const b = document.createElement('button'); b.textContent = BOOKS[id].name; b.type = 'button'; b.onclick = e => { e.stopPropagation(); PP.show(id); }; b.addEventListener('pointerdown', e => e.stopPropagation()); b.addEventListener('pointerup', e => e.stopPropagation()); booksEl.append(b); }
  function booksRow() { booksEl.hidden = SECS[sec][0] !== 'Editorial' || !!focusP; }
  function pickSec(i) {
    if (gateFn) { gateFn = () => doSec(i); [...secs.children].forEach((b, j) => b.classList.toggle('on', j === i)); return; }
    if (i === sec) { if (focusP) { focusP = null; fill(SECS[i][1]); } return; }
    if ((i === 0) !== allMode) { gateFn = () => doSec(i); gateTo = 0; [...secs.children].forEach((b, j) => b.classList.toggle('on', j === i)); over(null); return; }
    doSec(i);
  }
  function doSec(i) {
    sec = i; { const was = allMode; allMode = i === 0; if (was !== allMode) { cur = -1; active = null; layout(); chains.forEach(c => { c.x = c.hx; c.y = c.hy; c.vx = c.vy = 0; c.rl = c.lean; c.wr = c.wy = c.wt = 0; c.ya = c.ti = 0; c.s = allMode ? 1 : 0; }); } } [...secs.children].forEach((b, j) => b.classList.toggle('on', j === i)); over(null);
    focusP = null; fill(SECS[i][1]); booksRow();
  }
  /* 13:48 Sofia chose "each charm shows its own work": on selected work, pointing at a charm (or tapping it on a phone) turns the row into that project's pieces, bigger; pressing "Selected work" again brings the mix back */
  let focusP = null, ftimer = 0, filled = 0;
  window.kcFocus = id => { if (!allMode || busy() || id === focusP || !id) return; clearTimeout(ftimer); ftimer = setTimeout(() => { if (!allMode || id === focusP) return; const list = all.filter(it => it[4] === id).slice(0, 8); if (!list.length) return; focusP = id; rot = 0; vel = 0; over(null); fill(list); }, 160); };
  window.kcFocused = () => focusP;
  /* phones: the keychain and the ring are measured from the bottom text, so they are placed once more as soon as that text (and its font) is there */
  function settle() { if (!phone() || !allMode || focusP || !cards.length) return; if (Math.abs(band().b - (hub.b || 0)) > 1.5) layout(); geo.R = 0; lay(); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
  function fill(list) {
    for (const t of cards) { ring.remove(t.m); if (t.m.geometry) t.m.geometry.dispose(); t.m.material.dispose(); if (t.tex) t.tex.dispose(); }
    hov = null; items = list; geo.R = 0; filled = performance.now(); wasIn = true;
    cards = items.map((it, j) => { const vid = /\.mp4$/.test(it[0]);
      const mat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide, uniforms: { map: { value: null }, bg: { value: new THREE.Color() }, fade: { value: 1 }, ar: { value: 1.3 }, has: { value: 0 }, lin: { value: 0 }, cv: { value: new THREE.Vector2(1, 1) }, co: { value: new THREE.Vector2(.5, .5) } } });
      const t = { it, j, m: new THREE.Mesh(undefined, mat), a: undefined, ta: 0, row: 0, ar: ARS[it[0]] || 1.3, ph: j * 1.7, in: 0, z: 0, hv: 0, ok: 0 }; t.m.userData.t = t; t.m.geometry = null; t.m.visible = false;   /* a piece stays hidden until its picture is there, so no grey blocks flash */
      t.tex = loader.load(vid ? it[0].replace(/\.mp4$/, '-poster.jpg') : it[0], x => { x.colorSpace = THREE.SRGBColorSpace; t.ar = x.image.width / x.image.height || 1.3; if (sec === 2 && !focusP && !/\.(webp|png)$/.test(it[0])) { const nat = t.ar, sy = Math.min(1, nat / 1.6), py = /21-sn-pillows/.test(it[0]) ? .6 : /34-pink-keyboard/.test(it[0]) ? .7 : /48-chrome-tree/.test(it[0]) ? .22 : .5; t.ar = 1.6; mat.uniforms.cv.value.set(Math.min(1, 1.6 / nat), sy); mat.uniforms.co.value.set(.5, 1 - (py * (1 - sy) + sy / 2)); }   /* 15:56 Sofia: in 3D + motion every picture has the same wide shape in the ring (cut to fill); opened, it shows whole */ mat.uniforms.map.value = x; mat.uniforms.has.value = 1; if (sec !== 2 || focusP || /\.(webp|png)$/.test(it[0])) ARS[it[0]] = t.ar; t.ok = 1; shape(t); lay(); }, undefined, () => { t.bad = 1; });
      ring.add(t.m); return t; });
    lay(); say(); settle(); charm(idx[items[0][4] || 'sn']);
  }
  SECS.forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s[0]; b.onclick = () => pickSec(i); secs.append(b); });
  const busy = () => from || root.classList.contains('inproj') || document.querySelector('.plb:not([hidden])');
  const ease = x => x * x * (3 - 2 * x);
  let yo = 0, wasIn = true;
  function drawCloud(dt, t) {
    size(); if (!drag) { rot += vel * dt + (still ? 0 : hov ? .008 * dt : .05 * dt); vel *= Math.exp(-dt * 3); }
    cA.set(LOOK.light[0]).lerp(cB.set(LOOK.dark[0]), shade); yo += ((allMode ? 1 : 0) - yo) * Math.min(1, dt * 4); const gap = geo.h * 1.3, L2 = !phone() && LAYM === 2, L3 = LAYM === 3, yc = (phone() ? Math.max(-.85, (geo.tot || 0) / 2 - 1.4) * (1 - yo) + (L3 ? geo.yT + .75 : .55) * yo : .2 + yo * .5) - yo * (L2 ? .5 : L3 ? (phone() ? .75 : .5) : phone() ? 1.9 : 2.1); ring.position.x += ((L2 ? W * .15 : 0) * yo - ring.position.x) * Math.min(1, dt * 6); ring.rotation.x = L3 ? .34 * yo + .3 * (1 - yo) : 0;   /* 28.12 Sofia: every section's ring lies at the same angle as Selected work, and sits higher so it leaves a gap above the bottom text */
    /* 28.12 Sofia: the pieces popped in one by one. They now wait until the whole section has loaded and fade in together */ const allIn = cards.every(c => c.ok || c.bad) || performance.now() - filled > 8000; if (allIn !== wasIn) { wasIn = allIn; if (!hov) { if (allIn) { say(); settle(); } else wf.textContent = 'Loading'; } } const settling = performance.now() - filled < 1600; for (const c of cards) { c.m.visible = !!c.ok && allIn; if (c.ok && allIn) c.in += (1 - c.in) * Math.min(1, dt * 2.2); if (settling || c.in < .35) c.a = c.ta; else c.a += (c.ta - c.a) * Math.min(1, dt * 5);   /* while a section is still loading its pictures the pieces take their places unseen instead of sliding about */ const a = c.a + rot; c.z = Math.cos(a);
      c.m.rotation.y = a; c.m.position.y = yc + (c.ry || 0) + Math.sin(t * .5 + c.ph) * .03; c.hv += ((c === hov ? 1 : 0) - c.hv) * Math.min(1, dt * 9); c.m.scale.setScalar((.9 + .1 * c.in) * (1 + .1 * c.hv));
      const u = c.m.material.uniforms; u.bg.value.copy(cA); u.fade.value = Math.max(1 - c.in, (sec === 2 ? .93 : .82) * ease((1 - c.z) / 2)) * (1 - c.hv); }
    if (hov && glowOn !== hov) { glowOn = hov; const gh = hov.h || geo.h, pad = gh * .4, w = gh * hov.ar, th = (w + 2 * pad) / geo.R; if (glow.geometry) glow.geometry.dispose(); glow.geometry = new THREE.CylinderGeometry(geo.R * .992, geo.R * .992, gh + 2 * pad, 24, 1, true, -th / 2, th); const u = glow.material.uniforms; u.sz.value.set(w + 2 * pad, gh + 2 * pad); u.inn.value.set(w, gh); u.pad.value = pad; }
    if (glowOn && cards.includes(glowOn)) { glow.visible = glowOn.hv > .01 && !/\.(webp|png)$/.test(glowOn.it[0]); glow.rotation.copy(glowOn.m.rotation); glow.position.copy(glowOn.m.position); glow.scale.copy(glowOn.m.scale); glow.material.uniforms.k.value = glowOn.hv; } else glow.visible = false;   /* the further round the back, the more it melts into the page colour: one smooth curve, no step */
  }
  function pickAt(x, y) { ndc.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects([...cards.map(c => c.m), ...(allMode ? chains.map(c => c.tag.mesh) : active ? [active.tag.mesh] : [])], false)[0]; return h && h.object.userData.t && h.object.userData.t.z > -.25 ? h.object.userData.t : null; }
  /* 29.12 Sofia: on the phone a tap sometimes opened a completely different project. A tap between two pieces, or on a faded piece at the back, was handed to the nearest charm up to 70 pixels away. Now a tap opens only what is under the finger: a charm or a piece (at the back too, as long as it can really be seen), or else the closest one within 14 pixels; anything further away opens nothing */
  let downC = null; window.tapC = () => downC;
  function tapAt(x, y) {
    const ms = [...cards.filter(c => c.m.visible).map(c => c.m), ...(allMode ? chains.map(c => c.tag.mesh) : active ? [active.tag.mesh] : [])];
    const at1 = (px, py) => { ndc.set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(ms, false)[0]; return h ? h.object.userData : null; }, front = u => u && (u.c || u.t.z > -.25);
    const d = at1(x, y); if (front(d) || (d && d.t.m.material.uniforms.fade.value < .75)) return d; for (const q of [5, 10, 14]) for (let k = 0; k < 12; k++) { const u = at1(x + q * Math.cos(k * Math.PI / 6), y + q * Math.sin(k * Math.PI / 6)); if (front(u)) return u; }
    return {};
  }
  addEventListener('pointerdown', e => { moved = 0; drag = down = downC = null; if (busy() || e.button || (e.target.closest && e.target.closest('header,#wfoot,#secs,#foot,.plb,#proj,.pick'))) return; const q = e.pointerType === 'mouse' ? { t: pickAt(e.clientX, e.clientY) } : tapAt(e.clientX, e.clientY); down = q.t ? { t: q.t, items, name: focusP ? PP.PAGES[focusP].name : SECS[sec][0], y: e.clientY } : null; downC = q.c || null; if (down) e.stopPropagation(); drag = { x: e.clientX, r: rot, t: performance.now(), lx: e.clientX }; }, true);
  addEventListener('pointermove', e => { if (busy()) return; if (!drag) { if (e.pointerType === 'mouse') over(e.target === stage || stage.contains(e.target) ? pickAt(e.clientX, e.clientY) : null); return; } if (hold && hold.go) { drag = null; return; } const dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx), down ? Math.abs(e.clientY - down.y) - 4 : 0); if (hold && moved < 6) return; rot = drag.r + dx / (innerWidth * .32); const n = performance.now(); vel = (e.clientX - drag.lx) / (innerWidth * .32) / Math.max(.008, (n - drag.t) / 1000) * .5; drag.lx = e.clientX; drag.t = n; });
  addEventListener('pointerup', e => { const t = down; down = drag = null; if (t && moved < 6 && !busy()) { over(null); oneTap(); PP.piece(t.items, t.t.j, t.name); } }); addEventListener('pointercancel', () => { down = drag = downC = null; });
  addEventListener('wheel', e => { if (busy()) return; vel += clamp((e.deltaY + e.deltaX) * .004, -1.2, 1.2); }, { passive: true });
  addEventListener('keydown', e => { if (busy()) return; if (e.key === 'ArrowRight') vel += 1.4; else if (e.key === 'ArrowLeft') vel -= 1.4; else if (e.key === 'ArrowDown') pickSec((sec + 1) % SECS.length); else if (e.key === 'ArrowUp') pickSec((sec + SECS.length - 1) % SECS.length); });
  window.fit = () => {}; pickSec(0); window.cloud = drawCloud;
  window.demo2 = { to: pickSec, spin: r => { rot = r; }, get cards() { return cards; } };
}
let last = 0, acc = 0, slow = 0;
function loop(n) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (n - last) / 1000); last = n; if (document.hidden || from || (touch && window.frameElement && window.frameElement.hidden)) return;
  slow = dt > .06 ? slow + 1 : Math.max(0, slow - 2); if (slow > 60 && sharp > 1.5) { sharp = sharp > 2 ? 2 : 1.5; slow = 0; layout(); }   /* only a really struggling device (under 17 frames a second) loses pixels, and never below 1.5: a phone held at 30 frames a second used to drop to 1 and look blurry */   /* an older computer gets fewer pixels, not a stutter */
  acc += dt; while (acc >= STEP) { step(STEP); acc -= STEP; } ptr.vx *= Math.exp(-dt * 14); ptr.vy *= Math.exp(-dt * 14);
  paint(dt); place(); label(); window.cloud(dt, n / 1000); renderer.render(scene, camera);
}
addEventListener('resize', () => { layout(); paint(0); place(); renderer.render(scene, camera); });
window.demo = { chains, ptr, step, place, label, scene, camera, renderer, run(s) { for (let i = 0; i < s / STEP; i++) step(STEP); }, draw(dt = 0) { paint(dt); place(); label(true); window.cloud(dt, 0); renderer.render(scene, camera); } };
paint(1); place(); renderer.render(scene, camera); window.ready = 1;
if (!test) requestAnimationFrame(n => { last = n; loop(n); });
