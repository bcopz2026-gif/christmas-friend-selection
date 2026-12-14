// The village. All textures are painted on canvases so the site also works from a double-click (file://).
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { Font } from "three/addons/loaders/FontLoader.js";
import fontData from "./font.json";
import { paint } from "./santas.js";

let seed = 7;
export const rnd = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);

export function canvasTexture(w, h, draw, srgb = true) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export const glowTexture = canvasTexture(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(255,255,255,.45)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...o });
// (identical plain materials are shared below)
const light = (color, k = 2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });
const vmat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 });
const snowMat = std("#e8f1ff", { roughness: 0.65 });
const cache = new Map();
const shared = (key, make) => cache.get(key) || cache.set(key, make()).get(key);

function add(parent, geo, mat, x = 0, y = 0, z = 0, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow; m.receiveShadow = true;
  parent.add(m);
  return m;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const ball = (r, s = 14) => new THREE.SphereGeometry(r, s, Math.round(s * 0.75));
const tube = (a, b, h, s = 12) => new THREE.CylinderGeometry(a, b, h, s);
const cone = (r, h, s = 18) => new THREE.ConeGeometry(r, h, s);

export function halo(parent, color, size, x, y, z, opacity = 0.8) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  s.scale.setScalar(size); s.position.set(x, y, z); parent.add(s);
  return s;
}
function pool(parent, color, w, d, x, z, opacity = 0.45) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: glowTexture, color, opacity, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.03 + rnd(0, 0.01), z); parent.add(m);
  return m;
}
function bulbs(parent, points, color, size = 0.06) {
  const m = new THREE.InstancedMesh(ball(size, 8), light(color, 3), points.length);
  const o = new THREE.Object3D();
  points.forEach((p, i) => { o.position.copy(p); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
  parent.add(m);
  return m;
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Combine non-moving parts that share a material, to cut draw calls.
export function mergeStatic(group, keep = []) {
  group.updateMatrixWorld(true);
  const inverse = group.matrixWorld.clone().invert(), buckets = new Map(), used = [];
  group.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || keep.includes(o) || Array.isArray(o.material)) return;
    for (let p = o; p && p !== group; p = p.parent) if (keep.includes(p)) return;
    const key = `${o.material.uuid}${o.castShadow}`;
    if (!buckets.has(key)) buckets.set(key, { material: o.material, shadow: o.castShadow, list: [] });
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    buckets.get(key).list.push(g.applyMatrix4(inverse.clone().multiply(o.matrixWorld)));
    used.push(o);
  });
  used.forEach((o) => o.removeFromParent());
  for (const b of buckets.values()) add(group, mergeGeometries(b.list), b.material, 0, 0, 0, b.shadow);
  return group;
}

export function ground() {
  const g = new THREE.Group();
  const draw = (rough) => (c, w, h) => {
    seed = 99;
    c.fillStyle = rough ? "#999" : "#3c4a66"; c.fillRect(0, 0, w, h);
    for (let row = 0; row < 16; row++) for (let col = -1; col < 12; col++) {
      const x = col * 90 + (row % 2) * 45 + rnd(-4, 4), y = row * 64 + rnd(-3, 3), v = rnd(0, 1);
      c.fillStyle = rough ? `hsl(0,0%,${22 + v * 30}%)` : `hsl(220,${14 + v * 14}%,${31 + v * 20}%)`;
      c.beginPath(); c.roundRect(x + 4, y + 4, rnd(72, 82), rnd(50, 57), 20); c.fill();
    }
    for (let i = 0; i < 150; i++) {
      const x = rnd(0, w), y = rnd(0, h), r = rnd(12, 62), s = c.createRadialGradient(x, y, 0, x, y, r);
      s.addColorStop(0, rough ? "rgba(235,235,235,.95)" : "rgba(226,237,255,.92)");
      s.addColorStop(1, rough ? "rgba(235,235,235,0)" : "rgba(226,237,255,0)");
      c.fillStyle = s; c.fillRect(x - r, y - r, r * 2, r * 2);
    }
  };
  const map = canvasTexture(1024, 1024, draw(false)), roughnessMap = canvasTexture(1024, 1024, draw(true), false);
  for (const t of [map, roughnessMap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); }
  const mat = new THREE.MeshStandardMaterial({ map, roughnessMap, bumpMap: roughnessMap, bumpScale: 1.4, roughness: 0.85, metalness: 0.12 });
  const floor = add(g, new THREE.PlaneGeometry(70, 70), mat, 0, 0, 4, false);
  floor.rotation.x = -Math.PI / 2;
  const outer = add(g, new THREE.RingGeometry(34, 160, 48), snowMat, 0, -0.02, 4, false);
  outer.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 46; i++) {
    const a = rnd(0, Math.PI * 2), r = rnd(22, 34);
    const d = add(g, ball(1, 14), snowMat, Math.cos(a) * r, -0.3, 2 + Math.sin(a) * r * 0.75, false);
    d.scale.set(rnd(2, 5), rnd(0.5, 1.2), rnd(2, 4));
    if (d.position.z > 9) d.visible = false;
  }
  return { group: g, map };
}

