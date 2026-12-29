// Live Burna Museum head. Its base is cut flat, like the piece standing on the floor; the cut is filled in the shader.
import {mountObject} from './live-core.js';
export const mountMuseumHead = (el, o) => mountObject(el, o, {model: 'museum-head-mesh.json', light: 'museum-light.webp', grade: [1, .42],
  build({T, parts, pose, wrap}) {
    const look = {skin: [.212, .118, .067, 0, .5], 'skin.001': [.614, .099, .181, 0, .5], 'glasses.glass': [0, 0, 0, .785, .03], teeth: [.8, .8, .8, .548, .147]}, cut = new T.Vector4(...parts[0].info.cut);
    return parts.map(p => { const l = look[p.name] || [.016, .006, .005, 0, .5], a = p.geometry.attributes.ao.array; if (!look[p.name]) for (let i = 0; i < a.length; i++) a[i] = .2 + .8 * Math.sqrt(a[i]);
      const m = wrap(new T.MeshPhysicalMaterial({color: new T.Color(l[0], l[1], l[2]), metalness: l[3], roughness: l[4], side: T.DoubleSide}), s => { s.uniforms.uCut = {value: cut};
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vC;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvC=position;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC;uniform vec4 uCut;').replace('#include <clipping_planes_fragment>', 'if(dot(vC,uCut.xyz)<uCut.w)discard;')
          .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(!gl_FrontFacing)normal=normalize(transpose(uInv)*-uCut.xyz);'); });
      pose.add(new T.Mesh(p.geometry, m)); return m; });
  }});
