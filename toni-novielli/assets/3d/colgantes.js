/* Los colgantes: cada función devuelve un grupo que cuelga de su origen (0,0,0) */
import * as THREE from 'three';
import cabezaGlb from './cabeza.js';
import { GLTFLoader } from './GLTFLoader.js';
import { toCreasedNormals } from './utils/BufferGeometryUtils.js';

const HORSE = "M1297 -340Q1257 -340 1213 -332Q1169 -325 1139 -314Q1109 -302 1109 -290Q1109 -266 1130 -228Q1152 -191 1186 -154Q1221 -117 1259 -96Q1259 -55 1302 -12Q1345 32 1406 43L1455 91Q1455 141 1478 183Q1502 225 1563 267Q1574 308 1576 347Q1579 386 1579 423Q1579 443 1580 464Q1581 484 1582 512Q1469 406 1354 358Q1240 309 1100 303Q1009 224 934 169Q858 114 805 84L827 47Q841 53 871 58Q901 62 912 62Q949 62 984 34Q1020 6 1043 -39Q1066 -84 1066 -137Q1066 -192 1012 -206Q959 -220 884 -220Q772 -220 689 -174Q606 -127 585 -6Q580 24 559 59Q538 94 538 148Q538 190 562 230Q585 271 631 319L727 418Q666 459 631 520Q596 580 596 659Q596 779 673 871L659 951Q636 939 610 932Q585 924 560 921L508 862Q508 798 452 750Q396 703 319 703Q226 703 166 768Q105 834 105 933Q105 988 134 1054Q163 1121 207 1170V1270Q304 1290 378 1342Q452 1395 476 1490Q471 1508 468 1524Q466 1540 466 1554Q466 1590 486 1634Q505 1677 532 1708Q558 1740 579 1740Q600 1740 627 1706Q654 1673 674 1626Q693 1580 693 1541V1540Q826 1485 936 1395Q1046 1305 1138 1177Q1220 1151 1288 1083Q1308 1081 1326 1080Q1344 1078 1361 1078Q1425 1078 1476 1094Q1526 1111 1576 1128Q1626 1144 1688 1144Q1810 1144 1912 1084Q2015 1025 2076 922Q2138 820 2138 689Q2138 582 2096 475Q2053 368 1943 279Q1909 252 1870 219Q1831 186 1805 158Q1805 109 1794 72Q1784 36 1758 2Q1732 -32 1686 -72Q1639 -113 1568 -172Q1543 -192 1530 -218Q1517 -244 1478 -257Q1478 -303 1439 -322Q1400 -340 1297 -340ZM376 -44Q356 -44 326 -19Q297 6 277 30Q232 62 202 110Q171 159 171 198Q171 238 192 284Q212 331 258 398Q275 422 276 453Q278 484 282 514Q287 545 311 568Q348 603 404 608Q459 612 532 618Q542 619 564 631Q587 643 635 687L639 564L749 419H513Q450 419 413 384Q376 349 376 289V197Q411 197 426 178Q441 160 441 108Q441 39 423 -2Q405 -44 376 -44ZM293 870Q277 870 262 890Q246 910 246 930Q246 959 269 959Q286 959 301 939Q316 919 316 899Q316 870 293 870ZM1100 -27Q1083 -27 1078 -15Q1073 -3 1073 19Q1073 75 1086 96Q1098 118 1121 136Q1117 147 1117 166Q1117 255 1244 278L1282 285Q1346 297 1370 330Q1393 364 1393 416L1598 547V348Q1598 300 1570 272Q1542 245 1502 228Q1463 211 1426 196Q1390 181 1372 157Q1359 139 1330 126Q1301 114 1281 114Q1259 114 1259 75Q1259 23 1208 -2Q1156 -27 1100 -27ZM471 1165Q454 1165 442 1178Q429 1190 429 1207Q429 1224 442 1236Q454 1248 471 1248Q488 1248 500 1236Q512 1224 512 1207Q512 1190 500 1178Q488 1165 471 1165ZM1414 -260Q1425 -242 1425 -214Q1460 -206 1470 -183Q1479 -160 1501 -142Q1598 -65 1649 -20Q1700 24 1720 52Q1737 76 1746 107Q1754 138 1754 187Q1789 229 1837 276Q1885 322 1920 351Q2001 419 2030 504Q2058 590 2058 689Q2058 795 2009 880Q1960 964 1876 1014Q1793 1064 1688 1064Q1638 1064 1588 1048Q1538 1032 1483 1016Q1428 1000 1361 1000Q1304 1000 1239 1012Q1179 1080 1088 1107Q991 1245 877 1342Q763 1440 636 1481Q638 1490 638 1499Q639 1508 639 1517Q639 1564 622 1598Q604 1632 575 1660Q550 1623 536 1594Q522 1564 522 1520Q522 1488 530 1461Q507 1372 444 1310Q381 1247 286 1212V1148Q241 1105 213 1044Q185 982 185 928Q185 866 224 824Q263 783 320 783Q370 783 404 817Q437 851 437 902L524 1001Q615 1003 666 1042Q716 1080 716 1153Q716 1207 687 1291L753 1315Q769 1269 778 1228Q786 1188 786 1153Q786 1114 770 1082Q754 1049 727 1021L761 838Q722 810 699 760Q676 710 676 660Q676 594 724 526Q773 458 831 426L673 261Q639 224 622 198Q605 171 605 142Q605 104 624 76Q644 49 648 22Q662 -72 722 -113Q783 -154 917 -154Q921 -133 921 -109Q921 -34 871 13Q856 9 837 4Q818 -1 811 -1Q791 -1 774 27Q758 55 734 113Q787 139 836 172Q886 204 944 252Q1003 300 1084 371Q1198 376 1308 422Q1417 468 1508 546Q1599 624 1655 725L1714 695Q1690 650 1671 587Q1652 524 1652 450Q1652 393 1648 334Q1643 274 1621 233Q1571 196 1542 146Q1513 96 1513 40L1446 -19Q1394 -22 1360 -52Q1325 -82 1325 -125Q1301 -131 1275 -150Q1357 -170 1414 -260ZM1220 1076 1137 1141 1002 1309 757 1488 650 1545Q689 1545 720 1565Q750 1585 777 1611Q804 1637 832 1657Q861 1677 895 1677Q932 1677 955 1654Q978 1630 978 1596Q978 1562 962 1534Q946 1507 946 1478Q946 1468 954 1462Q962 1456 974 1456Q991 1456 1023 1476Q1055 1497 1089 1497Q1123 1497 1148 1472Q1174 1447 1174 1413Q1174 1386 1158 1360Q1143 1333 1128 1311Q1112 1289 1112 1274Q1112 1249 1145 1249Q1160 1249 1183 1254Q1206 1259 1227 1259Q1259 1259 1276 1238Q1294 1218 1294 1190Q1294 1162 1274 1133Q1255 1104 1220 1076ZM2249 333Q2189 333 2132 358Q2076 383 2041 431L2114 648V826Q2148 826 2165 796Q2182 767 2191 724Q2200 681 2211 638Q2222 595 2244 566Q2265 536 2307 536Q2374 536 2409 554Q2444 571 2470 571Q2495 571 2495 532Q2495 490 2464 444Q2432 397 2377 365Q2322 333 2249 333ZM456 1585Q482 1585 507 1579V1453L401 1318L228 1203Q178 1203 146 1216Q114 1229 114 1251Q114 1269 130 1275Q145 1281 164 1282Q183 1284 191 1288Q200 1293 206 1308Q212 1324 219 1361Q240 1477 297 1531Q289 1571 289 1603Q289 1637 296 1661Q304 1685 317 1685Q338 1685 365 1656Q392 1627 414 1583Q424 1584 434 1584Q445 1585 456 1585Z";

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const P = (x, y) => new THREE.Vector2(x, y);
const mesh = (geo, mat, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = !mat.transparent;
  return m;
};
const canvas = (w, h, draw, color = true) => {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

/* Polígono con esquinas redondeadas y lados subdivididos: base de todas las piezas */
const outline = (points, radius, step = .03) => {
  const out = [], n = points.length;
  const corner = i => {
    const p = points[i], a = points[(i + n - 1) % n], b = points[(i + 1) % n];
    const u = P(a[0] - p[0], a[1] - p[1]), v = P(b[0] - p[0], b[1] - p[1]), lu = u.length(), lv = v.length();
    u.divideScalar(lu); v.divideScalar(lv);
    const half = Math.acos(THREE.MathUtils.clamp(u.dot(v), -1, 1)) / 2;
    const d = Math.min((p[2] ?? radius) / Math.tan(half), lu * .48, lv * .48);
    return { p: P(p[0], p[1]), from: P(p[0] + u.x * d, p[1] + u.y * d), to: P(p[0] + v.x * d, p[1] + v.y * d) };
  };
  const corners = points.map((_, i) => corner(i));
  corners.forEach((c, i) => {
    const seg = Math.max(4, Math.ceil(c.from.distanceTo(c.to) / step * 2));
    for (let k = 0; k <= seg; k++) {
      const t = k / seg, w = 2 * t * (1 - t) * .82, a = (1 - t) ** 2, b = t * t, q = a + b + w;
      out.push(P((c.from.x * a + c.p.x * w + c.to.x * b) / q, (c.from.y * a + c.p.y * w + c.to.y * b) / q));
    }
    const next = corners[(i + 1) % n].from, parts = Math.ceil(c.to.distanceTo(next) / step);
    for (let k = 1; k < parts; k++) out.push(c.to.clone().lerp(next, k / parts));
  });
  return out;
};
/* Suaviza los biseles y deja lisas las caras planas */
const polish = (geo, crease = .6) => {
  const g = toCreasedNormals(geo, crease), p = g.attributes.position, n = g.attributes.normal;
  const a = V(0, 0), b = V(0, 0), c = V(0, 0);
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); b.cross(c).normalize();
    if (Math.max(Math.abs(b.x), Math.abs(b.y), Math.abs(b.z)) > .99999) for (let k = 0; k < 3; k++) n.setXYZ(i + k, b.x, b.y, b.z);
  }
  return g;
};
/* Inclina un poco las normales de las caras planas para que el brillo sea un degradado y no una mancha */
const pillow = (g, k) => {
  const p = g.attributes.position, n = g.attributes.normal, v = V(0, 0);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(n, i);
    const { x, y, z } = v;
    if (Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) < .99999) continue;
    v.x += k * p.getX(i) * (1 - Math.abs(x)); v.y += k * p.getY(i) * (1 - Math.abs(y)); v.z += k * p.getZ(i) * (1 - Math.abs(z));
    v.normalize(); n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
};
const rect = (w, h, r) => outline([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], r, 10);
const slab = (w, h, d, r, bevel, puff = .1) => {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(outline([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], r, .02).filter((p, i, all) => i === 0 || p.distanceTo(all[i - 1]) > 1e-4)),
    { depth: d - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 7 });
  g.translate(0, 0, -d / 2 + bevel);
  return pillow(polish(g), puff);
};
/* Una cara plana con esquinas redondas y su textura de 0 a 1 */
const face = (w, h, r) => {
  const g = new THREE.ShapeGeometry(new THREE.Shape(rect(w, h, r))), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  return g;
};
/* Barrido de una sección redondeada a lo largo de una curva */
const sweep = (curve, n, size, power = 4) => {
  const m = 28, pos = [], idx = [], up = V(0, 1, 0);
  for (let i = 0; i <= n; i++) {
    const t = i / n, c = curve.getPoint(t), dir = curve.getTangent(t), side = up.clone().cross(dir).normalize(), top = dir.clone().cross(side);
    const [w, h] = size(t);
    for (let j = 0; j < m; j++) {
      const a = j / m * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), k = (Math.abs(x) ** power + Math.abs(y) ** power) ** (-1 / power);
      const q = c.clone().addScaledVector(side, x * k * w).addScaledVector(top, y * k * h);
      pos.push(q.x, q.y, q.z);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m, c = a + m, d = b + m; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};

export const metal = {
  chain: new THREE.MeshStandardMaterial({ color: 0xb9bdc4, metalness: 1, roughness: .1 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xf1f2f4, metalness: 1, roughness: .045 }),
  mirror: new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: .07, envMapIntensity: 1.5 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xb4b8be, metalness: 1, roughness: .2 })
};
const lacquer = (color, more) => new THREE.MeshPhysicalMaterial({ color, roughness: .32, clearcoat: 1, clearcoatRoughness: .03, ...more });
const black = lacquer(0x0b0b0d);
const glassy = new THREE.MeshPhysicalMaterial({ color: 0, roughness: .03, clearcoat: 1, clearcoatRoughness: .02 });
/* Solo brillo: el reflejo de un cristal sobre lo que haya detrás */
const shine = new THREE.MeshPhysicalMaterial({ color: 0, roughness: .03, clearcoat: 1, clearcoatRoughness: .02, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
const crystal = new THREE.MeshPhysicalMaterial({ color: 0xcfdbe6, roughness: .05, transparent: true, opacity: .25, side: THREE.DoubleSide, depthWrite: false });
/* Acetato transparente: cuerpo tenue más un reflejo nítido encima */
const clear = geo => {
  const g = new THREE.Group();
  g.add(Object.assign(mesh(geo, crystal), { renderOrder: 2 }), Object.assign(mesh(geo, shine), { renderOrder: 3 }));
  return g;
};

const ring = (y = -.1, r = .17, wire = .03) => mesh(new THREE.TorusGeometry(r, wire, 24, 96), metal.chain, 0, y, 0);
const shaft = (r, d, seg = 72, r2 = r) => { const g = new THREE.CylinderGeometry(r, r2, d, seg); g.rotateX(Math.PI / 2); return g; };

/* Logo TN, extruido desde su vector original */
export function logo() {
  const pts = list => new THREE.Shape(list.map(([x, y]) => P((x - 166.5) / 170, -y / 170)));
  const shapes = [
    pts([[0, 0], [333, 0], [333, 89], [202, 89], [202, 211], [117, 89], [0, 89]]),
    pts([[13, 134], [101, 134], [236, 320], [236, 134], [319, 134], [319, 368], [224, 445], [96, 269], [96, 445], [13, 368]])
  ];
  const g = new THREE.Group();
  const geo = new THREE.ExtrudeGeometry(shapes, { depth: .22, bevelEnabled: true, bevelThickness: .1, bevelSize: .1, bevelOffset: -.1, bevelSegments: 14 });
  geo.translate(0, -.32, -.11);
  const body = polish(geo, .5), p = body.attributes.position, n = body.attributes.normal, v = V(0, 0);
  /* caras un poco abombadas para que el cromo refleje degradados */
  for (let i = 0; i < p.count; i++) {
    if (Math.abs(n.getZ(i)) < .9999) continue;
    v.set(p.getX(i) * .45, (p.getY(i) + 2.7) * .36, Math.sign(n.getZ(i))).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  g.add(mesh(body, metal.mirror));
  /* une la T y la N por detrás para que sea una sola pieza */
  for (const s of [-1, 1]) g.add(mesh(slab(.2, .5, .12, .04, .03), metal.steel, s * .62, -.98, -.02));
  g.add(ring(-.14));
  return g;
}

/* Gafas: montura transparente de una pieza, lentes azules de espejo y patillas anchas */
const R = 1.12;
const bend = geo => {
  const p = geo.attributes.position, n = geo.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const a = p.getX(i) / R, r = R + p.getZ(i);
    p.setXYZ(i, Math.sin(a) * r, p.getY(i), Math.cos(a) * r - R);
    if (n) { const x = n.getX(i), z = n.getZ(i); n.setXYZ(i, x * Math.cos(a) + z * Math.sin(a), n.getY(i), z * Math.cos(a) - x * Math.sin(a)); }
  }
  return geo;
};
const LENTE = [[.13, .165, .07], [.80, .20, .08], [.775, -.12, .13], [.60, -.195, .16], [.235, -.20, .13]];
const MONTURA = [[0, .125, .1], [.11, .2, .08], [.84, .24, .07], [.945, .215, .045], [.945, .06, .05], [.822, -.11, .12], [.63, -.228, .2], [.215, -.234, .14], [.112, -.05, .1], [0, .045, .08]];
export function gafasPieza() {
  const g = new THREE.Group();
  const both = MONTURA.concat(MONTURA.slice(1, -1).reverse().map(([x, y, r]) => [-x, y, r]));
  const front = new THREE.Shape(outline(both, .05, .02));
  const hole = s => outline((s > 0 ? LENTE : LENTE.slice().reverse()).map(([x, y, r]) => [x * s, y, r]), .1, .02);
  front.holes.push(new THREE.Path(hole(1)), new THREE.Path(hole(-1)));
  const frame = new THREE.ExtrudeGeometry(front, { depth: .07, bevelEnabled: true, bevelThickness: .018, bevelSize: .016, bevelOffset: -.016, bevelSegments: 5 });
  frame.translate(0, 0, -.035);
  g.add(clear(bend(pillow(polish(frame), .25))));

  const tint = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const mirror = new THREE.MeshStandardMaterial({ color: 0x5f7fd8, metalness: 1, roughness: .04, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const top = new THREE.Color(0x0610a8), mid = new THREE.Color(0x0a48f0), low = new THREE.Color(0xd8660f), c0 = new THREE.Color();
  for (const s of [-1, 1]) {
    const edge = hole(s), n = edge.length, rings = 22, cx = s * .47, pos = [cx, 0, .045], col = [mid.r, mid.g, mid.b], idx = [];
    for (let k = 1; k <= rings; k++) for (const e of edge) {
      const f = k / rings, x = cx + (e.x - cx) * f * 1.012, y = e.y * f * 1.012, h = y / .2;
      pos.push(x, y, .045 * (1 - ((x - cx) / .4) ** 2) * (1 - (y / .26) ** 2));
      c0.copy(mid).lerp(top, THREE.MathUtils.smoothstep(h, -.1, .9)).lerp(low, THREE.MathUtils.smoothstep(-h, .25, 1.15) * .85);
      col.push(c0.r, c0.g, c0.b);
    }
    for (let i = 0; i < n; i++) idx.push(0, 1 + i, 1 + (i + 1) % n);
    for (let k = 0; k < rings - 1; k++) for (let i = 0; i < n; i++) { const a = 1 + k * n + i, b = 1 + k * n + (i + 1) % n; idx.push(a, a + n, b, b, a + n, b + n); }
    const lens = new THREE.BufferGeometry();
    lens.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    lens.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    lens.setIndex(s > 0 ? idx : idx.reverse());
    bend(lens).computeVertexNormals();
    g.add(mesh(lens, tint), Object.assign(mesh(lens, mirror), { renderOrder: 1 }));

    /* patilla: ancha en la bisagra, fina hacia la oreja, con su alma metálica */
    const arm = new THREE.CatmullRomCurve3([V(s * .838, .14, -.385), V(s * .90, .135, -.52), V(s * .945, .11, -.8), V(s * .945, .06, -1.15), V(s * .92, -.05, -1.38), V(s * .89, -.2, -1.52)]);
    const size = t => { const end = Math.sqrt(Math.max(0, 1 - ((t - .94) / .06) ** 2 * (t > .94))) * Math.sqrt(Math.min(1, t / .02)); return [.03 * end + .002, (.088 - .05 * THREE.MathUtils.smoothstep(t, 0, .45) + .018 * THREE.MathUtils.smoothstep(t, .6, .95)) * end + .002]; };
    g.add(clear(sweep(arm, 80, size)));
    g.add(mesh(sweep(arm, 60, t => [.006, .012 * (t < .9 ? 1 : .01)], 3), metal.steel));
    const pin = new THREE.Group();
    pin.add(mesh(slab(.07, .1, .02, .012, .005), metal.steel), mesh(shaft(.016, .024, 32), metal.chrome, 0, .024, .004), mesh(shaft(.016, .024, 32), metal.chrome, 0, -.024, .004));
    pin.position.set(s * .868, .14, -.30); pin.rotation.y = s * .86;
    g.add(pin);
  }
  return g;
}
export function gafas() {
  const g = new THREE.Group(), p = gafasPieza();
  p.scale.setScalar(1.12);
  p.position.set(0, -.44, .12);
  /* cuelgan del puente, un poco inclinadas */
  p.rotation.set(.16, 0, -.12);
  const loop = ring(-.21, .15, .024); loop.rotation.y = Math.PI / 2;
  g.add(ring(-.05, .1, .022), loop, p);
  return g;
}

/* Gorra negra puesta del revés, con sus estrellas bordadas */
const star = (c, x, y, r, a) => {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const k = a + i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .42 : r; c.lineTo(x + Math.cos(k) * q, y + Math.sin(k) * q); }
  c.closePath(); c.fill(); c.lineJoin = 'round'; c.stroke();
};
let capSkin, capRelief;
const drawCap = (c, w, h, ground, thread, patch, blur) => {
  c.fillStyle = ground; c.fillRect(0, 0, w, h);
  c.setLineDash([15, 9]); c.strokeStyle = thread; c.lineWidth = 5;
  for (let i = 0; i < 6; i++) for (const o of [-26, 26]) { const x = (i + .5) * w / 6 + o; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  for (const o of [92, 60, 28]) { c.beginPath(); c.moveTo(0, h - o); c.lineTo(w, h - o); c.stroke(); }
  c.setLineDash([]); c.fillStyle = c.strokeStyle = patch; c.lineWidth = 14; c.shadowColor = patch; c.shadowBlur = blur;
  const y = h - 285, m = w / 2;
  star(c, m - 610, y + 6, 116, -.1); star(c, m - 335, y - 6, 116, .12);
  star(c, m + 335, y - 6, 116, -.12); star(c, m + 610, y + 6, 116, .1);
  c.save(); c.translate(m + 150, y + 100); c.scale(-.125 * 1.12, -.125); c.fill(new Path2D(HORSE)); c.restore();
};
export function gorraPieza() {
  capSkin ||= canvas(4096, 1024, (c, w, h) => drawCap(c, w, h, '#0a0a0c', '#2b2b31', '#f6f6f3', 0));
  capRelief ||= canvas(4096, 1024, (c, w, h) => drawCap(c, w, h, '#404040', '#6a6a6a', '#c8c8c8', 10), false);
  const g = new THREE.Group();
  const cloth = lacquer(0xffffff, { map: capSkin, bumpMap: capRelief, bumpScale: 5, roughness: .42, clearcoat: .85, clearcoatRoughness: .13, side: THREE.DoubleSide });
  const nx = 384, ny = 64, pos = [], uv = [], idx = [];
  const point = (u, v, seam = true) => {
    /* u: vuelta completa con el frente en .5; v: 0 arriba, 1 en el borde */
    const a = (u - .5) * Math.PI * 2, t = v * Math.PI * .5, s = Math.pow(Math.sin(t), .86), c = Math.pow(Math.cos(t), .9);
    const front = Math.cos(a), k = ((u * 6) % 1 + 1) % 1 - .5;
    const puff = seam ? 1 + .012 * Math.cos(k * Math.PI) - .026 * Math.exp(-((k / .035) ** 2)) : 1;
    return V(Math.sin(a) * .89 * s * puff, .02 + c * .93 * (seam ? 1 - .012 * Math.exp(-((k / .035) ** 2)) * (v > .06) : 1) - v * v * (.06 - .1 * front), front * (front > 0 ? 1.005 : 1.06) * s * puff - .11);
  };
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const p = point(i / nx, j / ny); pos.push(p.x, p.y, p.z); uv.push(i / nx, 1 - j / ny); }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const crown = new THREE.BufferGeometry();
  crown.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  crown.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  crown.setIndex(idx); crown.computeVertexNormals();
  g.add(mesh(crown, cloth));
  const rim = new THREE.CatmullRomCurve3(Array.from({ length: 64 }, (_, i) => point(i / 64, 1, false)), true);
  g.add(mesh(new THREE.TubeGeometry(rim, 240, .024, 16, true), black));
  const button = new THREE.SphereGeometry(.075, 40, 24); button.scale(1, .5, 1);
  g.add(mesh(button, black, 0, .955, -.11));
  /* ojales */
  for (let i = 0; i < 6; i++) {
    const u = (i + 1) / 6, p = point(u, .42), q = point(u, .43), r = point(u + .002, .42), eye = mesh(new THREE.TorusGeometry(.026, .009, 12, 32), black);
    eye.position.copy(p); eye.lookAt(p.clone().add(r.sub(p).cross(q.sub(p)).normalize().negate())); g.add(eye);
  }
  /* visera hacia atrás, con pespuntes */
  const bx = 90, bz = 30, bp = [], bu = [], bi = [];
  for (const top of [1, 0]) for (let j = 0; j <= bz; j++) for (let i = 0; i <= bx; i++) {
    const k = i / bx * 2 - 1, r = j / bz, a = Math.PI + k * 1.12, base = point((a / (Math.PI * 2) + .5) % 1, 1, false);
    const reach = .82 * Math.pow(1 - Math.pow(Math.abs(k), 2.6), .55) * r;
    bp.push(base.x * (1 - .1 * r), base.y - (.2 + .22 * k * k + .1 * r) * reach + (top ? .026 : -.026) * Math.sqrt(1 - r ** 8), base.z - reach);
    bu.push(i / bx, r);
  }
  const row = bx + 1, half = row * (bz + 1);
  for (let s = 0; s < 2; s++) for (let j = 0; j < bz; j++) for (let i = 0; i < bx; i++) { const a = s * half + j * row + i, b = a + 1, c = a + row, d = c + 1; s ? bi.push(a, c, b, b, c, d) : bi.push(a, b, c, b, d, c); }
  const brim = new THREE.BufferGeometry();
  brim.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3));
  brim.setAttribute('uv', new THREE.Float32BufferAttribute(bu, 2));
  brim.setIndex(bi); brim.computeVertexNormals();
  const rows = canvas(1024, 512, (c, w, h) => { c.fillStyle = '#808080'; c.fillRect(0, 0, w, h); c.strokeStyle = '#202020'; c.lineWidth = 5; c.setLineDash([12, 7]); for (let y = 90; y < h; y += 62) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } }, false);
  g.add(mesh(brim, lacquer(0x0b0b0d, { roughness: .42, clearcoat: .85, clearcoatRoughness: .13, bumpMap: rows, bumpScale: 3, side: THREE.DoubleSide })));
  return g;
}
export function gorra() {
  const g = new THREE.Group(), p = gorraPieza();
  p.position.y = -1.2; p.rotation.set(.16, 0, 0);
  g.add(ring(-.08), p);
  return g;
}

