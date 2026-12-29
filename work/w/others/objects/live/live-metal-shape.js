// Live metal shape: woven wire, see-through between the threads.
import {mountObject} from './live-core.js';
export const mountMetalShape = (el, o) => mountObject(el, o, {model: 'metal-shape-mesh.json', light: 'metal-shape-light.webp', textures: ['metal-shape-weave.webp'],
  build({T, parts, tex, pose, wrap}) {
    const p = parts[0], t = tex[0]; t.repeat.setScalar(p.uv.scale); t.offset.set(...p.uv.offset); t.anisotropy = 16;
    return [T.BackSide, T.FrontSide].map((side, i) => {
      const m = wrap(new T.MeshPhysicalMaterial({color: new T.Color(.386, .337, .332), metalness: 1, roughness: .251, normalMap: t, side, transparent: true, depthWrite: !!i}), s => {
        s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `vec3 wv=texture2D(normalMap,vNormalMapUv).rgb;vec3 mapN=vec3(wv.xy*2.-1.,0.);mapN.z=sqrt(max(0.,1.-dot(mapN.xy,mapN.xy)));normal=normalize(tbn*mapN);diffuseColor.a=smoothstep(.25,.75,wv.b);if(diffuseColor.a<.02)discard;`); });
      const o = new T.Mesh(p.geometry, m); o.scale.setScalar(p.scale); o.renderOrder = i; pose.add(o); return m; });
  }});
