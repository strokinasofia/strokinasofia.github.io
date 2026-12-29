// First sn. avatar as a live object: smooth hair and skin, glossy lips, shield glasses, jacket in short glossy fur (thin layers).
import {mountObject} from './live-core.js';

const COMMON = `
varying vec3 vP,vN,vO;varying vec3 vA,vB;`;
// Five soft studio lights, each a real square panel: centre, right, up, half size, brightness.
const LIGHTS = `
uniform mat4 modelViewMatrix;uniform mat4 viewMatrix_;
struct Q{vec3 p,x,y;float s;vec3 e;};
const Q L[5]=Q[5](
  Q(vec3(-2.6629,2.4550,4.2246),vec3(.8384,-.0272,.5443),vec3(.2608,.8970,-.3569),1.3315,vec3(10.01,9.71,9.32)),
  Q(vec3(3.4823,.4296,3.7132),vec3(.7270,.0343,-.6858),vec3(-.0826,.9959,-.0378),1.6387,vec3(3.36,3.36,3.35)),
  Q(vec3(-3.4823,1.5548,-2.3834),vec3(-.5767,-.0408,.8159),vec3(.2605,.9374,.2310),1.0242,vec3(143.64)),
  Q(vec3(3.4823,1.5548,-2.3834),vec3(-.5767,.0408,-.8159),vec3(-.2605,.9374,.2310),1.0242,vec3(143.64)),
  Q(vec3(0.,3.9382,-.8286),vec3(-1.,0.,0.),vec3(0.,.2059,.9786),1.2290,vec3(55.66)));
const vec3 AMB=vec3(.405,.396,.3915);const vec3 EYE=vec3(0.,0.,6.35);
vec3 toObj(vec3 d){return d*mat3(modelViewMatrix);}
float seen(vec3 d){d=toObj(d);vec3 a=max(d,0.),b=max(-d,0.);return clamp(dot(a*a,vA)+dot(b*b,vB),0.,1.);}
vec2 cdf(vec2 x){return .5+.5*tanh(x*1.2);}
// share of the panel seen by a blurred mirror ray
float panel(Q q,vec3 P,vec3 r,float w){vec3 n=cross(q.x,q.y);float d=dot(r,n);if(abs(d)<1e-3)d=1e-3;float t=dot(q.p-P,n)/d;if(t<=0.)return 0.;vec3 h=P+r*t-q.p;vec2 u=vec2(dot(h,q.x),dot(h,q.y));float s=max(w*t,.01);vec2 c=cdf((q.s-u)/s)-cdf((-q.s-u)/s);return c.x*c.y;}
float soft(float c,float w){return c>w?c:c<-w?0.:(c+w)*(c+w)/(4.*w);}`;
const END = `
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;

const solid = T => (o) => new T.ShaderMaterial({side: o.two ? T.DoubleSide : T.FrontSide,
  uniforms: {base: {value: new T.Vector3(...o.c)}, k: {value: new T.Vector4(o.r, o.coat || 0, o.sss || 0, o.two ? 1 : 0)}},
  vertexShader: `attribute vec3 va,vb;${COMMON}
void main(){vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz+vec3(0.,0.,6.35);vN=mat3(modelViewMatrix)*normal;vO=position;vA=va;vB=vb;gl_Position=projectionMatrix*p;}`,
  fragmentShader: `${COMMON}