/* La cabeza de Toni, con su gorra, sus gafas y el pinganillo */
export async function cabeza() {
  const [{ scene }, skin] = await Promise.all([
    new GLTFLoader().parseAsync(Uint8Array.from(atob(cabezaGlb), c => c.charCodeAt(0)).buffer, ''),
    new THREE.TextureLoader().loadAsync('assets/3d/piel.webp').catch(() => null)
  ]);
  if (skin) { skin.colorSpace = THREE.SRGBColorSpace; skin.flipY = false; skin.anisotropy = 8; }
  const g = new THREE.Group(), body = new THREE.Group();
  scene.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.material = new THREE.MeshPhysicalMaterial({ vertexColors: true, map: skin, roughness: .42, clearcoat: .6, clearcoatRoughness: .2 }); } });
  const cap = gorraPieza(); cap.position.set(0, .42, .02); cap.rotation.x = -.13;
  const glasses = gafasPieza(); glasses.position.set(0, .13, 1.07); glasses.scale.set(1.02, 1.12, 1);
  /* pinganillo de muelle transparente */
  const coil = [];
  for (let i = 0; i <= 260; i++) { const t = i / 260, a = t * Math.PI * 26; coil.push(V(-.99 + t * t * .34 + Math.cos(a) * .05, -.36 - t * .62, -.1 - t * .2 + Math.sin(a) * .05)); }
  const bud = new THREE.SphereGeometry(.075, 32, 24);
  body.add(scene, cap, glasses,
    clear(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coil), 900, .015, 10)),
    clear(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-.9, -.03, .07), V(-.99, -.05, .08), V(-1.0, -.2, .0), V(-.94, -.37, -.1)]), 60, .02, 14)),
    clear(bud).translateX(-.9).translateY(-.03).translateZ(.07));
  body.position.y = -1.56;
  g.add(ring(-.08, .2, .036), body);
  return g;
}

