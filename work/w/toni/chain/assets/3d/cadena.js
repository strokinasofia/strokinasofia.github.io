/* La cadena de la portada: física sencilla (Verlet) y dibujo con three.js */
import * as THREE from 'three';
import { metal, cabeza, movil, flash, logo, gafas, gorra, studio } from './colgantes.js';

const stage = document.getElementById('inicio');
const canvas = document.getElementById('chain');
const tip = document.getElementById('tip');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const out = u => { let w = window; for (let n = 0; n < 3; n++) { try { w = w.parent; if (w.__openOut) { w.__openOut(u); return; } } catch (e) { break; } } window.open(u, '_blank', 'noopener'); };   /* 28.12 Sofia: links did nothing inside the site. They are handed up to the site's own page, which is the one allowed to open them */
const go = hash => () => { out('https://toninovielli.com/#' + hash); };   /* in the portfolio, a charm opens that part of his live site */

/* Qué cuelga, en orden, y qué hace al pulsarlo */
const COLGANTES = [
  { id: 'gorra', make: gorra, name: 'Cap', does: 'Contact', act: go('contacto'), size: 1.08, len: .8, half: .95, links: 2, yaw: -.42 },
  { id: 'movil', make: null, name: 'Phone', does: 'Watch the videos', act: go('video'), size: 1.12, len: 1.5, half: .66, links: 5, yaw: .38 },
  { id: 'cabeza', make: cabeza, name: 'Toni', does: 'About him', act: go('sobre-mi'), size: 1.32, len: 1.5, half: 1, links: 2, yaw: -.42 },
  { id: 'logo', make: logo, name: '@toninovielli', does: 'Open Instagram', act: () => out('https://www.instagram.com/toninovielli'), size: .84, len: 1.6, half: .98, links: 4, yaw: .32 },
  { id: 'flash', make: flash, name: 'Flash', does: 'Lights on or off', act: () => { burst = 1; window.luz.flash(); }, size: 1.14, len: 1.25, half: .88, links: 4, yaw: .4, back: 2.74 },
  { id: 'gafas', make: gafas, name: 'Shades', does: 'See the work', act: go('trabajo'), size: 1.05, len: .6, half: .98, links: 5, yaw: -.42 }
];
const phone = COLGANTES.find(c => c.id === 'movil');

const VIEW = 10;                       /* alto del escenario en unidades 3D */
const FOV = 22;
const STEP = 1 / 120;
let burst = 0;

const oval = (pitch, wire) => {
  const h = pitch / 2 + wire, r = pitch * .36, s = h - r, pts = [];
  for (let i = 0; i <= 16; i++) { const a = -Math.PI / 2 + i / 16 * Math.PI; pts.push(new THREE.Vector3(s + Math.cos(a) * r, Math.sin(a) * r, 0)); }
  for (let i = 0; i <= 16; i++) { const a = Math.PI / 2 + i / 16 * Math.PI; pts.push(new THREE.Vector3(-s + Math.cos(a) * r, Math.sin(a) * r, 0)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true, 'centripetal'), 72, wire, 14, true);
};

/* Lo que ocupa un colgante al girar sobre sí mismo: fondo (far) y radio visto de frente (reach) */
const extent = (group, len) => {
  group.updateMatrixWorld(true);
  const inv = group.matrixWorld.clone().invert(), v = new THREE.Vector3();
  let far = 0, reach = 0;
  group.traverse(o => {
    const p = o.isMesh && o.geometry.attributes.position;
    if (!p) return;
    const mat = inv.clone().multiply(o.matrixWorld);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(mat); const side = Math.hypot(v.x, v.z); far = Math.max(far, side); reach = Math.max(reach, Math.hypot(side, v.y + len)); }
  });
  return { far, reach };
};

