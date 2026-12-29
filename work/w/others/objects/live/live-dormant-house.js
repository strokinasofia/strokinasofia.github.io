// Live Dormant house: dark lacquer, glowing door and windows. The glow and the house's own shadows are traced in the shader.
import {mountObject} from './live-core.js';
const GL = `
varying vec3 hP;
bool hBox(vec3 o,vec3 d,vec3 a,vec3 b){vec3 i=1./d,t0=(a-o)*i,t1=(b-o)*i,n=min(t0,t1),f=max(t0,t1);float x=max(max(n.x,n.y),n.z),y=min(min(f.x,f.y),f.z);return y>max(x,.0)&&y>.03;}
bool hRoof(vec3 o,vec3 d){float a=0.,b=1e3;vec3 N[5];float D[5];N[0]=vec3(0.,-1.,0.);D[0]=.44;N[1]=vec3(0.,1.,0.);D[1]=2.12;N[2]=vec3(0.,0.,-1.);D[2]=-2.4;N[3]=vec3(.7149,0.,.6992);D[3]=2.56;N[4]=vec3(-.7149,0.,.6992);D[4]=2.64;
for(int i=0;i<5;i++){float k=dot(N[i],d),h=D[i]-dot(N[i],o);if(abs(k)<1e-5){if(h<0.)return false;}else if(k<0.)a=max(a,h/k);else b=min(b,h/k);}return b>a&&b>.04;}
float hSoft(float x,float h,float w){return .5*(tanh((x+h)/w)-tanh((x-h)/w));}
vec3 hGlow(vec3 o,vec3 d,float r){vec3 s=vec3(0.);float t=(-.38-o.y)/d.y;if(t>.0&&d.y>0.&&o.y<-.4){vec3 p=o+d*t;float w=.01+r*t*1.25;s+=38.4*hSoft(p.x,.42,w)*hSoft(p.z-1.64,.9,w);}
t=(-1.12-o.x)/d.x;if(t>0.&&d.x>0.&&o.x<-1.13){vec3 p=o+d*t;float w=.01+r*t*1.25;s+=48.8*vec3(1.,.777,.57)*hSoft(p.y-.89,.31,w)*hSoft(p.z-1.63,.45,w);}
t=(1.01-o.x)/d.x;if(t>0.&&d.x<0.&&o.x>1.02){vec3 p=o+d*t;float w=.01+r*t*1.25;s+=48.8*vec3(1.,.777,.57)*hSoft(p.y-.92,.31,w)*hSoft(p.z-1.63,.45,w);}return s;}
bool hLow(vec3 o,vec3 e){return hBox(o,e,vec3(-1.46,-1.5,0.),vec3(1.34,2.24,.85))||hBox(o,e,vec3(-.53,-2.,0.),vec3(.52,-1.5,.85))||hBox(o,e,vec3(-.53,-2.5,0.),vec3(.52,-2.,.64))||hBox(o,e,vec3(-.53,-2.99,0.),vec3(.52,-2.5,.43))||hBox(o,e,vec3(-.53,-3.49,0.),vec3(.52,-2.99,.22))||hBox(o,e,vec3(-1.46,-2.75,0.),vec3(-.53,-1.51,.29));}
// x: how much of the studio is seen, y: how much is not hidden by the base and steps
vec2 hOpen(vec3 o,vec3 d,vec3 n,float r){vec3 s=vec3(0.);vec3 a=normalize(cross(d,abs(d.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))),b=cross(d,a);
for(int i=0;i<6;i++){float f=float(i)*2.4,k=sqrt((float(i)+.3)/6.)*r*.9;vec3 e=normalize(d+(a*cos(f)+b*sin(f))*k);if(dot(e,n)<.03)continue;bool l=hLow(o,e);
s+=vec3(l||hBox(o,e,vec3(-1.06,-.27,.8),vec3(.95,2.07,2.6))||hRoof(o,e)?0.:1.,l?0.:1.,1.);}return s.z>0.?s.xy/s.z:vec2(0.);}`;
export const mountDormantHouse = (el, o) => mountObject(el, o, {model: 'dormant-house-mesh.json', light: 'dormant-house-light.webp', grade: [1.12, .42],
  build({T, parts, pose, wrap}) {
    // object space -> the house's own upright metres
    const R = new T.Matrix3().set(.5708, .8211, 0, -.249, .1731, .9529, .7824, -.5439, .3032).transpose(), brown = new T.Color(.042, .015, .013);
    const look = {'brown frames .002': [brown, .624, .346], 'brown frames ': [brown, .624, .025], 'Material.001': [new T.Color(0, 0, 0), 0, .649], 'Material.003': [new T.Color(0, 0, 0), 0, 0], '-': [new T.Color(.02, .01, .01), 0, .6]};
    return parts.map(p => { let m; const l = look[p.name];
      if (!l) m = wrap(new T.MeshBasicMaterial({color: p.name === 'Material' ? new T.Color(48.8, 37.9, 27.8) : new T.Color(38.4, 38.4, 38.4), side: T.DoubleSide}));
      else m = wrap(new T.MeshPhysicalMaterial({color: l[0], metalness: l[1], roughness: l[2], side: T.DoubleSide}), s => { s.uniforms.hR = {value: R};
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat3 hR;varying vec3 hP;').replace('#include <begin_vertex>', `#include <begin_vertex>\nhP=hR*(position*${p.scale.toFixed(6)}*3.)+vec3(0.,-.6,1.75);`);
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform mat3 hR;' + GL)
          .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{vec3 V=normalize(vViewPosition),k=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));k*=sign(dot(k,V));normal=normalize(mix(normal,k,${p.name === 'brown frames .002' ? '.75' : '.15'}));}`)
          .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
{vec3 V=normalize(vViewPosition),d=normalize(hR*(uInv*reflect(-V,normal))),n=normalize(hR*(uInv*normal)),g=normalize(cross(dFdx(hP),dFdy(hP)));g*=sign(dot(g,normalize(hR*(uInv*V))));vec3 q=hP+g*.012;float rr=roughnessFactor*roughnessFactor;vec2 ov=hOpen(q,d,g,rr);float oc=ov.x;radiance=radiance*oc+min(radiance,vec3(.8))*(1.-oc)*.9*smoothstep(.05,.35,roughnessFactor);iblIrradiance*=.45+.55*hOpen(q,g,g,1.).x;radiance+=ov.y*smoothstep(-.02,.3,dot(d,g))*hGlow(q,d,max(rr,.01))*mix(1.,.55,rr/.42);}`); });
      const o = new T.Mesh(p.geometry, m); o.scale.setScalar(p.scale); pose.add(o); return m; });
  }});