/* Su cámara: un móvil, grabando uno de sus vídeos */
export function movil(screen) {
  const g = new THREE.Group(), p = new THREE.Group(), w = 1.16, h = 2.4, d = .15;
  const titanium = new THREE.MeshStandardMaterial({ color: 0xc9c4bb, metalness: 1, roughness: .19 });
  p.add(mesh(slab(w, h, d, .2, .035), titanium));
  p.add(mesh(face(w - .045, h - .045, .18), glassy, 0, 0, d / 2 + .001));
  p.add(mesh(face(w - .1, h - .1, .155), new THREE.MeshBasicMaterial({ map: screen, toneMapped: false }), 0, 0, d / 2 + .004));
  const ui = canvas(660, 1400, (c, W, H) => {
    c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = 7; c.font = '600 40px Inter, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#e5231b'; c.beginPath(); c.roundRect(W / 2 - 112, 142, 224, 62, 18); c.fill(); c.fillStyle = '#fff'; c.fillText('00:00:27', W / 2, 175);
    const x = 130, y = 420, a = W - 260, b = 470, k = 54; c.lineWidth = 5;
    for (const [X, Y, i, j] of [[x, y, 1, 1], [x + a, y, -1, 1], [x, y + b, 1, -1], [x + a, y + b, -1, -1]]) { c.beginPath(); c.moveTo(X + i * k, Y); c.lineTo(X, Y); c.lineTo(X, Y + j * k); c.stroke(); }
    c.fillStyle = 'rgba(0,0,0,.42)'; c.fillRect(0, 1130, W, 270);
    c.lineWidth = 9; c.beginPath(); c.arc(W / 2, 1258, 66, 0, 7); c.stroke(); c.fillStyle = '#e5231b'; c.beginPath(); c.roundRect(W / 2 - 27, 1231, 54, 54, 12); c.fill();
    c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.roundRect(W / 2 - 120, 1040, 240, 64, 32); c.fill();
    c.font = '600 28px Inter, Arial'; c.fillStyle = '#fff'; c.fillText('.5', W / 2 - 74, 1073); c.fillText('3', W / 2 + 74, 1073); c.fillStyle = '#ffd21f'; c.fillText('1×', W / 2, 1073);
  });
  p.add(Object.assign(mesh(face(w - .1, h - .1, .155), new THREE.MeshBasicMaterial({ map: ui, transparent: true, toneMapped: false, depthWrite: false }), 0, 0, d / 2 + .007), { renderOrder: 1 }));
  p.add(mesh(face(.29, .08, .04), glassy, 0, h / 2 - .15, d / 2 + .009));
  p.add(Object.assign(mesh(face(w - .045, h - .045, .18), shine, 0, 0, d / 2 + .012), { renderOrder: 3 }));
  const back = new THREE.Group(); back.rotation.y = Math.PI;
  back.add(mesh(face(w - .045, h - .045, .18), lacquer(0xa9a49b, { roughness: .4, clearcoat: .6, clearcoatRoughness: .2 }), 0, 0, d / 2 + .002));
  back.add(mesh(slab(.58, .6, .07, .16, .025), titanium, .24, .84, d / 2 + .02));
  for (const [x, y] of [[.11, .97], [.11, .71], [.37, .84]]) back.add(mesh(shaft(.118, .06), metal.chrome, x, y, d / 2 + .07), mesh(shaft(.1, .066), glassy, x, y, d / 2 + .07), mesh(shaft(.045, .068), lacquer(0x101a4a), x, y, d / 2 + .07));
  back.add(mesh(shaft(.036, .02), new THREE.MeshStandardMaterial({ color: 0xfff3cf, emissive: 0xffe9b0, emissiveIntensity: .7 }), .4, 1.04, d / 2 + .055));
  p.add(back);
  for (const [x, y, l] of [[1, .35, .32], [-1, .62, .1], [-1, .4, .19], [-1, .15, .19]]) p.add(mesh(slab(.03, l, .06, .014, .01), titanium, x * (w / 2 + .005), y, 0));
  p.position.y = -h / 2 - .3;
  const loop = ring(-.23, .1, .02); loop.rotation.y = Math.PI / 2;
  const lug = mesh(slab(.12, .12, .07, .04, .015), titanium, 0, -.31, 0);
  g.add(ring(-.06, .11, .022), loop, lug, p);
  return g;
}

