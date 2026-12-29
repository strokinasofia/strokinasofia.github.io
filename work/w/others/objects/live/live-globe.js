// Live chrome globe: one sphere, two small pictures, lights placed as in the Blender scene.
// mountGlobe(element, {base:'path/', three:THREE}) -> {dispose, model, still}
export async function mountGlobe(el, {base = '', three: T, dpr = 2, spin = 0.12} = {}) {
  const r = new T.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'high-performance'});
  r.setPixelRatio(Math.min(devicePixelRatio || 1, dpr));
  r.toneMapping = T.AgXToneMapping; r.toneMappingExposure = 1;
  const cv = r.domElement; cv.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';
  const L = new T.TextureLoader(), [H, C] = await Promise.all(['globe-height.webp', 'globe-colour.webp'].map(f => L.loadAsync(base + f)));
  H.wrapS = C.wrapS = T.RepeatWrapping; H.anisotropy = 8; C.colorSpace = T.SRGBColorSpace;

  // Reflections: the three light panels and the soft sky of the Blender file (z up -> y up).
  const env = new T.Scene(), panels = [
    [260, [1, .95, .92], 1.3, 2.2, [-3.4, -2.6, 3.3], 1], [190, [.35, .55, 1], .7, 4, [3.3, 1.6, .6], 1], [150, [1, .1, .45], 1, 3, [-2.6, 2.2, -2.2], 1]];
  for (const [w, c, x, y, p, k] of panels) {
    const m = new T.Mesh(new T.PlaneGeometry(x, y), new T.MeshBasicMaterial({color: new T.Color(...c).multiplyScalar(k * w * .25 / (x * y)), side: T.DoubleSide, toneMapped: false}));
    m.position.set(p[0], p[2], -p[1]); m.lookAt(0, 0, 0); env.add(m);
  }
  const pm = new T.PMREMGenerator(r), tm = r.toneMapping; r.toneMapping = T.NoToneMapping;
  env.background = new T.Color(.02, .0008, .0044); const D = pm.fromScene(env, 0, .1, 100); env.background = null; // light only, no sky
  env.add(new T.Mesh(new T.SphereGeometry(40, 32, 32), new T.ShaderMaterial({side: T.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;void main(){float t=normalize(p).y*.5+.5;vec3 a=vec3(.04,.004,.01),b=vec3(.55,.42,.48),c=vec3(1.,.9,.92),d=vec3(.85,.62,.68);
      gl_FragColor=vec4(t<.5?mix(a,b,smoothstep(0.,.5,t)):t<.72?mix(b,c,smoothstep(.5,.72,t)):mix(c,d,smoothstep(.72,1.,t)),1.);}`})));
  const E = pm.fromScene(env, 0, .1, 100); r.toneMapping = tm;

  const sc = new T.Scene(); sc.environment = E.texture;
  const mat = new T.MeshPhysicalMaterial({roughness: .3, clearcoat: 1, clearcoatRoughness: .06});
  mat.onBeforeCompile = s => {
    s.uniforms.uH = {value: H}; s.uniforms.uC = {value: C}; s.uniforms.uD = {value: D.texture};
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform sampler2D uH;varying vec2 gU;varying vec3 gP;')
      .replace('#include <begin_vertex>', 'gU=uv;gP=normalize(position);vec3 transformed=gP*(1.-.055*texture2D(uH,uv).r);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
uniform sampler2D uH,uC,uD;uniform mat3 normalMatrix;varying vec2 gU;varying vec3 gP;float gM;`)
      .replace('#include <map_fragment>', `gM=smoothstep(.55,.75,texture2D(uH,gU).r);vec3 gC=texture2D(uC,gU).rgb;diffuseColor.rgb=mix(gC,vec3(.8,.78,.8),gM);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.3,.24,gM);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gM;')
      .replace('#include <normal_fragment_maps>', `{vec3 n=normalize(gP);float c=max(length(n.xz),.02);vec3 t=vec3(n.z,0.,-n.x)/c;vec3 b=cross(n,t);vec2 e=vec2(1./2048.,1./1024.);
float du=texture2D(uH,gU+vec2(e.x,0.)).r-texture2D(uH,gU-vec2(e.x,0.)).r,dv=texture2D(uH,gU+vec2(0.,e.y)).r-texture2D(uH,gU-vec2(0.,e.y)).r;
vec3 g=t*du*(-.055)/(2.*e.x*6.2832*c)+b*dv*(-.055)/(2.*e.y*3.1416);normal=normalize(normalMatrix*(n-g));}`)
      .replace('#include <clearcoat_normal_fragment_begin>', 'vec3 clearcoatNormal=normal;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=gC*.1*(1.-gM);')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=1.-gM;')
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\niblIrradiance=PI*textureCubeUV(uD,inverseTransformDirection(normal,viewMatrix),1.).rgb;')
      .replace('#include <tonemapping_fragment>', `#include <tonemapping_fragment>
vec3 k=pow(clamp(gl_FragColor.rgb,0.,1.),vec3(1./2.2));k=clamp((k-.42)*1.2+.42,0.,1.);gl_FragColor.rgb=pow(k,vec3(2.2));`);
  };
  const ball = new T.Mesh(new T.SphereGeometry(1, ...(innerWidth < 768 ? [576, 288] : [960, 480])), mat), pose = new T.Group(); pose.add(ball); sc.add(pose);
  ball.quaternion.copy(new T.Quaternion().setFromRotationMatrix(blend(T)));
  const cam = new T.PerspectiveCamera(21.5, 1, 1, 30); cam.position.set(0, 0, 6.35);

  // Heavy, soft movement: the drag pushes a speed, the speed fades out, nothing snaps.
  const v = new T.Vector2(spin, 0), aim = new T.Vector2(), q = new T.Quaternion(), ax = new T.Vector3();
  let down = null, last = 0, raf = 0, on = true, calm = matchMedia('(prefers-reduced-motion: reduce)').matches; if (calm) v.x = 0;
  const pd = e => { down = {x: e.clientX, y: e.clientY, t: performance.now()}; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; };
  const mv = e => { if (!down) return; const t = performance.now(), k = 2.4 / cv.clientHeight, dt = Math.max(t - down.t, 8) / 1000;
    aim.set((e.clientX - down.x) * k / dt, (e.clientY - down.y) * k / dt).clampLength(0, 5); down = {x: e.clientX, y: e.clientY, t}; };
  const pu = () => { down = null; cv.style.cursor = 'grab'; };
  cv.addEventListener('pointerdown', pd); cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', pu); cv.addEventListener('pointercancel', pu);
  const size = () => { const w = el.clientWidth, h = el.clientHeight || w; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 2 * Math.atan(Math.tan(.1876) * h / w) * 57.2958 : 21.5; cam.updateProjectionMatrix(); };
  const draw = () => r.render(sc, cam);
  const tick = t => { raf = on ? requestAnimationFrame(tick) : 0; const dt = Math.min((t - last) / 1000, .05); last = t;
    if (down && t - down.t > 60) aim.multiplyScalar(Math.exp(-dt * 14));
    const go = down ? aim : ax.set(calm ? 0 : spin, 0, 0);
    v.x += (go.x - v.x) * (1 - Math.exp(-dt * (down ? 12 : 1.6))); v.y += (go.y - v.y) * (1 - Math.exp(-dt * (down ? 12 : 1.6)));
    const s = v.length(); if (s > 1e-4) pose.quaternion.premultiply(q.setFromAxisAngle(ax.set(v.y / s, v.x / s, 0), s * dt)); draw(); };
  const ro = new ResizeObserver(() => { size(); draw(); }), io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } });
  el.append(cv); size(); ro.observe(el); io.observe(el);
  return {model: pose, renderer: r, still(b) { spin = b ? 0 : spin; v.set(0, 0); on = !b; if (b) { cancelAnimationFrame(raf); raf = 0; pose.quaternion.identity(); draw(); } },
    dispose() { on = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); cv.remove(); ball.geometry.dispose(); mat.dispose(); H.dispose(); C.dispose(); E.dispose(); D.dispose(); pm.dispose(); r.dispose(); }};
}
// Start pose of the Blender object (Euler XYZ, frame 8) turned into y-up space.
function blend(T) {
  const e = new T.Matrix4().makeRotationFromEuler(new T.Euler(.17471784, .34897619, -1.57025564, 'ZYX')), B = new T.Matrix4().set(1,0,0,0, 0,0,1,0, 0,-1,0,0, 0,0,0,1);
  return B.clone().multiply(e).multiply(B.clone().transpose());
}
