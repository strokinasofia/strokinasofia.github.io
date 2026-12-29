// Live sn. logo: black liquid metal.
import {mountObject} from './live-core.js';
export const mountSnLogo = (el, o) => mountObject(el, o, {model: 'sn-logo-mesh.json', light: 'sn-logo-light.webp',
  build({T, parts, pose, wrap}) { const m = wrap(new T.MeshPhysicalMaterial({color: 0, metalness: .943, roughness: .165, ior: 2.333, specularIntensity: 1})); pose.add(new T.Mesh(parts[0].geometry, m)); return [m]; }});