/* Flash de mano */
export function flash() {
  const g = new THREE.Group(), p = new THREE.Group();
  const red = lacquer(0xd00d0d, { roughness: .3 }), ink = lacquer(0x111114, { roughness: .4 });
  const ribs = canvas(512, 256, (c, w, h) => { for (let x = 0; x < w; x += 8) { const k = c.createLinearGradient(x, 0, x + 8, 0); k.addColorStop(0, '#333'); k.addColorStop(.5, '#fff'); k.addColorStop(1, '#333'); c.fillStyle = k; c.fillRect(x, 0, 8, h); } }, false);
  const glow = canvas(512, 256, (c, w, h) => {
    const k = c.createLinearGradient(0, 0, 0, h); k.addColorStop(0, '#aeb4c0'); k.addColorStop(.36, '#eef1f6'); k.addColorStop(.5, '#ffffff'); k.addColorStop(.64, '#eef1f6'); k.addColorStop(1, '#9ea5b3');
    c.fillStyle = k; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 8) { c.fillStyle = 'rgba(70,80,100,.22)'; c.fillRect(x, 0, 2, h); }
    c.fillStyle = 'rgba(255,214,150,.55)'; c.beginPath(); c.roundRect(50, h / 2 - 13, w - 100, 26, 13); c.fill();
  });
  const lamp = new THREE.MeshPhysicalMaterial({ color: 0xf4f6fb, map: glow, emissive: 0xffffff, emissiveMap: glow, emissiveIntensity: .35, roughness: .25, bumpMap: ribs, bumpScale: 2, clearcoat: 1, clearcoatRoughness: .04 });
  const head = new THREE.Group();
  head.add(mesh(slab(1.36, .84, .98, .15, .085, .5), red));
  head.add(mesh(slab(1.24, .72, .1, .1, .04), ink, 0, 0, .475));
  head.add(mesh(face(1.12, .6, .055), lamp, 0, 0, .527));
  const knob = new THREE.SphereGeometry(.13, 64, 32); knob.scale(.3, 1, 1);
  head.add(mesh(knob, ink, .68), mesh(knob, ink, -.68));
  head.position.y = -.7;
  for (let i = 0; i < 4; i++) p.add(mesh(new THREE.TorusGeometry(.315, .034, 16, 96).rotateX(Math.PI / 2), ink, 0, -1.135 - i * .05, -.06));
  const body = mesh(slab(1.04, 1.32, .62, .15, .085, .5), red, 0, -1.94, -.06);
  const lcd = canvas(640, 380, (c, w, h) => {
    c.fillStyle = '#d8ecff'; c.fillRect(0, 0, w, h); c.fillStyle = '#10141c'; c.textBaseline = 'alphabetic';
    c.font = '700 84px Inter, Arial'; c.fillText('TTL', 40, 112); c.textAlign = 'right'; c.fillText('1/64', w - 40, 112);
    c.fillRect(40, 146, w - 80, 4); c.font = '600 42px Inter, Arial'; c.textAlign = 'left'; c.fillText('ZOOM 24 mm', 40, 216); c.textAlign = 'right'; c.fillText('CH 01', w - 40, 216);
    for (let i = 0; i < 12; i++) { c.globalAlpha = i < 8 ? 1 : .2; c.fillRect(40 + i * 47, 262, 34, 74); } c.globalAlpha = 1;
  });
  const panel = new THREE.Group(); panel.position.set(0, -1.94, .25);
  panel.add(mesh(face(.86, 1.12, .09), ink, 0, 0, .002));
  panel.add(mesh(face(.76, .45, .035), new THREE.MeshBasicMaterial({ map: lcd, toneMapped: false }), 0, .28, .006), Object.assign(mesh(face(.76, .45, .035), shine, 0, .28, .01), { renderOrder: 3 }));
  panel.add(mesh(new THREE.TorusGeometry(.19, .026, 20, 96), metal.chrome, 0, -.24, .02), mesh(shaft(.165, .06), ink, 0, -.24, .02));
  const cap = new THREE.SphereGeometry(.088, 48, 24); cap.scale(1, 1, .45);
  panel.add(mesh(cap, red, 0, -.24, .05));
  for (const x of [-.31, .31]) for (const y of [-.16, -.32]) panel.add(mesh(slab(.14, .085, .04, .04, .014), metal.steel, x, y, .012));
  p.add(head, body, panel);
  p.add(mesh(shaft(.27, .07, 96).rotateX(Math.PI / 2), ink, 0, -2.63, -.06), mesh(slab(.52, .07, .46, .03, .015), metal.chrome, 0, -2.71, -.06));
  const loop = ring(-.21, .1, .02); loop.rotation.y = Math.PI / 2;
  g.add(ring(-.06, .1, .022), loop, mesh(slab(.2, .08, .14, .035, .02), metal.steel, 0, -.29, 0), p);
  g.userData.lamp = lamp;
  return g;
}

