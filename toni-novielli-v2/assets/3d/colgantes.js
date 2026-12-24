/* Los colgantes: cada función devuelve un grupo que cuelga de su origen (0,0,0) */
import * as THREE from 'three';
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

/* Las gafas: el mismo par que lleva el muñeco */
export async function gafas() {
  const g = new THREE.Group(), p = new THREE.Group(), s = 1.72, { scene } = await muneco();
  for (const name of ['montura', 'cristal']) { const o = scene.getObjectByName(name).clone(); o.castShadow = o.receiveShadow = name === 'montura'; o.position.set(0, -.103, -.716); p.add(o); }
  /* cuelgan del puente, un poco inclinadas */
  p.scale.setScalar(s); p.position.y = -.3; p.rotation.set(-.12, 0, -.1);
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
/* La gorra: la misma que lleva el muñeco */
let doll;
const muneco = () => doll ||= new GLTFLoader().loadAsync('assets/3d/toni.glb');
/* piel y gorra en una sola malla: el color va en los vértices y el corte entre piel y tela se calcula por píxel, así queda nítido */
const barniz = () => {
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .41, clearcoat: 1, clearcoatRoughness: .09 });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 _piel, _negro; varying vec4 vPiel, vTela;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPiel = vec4(_piel.rgb * _piel.rgb, _piel.a); vTela = vec4(_negro.rgb * _negro.rgb * .09, _negro.a * 2. - 1.);');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec4 vPiel, vTela;')
      .replace('#include <color_fragment>', 'float tela = clamp(vTela.a / max(fwidth(vTela.a), 1e-5) + .5, 0., 1.); diffuseColor.rgb = mix(vPiel.rgb, vTela.rgb, tela);')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat *= mix(vPiel.a * vPiel.a, 1., tela);');
  };
  return m;
};
const pieza = async (source, height, coat = .08) => {
  const { scene } = await source, body = new THREE.Group();
  scene.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; const m = o.material; if (m.name === 'piel') { o.material = barniz(); return; } if (!m.map) { o.castShadow = m.name !== 'pelo' && m.name !== 'cristal' && m.name !== 'costura'; o.receiveShadow = m.name !== 'pelo' && m.name !== 'logo'; if (m.name === 'logo') { o.castShadow = false; o.material = new THREE.MeshPhysicalMaterial({ color: 0xc4c4c6, roughness: .07, ior: 1.9, clearcoat: 1, clearcoatRoughness: .03 }); } return; } if (m.map) m.map.anisotropy = 8; o.material = new THREE.MeshPhysicalMaterial({ map: m.map, normalMap: m.normalMap, roughnessMap: m.roughnessMap, metalnessMap: m.metalnessMap, metalness: m.metalnessMap ? 1 : 0, roughness: m.roughnessMap ? 1 : .32, clearcoat: 1, clearcoatMap: m.metalnessMap, clearcoatRoughness: coat, side: m.side, normalScale: new THREE.Vector2(.55, .55) }); } });
  const box = new THREE.Box3().setFromObject(scene), size = box.getSize(new THREE.Vector3());
  scene.position.copy(box.getCenter(new THREE.Vector3())).multiplyScalar(-1);
  body.add(scene); body.scale.setScalar(height / size.y);
  return body;
};
export async function gorra() {
  const g = new THREE.Group(), p = await pieza(new GLTFLoader().loadAsync('assets/3d/gorra.glb'), 1.26);
  p.position.y = -.2 - .63; p.rotation.y = Math.PI;
  g.add(ring(-.08), p);
  return g;
}