export function forest() {
  const geo = [paint(tube(0.14, 0.2, 0.9, 7), "#3b2618", [0, 0.45, 0])];
  for (let i = 0; i < 5; i++) {
    const r = 1.35 - i * 0.22, y = 1.1 + i * 0.62;
    geo.push(paint(cone(r, 1.15, 11), i % 2 ? "#123a34" : "#0f302d", [0, y, 0]));
    geo.push(paint(cone(r * 0.62, 0.5, 11), "#cfdef2", [0, y + 0.36, 0]));
  }
  const m = new THREE.InstancedMesh(mergeGeometries(geo), vmat, 130), o = new THREE.Object3D();
  seed = 21;
  for (let i = 0; i < 130; i++) {
    let x = rnd(-48, 48), z = rnd(-34, -11);
    if (i > 100) { x = rnd(17, 34) * (i % 2 ? 1 : -1); z = rnd(-10, 12); }
    if (Math.abs(x) < 19 && z > -15) x += 20 * Math.sign(x || 1);
    o.position.set(x, -0.1, z); o.scale.setScalar(rnd(0.8, 2)); o.rotation.y = rnd(0, 6); o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
  }
  m.castShadow = false;
  return m;
}

export function christmasTree() {
  const g = new THREE.Group(), leaves = [paint(tube(0.55, 0.75, 1.4), "#4a2e1a", [0, 0.7, 0])];
  seed = 5;
  const tiers = 9, ornaments = [], lights = [];
  for (let i = 0; i < tiers; i++) {
    const r = 3.6 - i * 0.34, y = 1.8 + i * 0.85;
    leaves.push(paint(cone(r, 1.7, 28), i % 2 ? "#14503a" : "#0f4331", [0, y, 0], [1, 1, 1], [0, i, 0]));
    for (let k = 0; k < Math.round(r * 9); k++) {
      const a = (k / Math.round(r * 9)) * Math.PI * 2 + i, len = rnd(0.5, 0.85);
      leaves.push(paint(cone(0.2, len, 6), k % 3 ? "#186044" : "#0d3a2b", [Math.cos(a) * r * 0.93, y - 0.72, Math.sin(a) * r * 0.93], [1, 1, 1], [Math.sin(a) * 1.95, 0, -Math.cos(a) * 1.95]));
      if (k % 2) leaves.push(paint(ball(0.15, 7), "#e9f2ff", [Math.cos(a) * r * 0.9, y - 0.6, Math.sin(a) * r * 0.9], [1.5, 0.5, 1.5]));
      if (k % 3 === 0) ornaments.push(V(Math.cos(a + 0.2) * r * 0.99, y - rnd(0.55, 0.85), Math.sin(a + 0.2) * r * 0.99));
    }
  }
  add(g, mergeGeometries(leaves), vmat);
  const orn = new THREE.InstancedMesh(ball(0.16, 16), new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0.18, envMapIntensity: 2.2 }), ornaments.length);
  const o = new THREE.Object3D();
  ornaments.forEach((p, i) => { o.position.copy(p); o.updateMatrix(); orn.setMatrixAt(i, o.matrix); });
  g.add(orn);
  for (let i = 0; i < 420; i++) {
    const t = i / 420, a = t * Math.PI * 2 * 7, r = 3.5 * (1 - t) + 0.35;
    lights.push(V(Math.cos(a) * r, 1.2 + t * 7.5 + Math.sin(a * 3) * 0.08, Math.sin(a) * r));
  }
  const garland = bulbs(g, lights, "#ffc457", 0.045);
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.32 : 0.8;
    shape[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
  }
  const star = add(g, new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 }), light("#ffd76a", 2.6), 0, 10, -0.07, false);
  const starHalo = halo(g, "#ffcf66", 4, 0, 10, 0);
  const lamp = new THREE.PointLight("#ffb85a", 40, 20, 1.8); lamp.position.set(0, 4, 3.6); g.add(lamp);
  pool(g, "#ffb14e", 14, 11, 0, 1.5, 0.3);
  return { group: g, ornaments: orn, garland, star, starHalo, lamp };
}