/* Luz de estudio: cajas de luz nítidas sobre fondo oscuro, o claro cuando la web está en claro */
export function studio(renderer, light) {
  const s = new THREE.Scene();
  s.background = new THREE.Color().setScalar(light ? .15 : .035);
  const box = (x, y, z, w, h, power) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  box(0, 8, 2.5, 9, 3.4, 5.5);
  box(-7, 1.2, 3, 1.5, 8, 8); box(7, 1.4, 2.2, 1.3, 8, 7);
  box(-3, 4.4, 7, 2.6, 1.5, 6); box(3.4, 3.2, 7.4, .8, 2.6, 3.5);
  box(-6, 1, -5, 3, 7, 5); box(6, 2, -5, 3, 7, 5);
  box(0, -7, 3, 9, 3, .9);
  /* frente en degradado continuo: de oscuro abajo a claro arriba */
  const front = new THREE.PlaneGeometry(15, 11, 1, 40), y = front.attributes.position, shade = [];
  for (let i = 0; i < y.count; i++) { const v = .03 + 1.15 * THREE.MathUtils.smoothstep(y.getY(i), -4.5, 5.5) ** 1.6; shade.push(v, v, v); }
  front.setAttribute('color', new THREE.Float32BufferAttribute(shade, 3));
  const wall = new THREE.Mesh(front, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  wall.position.set(0, .5, 9.6); s.add(wall);
  const gen = new THREE.PMREMGenerator(renderer), env = gen.fromScene(s, .008, .1, 100, { size: 512 }).texture;
  gen.dispose();
  return env;
}