/* La cabeza de Toni, con su gorra, sus gafas y el pinganillo */
export async function cabeza() {
  /* muñeco modelado a partir de sus fotos: cabeza, gorra, gafas de espejo y pinganillo en una pieza */
  const g = new THREE.Group(), body = await pieza(muneco(), 2.55);
  body.position.y = -.2 - 2.55 / 2;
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

/* Luz LED de bolsillo: el dial por un lado, el panel de luz por el otro */
export async function flash() {
  await Promise.all([document.fonts?.load('600 40px Inter'), document.fonts?.load('500 40px "Space Grotesk"')]).catch(() => {});
  const g = new THREE.Group(), p = new THREE.Group();
  const cream = lacquer(0xd6cfc0, { roughness: .42, clearcoat: .85, clearcoatRoughness: .1 }), taupe = lacquer(0xa39b8e, { roughness: .45, clearcoat: .6, clearcoatRoughness: .15 });
  const S = 1.62, H = S / 2, K = .3, shell = (inset, depth, z, bevel, mat, puff = .25) => {
    const h = H - inset, c = K - inset * .4;
    const geo = new THREE.ExtrudeGeometry(new THREE.Shape(outline([[-h, -h, .24], [h, -h, .24], [h, h, .24], [-h + c, h, .1], [-h, h - c, .1]], .24, .03)),
      { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 8 });
    geo.translate(0, 0, z - depth / 2 + bevel);
    return mesh(pillow(polish(geo), puff), mat);
  };
  /* rueda dentada: moleteado fino para el dial, la rueda de la esquina y la rosca */
  const gear = (r, d, teeth, cut, bevel = .012) => {
    const pts = [];
    for (let i = 0; i < teeth; i++) for (const [t, k] of [[0, 0], [.18, 1], [.5, 1], [.68, 0]]) { const a = (i + t) / teeth * Math.PI * 2, q = r - cut + cut * k; pts.push(P(Math.cos(a) * q, Math.sin(a) * q)); }
    const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: d - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3 });
    geo.translate(0, 0, -d / 2 + bevel);
    return polish(geo, .5);
  };

  /* cuerpo: tapa, aletas y difusor */
  p.add(shell(0, .2, .2, .06, cream));
  for (let i = 0; i < 5; i++) p.add(shell(i % 2 ? .012 : .004, .056, .076 - i * .05, .016, cream));
  const leds = canvas(768, 768, (c, w, h) => {
    c.fillStyle = '#a9adb6'; c.fillRect(0, 0, w, h);
    const k = c.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, w * .66); k.addColorStop(0, '#dfe2ea'); k.addColorStop(1, 'rgba(190,195,206,.2)'); c.fillStyle = k; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
      if (!y && x === 4) continue;
      const X = w * (.16 + x * .17), Y = h * (.16 + y * .17), s = c.createRadialGradient(X, Y, 4, X, Y, 62);
      s.addColorStop(0, '#fffdf6'); s.addColorStop(.38, 'rgba(255,252,240,.95)'); s.addColorStop(1, 'rgba(255,250,235,0)'); c.fillStyle = s; c.fillRect(X - 70, Y - 70, 140, 140);
    }
  });
  const lamp = new THREE.MeshPhysicalMaterial({ color: 0x9a9ca2, emissive: 0xffffff, emissiveMap: leds, emissiveIntensity: .95, roughness: .3, clearcoat: 1, clearcoatRoughness: .06 });
  const milk = new THREE.MeshPhysicalMaterial({ color: 0xb9bcc4, emissive: 0xf4f6ff, emissiveIntensity: .42, roughness: .3, clearcoat: 1, clearcoatRoughness: .06 });
  p.add(shell(.035, .13, -.215, .05, milk));
  const h = H - .1, pane = new THREE.ShapeGeometry(new THREE.Shape(outline([[-h, -h, .16], [h, -h, .16], [h, h - K, .08], [h - K, h, .08], [-h, h, .16]], .16, .05))), pp = pane.attributes.position, uv = pane.attributes.uv;
  for (let i = 0; i < pp.count; i++) uv.setXY(i, pp.getX(i) / h / 2 + .5, pp.getY(i) / h / 2 + .5);
  const front = mesh(pane, lamp, 0, 0, -.2815); front.rotation.y = Math.PI; front.castShadow = false; p.add(front);

  /* dial: aro cromado y estrías que salen del centro */
  const dial = new THREE.Group(); dial.position.set(-.03, -.01, .3);
  dial.add(mesh(new THREE.TorusGeometry(.505, .02, 16, 120), taupe));
  const lathe = new THREE.LatheGeometry([[.495, -.01], [.495, .035], [.485, .055], [.47, .062], [.452, .055], [.42, .03], [.415, -.01]].map(([x, y]) => P(x, y)), 160); lathe.rotateX(Math.PI / 2);
  dial.add(mesh(lathe, new THREE.MeshStandardMaterial({ color: 0xe6dfd6, metalness: 1, roughness: .1 })));
  const N = 56, pos = [], v = (r, a, z) => [Math.cos(a) * r, Math.sin(a) * r, z];
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + .62) / N * Math.PI * 2, c = (i + 1) / N * Math.PI * 2, r0 = .17, r1 = .418;
    for (const [s, zs, t, zt] of [[a, .012, b, .046], [b, .046, c, .012]]) {
      const A = v(r0, s, zs + (zs > .03 ? -.012 : .006)), B = v(r1, s, zs), C = v(r1, t, zt), D = v(r0, t, zt + (zt > .03 ? -.012 : .006));
      pos.push(...A, ...B, ...C, ...A, ...C, ...D);
    }
  }
  const rays = new THREE.BufferGeometry(); rays.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); rays.computeVertexNormals();
  dial.add(mesh(rays, cream));
  const hub = new THREE.LatheGeometry([[0, .036], [.11, .037], [.16, .042], [.172, .04], [.18, .028], [.18, 0]].map(([x, y]) => P(x, y)), 96); hub.rotateX(Math.PI / 2);
  dial.add(mesh(hub, cream));
  p.add(dial);

  /* serigrafía: logo, encendido, flecha y texto alrededor del dial */
  const print = canvas(1024, 1024, (c, w) => {
    const u = w / S, X = x => (x + H) * u, Y = y => (H - y) * u;
    c.fillStyle = '#fff'; c.save(); c.translate(X(-.03) - 333 * .11, Y(.715)); c.scale(.22, .22);
    for (const s of [[[0, 0], [333, 0], [333, 89], [202, 89], [202, 211], [117, 89], [0, 89]], [[13, 134], [101, 134], [236, 320], [236, 134], [319, 134], [319, 368], [224, 445], [96, 269], [96, 445], [13, 368]]]) { c.beginPath(); s.forEach(([x, y]) => c.lineTo(x, y)); c.fill(); }
    c.restore();
    c.strokeStyle = c.fillStyle = '#7d766b'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.arc(X(.56), Y(.56), .1 * u, 0, 7); c.stroke();
    c.lineWidth = 6; c.beginPath(); c.arc(X(.56), Y(.56), .038 * u, -.9, Math.PI + .9); c.stroke(); c.beginPath(); c.moveTo(X(.56), Y(.612)); c.lineTo(X(.56), Y(.565)); c.stroke();
    const cx = X(-.03), cy = Y(-.01), R = .665 * u;
    c.lineWidth = 9; c.beginPath(); c.arc(cx, cy, R + 40, .62, .98); c.stroke();
    for (const [a, d] of [[.6, -1], [1, 1]]) { c.save(); c.translate(cx + Math.cos(a) * (R + 40), cy + Math.sin(a) * (R + 40)); c.rotate(a + (d > 0 ? Math.PI : 0)); c.beginPath(); c.moveTo(-17, 8); c.lineTo(17, 8); c.lineTo(0, -20); c.fill(); c.restore(); }
    c.font = '500 27px "Space Grotesk", Inter, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const text = 'toni novielli · foto y vídeo', step = .0405; [...text].forEach((l, i) => { const a = Math.PI / 2 + .12 - (i - (text.length - 1) / 2) * step; c.save(); c.translate(cx + Math.cos(a) * (R - 48), cy + Math.sin(a) * (R - 48)); c.rotate(a - Math.PI / 2); c.fillText(l, 0, 0); c.restore(); });
  });
  const ink = mesh(new THREE.PlaneGeometry(S, S), new THREE.MeshStandardMaterial({ map: print, transparent: true, roughness: .5, depthWrite: false }), 0, 0, .302); ink.renderOrder = 1; p.add(ink);
  const green = new THREE.MeshBasicMaterial({ color: 0x35e07a, toneMapped: false });
  for (let i = 0; i < 5; i++) { const a = 3.52 + i * .125; p.add(mesh(new THREE.SphereGeometry(.0125, 16, 12), green, -.03 + Math.cos(a) * .735, -.01 + Math.sin(a) * .735, .3)); }

  /* rueda de la esquina, rosca lateral y toma de carga */
  const wheel = new THREE.Group(), e = H - K / 2 - .05; wheel.position.set(-e, e, .0); wheel.rotation.z = Math.PI / 4;
  const satin = new THREE.MeshStandardMaterial({ color: 0xd4d4d6, metalness: .75, roughness: .34 });
  const rim = gear(.262, .15, 96, .009).rotateX(-Math.PI / 2); wheel.add(mesh(rim, satin), mesh(new THREE.CylinderGeometry(.222, .23, .02, 72), satin, 0, .078), mesh(new THREE.TorusGeometry(.2, .01, 12, 72).rotateX(Math.PI / 2), metal.chrome, 0, .088));
  p.add(wheel);
  const side = (x, geo, mat, d = 0) => { const m = mesh(geo, mat, x + Math.sign(x) * d, 0, -.02); m.rotation.y = Math.PI / 2; p.add(m); return m; };
  side(H, shaft(.085, .02, 48), cream, 0); side(H, new THREE.TorusGeometry(.058, .015, 16, 48), metal.chrome, .008); side(H, shaft(.05, .024, 40), black, 0);
  side(-H, slab(.075, .26, .024, .037, .008), black, -.004).position.y = -.2;

  /* pie: rueda moleteada y zapata */
  const nut = gear(.33, .13, 44, .016, .02).rotateX(Math.PI / 2);
  p.add(mesh(nut, cream, 0, -H - .075), mesh(new THREE.CylinderGeometry(.15, .15, .1, 64), taupe, 0, -H - .17), mesh(slab(.5, .5, .06, .06, .02).rotateX(Math.PI / 2), taupe, 0, -H - .235));

  p.position.y = -.36 - H;
  const loop = ring(-.21, .1, .02); loop.rotation.y = Math.PI / 2;
  g.add(ring(-.06, .1, .022), loop, mesh(slab(.2, .12, .14, .05, .02), metal.steel, 0, -.335, 0), p);
  g.userData.glow = k => { lamp.emissiveIntensity = .95 + k * 6; milk.emissiveIntensity = .42 + k * 3; };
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