uniform vec3 base;uniform vec4 k;${LIGHTS}
void main(){vec3 n=normalize(vN),v=normalize(EYE-vP);if(k.w>.5&&!gl_FrontFacing)n=-n;float nv=max(dot(n,v),1e-3);
float a=k.x*k.x;vec3 r=reflect(-v,n);float so=k.y>.45?1.:seen(r),ao=seen(n);
float f=.04+(max(1.-k.x,.04)-.04)*pow(1.-nv,5.),fc=k.y*(.04+.93*pow(1.-nv,5.));
vec3 E=AMB*ao*(.45+.55*ao)*3.14159,S=AMB*so*f,C=AMB*so;vec3 wr=k.z*vec3(.32,.14,.08);
for(int i=0;i<5;i++){Q q=L[i];vec3 l=q.p-vP;float d2=dot(l,l);l/=sqrt(d2);vec3 ln=cross(q.x,q.y);float A=4.*q.s*q.s*abs(dot(l,ln))/d2,c=dot(n,l),sv=seen(l),w=q.s/sqrt(d2);sv*=.3+.7*sv;
E+=q.e*A*sv*vec3(soft(c,w+wr.r),soft(c,w+wr.g),soft(c,w+wr.b));
S+=q.e*f*so*(.62*panel(q,vP,r,a*1.1)+.38*panel(q,vP,r,a*2.6+.02))*smoothstep(-.1,.25,c+w);
C+=q.e*so*panel(q,vP,r,.003);}
vec3 col=base*E/3.14159*(1.-f);col+=base*base*(1.-ao)*E*.12;
gl_FragColor=vec4((col+S)*(1.-fc)+fc*C,1.);${END}`});

// One tile of fur seen from above: strand height, two lean values, a random value per strand.
function strands(T, N = 512, n = 72) {
  let s = 7; const rnd = () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
  const c = Array.from({length: n * n}, () => [rnd(), rnd(), .55 + .45 * rnd(), rnd(), rnd(), rnd()]), d = new Uint8Array(N * N * 4), k = n / N;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = (x + .5) * k, v = (y + .5) * k, i = u | 0, j = v | 0; let b = 9, w = c[0];
    for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const e = c[(j + q + n) % n * n + (i + p + n) % n], X = i + p + e[0] - u, Y = j + q + e[1] - v, D = X * X + Y * Y; if (D < b) { b = D; w = e; } }
    d.set([255 * w[2] * Math.max(0, 1 - b * 2.1), 255 * w[3], 255 * w[4], 255 * w[5]], 4 * (y * N + x)); }
  const t = new T.DataTexture(d, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

export const FUR = {len: .024, layers: 22, tile: 2.6, gain: 1, lean: .5};
export const mountSnAvatar = (el, o) => mountObject(el, o, {
  model: 'sn-avatar-mesh.json', light: 'sn-avatar-light.webp', tone: 'NeutralToneMapping', exposure: 1.1096, sharp: 1.5, fit: 1.02,
  build({T, parts, pose}) {
    const S = solid(T), mats = {skin: S({c: [.43, .268, .208], r: .5, sss: 1}), hair: S({c: [.335, .26, .17], r: .42, sss: .5}), lips: S({c: [.085, .004, .014], r: .3, coat: .2, sss: .3}),
      frame: S({c: [.006, .006, .007], r: .24, coat: .3, two: 1}), lens: S({c: [.012, .012, .015], r: .1, coat: .5, two: 1}), eye: S({c: [.6, .57, .54], r: .25}), iris: S({c: [.05, .035, .025], r: .2}), under: S({c: [.0015, .0015, .002], r: .95})}, made = Object.values(mats);
    for (const p of parts) { const g = p.geometry, q = g.attributes.uv, a = new Float32Array(3 * q.count), b = new Float32Array(3 * q.count);
      for (let i = 0; i < q.count; i++) { const x = Math.round(q.getX(i) * 65535 / 4), y = Math.round(q.getY(i) * 65535 / 4); for (let j = 0; j < 3; j++) { a[3 * i + j] = (x >> 5 * j & 31) / 31; b[3 * i + j] = (y >> 5 * j & 31) / 31; } }
      g.deleteAttribute('uv'); g.setAttribute('va', new T.BufferAttribute(a, 3)); g.setAttribute('vb', new T.BufferAttribute(b, 3));
      const m = new T.Mesh(g, mats[p.name === 'fur' ? 'under' : p.name]); m.scale.setScalar(p.scale); pose.add(m);
      if (p.name !== 'fur') continue;
      const n = FUR.layers, h = new T.InstancedBufferGeometry(); h.index = g.index; for (const k in g.attributes) h.setAttribute(k, g.attributes[k]);
      h.instanceCount = n; h.setAttribute('layer', new T.InstancedBufferAttribute(Float32Array.from({length: n}, (_, i) => (n - i) / n), 1)); h.boundingSphere = g.boundingSphere;
      const t = strands(T), f = new T.ShaderMaterial({alphaToCoverage: true, transparent: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor, uniforms: {fur: {value: t}, len: {value: FUR.len}, tile: {value: FUR.tile}, gain: {value: FUR.gain}, lean: {value: FUR.lean}},
        vertexShader: `attribute vec3 va,vb;attribute float layer;uniform float len;varying float vL;varying vec3 vM;${COMMON}
void main(){vec3 q=position+normal*len*layer;q.y-=len*.3*layer*layer;vec4 p=modelViewMatrix*vec4(q,1.);vP=p.xyz+vec3(0.,0.,6.35);vN=mat3(modelViewMatrix)*normal;vM=normal;vO=position;vA=va;vB=vb;vL=layer;gl_Position=projectionMatrix*p;}`,
        fragmentShader: `uniform sampler2D fur;uniform float len,tile,gain,lean;varying float vL;varying vec3 vM;${COMMON}${LIGHTS}
vec4 fetch(vec3 p,vec3 m,out vec3 e1,out vec3 e2){vec3 a=abs(m),X=dFdx(p),Y=dFdy(p);vec2 u,x,y;
if(a.z>=a.x&&a.z>=a.y){u=p.xy;x=X.xy;y=Y.xy;e1=vec3(1,0,0);e2=vec3(0,1,0);}else if(a.x>=a.y){u=p.zy+.37;x=X.zy;y=Y.zy;e1=vec3(0,0,1);e2=vec3(0,1,0);}else{u=p.xz+.71;x=X.xz;y=Y.xz;e1=vec3(1,0,0);e2=vec3(0,0,1);}
vec2 c=textureGrad(fur,u*tile*.13,x*tile*.13,y*tile*.13).yz;
c=textureLod(fur,u*tile*.11,4.5).yz-.5;u+=c*len*lean*4.*vL;
vec4 t=textureGrad(fur,u*tile,x*tile*.6,y*tile*.6);t.yz=(t.yz-.5)*.9+c*2.2;return t;}
void main(){vec3 e1,e2,m=normalize(vM);vec4 t=fetch(vO,m,e1,e2);
float a=(t.x-vL*.86);a=a/max(fwidth(a),.03)+.5;if(a<.05)discard;a=clamp(a,0.,1.);
vec3 g=normalize(m+(e1*t.y+e2*t.z)*1.1+vec3(0.,-.35,0.));g=normalize(mat3(modelViewMatrix)*g);vec3 n=normalize(vN),v=normalize(EYE-vP);
float tv=dot(g,v),dep=.12+.88*vL*vL;vec3 col=AMB*.012*dep*seen(n);
for(int i=0;i<5;i++){Q q=L[i];vec3 l=q.p-vP;float d2=dot(l,l);l/=sqrt(d2);float A=4.*q.s*q.s*abs(dot(l,cross(q.x,q.y)))/d2,sv=seen(l);
float th=dot(g,l)+tv,M=exp(-th*th*3.2),lv=dot(l,v),F=.04+.96*pow(1.-sqrt(max(.5+.5*lv,0.)),5.),z=smoothstep(-.35,.45,dot(n,l));
col+=q.e*A*sv*sv*z*M*F*.30*(.35+1.3*t.w)*dep*gain;}
gl_FragColor=vec4(col,a);${END}`});
      const w = new T.Mesh(h, f); w.scale.setScalar(p.scale); w.frustumCulled = false; w.renderOrder = 1; pose.add(w); made.push(t, f, h); }
    return made;
  }});
