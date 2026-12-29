// Shared viewer for the live objects: small GLB + one light picture, heavy soft drag, transparent background.
export async function mountObject(el, {base = '', three: T, dpr = 2, spin = 0.12} = {}, spec) {
  const r = new T.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'high-performance'});
  r.setPixelRatio(Math.min(Math.max(devicePixelRatio || 1, spec.sharp || 1), dpr)); r.toneMapping = T[spec.tone || 'AgXToneMapping']; r.toneMappingExposure = spec.exposure ?? 1;
  const cv = r.domElement; cv.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';
  const L = new T.TextureLoader(), load = async (f, o = {}) => { const t = await L.loadAsync(base + f); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return Object.assign(t, o); };
  const [parts, light, ...tex] = await Promise.all([spec.model ? fetch(base + spec.model).then(x => x.json()).then(j => j.v === 2 ? small(T, j) : glb(T, Uint8Array.from(atob(j.mesh), c => c.charCodeAt(0)).buffer)) : [], load(spec.light, {generateMipmaps: false, minFilter: T.LinearFilter}), ...(spec.textures || []).map(t => load(...[].concat(t)))]);

  // The light picture holds log2 values; unpack it to real brightness, then prefilter it for reflections.
  const rt = new T.WebGLRenderTarget(1024, 512, {type: T.HalfFloatType, depthBuffer: false}), sc = new T.Scene(), q2 = new T.Scene(), flat = new T.Camera();
  const un = new T.ShaderMaterial({uniforms: {t: {value: light}, k: {value: spec.power ?? 1}}, depthTest: false, toneMapped: false,
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D t;uniform float k;varying vec2 u;void main(){gl_FragColor=vec4(k*exp2(texture2D(t,u).rgb*16.-6.),1.);}'});
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), un); quad.frustumCulled = false; q2.add(quad);
  const tm = r.toneMapping; r.toneMapping = T.NoToneMapping; r.setRenderTarget(rt); r.render(q2, flat); r.setRenderTarget(null);
  rt.texture.mapping = T.EquirectangularReflectionMapping; const pm = new T.PMREMGenerator(r), E = pm.fromEquirectangular(rt.texture); r.toneMapping = tm;
  light.dispose(); un.dispose(); quad.geometry.dispose(); rt.dispose(); sc.environment = E.texture;

  const pose = new T.Group(); sc.add(pose);
  const g = spec.grade ?? [1.2, .42], pinv = {value: new T.Matrix3()}; // pinv: view space -> object space
  let made_ = 0; const wrap = (m, edit) => { const id = spec.light + made_++; m.customProgramCacheKey = () => id; m.onBeforeCompile = s => { s.uniforms.uInv = pinv; edit && edit(s);
    if (parts[0]?.geometry.attributes.ao) { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;varying float vAo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAo=ao;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAo;').replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n#ifdef RE_IndirectDiffuse\n{float o=clamp(vAo*1.08,0.,1.);iblIrradiance*=o/(1.-diffuseColor.rgb*(1.-o)*.85);radiance*=mix(o*o,o,.5);}\n#endif'); }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform mat3 uInv;')
      .replace('#include <tonemapping_fragment>', `#include <tonemapping_fragment>
{vec3 k=pow(clamp(gl_FragColor.rgb,0.,1.),vec3(1./2.2));k=clamp((k-${g[1].toFixed(3)})*${g[0].toFixed(3)}+${g[1].toFixed(3)},0.,1.);gl_FragColor.rgb=pow(k,vec3(2.2));}`); }; return m; };
  const made = spec.build({T, parts, tex, pose, wrap, E, scene: sc}) || [];
  const cam = new T.PerspectiveCamera(21.5, 1, 1, 30), fit = spec.fit ?? 1; cam.position.set(0, 0, 6.35);

  const v = new T.Vector2(), aim = new T.Vector2(), q = new T.Quaternion(), ax = new T.Vector3(), calm = matchMedia('(prefers-reduced-motion: reduce)').matches; v.x = calm ? 0 : spin;
  let down = null, last = 0, raf = 0, on = true, held = false;
  const pd = e => { down = {x: e.clientX, y: e.clientY, t: performance.now()}; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; };
  const mv = e => { if (!down) return; const t = performance.now(), k = 2.4 / cv.clientHeight, dt = Math.max(t - down.t, 8) / 1000;
    aim.set((e.clientX - down.x) * k / dt, (e.clientY - down.y) * k / dt).clampLength(0, 5); down = {x: e.clientX, y: e.clientY, t}; };
  const pu = () => { down = null; cv.style.cursor = 'grab'; };
  cv.addEventListener('pointerdown', pd); cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', pu); cv.addEventListener('pointercancel', pu);
  const size = () => { const w = el.clientWidth || 1, h = el.clientHeight || w, a = Math.tan(.1876) * fit; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = 2 * Math.atan(w < h ? a * h / w : a) * 57.2958; cam.updateProjectionMatrix(); };
  const m4 = new T.Matrix4(), draw = () => { pose.updateMatrixWorld(); pinv.value.setFromMatrix4(m4.copy(pose.matrixWorld).invert()); r.render(sc, cam); };
  const tick = t => { raf = on && !held ? requestAnimationFrame(tick) : 0; const dt = Math.min((t - last) / 1000, .05); last = t;
    if (down && t - down.t > 60) aim.multiplyScalar(Math.exp(-dt * 14));
    const gx = down ? aim.x : calm ? 0 : spin, gy = down ? aim.y : 0, f = 1 - Math.exp(-dt * (down ? 12 : 1.6)); v.x += (gx - v.x) * f; v.y += (gy - v.y) * f;
    const s = v.length(); if (s > 1e-4) pose.quaternion.premultiply(q.setFromAxisAngle(ax.set(v.y / s, v.x / s, 0), s * dt)); draw(); };
  const go = () => { if (on && !held && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const ro = new ResizeObserver(() => { size(); draw(); }), io = new IntersectionObserver(([e]) => { on = e.isIntersecting; go(); });
  size(); try { await r.compileAsync(sc, cam); } catch (e) {} // no hitch on the first turn
  el.append(cv); size(); ro.observe(el); io.observe(el);
  return {model: pose, renderer: r,
    still(b, x = 0, y = 0) { held = b; if (b) { cancelAnimationFrame(raf); raf = 0; pose.quaternion.setFromEuler(new T.Euler(x, y, 0)); draw(); } else go(); },
    dispose() { on = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); cv.remove(); for (const p of parts) p.geometry.dispose(); for (const t of tex) t.dispose(); for (const m of made) m.dispose(); E.dispose(); pm.dispose(); r.dispose(); }};
}
function glb(T, b) {
  const d = new DataView(b), n = d.getUint32(12, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 20, n))), o = 28 + n, A = {5120: Int8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array};
  const at = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], C = A[a.componentType], k = {SCALAR: 1, VEC2: 2, VEC3: 3}[a.type], s = v.byteStride ? v.byteStride / C.BYTES_PER_ELEMENT : k, x = new C(b, o + v.byteOffset, a.count * s);
    return s === k ? new T.BufferAttribute(x, k, !!a.normalized) : new T.InterleavedBufferAttribute(new T.InterleavedBuffer(x, s), k, 0, !!a.normalized); };
  return j.meshes[0].primitives.map(p => { const g = new T.BufferGeometry(), e = p.extras; g.setAttribute('position', at(p.attributes.POSITION)); g.setAttribute('normal', at(p.attributes.NORMAL));
    if (p.attributes.TEXCOORD_0 != null) g.setAttribute('uv', at(p.attributes.TEXCOORD_0)); g.setIndex(at(p.indices)); g.boundingSphere = new T.Sphere(new T.Vector3(), 2);
    return {name: j.materials[p.material].name, geometry: g, scale: e.scale, uv: e.uvo && {offset: e.uvo, scale: e.uvs}}; });
}