async function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 100);
  camera.position.z = VIEW / 2 / Math.tan(FOV / 2 * Math.PI / 180);
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 6, 8);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(matchMedia('(pointer:coarse)').matches ? 1024 : 2048);
  key.shadow.normalBias = .02;
  key.shadow.radius = 4;
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 6, bottom: -6, far: 30 });
  const pop = new THREE.PointLight(0xffffff, 0, 0, 1);
  scene.add(key, pop);

  const rooms = {};
  const lit = light => { scene.environment = rooms[light] ||= studio(renderer, light); };
  lit(window.luz.on);

  /* Pantalla del móvil: un vídeo de Toni, o una foto si no se puede reproducir */
  const photo = await new THREE.TextureLoader().loadAsync('assets/video/load-vito-uk.jpg').catch(() => new THREE.DataTexture(new Uint8Array([26, 47, 224, 255]), 1, 1));
  photo.needsUpdate = true;
  photo.colorSpace = THREE.SRGBColorSpace;
  const clip = Object.assign(document.createElement('video'), { crossOrigin: 'anonymous', src: 'assets/video/load-vito-uk.mp4', muted: true, loop: true, playsInline: true, preload: still ? 'none' : 'auto' });
  phone.make = () => movil(photo);

  const groups = await Promise.all(COLGANTES.map(c => c.make()));
  COLGANTES.forEach((c, i) => { c.group = groups[i]; Object.assign(c, extent(c.group, c.len)); c.spin = 0; c.turn = (c.back && window.luz.on ? c.back : c.yaw); scene.add(c.group); });
  if (!still) clip.addEventListener('playing', () => {
    const live = new THREE.VideoTexture(clip);
    live.colorSpace = THREE.SRGBColorSpace;
    phone.group.traverse(o => { if (o.material?.map === photo) { o.material.map = live; o.material.needsUpdate = true; } });
  }, { once: true });

  let tall = false, W = 0, scale = 1, chains = [], big, small;

  /* Monta las cadenas: una a lo ancho, o dos más cortas en vertical */
  const build = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    W = VIEW * w / h;
    tall = W < 9;
    scale = tall ? Math.min(.66, W / 9.2) : Math.min(1.1, Math.max(.6, W / 16.4));
    const pitch = W * (tall ? .08 : .0485), wire = pitch * .066, ids = [0, 1, 2, 3, 4, 5], every = tall ? 2 : 3;
    const y = tall ? 2.6 : 3.5, sag = tall ? 2.6 : 1.2;
    [big, small].forEach(m => { if (m) { scene.remove(m); m.geometry.dispose(); m.dispose(); } });
    let bigCount = 0, smallCount = 0;
    chains = [0].map(() => {
      const span = W + 1.2, L = span + 8 * sag * sag / (3 * span);
      const even = (ids.length - 1) * every % 2; /* para que los colgantes queden centrados */
      const n = 2 * Math.round((L / pitch - 1 + even) / 2) + 1 - even;
      const gap = L / n, nodes = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n, x = -span / 2 + span * t, k = still ? 1 : .15;
        nodes.push({ x, y: y - sag * 4 * t * (1 - t) * k, px: x, py: y - sag * 4 * t * (1 - t) * k, w: i && i < n ? 1 : 0 });
      }
      const hung = ids.map((id, j) => {
        const c = COLGANTES[id];
        c.seg = Math.round((n - 1) / 2 + (j - (ids.length - 1) / 2) * every);
        c.drop = c.seg % 2 ? .1 : .36;           /* los eslabones de canto son más bajos */
        c.pitch = .3 * scale;
        c.s = c.size * scale * (tall ? { cabeza: 1.02, gafas: .84 }[c.id] || 1 : 1);
        const x = (nodes[c.seg].x + nodes[c.seg + 1].x) / 2, y0 = nodes[c.seg].y - gap * c.drop;
        const links = tall ? Math.min(3, c.links) : c.links;
        c.rope = Array.from({ length: links + 2 }, (_, k) => {
          const yy = y0 - c.pitch * Math.min(k, links) - (k > links ? c.len * c.s : 0);
          return { x, y: yy, px: x - (still ? 0 : .006 * (j % 2 ? 1 : -1)), py: yy, w: k > links ? .3 : 1 };
        });
        smallCount += links;
        return c;
      });
      /* Cada colgante tiene su propio carril de profundidad, delante o detrás de la cadena grande:
         al cruzarse pasan uno por delante de otro y nunca se atraviesan */
      const thick = [0, 1, 2].map(k => 1.14 * Math.max(...COLGANTES.filter((_, i) => i % 3 === k).map(c => c.far * c.s)));
      const free = gap / 2 + .05, lane = [-free - 2 * thick[1] - thick[0], -free - thick[1], free + thick[2]];
      COLGANTES.forEach((c, i) => { c.z = lane[i % 3]; c.k = 1 - c.z / camera.position.z; });
      bigCount += n;
      return { nodes, gap, hung };
    });
    big = new THREE.InstancedMesh(oval(chains[0].gap, wire), metal.chain, bigCount);
    small = new THREE.InstancedMesh(oval(.3 * scale, .026 * scale), metal.chain, smallCount);
    big.castShadow = big.receiveShadow = small.castShadow = true;
    big.frustumCulled = small.frustumCulled = false;
    scene.add(big, small);
    for (let i = 0; i < (still ? 900 : 60); i++) physics();
  };

  /* Física */
  const pull = (a, b, d) => {
    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1e-4, sum = a.w + b.w;
    if (!sum) return;
    const k = (l - d) / l / sum;
    a.x += dx * k * a.w; a.y += dy * k * a.w;
    b.x -= dx * k * b.w; b.y -= dy * k * b.w;
  };
  const move = (p, damp) => {
    if (!p.w) return;
    const vx = (p.x - p.px) * damp, vy = (p.y - p.py) * damp;
    p.px = p.x; p.py = p.y;
    p.x += vx; p.y += vy - 26 * STEP * STEP;
  };
  const pointer = { x: 0, y: 0, sx: 0, inside: false };
  let held = null;
  const physics = () => {
    for (const { nodes, gap, hung } of chains) {
      nodes.forEach(p => move(p, .994));
      hung.forEach(c => c.rope.forEach((p, i) => { if (i) move(p, .996); }));
      if (held && hung.includes(held)) {
        const t = held.rope.at(-1);
        t.x += (pointer.x + held.ox - t.x) * .16; t.y += (pointer.y + held.oy - t.y) * .16;
      }
      for (let k = 0; k < 24; k++) {
        for (let i = 0; i < nodes.length - 1; i++) pull(nodes[i], nodes[i + 1], gap);
        for (const c of hung) {
          const a = nodes[c.seg], b = nodes[c.seg + 1], r = c.rope, top = r[0];
          top.x = (a.x + b.x) / 2; top.y = (a.y + b.y) / 2 - gap * c.drop;
          const ox = top.x, oy = top.y;
          pull(top, r[1], c.pitch);
          a.x += top.x - ox; b.x += top.x - ox; a.y += top.y - oy; b.y += top.y - oy;
          for (let i = 1; i < r.length - 1; i++) pull(r[i], r[i + 1], i === r.length - 2 ? c.len * c.s : c.pitch);
        }
        /* los vecinos se empujan; si se cruzan, el peso los devuelve a su sitio */
        if (!tall) for (let i = 0; i < hung.length - 1; i++) {
          const a = hung[i], b = hung[i + 1], p = a.rope.at(-1), q = b.rope.at(-1);
          const near = (a.half * a.s + b.half * b.s) * .9, dx = q.x - p.x, dy = (q.y - p.y) * .6, l = Math.hypot(dx, dy) || 1e-4;
          if (dx > 0 && l < near) { const f = (near - l) / l * .25; p.x -= dx * f; q.x += dx * f; }
        }
        /* los que comparten carril (cada tres) no llegan a tocarse */
        for (let i = 0; i < hung.length - 3; i++) {
          const a = hung[i], b = hung[i + 3], p = a.rope.at(-1), q = b.rope.at(-1);
          const near = a.reach * a.s + b.reach * b.s, dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1e-4;
          if (l < near) { const f = (near - l) / l * .5; p.x -= dx * f; p.y -= dy * f; q.x += dx * f; q.y += dy * f; }
        }
        for (const p of nodes) if (!p.w) { p.x = p.px; p.y = p.py; }
      }
    }
    for (const c of COLGANTES) {
      const t = c.rope.at(-1), aim = (c.back && window.luz.on ? c.back : c.yaw) + (pointer.inside && !still ? pointer.sx * .3 : 0);
      c.spin += ((aim - c.turn) * 14 + (t.x - t.px) / STEP * (c === held ? 5 : 1.1)) * STEP;
      c.spin *= .985;
      c.turn += c.spin * STEP;
    }
  };

  const m = new THREE.Matrix4(), pos = new THREE.Vector3(), q = new THREE.Quaternion(), roll = new THREE.Quaternion(), size = new THREE.Vector3();
  const X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);
  /* k compensa la perspectiva: en su carril, cada pieza se ve del mismo tamaño y en el mismo sitio */
  const place = (inst, i, a, b, turn, z = 0, k = 1) => {
    pos.set((a.x + b.x) / 2 * k, (a.y + b.y) / 2 * k, z);
    q.setFromAxisAngle(Z, Math.atan2(b.y - a.y, b.x - a.x)).multiply(roll.setFromAxisAngle(X, turn));
    inst.setMatrixAt(i, m.compose(pos, q, size.setScalar(k)));
  };
  const draw = () => {
    let i = 0, j = 0;
    for (const { nodes, hung } of chains) {
      for (let k = 0; k < nodes.length - 1; k++) place(big, i++, nodes[k], nodes[k + 1], k % 2 ? 1.36 : .14);
      for (const c of hung) {
        const r = c.rope, end = r[r.length - 2], t = r[r.length - 1];
        for (let k = 0; k < r.length - 2; k++) place(small, j++, r[k], r[k + 1], k % 2 ? .2 : 1.4, k ? c.z : 0, k ? c.k : 1);
        c.group.position.set(end.x * c.k, end.y * c.k, c.z);
        c.group.rotation.set(0, 0, Math.atan2(t.x - end.x, end.y - t.y));
        c.group.rotateY(c.turn);
        c.group.scale.setScalar(c.s * c.k);
      }
    }
    big.instanceMatrix.needsUpdate = small.instanceMatrix.needsUpdate = true;
    burst *= .9;
    const f = COLGANTES.find(c => c.id === 'flash');
    f.group.userData.glow(burst);
    pop.position.set(f.group.position.x, f.group.position.y - 1, f.group.position.z + 3);
    pop.intensity = burst * 60;
    if (hot) label(hot);
    renderer.render(scene, camera);
  };

  /* Puntero: arrastrar, balancear, pulsar */
  let hot = null, downAt = null;
  const read = e => {
    const r = canvas.getBoundingClientRect();
    pointer.sx = (e.clientX - r.left) / r.width * 2 - 1;
    pointer.x = pointer.sx * W / 2;
    pointer.y = (.5 - (e.clientY - r.top) / r.height) * VIEW;
  };
  const find = () => {
    let best = null, near = 1;
    for (const c of COLGANTES) {
      const a = c.rope.at(-2), t = c.rope.at(-1), dx = t.x - a.x, dy = t.y - a.y;
      const u = Math.min(1.75, Math.max(.2, ((pointer.x - a.x) * dx + (pointer.y - a.y) * dy) / (dx * dx + dy * dy)));
      const d = Math.hypot(pointer.x - a.x - dx * u, pointer.y - a.y - dy * u) / (c.half * c.s);
      if (d < near) { near = d; best = c; }
    }
    return best;
  };
  const label = c => {
    const t = c.rope.at(-1), w = stage.clientWidth, h = stage.clientHeight;
    const x = (t.x / W + .5) * w + c.half * c.s * h / VIEW * .55, y = (.5 - (t.y - c.len * c.s * .45) / VIEW) * h;
    tip.style.transform = `translate(${Math.min(w - tip.offsetWidth - 12, x)}px, ${Math.min(h - tip.offsetHeight - 8, y)}px)`;
  };
  const point = c => {
    if (c === hot) return;
    hot = c;
    canvas.classList.toggle('hot', !!c);
    tip.classList.toggle('on', !!c);
    if (c) { tip.children[0].textContent = c.name; tip.children[1].textContent = c.does; label(c); }
  };
  canvas.addEventListener('pointerdown', e => {
    read(e);
    const c = find();
    if (!c) return;
    held = c;
    downAt = [e.clientX, e.clientY];
    const t = c.rope.at(-1);
    c.ox = t.x - pointer.x; c.oy = t.y - pointer.y;
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add('drag');
    if (e.pointerType === 'mouse') point(c);
  });
  canvas.addEventListener('pointermove', e => {
    read(e);
    pointer.inside = e.pointerType === 'mouse';
    if (!held && pointer.inside) point(find());
    if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 8) { downAt = null; point(null); }
  });
  const drop = e => {
    const c = held, tapped = downAt && e.type === 'pointerup';
    held = downAt = null;
    canvas.classList.remove('drag');
    if (c && tapped) c.act();
  };
  canvas.addEventListener('pointerup', drop);
  canvas.addEventListener('pointercancel', drop);
  canvas.addEventListener('pointerleave', () => { pointer.inside = false; if (!held) point(null); });

  addEventListener('luz', e => { lit(e.detail); });
  let was = '';
  new ResizeObserver(() => {
    const now = `${stage.clientWidth}x${stage.clientHeight}`;
    /* en el móvil, la barra del navegador cambia el alto: solo se rehace si cambia el ancho */
    if (!stage.clientWidth || now === was || (was && matchMedia('(pointer:coarse)').matches && now.split('x')[0] === was.split('x')[0])) return;
    was = now;
    build();
    draw();
  }).observe(stage);

  /* Solo trabaja mientras la portada está a la vista */
  let raf = 0, last = 0, debt = 0;
  const tick = now => {
    raf = requestAnimationFrame(tick);
    debt = Math.min(.05, debt + (now - last) / 1000);
    last = now;
    while (debt >= STEP) { physics(); debt -= STEP; }
    draw();
  };
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    if (e.isIntersecting) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
      if (!still) clip.play().catch(() => {});
    } else clip.pause();
  }).observe(stage);
  stage.dataset.ready = '1';
}

start().catch(error => {
  console.warn('Sin 3D, se muestra la imagen fija:', error);
  canvas.hidden = true;
  document.getElementById('still').hidden = false;
});
