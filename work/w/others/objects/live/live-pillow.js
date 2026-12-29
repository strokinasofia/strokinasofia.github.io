// Live sn. pillow: velvet with a puffed logo. The logo edge comes from a small distance picture, so it stays sharp at any size.
import {mountObject} from './live-core.js';
const GL = `uniform mat3 pM;uniform vec3 pT;uniform sampler2D pL;varying vec3 vO;
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
float lg(){vec3 s=texture2D(pL,vec2((vO.x/1.75+1.11)/2.232+.0027,(vO.y/1.75+.789)/1.584+.0038)).rgb;float d=(vO.z>0.?s.r:s.b)-.5,w=max(fwidth(d),.0125);return smoothstep(-w,w,d)*step(s.g*.096,abs(vO.z/1.75));}`;
export const mountPillow = (el, o) => mountObject(el, o, {model: 'pillow-mesh.json', light: 'pillow-light.webp', textures: [['pillow-logo.webp', {colorSpace: ''}]], grade: [1.22, .5], exposure: 1.07,
  build({T, parts, tex, pose, wrap}) { const p = parts[0], t = tex[0]; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.generateMipmaps = false; t.minFilter = T.LinearFilter; t.needsUpdate = true;
    const m = wrap(new T.MeshPhysicalMaterial({color: 0xffffff, roughness: 1, sheen: 1, sheenRoughness: .41, sheenColor: new T.Color(1, 1, 1)}), s => {
      Object.assign(s.uniforms, {pM: {value: new T.Matrix3().fromArray(p.info.m)}, pT: {value: new T.Vector3(...p.info.t)}, pL: {value: t}});
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat3 pM;uniform vec3 pT;varying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=pM*position+pT;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + GL)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
float lf=lg(),big=smoothstep(.3,.7,fb(vO*3.5));{vec3 e=vec3(.02,0.,0.);vec3 q=vO*3.5;float a=fb(q);vec3 g=vec3(fb(q+e.xyy)-a,fb(q+e.yxy)-a,fb(q+e.yyx)-a)/.02;vec3 r=vec3(ns(vO*vec3(150.,60.,120.)),ns(vO*vec3(150.,60.,120.)+31.),ns(vO*vec3(150.,60.,120.)+67.))-.5;normal=normalize(normal-(g*.05+r*.16*(1.-smoothstep(.004,.02,fwidth(vO.x)))));}
{float fc=1.-abs(dot(normalize(vViewPosition),normal));fc=pow(fc,1.6)*.6;vec3 a=mix(mix(vec3(.71,.402,.573),vec3(.036,.001,.007),lf),mix(vec3(.994,.563,.802),vec3(.05,.002,.009),lf),big);diffuseColor.rgb=mix(a,mix(vec3(1.,.845,1.),vec3(.075,.012,.015),lf),fc);}`)
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.sheenColor=mix(vec3(1.,.768,.88),vec3(.06,.002,.014),lf);material.specularColor*=1.-.85*lf;material.specularF90*=1.-.9*lf;'); });
    pose.add(new T.Mesh(p.geometry, m)); return [m]; }});