export function church() {
  const g = new THREE.Group();
  const stone = canvasTexture(256, 256, (c, w, h) => {
    seed = 3; c.fillStyle = "#6d5f55"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 6; x++) {
      c.fillStyle = `hsl(30,${rnd(16, 30)}%,${rnd(48, 66)}%)`;
      c.beginPath(); c.roundRect(x * 52 + (y % 2) * 26 + 2, y * 32 + 2, 48, 28, 6); c.fill();
    }
  });
  const wall = std("#ffffff", { map: stone, bumpMap: stone, bumpScale: 1.5 }), timber = std("#4b2d1c"), windows = [];
  const glass = canvasTexture(128, 256, (c) => {
    seed = 11;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) {
      c.fillStyle = `hsl(${rnd(22, 48)},100%,${rnd(55, 76)}%)`; c.fillRect(x * 32, y * 32, 32, 32);
    }
    c.strokeStyle = "#3a2012"; c.lineWidth = 5;
    for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(0, i * 32); c.lineTo(128, i * 32); c.stroke(); c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, 256); c.stroke(); }
  });
  const glassMat = new THREE.MeshBasicMaterial({ map: glass, color: new THREE.Color(1.5, 1.35, 1.1) });
  const arch = (w, h, x, y, z) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, 0, Math.PI, false); s.lineTo(-w / 2, 0);
    const geo = new THREE.ShapeGeometry(s, 16), uv = geo.attributes.uv, p = geo.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h);
    windows.push(add(g, geo, glassMat, x, y, z, false));
    add(g, new THREE.TorusGeometry(w / 2 + 0.05, 0.07, 6, 18, Math.PI), timber, x, y + h - w / 2, z, false);
    add(g, box(w + 0.25, 0.14, 0.2), snowMat, x, y - 0.05, z);
  };
  const roof = (w, h, d, x, y, z) => {
    const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
    add(g, new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), wall, x, y, z - d / 2);
    const len = Math.hypot(w / 2, h) + 0.25, a = Math.atan2(h, w / 2);
    for (const side of [-1, 1]) {
      const slab = add(g, box(len, 0.22, d + 0.4), snowMat, x + side * w / 4, y + h / 2 + 0.08, z);
      slab.rotation.z = -side * a;
      const edge = [];
      for (let t = 0; t <= 1; t += 0.07) edge.push(V(x + side * (w / 2) * (1 - t), y + h * t - 0.05, z + d / 2 + 0.25));
      bulbs(g, edge, "#ffd27a", 0.05);
    }
  };
  add(g, box(5, 3.6, 3.6), wall, 0, 1.8, 0); roof(5.2, 2.2, 3.8, 0, 3.6, 0);
  add(g, box(2.2, 6, 2.2), wall, 0, 3, 1.2); roof(2.4, 2, 2.4, 0, 6, 1.2);
  add(g, box(2.2, 2.4, 2.6), wall, -3.4, 1.2, 0); roof(2.4, 1.3, 2.8, -3.4, 2.4, 0);
  arch(1.1, 1.9, 0, 0.1, 2.33); arch(0.8, 1.7, 0, 3.4, 2.33); arch(0.7, 1.5, -1.75, 0.9, 1.82); arch(0.7, 1.5, 1.75, 0.9, 1.82); arch(0.7, 1.2, -3.4, 0.6, 1.32);
  add(g, box(0.18, 1.5, 0.18), light("#ffd978", 2.8), 0, 8.7, 1.2, false);
  add(g, box(0.85, 0.18, 0.18), light("#ffd978", 2.8), 0, 8.95, 1.2, false);
  halo(g, "#ffd978", 2.6, 0, 8.85, 1.3);
  add(g, box(0.6, 1.8, 0.6), wall, 1.7, 5, -0.8); add(g, box(0.8, 0.2, 0.8), snowMat, 1.7, 5.95, -0.8);
  const glow = new THREE.PointLight("#ffab45", 26, 14, 1.8); glow.position.set(0, 2, 4.2); g.add(glow);
  for (const [x, z, w, d] of [[0, 4.6, 3, 5], [-2.2, 3.6, 2.2, 3.6], [2.2, 3.6, 2.2, 3.6]]) pool(g, "#ff9f35", w, d, x, z, 0.5);
  return { group: g, glow, glassMat, chimney: V(1.7, 6.1, -0.8) };
}

