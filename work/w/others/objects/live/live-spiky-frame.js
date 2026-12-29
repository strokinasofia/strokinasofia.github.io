// Live spiky frame: pink chrome with the glass picture inside.
import {mountObject} from './live-core.js';
export const mountSpikyFrame = (el, o) => mountObject(el, o, {model: 'spiky-frame-mesh.json', light: 'spiky-frame-light.webp', grade: [1.05, .42], textures: [['spiky-frame-picture.webp', {colorSpace: 'srgb'}]],
  build({T, parts, tex, pose, wrap}) {
    return parts.map(p => { const pic = p.name === 'picture';
      if (pic) { tex[0].repeat.setScalar(p.uv.scale); tex[0].offset.set(...p.uv.offset); }
      const m = wrap(pic ? new T.MeshPhysicalMaterial({map: tex[0], metalness: .396, roughness: .129, ior: 2.1, side: T.DoubleSide}) : new T.MeshPhysicalMaterial({color: new T.Color(.77, .395, .438), metalness: 1, roughness: 0, side: T.DoubleSide}));
      const o = new T.Mesh(p.geometry, m); o.scale.setScalar(p.scale); pose.add(o); return m; });
  }});
