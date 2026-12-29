// Live capsules: nine glossy gel capsules, black half and red half.
import {mountObject} from './live-core.js';
export const mountCapsules = (el, o) => mountObject(el, o, {model: 'capsules-mesh.json', light: 'capsules-light.webp',
  build({T, parts, pose, wrap}) {
    return parts.map(p => { const red = p.name === 'Gel Jelly';
      const m = wrap(new T.MeshPhysicalMaterial({color: red ? new T.Color(.13, .004, .01) : new T.Color(.004, .0012, .0014), metalness: .1, roughness: red ? .1 : .17, ior: 1.45, specularIntensity: red ? .75 : .26}), s => {
        // light that travels through the gel: seen from the far side, tinted, stronger where the shell is thin
        s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `{vec3 V=normalize(vViewPosition);float f=max(dot(normal,V),0.);vec3 t=refract(-V,normal,.62);t=normalize(refract(t,-reflect(normal,V),1.3)+t);
vec3 b=textureCubeUV(envMap,inverseTransformDirection(t,viewMatrix),.35).rgb;totalEmissiveRadiance+=min(b,vec3(6.))*${red ? 'vec3(.15,.0022,.0065)*mix(.35,1.,f)' : 'vec3(.0045,.0004,.0005)*f*f'};}`); });
      const o = new T.Mesh(p.geometry, m); o.scale.setScalar(p.scale); pose.add(o); return m; });
  }});