export function streetLamp() {
  const g = new THREE.Group(), iron = shared("iron", () => std("#1c2230", { metalness: 0.85, roughness: 0.35 }));
  add(g, tube(0.18, 0.28, 0.35), iron, 0, 0.17, 0); add(g, tube(0.06, 0.09, 3.2), iron, 0, 1.9, 0);
  add(g, box(0.36, 0.48, 0.36), shared("lampGlass", () => light("#ffcf78", 2.3)), 0, 3.7, 0, false);
  for (const x of [-0.2, 0.2]) for (const z of [-0.2, 0.2]) add(g, box(0.05, 0.55, 0.05), iron, x, 3.7, z);
  add(g, cone(0.4, 0.3, 4), iron, 0, 4.1, 0).rotation.y = Math.PI / 4;
  add(g, ball(0.2), snowMat, 0, 4.22, 0).scale.y = 0.45;
  halo(g, "#ffb54d", 2.4, 0, 3.7, 0, 0.6);
  pool(g, "#ffac42", 6.5, 6.5, 0, 0, 0.42);
  return g;
}

export function snowman() {
  const g = new THREE.Group(), white = std("#f4f8ff", { roughness: 0.55 }), coal = std("#14161c", { roughness: 0.45 }), red = std("#b51724");
  add(g, ball(0.95, 26), white, 0, 0.82, 0); add(g, ball(0.66, 24), white, 0, 1.95, 0);
  const head = new THREE.Group(); head.position.y = 2.82; g.add(head);
  add(head, ball(0.47, 24), white);
  for (const x of [-0.16, 0.16]) add(head, ball(0.06, 8), coal, x, 0.1, 0.43);
  add(head, cone(0.09, 0.55, 10), std("#f07a1f"), 0, -0.02, 0.66).rotation.x = Math.PI / 2;
  for (let i = -3; i <= 3; i++) add(head, ball(0.03, 6), coal, i * 0.065, -0.2 + Math.abs(i) * 0.02, 0.42);
  const hat = new THREE.Group(); hat.position.y = 0.36; head.add(hat);
  add(hat, tube(0.5, 0.5, 0.07, 24), coal, 0, 0.02, 0); add(hat, tube(0.3, 0.32, 0.55, 24), coal, 0, 0.32, 0); add(hat, tube(0.325, 0.33, 0.12, 24), red, 0, 0.14, 0);
  add(g, new THREE.TorusGeometry(0.43, 0.13, 10, 24), red, 0, 2.43, 0).rotation.x = Math.PI / 2;
  add(g, box(0.24, 0.85, 0.12), red, 0.25, 2, 0.6).rotation.set(-0.12, 0, 0.12);
  for (const y of [2.1, 1.8, 1.25]) add(g, ball(0.07, 8), coal, 0, y, y > 1.5 ? 0.66 : 0.9);
  for (const s of [-1, 1]) add(g, tube(0.03, 0.045, 1.1, 6), std("#4a2f1c"), s * 0.95, 2.1, 0).rotation.z = -s * 1.05;
  return { group: g, head, hat };
}

