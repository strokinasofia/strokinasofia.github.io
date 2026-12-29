/* 16:56 Sofia: the magazines must look like the one on snsm.es: a real 3D book that levitates over a hard shadow, turns when dragged, and whose paper bends when a page is clicked.
   No pop-up, no buttons: the book sits inside its project page. Own code, three.js.
   A book is a list of single page pictures (w/books/<id>/p-NN.jpg). kind 'book' = sheets printed on both sides, the cover sits alone.
   kind 'deck' = wide pages printed on one side (a PDF made for screens): the turned page leaves, the next one stays in the middle. */
import * as THREE from './three.module.min.js';
const pp = (id, n) => Array.from({ length: n }, (x, i) => 'w/books/' + id + '/p-' + String(i + 1).padStart(2, '0') + '.jpg');
const SPREADS = 95;   /* Dormant comes as spread pictures (file limit of the site): left half = left page, right half = right page */
export const BOOKS = {
  dormant: { name: 'Dormant', sub: 'Magazine, issue 01, 2026. Designed by Sofia Nikol, Anastasiia Zarva and Mariia Burmistrova', kind: 'book', spine: 'DORMANT', ar: 638 / 900, pages: ['w/books/dormant/c-front.webp'].concat(Array.from({ length: SPREADS * 2 }, (x, i) => ['w/books/dormant/s-' + String((i >> 1) + 1).padStart(3, '0') + '.webp', i & 1 ? .5 : 0, i & 1 ? 1 : .5]), ['w/books/dormant/c-back.webp']) }   /* 17:07 Sofia: all pages, with the real back cover. Printed pages 42-43 and 56-57 stay out (her rule) */,
  typeg: { name: 'Type G', sub: 'Press kit, 2025. All 11 pages', kind: 'deck', ar: 1400 / 788, pages: pp('typeg', 11) },
  burnamag: { name: 'Burna Magazine', sub: 'Fanzine, 2024. All 16 pages', kind: 'book', ar: 705 / 1000, pages: pp('burnamag', 16) }
};
export const BOOK_ORDER = ['dormant', 'burnamag'].filter(id => BOOKS[id]);
const el = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s) e.textContent = s; return e; };
const SEG = 22, PI = Math.PI;
export function makeBook(id) {
  const b = BOOKS[id], deck = b.kind === 'deck', P = b.pages, L = deck ? P.length : Math.ceil(P.length / 2), max = deck ? L - 1 : L;
  const H = deck ? 1.3 : 1.7, W = H * b.ar, OVER = 1.9;   /* canvas height = OVER x the stage (CSS .bk3 canvas) */
  const stage = el('div', 'bk3'), cv = el('canvas'); stage.append(cv); stage.setAttribute('role', 'img'); stage.setAttribute('aria-label', b.name + ', a 3D magazine. Drag to turn it, click a page to flip it.');
  const R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setClearColor(0, 0); R.shadowMap.enabled = false;   /* 17:35 Sofia: no shadow */ R.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, .1, 60), rig = new THREE.Group(), bookG = new THREE.Group(); rig.add(bookG); scene.add(rig);
  const floorY = -H / 2 - .62, floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .2 })); floor.rotation.x = -PI / 2; floor.position.y = floorY; floor.visible = false;
  const sun = new THREE.DirectionalLight(0xffffff, 1); sun.position.set(2.6, 6.5, 1.6); sun.castShadow = false; sun.shadow.mapSize.set(2048, 2048); { const c = sun.shadow.camera; c.left = c.bottom = -4.5; c.right = c.top = 4.5; c.near = .5; c.far = 16; } sun.shadow.radius = 1; scene.add(sun);
  const mats = [], loader = new THREE.TextureLoader(), blank = new THREE.Color(deck ? 0x151516 : 0xdcdcdc);
  const mat = (side, p) => { const m = new THREE.MeshBasicMaterial({ color: p ? 0xbdbdbd : blank, side, shadowSide: THREE.DoubleSide }); m._p = Array.isArray(p) ? p[0] : p; mats.push(m); return m; };
  const texs = {}, paint = m => { if (m._done || !m._p) return; m._done = 1; (texs[m._p] = texs[m._p] || new Promise(ok => loader.load(m._p, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; ok(t); }))).then(t => { m.map = t; m.color.set(0xffffff); m.needsUpdate = true; }); };   /* one picture can serve two pages (spreads) */
  /* 18:32 Sofia: the sides of the closed magazine were grey until the pages were flipped. Every page now gets a tiny copy of its picture
     straight away (loaded one after the other, 96 px wide), so the edges show the page colours from the start; the sharp picture still comes when a page is near */
  const tiny = () => { const urls = [...new Set(mats.map(m => m._p).filter(Boolean))]; let k = 0;
    const next = () => { if (!alive || k >= urls.length) return; const u = urls[k++], im = new Image();
      im.onload = () => { const c = document.createElement('canvas'); c.width = 96; c.height = Math.max(8, Math.round(96 * im.height / im.width)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; mats.forEach(m => { if (m._p === u && !m.map) { m.map = t; m.color.set(0xffffff); m.needsUpdate = true; } }); next(); };
      im.onerror = next; im.src = u; };
    next(); next(); next(); };
  const sheets = [];
  for (let i = 0; i < L; i++) {
    const n = (SEG + 1) * 2, pos = new THREE.BufferAttribute(new Float32Array(n * 3), 3), uvF = new Float32Array(n * 2), uvB = new Float32Array(n * 2), idx = [];
    const pF = deck ? P[i] : P[2 * i], pB = deck ? null : P[2 * i + 1], rg = p => Array.isArray(p) ? [p[1], p[2]] : [0, 1], [f0, f1] = rg(pF), [b0, b1] = rg(pB);
    for (let k = 0; k <= SEG; k++) { const u = k / SEG, uf = f0 + (f1 - f0) * u, ub = b0 + (b1 - b0) * (1 - u); uvF.set([uf, 0, uf, 1], k * 4); uvB.set([ub, 0, ub, 1], k * 4); if (k < SEG) { const a = k * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const gF = new THREE.BufferGeometry(), gB = new THREE.BufferGeometry(); for (const [g, uv] of [[gF, uvF], [gB, uvB]]) { g.setAttribute('position', pos); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); }
    const fr = new THREE.Mesh(gF, mat(THREE.FrontSide, pF)), bc = new THREE.Mesh(gB, mat(THREE.BackSide, pB)); fr.castShadow = true; fr.frustumCulled = bc.frustumCulled = false;
    const g = new THREE.Group(); g.add(fr, bc); bookG.add(g); sheets.push({ g, pos, fr, bc, a: 0, shown: -9, z: 0 });
  }
  /* 18:33 Sofia: the printed Dormant has an open sewn binding (bare folded sections, glue, the name printed across them). Drawn on a strip that closes the hinge side of the block */
  const DZ = L > 40 ? .0035 : .007; let spine = null;
  if (b.spine) { const c = document.createElement('canvas'), cw = c.width = 320, ch = c.height = 1600, x = c.getContext('2d'), rnd = (i => () => (i = (i * 16807) % 2147483647) / 2147483647)(7);
    const draw = () => { x.fillStyle = '#f1f0ec'; x.fillRect(0, 0, cw, ch); const N = 12, sw = cw / N;
      for (let i = 0; i < N; i++) { const g = x.createLinearGradient(i * sw, 0, (i + 1) * sw, 0); g.addColorStop(0, 'rgba(0,0,0,.2)'); g.addColorStop(.14, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(255,255,255,.5)'); g.addColorStop(.86, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.24)'); x.fillStyle = g; x.fillRect(i * sw, 0, sw, ch);
        for (let k = 0; k < 5; k++) { x.fillStyle = 'rgba(60,60,64,' + (.05 + rnd() * .09) + ')'; x.fillRect(i * sw + sw * (.2 + rnd() * .6), 0, 1, ch); }
        for (let k = 0; k < 7; k++) { x.fillStyle = ['rgba(201,138,168,.5)', 'rgba(20,20,22,.4)', 'rgba(150,160,175,.4)'][k % 3]; x.fillRect(i * sw + sw * (.2 + rnd() * .6), rnd() * ch, 1.5, 30 + rnd() * 160); } }
      x.save(); x.translate(cw / 2, ch / 2); x.rotate(-Math.PI / 2); x.fillStyle = '#121212'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 150px "Archivo Expanded", Arial Black, sans-serif'; x.fillText(b.spine, 0, 8); x.restore();
      for (let k = 0; k < 9; k++) { const y = ch * (k + .5) / 9; x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(0, y - 9, cw, 18); x.fillStyle = 'rgba(0,0,0,.1)'; x.fillRect(0, y + 9, cw, 3); x.fillStyle = 'rgba(245,244,240,.9)'; for (let i = 0; i < N; i++) x.fillRect(i * sw + sw * .3, y - 3, sw * .4, 6); }
      tex.needsUpdate = true; };
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; draw(); if (document.fonts && document.fonts.load) document.fonts.load('900 150px "Archivo Expanded"').then(draw, () => {});
    const m = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }), mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, H), m); mesh.rotation.y = -PI / 2; bookG.add(mesh); spine = mesh; }
  /* 18:56 Sofia: glossy covers. The front of the first sheet and the back of the last one get a coated-paper shine: a sharp highlight and a soft wide one that travel over the cover as the magazine turns */
  const gloss = m => { m.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vGp;').replace('#include <project_vertex>', '#include <project_vertex>\nvGp = mvPosition.xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vGp;').replace('#include <opaque_fragment>', `vec3 gN = normalize(cross(dFdx(vGp), dFdy(vGp))); vec3 gV = normalize(-vGp); if (dot(gN, gV) < 0.) gN = -gN;
      vec3 gR = reflect(-gV, gN); float gB = gR.x * .8 + gR.y * .6;
      float gS = smoothstep(.1, .3, gB) * smoothstep(.62, .38, gB) * .36 + smoothstep(-.5, -.42, gB) * smoothstep(-.3, -.38, gB) * .14 + pow(1. - max(dot(gN, gV), 0.), 3.) * .22;
      outgoingLight = outgoingLight * 1.03 + vec3(gS);
      #include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'gloss'; m.needsUpdate = true; };
  if (!deck) { gloss(sheets[0].fr.material); gloss(sheets[L - 1].bc.material); }
  const shape = s => { const p = s.pos.array, tgt = s.i < cur ? PI : 0, dir = tgt > s.a ? 1 : -1, lag = dir * .75 * Math.sin(s.a), ds = W / SEG; let x = 0, z = 0;
    for (let k = 0; k <= SEG; k++) { if (k) { const u = (k - .5) / SEG, ang = Math.max(0, Math.min(PI, s.a - lag * Math.pow(u, 1.3))); x += ds * Math.cos(ang); z += ds * Math.sin(ang); } p.set([x, -H / 2, z, x, H / 2, z], k * 6); }
    s.pos.needsUpdate = true; s.shown = s.a; };
  let cur = 0, ux = 0, uy = 0, held = null, moved = 0, last = performance.now(), t0 = last, w = 0, h = 0, alive = true;
  sheets.forEach((s, i) => { s.i = i; shape(s); });
  const set = k => { cur = Math.max(0, Math.min(max, k)); sheets.forEach((s, i) => { if (Math.abs(i - cur) < 4) { paint(s.fr.material); paint(s.bc.material); } }); stage.dataset.cur = cur; };
  const fit = () => { const r = cv.getBoundingClientRect(); if (!r.width || (r.width === w && r.height === h)) return; w = r.width; h = r.height; R.setSize(w, h, false); cam.aspect = w / h; const tn = Math.tan(22.5 * PI / 180) * 2, d = Math.max(H * 1.5 * OVER / tn, (deck ? W * 1.3 : W * 2.3) / (tn * cam.aspect));   /* 17:07 Sofia: less empty space above and under the book */ cam.position.set(0, d * .16, d); cam.lookAt(0, .12, 0); cam.updateProjectionMatrix(); };
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  const hit = e => { const r = cv.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); sheets.forEach(s => { s.fr.geometry.computeBoundingSphere(); s.bc.geometry.computeBoundingSphere(); });   /* the paper is bent by hand, so its bounds must be refreshed or turned pages can't be clicked */
    const x = ray.intersectObjects(sheets.filter(s => s.g.visible).flatMap(s => [s.fr, s.bc]), false)[0]; return x ? bookG.worldToLocal(x.point.clone()).x : null; };
  stage.onpointerdown = e => { held = { x: e.clientX, y: e.clientY, ux, uy }; moved = 0; try { stage.setPointerCapture(e.pointerId); } catch (er) {} stage.classList.add('grab'); };
  stage.onpointermove = e => { if (!held) return; const dx = e.clientX - held.x, dy = e.clientY - held.y; moved = Math.max(moved, Math.hypot(dx, dy)); if (moved > 6 && (e.pointerType !== 'touch' || Math.abs(dx) > Math.abs(dy))) { uy = held.uy + dx * .008; ux = Math.max(-1.1, Math.min(1.1, held.ux + dy * .006)); } };
  stage.onpointerup = e => { if (!held) return; held = null; stage.classList.remove('grab'); if (moved < 7) { const x = hit(e); if (x !== null && !deck && (cur === 0 || cur === L) && Math.cos(rig.rotation.y) < 0) { flipOver(); set(cur === 0 ? 1 : L - 1); } else if (x !== null) set(cur + (deck || x > 0 ? (deck && x < W * .22 ? -1 : 1) : -1)); } };
  stage.onpointercancel = () => { held = null; stage.classList.remove('grab'); };
  /* 28.12 Sofia: after the last page, with the closed magazine turned round to its front cover, a click opened it from the back.
     A closed magazine seen from behind is the same object as one closed the other way and seen from the front. So when the closed magazine is turned round and clicked,
     it is re-read that way (nothing moves on screen) and then opens from the cover that was clicked */
  let zo = 0;
  const flipOver = () => { const toStart = cur === L; cur = toStart ? 0 : L; sheets.forEach((s, i) => { s.a = toStart ? 0 : PI; s.z = -(toStart ? i : L - 1 - i) * DZ; shape(s); });
    const sg = rig.rotation.y > 0 ? -1 : 1; rig.rotation.y += sg * PI; rig.rotation.z = -rig.rotation.z; uy += (toStart ? 1 : -1) + sg * PI; uy = Math.max(-.45, Math.min(.45, uy));   /* and as it opens it eases round to face the reader */
    bookG.position.x = toStart ? -W / 2 : W / 2; zo = (L - 1) * DZ; bookG.position.z = zo; };
  const tick = now => { if (!alive) return; requestAnimationFrame(tick); if (!stage.isConnected) { if (now - t0 > 4000) stop(); return; } if (!stage.offsetParent) return;
    fit(); const dt = Math.min(.05, (now - last) / 1000), t = (now - t0) / 1000; last = now; const k = 1 - Math.exp(-dt * 6);
    const shut = !deck && (cur === 0 || cur === L), end = !deck && cur === L;
    sheets.forEach((s, i) => { const tgt = i < cur ? PI : 0; s.a += (tgt - s.a) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(tgt - s.a) < .002) s.a = tgt; if (s.a !== s.shown) shape(s);
      const tz = -(i < cur ? cur - 1 - i : i - cur) * DZ; s.z += (tz - s.z) * k; s.g.position.z = s.z + (s.a > .02 && s.a < PI - .02 ? .02 : 0); if (deck) s.g.visible = s.a < PI * .97; });
    if (spine) { let zmin = 0; sheets.forEach(s => { if (s.z < zmin) zmin = s.z; }); const d = Math.max(.02, -zmin + .004); spine.scale.x = d; spine.position.set(cur > L / 2 ? .005 : -.005, 0, -d / 2 + .002); }
    const bx = deck ? -W / 2 : cur === 0 ? -W / 2 : end ? W / 2 : 0; bookG.position.x += (bx - bookG.position.x) * k; zo += (0 - zo) * k; bookG.position.z = zo;
    const ry = (shut ? (end ? .5 : -.5) : deck ? -.28 : -.1) + Math.sin(t * .7) * .05 + uy, rx = (shut ? .1 : -.34) + Math.sin(t * .9 + 1) * .03 + ux, rz = shut ? (end ? -.07 : .07) : 0;
    rig.rotation.y += (ry - rig.rotation.y) * k; rig.rotation.x += (rx - rig.rotation.x) * k; rig.rotation.z += (rz - rig.rotation.z) * k; rig.position.y = Math.sin(t * 1.1) * .05 + (shut ? .12 : 0);
    R.render(scene, cam); };
  const stop = () => { alive = false; R.dispose(); sheets.forEach(s => { s.fr.geometry.dispose(); s.bc.geometry.dispose(); for (const m of [s.fr.material, s.bc.material]) { if (m.map) m.map.dispose(); m.dispose(); } }); };
  set(0); requestAnimationFrame(tick); setTimeout(tiny, 900);
  stage._bk = { turn: d => set(cur + d), set, state: () => ({ cur, a: sheets.map(s => +s.a.toFixed(2)) }) };
  return stage;
}
