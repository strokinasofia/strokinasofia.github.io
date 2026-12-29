// Live Burna Museum angel: pink curls, see-through wings, halo.
import {mountObject} from './live-core.js';
export const mountMuseumAngel = (el, o) => mountObject(el, o, {model: 'museum-angel-mesh.json', light: 'museum-light.webp', grade: [1, .42], exposure: 1.35,
  build({T, parts, pose, wrap}) {
    const look = {'skin.girl': [.534, .291, .159, 0, .5], 'girlcostume.001': [.369, .118, .157, .219, .321], 'eyes.black': [0, 0, 0, 0, .5], halo: [.95, .95, .95, .2, .5], 'hair pink': [1, .5, .6, .1, .5], wings: [.8, .8, .8, 0, .5]};
    return parts.map(p => { { const f = {'hair pink': .68, wings: .6}[p.name] || .1, a = p.geometry.attributes.ao.array; for (let i = 0; i < a.length; i++) a[i] = f + (1 - f) * Math.sqrt(a[i]); } const l = look[p.name], w = p.name === 'wings', m = wrap(new T.MeshPhysicalMaterial({color: new T.Color(l[0], l[1], l[2]), metalness: l[3], roughness: l[4], side: T.DoubleSide, transparent: w, opacity: w ? .244 : 1, emissive: new T.Color(...({'hair pink': [.17, .1, .115], halo: [.2, .2, .2]}[p.name] || [0, 0, 0])), depthWrite: !w})), o = new T.Mesh(p.geometry, m); o.renderOrder = w ? 1 : 0; pose.add(o); return m; });
  }});
