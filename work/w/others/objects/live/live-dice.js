// Live jelly die: a real refracting cube. Light is traced through the jelly, off the inner walls and the 21 pips.
import {mountObject} from './live-core.js';
const S = 1; // edge length in view units
const P = [[-.5,.25,.25],[-.5,-.25,.25],[-.5,0,0],[-.5,.25,-.25],[-.5,-.25,-.25],[-.25,.5,.25],[0,.5,0],[.25,.5,-.25],[.25,-.5,.25],[.25,-.5,-.25],[-.25,-.5,.25],[-.25,-.5,-.25],[0,0,.5],[-.25,.25,-.5],[-.25,0,-.5],[-.25,-.25,-.5],[.25,.25,-.5],[.25,0,-.5],[.25,-.25,-.5],[.5,-.25,-.25],[.5,.25,.25]];
const GL = `
varying vec3 dP;
const vec3 dT=vec3(.802,.4195,.5147);const vec3 dI=vec3(.1384,.0,.0252);
vec3 dEnv(vec3 l,float r){return textureCubeUV(envMap,normalize(transpose(uInv)*(transpose(dL)*l)),r).rgb;}
float dBox(vec3 p){vec3 q=abs(p)-.4;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.1;}
vec3 dNor(vec3 p){vec3 a=abs(p),q=max(a-.4,0.);if(dot(q,q)<1e-8)q=step(vec3(max(a.x,max(a.y,a.z))),a);return normalize(q)*sign(p);}
float dOut(vec3 o,vec3 d){vec3 t=(sign(d)*.5-o)/d;float x=min(t.x,min(t.y,t.z));for(int i=0;i<9;i++){vec3 p=o+d*x;float s=dBox(p);if(s<1e-4)break;x-=s/max(dot(dNor(p),d),.35);}return x;}
// pips are little domes sunk into the faces: sphere caps, radius .079, depth .055
vec4 dPip(vec3 o,vec3 d,float far){float b=far;vec3 n=vec3(0.);for(int i=0;i<21;i++){vec3 c=dC[i],u=step(.45,abs(c))*sign(c);vec3 m=c+u*.0292;vec3 e=o-m;float B=dot(e,d),D=B*B-dot(e,e)+.00709;if(D<=0.)continue;float t=-B-sqrt(D);if(t>.002&&t<b){vec3 h=o+d*t;if(dot(h,u)<=.5005){b=t;n=normalize(h-m);}}}return vec4(n,b);}
float dF(float c,float e){float g=e*e-1.+c*c;if(g<0.)return 1.;g=sqrt(g);float a=(g-c)/(g+c),b=(c*(g+c)-1.)/(c*(g-c)+1.);return .5*a*a*(1.+b*b);}
vec3 dInk(vec3 n,vec3 d,float s){vec3 r=reflect(d,n);float f=.04+.96*pow(1.-max(-dot(n,d),0.),5.);return dI*min(dEnv(n,1.),vec3(1.4))*.8+min(dEnv(r,.3)*f,vec3(.5))*s*.55;}
vec3 dShade(vec3 p,vec3 d){
  vec3 n=dNor(p);float f=dF(-dot(n,d),1.36),cf=dF(-dot(n,d),1.5);
  vec3 coat=dEnv(reflect(d,n),.05)*cf;
  for(int i=0;i<21;i++){vec3 c=dC[i],u=step(.45,abs(c))*sign(c);if(dot(p,u)>.48){float q=length(p-c-u*dot(p-c,u));if(q<.079){vec3 m=normalize(n-(p-c)*3.);return dInk(m,d,1.)+coat*.12;}}}
  vec3 col=coat+dEnv(reflect(d,n),.09)*f*(1.-cf)*.5,w=pow(dT,vec3(.3))*(1.-f)*(1.-cf),haze=pow(dT,vec3(.6))*(dEnv(n,1.)*.11+.10);
  col+=haze;w*=.92;vec3 o=p;d=refract(d,n,1./1.36);
  for(int i=0;i<7;i++){float x=dOut(o,d);vec4 h=dPip(o,d,x);if(h.w<x-.0005){vec3 hp=o+d*h.w;col+=w*(dInk(h.xyz,d,.7)+dT*dI*.8+dT*.055);return col;}
    o+=d*x;n=dNor(o);float c=dot(n,d),F=dF(c,1./1.36);
    if(F<1.){vec3 t=refract(d,-n,1.36);col+=w*pow(dT,vec3(.12))*(1.-F)*1.45*dEnv(t,.09);}
    w*=F*pow(dT,vec3(.62));if(max(w.r,w.g)<.012)break;col+=w*dT*.1;d=reflect(d,-n);o-=n*1e-4;}
  return col+w*dT*.3;}`;
export const mountDice = (el, o) => mountObject(el, o, {model: null, light: 'dice-light.webp', tone: 'NeutralToneMapping', exposure: .812, grade: [1, .42], fit: .7, sharp: 2,
  build({T, pose, wrap}) {
    // the die's own axes seen from the starting view (rows: right, up, towards you)
    const z = new T.Vector3(.433013, -.75, .5), x = new T.Vector3(0, 0, 1).cross(z).normalize(), y = z.clone().cross(x), L = new T.Matrix3().set(x.x, y.x, z.x, x.y, y.y, z.y, x.z, y.z, z.z);
    const n = 8, g = new T.BoxGeometry(1, 1, 1, 2 * n + 2, 2 * n + 2, 2 * n + 2), p = g.attributes.position, N = 2 * n + 2;
    const f = v => { const i = Math.round((v + .5) * N), s = i < N / 2 ? -1 : 1, k = Math.abs(i - N / 2); return k === 0 ? 0 : s * (.4 + .1 * Math.tan((k - 1) / n * Math.PI / 4)); };
    const v = new T.Vector3(), c = new T.Vector3(), m4 = new T.Matrix4().setFromMatrix3(L.clone().transpose());
    for (let i = 0; i < p.count; i++) { v.set(f(p.getX(i)), f(p.getY(i)), f(p.getZ(i))); c.copy(v).clampScalar(-.4, .4); v.sub(c).normalize().multiplyScalar(.1).add(c); p.setXYZ(i, v.x, v.y, v.z); g.attributes.normal.setXYZ(i, ...v.sub(c).normalize()); }
    const m = wrap(new T.MeshPhysicalMaterial({roughness: .07}), s => { s.uniforms.dL = {value: L}; s.uniforms.dC = {value: P.map(a => new T.Vector3(...a))};
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 dP;').replace('#include <begin_vertex>', '#include <begin_vertex>\ndP=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <cube_uv_reflection_fragment>', '#include <cube_uv_reflection_fragment>\nuniform mat3 dL;uniform vec3 dC[21];').replace('#include <clipping_planes_pars_fragment>', GL + '\n#include <clipping_planes_pars_fragment>')
        .replace('#include <opaque_fragment>', 'outgoingLight=dShade(dP,normalize(dL*(uInv*normalize(-vViewPosition))));\n#include <opaque_fragment>'); });
    const o = new T.Mesh(g, m); o.matrixAutoUpdate = false; o.matrix.copy(m4).multiply(new T.Matrix4().makeScale(S, S, S)); pose.add(o); return [m, g];
  }});