function plank(text, w, h, font) {
  const map = canvasTexture(512, Math.round((512 * h) / w), (c, W, H) => {
    seed = text.length;
    c.fillStyle = "#74451f"; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { c.strokeStyle = `rgba(40,20,8,${rnd(0.1, 0.45)})`; c.lineWidth = rnd(1, 4); c.beginPath(); const y = rnd(0, H); c.moveTo(0, y); c.bezierCurveTo(W / 3, y + rnd(-9, 9), W / 1.5, y + rnd(-9, 9), W, y); c.stroke(); }
    c.fillStyle = "#fff3da"; c.textAlign = "center"; c.textBaseline = "middle"; c.shadowColor = "#000a"; c.shadowBlur = 6;
    let size = font;
    do c.font = `700 ${size--}px Playfair, Georgia, serif`; while (c.measureText(text).width > W - 40);
    c.fillText(text, W / 2, H / 2 + 6);
  });
  const g = new THREE.Group(), wood = std("#5d371b");
  const face = new THREE.MeshStandardMaterial({ map, roughness: 0.8, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: 0.22 });
  add(g, box(w, h, 0.18), [wood, wood, wood, wood, face, wood]);
  add(g, box(w + 0.1, 0.1, 0.26), snowMat, 0, h / 2 + 0.03, 0);
  return g;
}
export function signpost() {
  const g = new THREE.Group();
  add(g, tube(0.13, 0.17, 3.9), std("#4e2f19"), 0, 1.95, -0.14);
  ["Merry Christmas ♡", "Spread Love ♥", "Share Happiness ☺", "Be Kind ♥"].forEach((t, i) => {
    const p = plank(t, i ? 2.7 : 3.3, i ? 0.55 : 0.8, i ? 58 : 70);
    p.position.set(0, i ? 2.75 - (i - 1) * 0.68 : 3.6, 0); p.rotation.z = [-0.03, 0.04, -0.03, 0.035][i];
    g.add(p);
  });
  return g;
}

export function gifts() {
  const g = new THREE.Group();
  const specs = [[0, 0, 1.2, "#b51624", "#ffd36b"], [1.25, 0.4, 0.8, "#1d7a52", "#fff4d6"], [-1.1, 0.5, 0.75, "#d99a2b", "#a4141f"], [0.55, 1.1, 0.55, "#274c9a", "#ffd36b"]];
  for (const [x, z, s, c, r] of specs) {
    const b = new THREE.Group(), wrap = std(c, { roughness: 0.35, metalness: 0.3 }), rib = std(r, { roughness: 0.25, metalness: 0.7 });
    add(b, box(s, s * 0.85, s), wrap, 0, s * 0.43, 0); add(b, box(s * 1.04, s * 0.87, s * 0.18), rib, 0, s * 0.43, 0); add(b, box(s * 0.18, s * 0.87, s * 1.04), rib, 0, s * 0.43, 0);
    for (const k of [-1, 1]) add(b, new THREE.TorusGeometry(s * 0.17, s * 0.05, 8, 16), rib, k * s * 0.15, s * 0.95, 0).rotation.z = k * 0.9;
    b.position.set(x, 0, z); b.rotation.y = x * 0.4; g.add(b);
  }
  const iron = std("#241a12", { metalness: 0.8, roughness: 0.4 }), L = new THREE.Group(); L.position.set(-0.1, 0, 1.6); g.add(L);
  add(L, box(0.6, 0.1, 0.6), iron, 0, 0.05, 0); add(L, box(0.6, 0.1, 0.6), iron, 0, 0.9, 0); add(L, cone(0.42, 0.3, 4), iron, 0, 1.1, 0).rotation.y = Math.PI / 4;
  for (const x of [-0.26, 0.26]) for (const z of [-0.26, 0.26]) add(L, box(0.05, 0.85, 0.05), iron, x, 0.47, z);
  add(L, tube(0.1, 0.1, 0.3), std("#fff2cf"), 0, 0.25, 0);
  const flame = add(L, ball(0.09, 10), light("#ffb02e", 4), 0, 0.5, 0, false); flame.scale.y = 1.8;
  halo(L, "#ff9d2e", 1.8, 0, 0.5, 0, 0.7);
  const lamp = new THREE.PointLight("#ff9a3c", 9, 7, 1.8); lamp.position.set(0, 0.8, 0.5); L.add(lamp);
  return { group: g, flame, lamp };
}