// Small packed mesh: deflated byte planes of 14-bit positions, 12-bit octahedral normals, soft contact shade, triangle list.
async function small(T, j) {
  const z = Uint8Array.from(atob(j.z), c => c.charCodeAt(0)), b = new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); let o = 0;
  const raw = n => { const a = new Uint16Array(n); for (let i = 0; i < n; i++) a[i] = b[o + i] | b[o + n + i] << 8; o += 2 * n; return a; }, run = n => { const a = raw(n), r = new Float32Array(n); for (let i = 0, v = 0; i < n; i++) r[i] = v += a[i] & 1 ? -(a[i] + 1) / 2 : a[i] / 2; return r; };
  return j.parts.map(([name, n, m, k = j.s, uv]) => { const N = j.n || 2047, C = [0, 0, 0, 0, 0].map(() => run(n)), [x, y, w, u, v] = C, s = j.ao === 0 ? null : run(n), U = uv && [run(n), run(n)], p = new Float32Array(3 * n), q = new Float32Array(3 * n), g = new T.BufferGeometry(), put = (a, b, c) => g.setAttribute(a, new T.BufferAttribute(b, c));
    for (let i = 0; i < n; i++) { p.set([x[i] * k, y[i] * k, w[i] * k], 3 * i); let a = u[i] / N, c = v[i] / N; const d = 1 - Math.abs(a) - Math.abs(c), e = Math.max(-d, 0); a += a >= 0 ? -e : e; c += c >= 0 ? -e : e; const l = Math.hypot(a, c, d); q.set([a / l, c / l, d / l], 3 * i); }
    const t = raw(m), f = new (n > 65535 ? Uint32Array : Uint16Array)(m); for (let i = 0, h = 0; i < m; i++) { f[i] = h - t[i]; if (!t[i]) h++; }
    put('position', p, 3); put('normal', q, 3); s && put('ao', s.map(e => e / 63), 1); if (U) { const t = new Float32Array(2 * n); for (let i = 0; i < n; i++) t.set([U[0][i] * 4 / 65535, U[1][i] * 4 / 65535], 2 * i); put('uv', t, 2); }
    g.setIndex(new T.BufferAttribute(f, 1)); g.boundingSphere = new T.Sphere(new T.Vector3(), 2);
    return {name, geometry: g, scale: 1, uv: uv || undefined, info: j}; });
}