export function fence(length) {
  const g = new THREE.Group(), wood = shared("fence", () => std("#5b3a22")), n = Math.max(2, Math.round(length / 1.3)), lights = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * length;
    add(g, box(0.18, 0.95, 0.18), wood, x, 0.47, 0); add(g, ball(0.14, 8), snowMat, x, 0.97, 0).scale.y = 0.6;
    if (i < n) {
      for (const y of [0.38, 0.72]) add(g, box(length / n, 0.11, 0.08), wood, x + length / n / 2, y, 0);
      for (let k = 0; k < 8; k++) { const t = k / 8; lights.push(V(x + t * length / n, 0.86 - Math.sin(t * Math.PI) * 0.28, 0.13)); }
    }
  }
  bulbs(g, lights, "#ffc76a", 0.045);
  return g;
}

export function emblem() {
  const g = new THREE.Group(), font = new Font(fontData);
  const geo = new TextGeometry("BCOPZ", { font, size: 1.15, depth: 0.38, curveSegments: 8, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.045, bevelSegments: 3 });
  geo.center();
  const gold = new THREE.MeshStandardMaterial({ color: "#ffd98a", metalness: 0.9, roughness: 0.27, emissive: "#8a5a14", emissiveIntensity: 0.55, envMapIntensity: 2 });
  add(g, geo, gold, 0, 0.82, 0);
  add(g, box(5.2, 0.24, 0.9), snowMat, 0, 0.1, 0);
  seed = 41;
  const leaf = new THREE.MeshStandardMaterial({ color: "#1f6a34", roughness: 0.45 }), berry = std("#cf1f2e", { roughness: 0.25, metalness: 0.2 });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const l = add(g, ball(0.36, 10), leaf, s * (2.6 + rnd(-0.25, 0.45)), 0.35 + rnd(-0.1, 0.5), rnd(-0.1, 0.35));
      l.scale.set(1, 0.42, 0.14); l.rotation.z = rnd(-1.3, 1.3);
    }
    for (let i = 0; i < 4; i++) add(g, ball(0.12, 10), berry, s * (2.55 + rnd(-0.2, 0.2)), 0.45 + rnd(-0.15, 0.2), 0.45);
  }
  const ribbon = plank("✦ MERRY CHRISTMAS ✦", 3.4, 0.42, 40);
  ribbon.position.set(0, 0.12, 0.62); g.add(ribbon);
  return g;
}

export function sleigh() {
  const g = new THREE.Group(), dark = new THREE.MeshBasicMaterial({ color: "#1a1020", fog: false });
  const part = (geo, x, y, rz = 0, sx = 1, sy = 1) => { const m = new THREE.Mesh(geo, dark); m.position.set(x, y, 0); m.rotation.z = rz; m.scale.set(sx, sy, 0.3); g.add(m); return m; };
  const s = new THREE.Shape();
  s.moveTo(-1.5, 0.9); s.quadraticCurveTo(-1.3, 0, -0.4, 0); s.lineTo(0.7, 0); s.quadraticCurveTo(1.4, 0.2, 1.2, 0.8); s.quadraticCurveTo(0.6, 0.4, -0.5, 0.55); s.lineTo(-1.5, 0.9);
  part(new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false }), 0, 0);
  part(new THREE.TorusGeometry(1.5, 0.06, 6, 24, Math.PI * 0.55), 0, 1.2, Math.PI * 1.22);
  part(ball(0.42), -0.3, 0.85); part(ball(0.24), -0.15, 1.38); part(cone(0.2, 0.5, 8), -0.35, 1.65, 0.7); part(ball(0.45), -1.05, 1.05);
  const legs = [];
  for (let i = 0; i < 3; i++) {
    const x = 2.7 + i * 1.8;
    part(ball(0.4), x, 0.7, 0, 1.5, 0.8); part(tube(0.12, 0.18, 0.7, 8), x + 0.55, 1.05, -0.6); part(ball(0.2), x + 0.8, 1.4, 0, 1.4, 1);
    for (const k of [-1, 1]) part(tube(0.025, 0.035, 0.55, 5), x + 0.75 + k * 0.1, 1.8, -k * 0.45);
    for (const k of [-0.35, 0.3]) legs.push(part(tube(0.05, 0.05, 0.75, 6), x + k, 0.25, k * 2));
    part(box(1.3, 0.03, 0.05), x - 0.95, 0.75);
  }
  halo(g, "#ff4a3d", 0.8, 8.7 - 1.6 + 0.3, 1.35, 0.3, 1);
  return { group: g, legs };
}
