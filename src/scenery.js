// High-detail Futuristic Celestial Sky-Citadel & Crystal Plaza (offline-ready procedural 3D).
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { paint } from "./santas.js";

export const isMobileDevice =
  (typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) ||
  (typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches);

export const isLowEndDevice =
  (typeof navigator !== "undefined" &&
    ((typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2) ||
      (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 2) ||
      (isMobileDevice &&
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 4 &&
        typeof navigator.deviceMemory === "number" &&
        navigator.deviceMemory <= 3))) ||
  (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);

let seed = 7;
export const rnd = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);

export function canvasTexture(w, h, draw, srgb = true) {
  const c = document.createElement("canvas");
  const maxTex = isLowEndDevice ? 1024 : 0;
  const k = maxTex && Math.max(w, h) > maxTex ? maxTex / Math.max(w, h) : 1;
  c.width = Math.round(w * k);
  c.height = Math.round(h * k);
  const ctx = c.getContext("2d");
  if (k !== 1) ctx.scale(k, k);
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = isLowEndDevice ? 4 : isMobileDevice ? 8 : 16;
  return t;
}

export const glowTexture = canvasTexture(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(255,255,255,1)");
  r.addColorStop(0.28, "rgba(255,255,255,.5)");
  r.addColorStop(0.65, "rgba(255,255,255,.14)");
  r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
});

export const microBump = canvasTexture(256, 256, (c, w, h) => {
  c.fillStyle = "#808080";
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 3200; i++) {
    const v = Math.floor(110 + Math.random() * 44);
    c.fillStyle = `rgb(${v},${v},${v})`;
    c.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
}, false);
microBump.wrapS = microBump.wrapT = THREE.RepeatWrapping;
microBump.repeat.set(6, 6);

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, ...o });
const light = (color, k = 2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });
const vmat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.65 });
const marbleMat = isMobileDevice
  ? new THREE.MeshStandardMaterial({ color: "#f5f7fd", roughness: 0.2, metalness: 0.1, envMapIntensity: 1.4 })
  : new THREE.MeshPhysicalMaterial({ color: "#f5f7fd", roughness: 0.2, metalness: 0.1, clearcoat: 0.65, clearcoatRoughness: 0.14, bumpMap: microBump, bumpScale: 0.015, envMapIntensity: 1.5 });
const trimMarble = isMobileDevice
  ? new THREE.MeshStandardMaterial({ color: "#e3eaf8", roughness: 0.28, metalness: 0.1, envMapIntensity: 1.25 })
  : new THREE.MeshPhysicalMaterial({ color: "#e3eaf8", roughness: 0.28, metalness: 0.1, clearcoat: 0.45, clearcoatRoughness: 0.2, bumpMap: microBump, bumpScale: 0.018, envMapIntensity: 1.3 });
const goldMat = isMobileDevice || isLowEndDevice
  ? new THREE.MeshStandardMaterial({ color: "#f4cd78", roughness: 0.2, metalness: isLowEndDevice ? 0.56 : 0.86, emissive: "#6b4712", emissiveIntensity: 0.34, envMapIntensity: 2.05 })
  : new THREE.MeshPhysicalMaterial({ color: "#f4cd78", roughness: 0.16, metalness: 0.92, clearcoat: 1.0, clearcoatRoughness: 0.06, emissive: "#6b4712", emissiveIntensity: 0.34, envMapIntensity: 2.3 });
const cache = new Map();
const shared = (key, make) => cache.get(key) || cache.set(key, make()).get(key);

function add(parent, geo, mat, x = 0, y = 0, z = 0, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
const seg = (s) => (isLowEndDevice ? Math.max(8, Math.round(s * 0.68)) : isMobileDevice ? Math.max(10, Math.round(s * 0.85)) : s);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const ball = (r, s = 18) => { const n = seg(s); return new THREE.SphereGeometry(r, n, Math.max(5, Math.round(n * 0.75))); };
const tube = (a, b, h, s = 16) => new THREE.CylinderGeometry(a, b, h, seg(s));
const cone = (r, h, s = 20) => new THREE.ConeGeometry(r, h, seg(s));
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function halo(parent, color, size, x, y, z, opacity = 0.75) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color, opacity: opacity * 0.24, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  s.scale.setScalar(size * 0.42);
  s.position.set(x, y, z);
  parent.add(s);
  return s;
}

function pool(parent, color, w, d, x, z, opacity = 0.48) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: glowTexture, color, opacity: opacity * 0.28, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.035 + rnd(0, 0.008), z);
  parent.add(m);
  return m;
}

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
  for (const b of buckets.values()) {
    const merged = mergeGeometries(b.list, false);
    if (merged) add(group, merged, b.material, 0, 0, 0, b.shadow);
  }
  return group;
}

function makeWaterfallTexture() {
  return canvasTexture(256, 512, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "rgba(225,252,255,0.98)");
    grad.addColorStop(0.25, "rgba(130,228,255,0.85)");
    grad.addColorStop(0.7, "rgba(95,205,255,0.55)");
    grad.addColorStop(1, "rgba(210,248,255,0)");
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 65; i++) {
      c.fillStyle = `rgba(255,255,255,${rnd(0.16, 0.55)})`;
      c.fillRect(rnd(0, w), rnd(0, h * 0.8), rnd(1.5, 5), rnd(40, 140));
    }
  });
}

function addBalustradeArc(parent, radius, y, zCenter, a0, a1, count, goldGlow) {
  const arcLen = Math.abs(a1 - a0);
  const rail = add(parent, new THREE.TorusGeometry(radius, 0.08, 8, Math.max(16, count * 2), arcLen), trimMarble, 0, y + 0.62, zCenter, false);
  rail.rotation.x = Math.PI / 2;
  rail.rotation.z = -a0;
  const goldStrip = add(parent, new THREE.TorusGeometry(radius, 0.032, 6, Math.max(16, count * 2), arcLen), goldMat, 0, y + 0.69, zCenter, false);
  goldStrip.rotation.x = Math.PI / 2;
  goldStrip.rotation.z = -a0;
  for (let i = 0; i <= count; i++) {
    const a = a0 + (i / count) * (a1 - a0);
    const px = Math.cos(a) * radius, pz = zCenter + Math.sin(a) * radius;
    if (i % 4 === 0) {
      add(parent, box(0.3, 0.72, 0.3), trimMarble, px, y + 0.36, pz, false);
      add(parent, box(0.36, 0.1, 0.36), goldMat, px, y + 0.74, pz, false);
      add(parent, ball(0.12, 10), goldGlow, px, y + 0.9, pz, false);
    } else {
      add(parent, tube(0.055, 0.08, 0.58, 8), trimMarble, px, y + 0.29, pz, false);
      add(parent, ball(0.085, 8), trimMarble, px, y + 0.28, pz, false).scale.y = 0.7;
    }
  }
}

function addDetailedPlanter(parent, x, z, rad, goldGlow) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const soil = std("#261b2e", { roughness: 0.95 });
  const leaf = std("#195b3c", { roughness: 0.7 });
  const leafLight = std("#2b7d53", { roughness: 0.68 });
  const pink = std("#f579b6", { emissive: "#7c1f50", emissiveIntensity: 0.28 });
  const cream = std("#fff3e2", { emissive: "#ffe4b5", emissiveIntensity: 0.18 });

  // Stepped molded marble basin
  add(g, tube(rad + 0.24, rad + 0.3, 0.18, 28), trimMarble, 0, 0.09, 0);
  add(g, tube(rad, rad + 0.14, 0.42, 28), marbleMat, 0, 0.36, 0);
  add(g, new THREE.TorusGeometry(rad + 0.02, 0.09, 10, 36), trimMarble, 0, 0.58, 0, false).rotation.x = Math.PI / 2;
  add(g, new THREE.TorusGeometry(rad + 0.04, 0.04, 8, 36), goldGlow, 0, 0.62, 0, false).rotation.x = Math.PI / 2;
  add(g, tube(rad * 0.9, rad * 0.9, 0.12, 24), soil, 0, 0.53, 0, false);

  seed = Math.round(Math.abs(x * 13 + z * 7)) + 19;
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + rnd(-0.15, 0.15), rr = rnd(0.15, rad * 0.78);
    const fx = Math.cos(a) * rr, fz = Math.sin(a) * rr, h = 0.62 + (1 - rr / rad) * 0.28;
    add(g, ball(rnd(0.22, 0.36), 10), i % 2 ? leaf : leafLight, fx, h, fz, false).scale.set(1.2, 0.75, 1.2);
    if (i % 2 === 0) {
      add(g, ball(0.11, 8), i % 4 === 0 ? cream : pink, fx + rnd(-0.08, 0.08), h + 0.2, fz + rnd(-0.08, 0.08), false);
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    add(g, ball(0.06, 8), goldGlow, Math.cos(a) * rad * 0.8, 0.85, Math.sin(a) * rad * 0.8, false);
  }
  parent.add(g);
  return g;
}

function addDetailedTree(parent, x, y, z, s, trunkCol, foliageCols, glowCol) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(s);
  const trunk = std(trunkCol, { roughness: 0.82 });
  const mats = foliageCols.map((c) => std(c.color, { roughness: 0.64, emissive: c.emissive || "#000000", emissiveIntensity: c.ei || 0 }));
  const bulbMat = light(glowCol, 2.4);

  add(g, tube(0.18, 0.32, 1.8, 10), trunk, 0, 0.9, 0);
  const branches = [[-0.55, 1.75, 0.3, 0.6], [0.6, 1.85, -0.25, -0.65], [0.15, 1.95, 0.55, -0.45], [-0.25, 2.05, -0.5, 0.5]];
  for (const [bx, by, bz, rz] of branches) {
    const br = add(g, tube(0.08, 0.14, 1.1, 8), trunk, bx * 0.65, by, bz * 0.65);
    br.rotation.set(bz * 0.7, 0, rz);
  }
  seed = Math.round(Math.abs(x * 17 + z * 11)) + 5;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + rnd(-0.2, 0.2), ring = i < 12 ? 1.05 : i < 20 ? 0.65 : 0.2;
    const py = 2.15 + (1 - ring) * 1.15 + rnd(-0.15, 0.25);
    const rad = 0.42 + (1 - ring) * 0.22 + rnd(-0.08, 0.12);
    add(g, ball(rad, 12), mats[i % mats.length], Math.cos(a) * ring, py, Math.sin(a) * ring, false);
    if (i % 2 === 0) add(g, ball(0.055, 8), bulbMat, Math.cos(a) * (ring + 0.15), py - 0.1, Math.sin(a) * (ring + 0.15), false);
  }
  halo(g, glowCol, 3.6, 0, 2.5, 0, 0.42);
  parent.add(g);
  return g;
}

function addCraggyIslandBase(parent, rad, depth, rockMat, crystalGlow) {
  seed = Math.round(rad * 31 + depth * 17);
  const rocks = [];
  rocks.push(paint(cone(rad, depth, 11), "#36365a", [0, -depth * 0.5, 0], [1, 1, 1], [Math.PI, 0, 0]));
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + rnd(-0.2, 0.2);
    const rr = rnd(rad * 0.35, rad * 0.78);
    const cr = rnd(rad * 0.24, rad * 0.45), ch = rnd(depth * 0.4, depth * 0.85);
    rocks.push(paint(cone(cr, ch, 7), i % 2 ? "#42416b" : "#2c2d4e", [Math.cos(a) * rr, -ch * 0.42, Math.sin(a) * rr], [1, 1, 1], [Math.PI + rnd(-0.14, 0.14), rnd(0, 3), rnd(-0.14, 0.14)]));
  }
  add(parent, mergeGeometries(rocks), rockMat, 0, 0, 0, false);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.4;
    const shard = add(parent, new THREE.OctahedronGeometry(rad * 0.14, 0), crystalGlow, Math.cos(a) * rad * 0.55, -depth * 0.42, Math.sin(a) * rad * 0.55, false);
    shard.scale.set(0.6, 2.2, 0.6);
    shard.rotation.set(rnd(-0.4, 0.4), 0, rnd(-0.4, 0.4));
  }
}

export function ground() {
  const g = new THREE.Group();
  const draw = (rough) => (c, w, h) => {
    seed = 99;
    c.fillStyle = rough ? "#3b3b3b" : "#b8c6de";
    c.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;

    // Radial concentric stone slab pavers with crisp grout seams
    const rings = 14;
    for (let rIdx = 0; rIdx < rings; rIdx++) {
      const rIn = (rIdx / rings) * (w * 0.49);
      const rOut = ((rIdx + 1) / rings) * (w * 0.49);
      const segs = Math.max(12, Math.round(10 + rIdx * 6));
      for (let s = 0; s < segs; s++) {
        const a0 = (s / segs) * Math.PI * 2 + (rIdx % 2) * (Math.PI / segs);
        const a1 = ((s + 1) / segs) * Math.PI * 2 + (rIdx % 2) * (Math.PI / segs);
        const v = rnd(0, 1);
        c.fillStyle = rough ? `hsl(0,0%,${22 + v * 18}%)` : `hsl(224,${20 + v * 14}%,${84 + v * 12}%)`;
        c.strokeStyle = rough ? "#707070" : "rgba(58,80,136,0.52)";
        c.lineWidth = 3;
        c.beginPath();
        c.arc(cx, cy, rOut - 2, a0 + 0.003, a1 - 0.003);
        c.arc(cx, cy, Math.max(4, rIn + 2), a1 - 0.003, a0 + 0.003, true);
        c.closePath();
        c.fill();
        c.stroke();
      }
    }
    // Delicate Carrara marble veins across entire floor
    for (let i = 0; i < 160; i++) {
      c.strokeStyle = rough ? "rgba(100,100,100,0.2)" : `rgba(115,136,176,${rnd(0.08, 0.24)})`;
      c.lineWidth = rnd(1, 3.5);
      c.beginPath();
      const x0 = rnd(0, w), y0 = rnd(0, h);
      c.moveTo(x0, y0);
      c.bezierCurveTo(x0 + rnd(-160, 160), y0 + rnd(-110, 110), x0 + rnd(-160, 160), y0 + rnd(-110, 110), x0 + rnd(-220, 220), y0 + rnd(-190, 190));
      c.stroke();
    }
    // Concentric golden inlay filigree rings & radial rays
    for (const r of [220, 410, 610, 810, 960]) {
      c.strokeStyle = rough ? "#141414" : "rgba(255, 218, 125, 0.95)";
      c.lineWidth = rough ? 10 : 12;
      c.beginPath();
      c.arc(cx, cy, r, 0, Math.PI * 2);
      c.stroke();
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.strokeStyle = rough ? "#181818" : "rgba(255, 218, 125, 0.55)";
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * 220, cy + Math.sin(a) * 220);
      c.lineTo(cx + Math.cos(a) * 960, cy + Math.sin(a) * 960);
      c.stroke();
    }
  };

  const map = canvasTexture(2048, 2048, draw(false));
  const roughnessMap = canvasTexture(1024, 1024, draw(true), false);
  const mat = isMobileDevice || isLowEndDevice
    ? new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        roughness: 0.24,
        metalness: isLowEndDevice ? 0.08 : 0.14,
        transparent: false,
        envMapIntensity: 1.3
      })
    : new THREE.MeshPhysicalMaterial({
        map,
        roughnessMap,
        bumpMap: roughnessMap,
        bumpScale: 0.35,
        roughness: 0.18,
        metalness: 0.12,
        clearcoat: 0.92,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.82,
        envMapIntensity: 1.4
      });
  const plaza = add(g, new THREE.CircleGeometry(30.5, isLowEndDevice ? 64 : isMobileDevice ? 88 : 112), mat, 0, 0, 2, false);
  plaza.rotation.x = -Math.PI / 2;
  plaza.renderOrder = 1;

  // Seamless outer snowy foothills apron blending plaza edge into alpine horizon
  const apronTex = canvasTexture(512, 512, (c, W, H) => {
    const gr = c.createRadialGradient(W / 2, H / 2, W * 0.14, W / 2, H / 2, W * 0.49);
    gr.addColorStop(0, "rgba(218, 234, 255, 0.96)");
    gr.addColorStop(0.26, "rgba(116, 152, 206, 0.78)");
    gr.addColorStop(0.62, "rgba(38, 66, 122, 0.42)");
    gr.addColorStop(1, "rgba(12, 22, 52, 0)");
    c.fillStyle = gr;
    c.fillRect(0, 0, W, H);
  });
  const apronMat = new THREE.MeshStandardMaterial({
    map: apronTex,
    color: new THREE.Color("#b4d8f8"),
    roughness: 0.88,
    metalness: 0.04,
    transparent: true,
    depthWrite: false
  });
  const apron = add(g, new THREE.CircleGeometry(155, isLowEndDevice ? 40 : 64), apronMat, 0, -0.22, -10, false);
  apron.rotation.x = -Math.PI / 2;

  const goldGlow = light("#ffd578", 2.1);
  // Sculpted perimeter stepped curb & glowing trim rings
  add(g, new THREE.TorusGeometry(30.2, 0.32, 12, 84), trimMarble, 0, 0.14, 2, false).rotation.x = Math.PI / 2;
  add(g, new THREE.TorusGeometry(30.2, 0.12, 10, 84), goldGlow, 0, 0.32, 2, false).rotation.x = Math.PI / 2;
  for (const r of [6.4, 11.6, 17.2, 22.8]) {
    add(g, new THREE.TorusGeometry(r, 0.06, 8, 72), goldGlow, 0, 0.032, 2, false).rotation.x = Math.PI / 2;
  }

  // Ornate stone & gold balustrades around the plaza perimeter
  addBalustradeArc(g, 29.8, 0.24, 2, -Math.PI * 0.34, Math.PI * 0.14, 18, goldGlow);
  addBalustradeArc(g, 29.8, 0.24, 2, Math.PI * 0.86, Math.PI * 1.34, 18, goldGlow);

  // Detailed floral marble planters framing the foreground & side walkways
  addDetailedPlanter(g, -12.8, 8.2, 2.5, goldGlow);
  addDetailedPlanter(g, 12.8, 8.2, 2.5, goldGlow);
  addDetailedPlanter(g, -15.8, -1.5, 1.8, goldGlow);
  addDetailedPlanter(g, 15.8, -1.5, 1.8, goldGlow);
  return { group: g, map, apronMat };
}

export function mountains() {
  const g = new THREE.Group();
  seed = 73;
  // Sculpted multi-ridged alpine range with granite slopes & crisp moonlit snow caps
  const geo = new THREE.PlaneGeometry(240, 68, isLowEndDevice ? 64 : isMobileDevice ? 84 : 120, isLowEndDevice ? 22 : 30);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const cols = new Float32Array(pos.count * 3);
  const rock = new THREE.Color("#222a4d");
  const slate = new THREE.Color("#364575");
  const snow = new THREE.Color("#eef5ff");
  const cTmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const nx = x * 0.042, nz = z * 0.065;
    const ridge1 = 1 - Math.abs(Math.sin(nx * 1.4 + Math.cos(nz * 1.2) * 0.9));
    const ridge2 = 1 - Math.abs(Math.cos(nx * 2.9 - Math.sin(nz * 2.1) * 0.7));
    const detail = Math.sin(x * 0.18 + z * 0.14) * 0.5 + 0.5;
    const archMask = Math.sin(((z + 34) / 68) * Math.PI);
    const valleyDip = 0.55 + 0.45 * Math.min(1, Math.abs(x) / 36);
    const h = Math.max(0, (ridge1 * 22 + ridge2 * 10 + detail * 3.5) * archMask * valleyDip);
    pos.setY(i, h - 2.0);
    // Curve the range gently around the back horizon
    const bend = (x * x) * 0.0022;
    pos.setZ(i, z - 86 + bend);

    const snowFactor = THREE.MathUtils.smoothstep(h, 11, 20);
    cTmp.copy(rock).lerp(slate, detail * 0.65).lerp(snow, snowFactor);
    cTmp.toArray(cols, i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  const range = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.78, metalness: 0.05, bumpMap: isLowEndDevice ? null : microBump, bumpScale: 0.25
  }));
  g.add(range);

  // Alpine pine treeline along the foothills
  const pineGeo = mergeGeometries([
    paint(cone(1.6, 4.8, 10), "#104c32", [0, 2.4, 0]),
    paint(cone(1.2, 3.4, 10), "#e8f3ff", [0, 3.7, 0])
  ]);
  const pineCount = 72;
  const pines = new THREE.InstancedMesh(pineGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }), pineCount);
  const d = new THREE.Object3D();
  for (let i = 0; i < pineCount; i++) {
    const a = -Math.PI * 0.92 + (i / (pineCount - 1)) * Math.PI * 0.84;
    const dist = rnd(48, 66);
    d.position.set(Math.cos(a) * dist * 1.3, -1.5 + rnd(0, 1.8), Math.sin(a) * dist * 0.75 - 24);
    d.scale.setScalar(rnd(0.8, 1.55));
    d.rotation.set(0, rnd(0, 6.28), 0);
    d.updateMatrix();
    pines.setMatrixAt(i, d.matrix);
  }
  g.add(pines);
  return g;
}

export function citadel() {
  const g = new THREE.Group();
  const cyanLight = light("#74e6ff", 2.8);
  const goldGlow = light("#ffd574", 2.3);

  // Grand curved ceremonial steps leading up to terrace
  for (let i = 0; i < 6; i++) {
    const r = 9.4 - i * 0.42, y = 0.08 + i * 0.16;
    add(g, tube(r, r + 0.18, 0.16, 44), marbleMat, 0, y, 0, true);
    const trim = add(g, new THREE.TorusGeometry(r, 0.025, 6, 48), goldGlow, 0, y + 0.085, 0, false);
    trim.rotation.x = Math.PI / 2;
  }

  // Ornate upper terrace balustrade
  addBalustradeArc(g, 6.9, 0.96, 0, Math.PI * 0.15, Math.PI * 0.85, 14, goldGlow);
  addBalustradeArc(g, 6.9, 0.96, 0, -Math.PI * 0.85, -Math.PI * 0.15, 14, goldGlow);

  // Multi-tiered sculpted sapphire crystal fountain in center
  const fz = 1.6, fy = 0.98;
  add(g, tube(2.9, 3.2, 0.45, 36), marbleMat, 0, fy + 0.22, fz, true);
  add(g, new THREE.TorusGeometry(2.95, 0.12, 10, 40), trimMarble, 0, fy + 0.46, fz, false).rotation.x = Math.PI / 2;
  add(g, new THREE.TorusGeometry(2.98, 0.04, 8, 40), goldGlow, 0, fy + 0.54, fz, false).rotation.x = Math.PI / 2;
  add(g, tube(2.75, 2.75, 0.12, 32), cyanLight, 0, fy + 0.4, fz, false);
  // Middle fountain pedestal & bowl
  add(g, tube(0.55, 0.85, 1.35, 20), marbleMat, 0, fy + 1.05, fz, true);
  add(g, tube(1.6, 0.8, 0.35, 28), marbleMat, 0, fy + 1.75, fz, true);
  add(g, tube(1.45, 1.45, 0.08, 24), cyanLight, 0, fy + 1.9, fz, false);
  // 8 arching glowing water jets with golden sculpted nozzles
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    add(g, ball(0.11, 10), goldMat, Math.cos(a) * 0.55, fy + 1.93, fz + Math.sin(a) * 0.55, false);
    const jetCurve = new THREE.CatmullRomCurve3([
      V(Math.cos(a) * 0.55, fy + 1.95, fz + Math.sin(a) * 0.55),
      V(Math.cos(a) * 1.45, fy + 2.75, fz + Math.sin(a) * 1.45),
      V(Math.cos(a) * 2.25, fy + 0.45, fz + Math.sin(a) * 2.25)
    ]);
    add(g, new THREE.TubeGeometry(jetCurve, 18, 0.045, 8, false), cyanLight, 0, 0, 0, false);
  }
  const fountainJet = add(g, cone(0.52, 4.6, 24), light("#9ef0ff", 2.4), 0, fy + 3.85, fz, false);
  fountainJet.rotation.x = Math.PI;
  const rippleMat = new THREE.MeshBasicMaterial({ color: "#b6f4ff", transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false });
  const ripple1 = add(g, new THREE.RingGeometry(0.9, 1.05, 48), rippleMat.clone(), 0, fy + 0.47, fz, false);
  ripple1.rotation.x = -Math.PI / 2;
  const ripple2 = add(g, new THREE.RingGeometry(1.7, 1.85, 48), rippleMat.clone(), 0, fy + 0.47, fz, false);
  ripple2.rotation.x = -Math.PI / 2;
  halo(g, "#74e6ff", 6.5, 0, fy + 2.4, fz, 0.72);

  // Detailed Gothic-Futuristic Spires, Columns & Pointed Arches
  const spireSpecs = [
    [-4.6, -1.2, 9.6, 0.9], [4.6, -1.2, 9.6, 0.9],
    [-2.7, -2.9, 13.0, 1.0], [2.7, -2.9, 13.0, 1.0],
    [-6.4, -0.2, 6.8, 0.72], [6.4, -0.2, 6.8, 0.72],
    [-1.4, -4.2, 10.8, 0.75], [1.4, -4.2, 10.8, 0.75]
  ];
  for (const [sx, sz, sh, sr] of spireSpecs) {
    // Plinth & fluted shaft
    add(g, box(sr * 1.65, 1.2, sr * 1.65), trimMarble, sx, 1.5, sz);
    add(g, tube(sr * 0.62, sr * 0.85, sh * 0.62, 12), marbleMat, sx, sh * 0.31 + 1.8, sz);
    // Gold molding collars + mid-shaft filigree ring
    add(g, tube(sr * 0.78, sr * 0.78, 0.2, 16), goldMat, sx, sh * 0.62 + 1.8, sz);
    add(g, tube(sr * 0.85, sr * 0.85, 0.14, 16), goldMat, sx, sh * 0.34 + 1.8, sz);
    add(g, tube(sr * 0.92, sr * 0.92, 0.16, 16), goldMat, sx, 2.15, sz);
    // Glowing cyan energy slits
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      add(g, box(0.12, sh * 0.48, 0.12), cyanLight, sx + Math.cos(a) * sr * 0.7, sh * 0.31 + 1.8, sz + Math.sin(a) * sr * 0.7, false);
    }
    // Tall faceted gold crown spire & orb finial
    add(g, cone(sr * 0.68, sh * 0.38, 12), goldMat, sx, sh * 0.62 + sh * 0.19 + 1.9, sz);
    add(g, tube(0.05, 0.08, 1.1, 8), goldMat, sx, sh + 1.95, sz, false);
    add(g, ball(0.2, 10), goldGlow, sx, sh + 2.55, sz, false);
  }

  // Sweeping gothic arch ribs & glowing filigree behind the crystal
  for (const s of [-1, 1]) {
    const rib = add(g, new THREE.TorusGeometry(4.9, 0.22, 10, 32, Math.PI * 0.62), marbleMat, s * 1.35, 5.8, -1.9);
    rib.rotation.z = Math.PI * 0.19;
    rib.rotation.y = s * 0.38;
    const goldRib = add(g, new THREE.TorusGeometry(4.72, 0.06, 8, 32, Math.PI * 0.62), goldGlow, s * 1.35, 5.8, -1.85, false);
    goldRib.rotation.z = Math.PI * 0.19;
    goldRib.rotation.y = s * 0.38;
  }

  // Towering Centerpiece Grand Snow-Dusted Christmas Tree inside the Ceremonial Terrace
  const tz = -1.6;
  const pineMain = shared("grandPine", () => std("#135c36", { roughness: 0.72 }));
  const pineDeep = shared("grandPineDeep", () => std("#0d4628", { roughness: 0.75 }));
  const trunkMat = shared("grandTrunk", () => std("#5d3820", { roughness: 0.85 }));
  const snowCap = shared("grandSnow", () => std("#eff6ff", { roughness: 0.44 }));
  const redOrn = shared("grandRedOrn", () => std("#e02b3c", { roughness: 0.22, metalness: 0.28, envMapIntensity: 1.6 }));
  const cyanOrn = shared("grandCyanOrn", () => std("#64ddff", { roughness: 0.18, metalness: 0.35, envMapIntensity: 1.8 }));

  add(g, tube(0.48, 0.72, 2.2, 12), trunkMat, 0, 2.0, tz);
  const tiers = [
    [3.55, 2.8, 3.2],
    [3.05, 2.55, 4.6],
    [2.52, 2.35, 6.0],
    [2.0, 2.1, 7.3],
    [1.5, 1.85, 8.5],
    [1.05, 1.55, 9.6],
    [0.62, 1.25, 10.6]
  ];
  tiers.forEach(([rad, h, y], idx) => {
    add(g, cone(rad, h, 18), idx % 2 ? pineMain : pineDeep, 0, y, tz);
    add(g, cone(rad * 0.94, h * 0.38, 18), snowCap, 0, y + h * 0.34, tz, false);
    const ringLights = Math.max(8, Math.round(rad * 6));
    for (let j = 0; j < ringLights; j++) {
      const a = (j / ringLights) * Math.PI * 2 + idx * 0.45;
      const lr = rad * 0.94;
      const ly = y - h * 0.44 + Math.sin(j * 1.4) * 0.1;
      const lx = Math.cos(a) * lr;
      const lz = tz + Math.sin(a) * lr;
      if (j % 3 === 0) add(g, ball(0.14, 8), j % 6 === 0 ? redOrn : cyanOrn, lx, ly - 0.08, lz, false);
      else add(g, ball(0.085, 8), j % 2 ? goldGlow : cyanLight, lx, ly, lz, false);
    }
  });
  // Gift boxes clustered neatly around the Grand Tree pedestal
  const giftCols = ["#d62828", "#1f7a4c", "#2b5b84", "#b5179e", "#e09f3e"];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.25;
    const gr = 2.6 + (i % 2) * 0.65;
    const gx = Math.cos(a) * gr, gz = tz + Math.sin(a) * gr;
    const gw = 0.56 + (i % 3) * 0.12, gh = 0.46 + (i % 2) * 0.14;
    add(g, box(gw, gh, gw), std(giftCols[i % giftCols.length], { roughness: 0.42 }), gx, 1.0 + gh / 2, gz).rotation.y = a;
    add(g, box(gw * 1.04, gh * 0.18, gw * 1.04), goldMat, gx, 1.0 + gh * 0.88, gz, false).rotation.y = a;
  }

  // Multi-Layered Celestial Star & Crystal Topper + Astrolabe Rings crowning the Grand Tree
  const crystalGroup = new THREE.Group();
  crystalGroup.position.set(0, 12.3, tz);
  g.add(crystalGroup);

  const innerCrystal = add(crystalGroup, new THREE.OctahedronGeometry(0.95, 0), light("#ffeaa2", 2.4), 0, 0, 0, false);
  innerCrystal.scale.set(1.0, 1.35, 0.55);
  const outerMat = isMobileDevice
    ? new THREE.MeshStandardMaterial({
        color: "#ffd97d",
        emissive: "#c88218",
        emissiveIntensity: 0.7,
        roughness: 0.14,
        metalness: 0.55,
        envMapIntensity: 1.9,
        transparent: true,
        opacity: 0.88,
        flatShading: true
      })
    : new THREE.MeshPhysicalMaterial({
        color: "#ffd97d",
        emissive: "#c88218",
        emissiveIntensity: 0.7,
        roughness: 0.08,
        metalness: 0.5,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 2.2,
        transparent: true,
        opacity: 0.86,
        flatShading: true
      });
  const crystal = add(crystalGroup, new THREE.OctahedronGeometry(1.45, 0), outerMat, 0, 0, 0, false);
  crystal.scale.set(1.05, 1.35, 0.65);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const shard = add(crystalGroup, new THREE.OctahedronGeometry(0.24, 0), light(i % 2 ? "#ffe89e" : "#9cecff", 2.0), Math.cos(a) * 2.15, Math.sin(a * 2) * 0.65, Math.sin(a) * 2.15, false);
    shard.scale.set(0.7, 1.5, 0.7);
  }
  const crystalHalo = halo(crystalGroup, "#ffe28e", 11.5, 0, 0, 0, 0.85);

  const makeAstrolabeRing = (rad, tubeR, rx, ry, rz) => {
    const rg = new THREE.Group();
    rg.rotation.set(rx, ry, rz);
    add(rg, new THREE.TorusGeometry(rad, tubeR, 14, 64), goldMat, 0, 0, 0, false);
    add(rg, new THREE.TorusGeometry(rad, tubeR * 0.34, 8, 64), goldGlow, 0, 0, 0, false);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      add(rg, ball(tubeR * 1.45, 10), i % 2 ? goldGlow : cyanLight, Math.cos(a) * rad, Math.sin(a) * rad, 0, false);
    }
    crystalGroup.add(rg);
    return rg;
  };
  const ring1 = makeAstrolabeRing(2.95, 0.13, 0.65, 0.2, 0.35);
  const ring2 = makeAstrolabeRing(3.65, 0.11, -0.55, 0.4, -0.45);
  add(crystalGroup, new THREE.TorusGeometry(1.9, 0.045, 10, 48), goldMat, 0, 0, 0, false).rotation.x = Math.PI / 2;

  const beam = add(g, tube(0.14, 0.38, 36, 12), new THREE.MeshBasicMaterial({ color: "#ffe2a6", transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false }), 0, 23, tz, false);
  const lamp = new THREE.PointLight("#ffd68a", 46, 28, 1.5);
  lamp.position.set(0, 7.2, 2.2);
  g.add(lamp);
  pool(g, "#ffd47e", 18, 14, 0, 2.4, 0.36);

  return { group: g, crystal, innerCrystal, crystalGroup, crystalHalo, ring1, ring2, fountainJet, ripple1, ripple2, beam, lamp };
}

export function pavilion() {
  const g = new THREE.Group();
  const warmGlass = new THREE.MeshPhysicalMaterial({
    color: "#ffd188", roughness: 0.08, metalness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.05,
    emissive: "#ffb347", emissiveIntensity: 0.65, envMapIntensity: 1.8, transparent: true, opacity: 0.72
  });
  const goldGlow = light("#ffd574", 2.2);
  const warmLamp = light("#ffe39a", 2.6);

  // Stepped circular marble terrace with glowing step rims
  add(g, tube(6.4, 6.8, 0.22, 36), trimMarble, 0, 0.11, 0, true);
  add(g, tube(5.7, 6.0, 0.22, 36), marbleMat, 0, 0.32, 0, true);
  add(g, new THREE.TorusGeometry(6.42, 0.045, 8, 48), goldGlow, 0, 0.22, 0, false).rotation.x = Math.PI / 2;
  add(g, new THREE.TorusGeometry(5.72, 0.045, 8, 48), goldGlow, 0, 0.43, 0, false).rotation.x = Math.PI / 2;

  // Interior warm floor, counter, tables & glowing chandelier orbs
  add(g, tube(4.3, 4.3, 0.08, 28), std("#422316"), 0, 0.45, 0, false);
  for (let i = 0; i < 4; i++) {
    const a = -0.15 + (i / 3) * Math.PI * 0.85;
    add(g, ball(0.24, 10), warmLamp, Math.sin(a) * 3.1, 3.25, Math.cos(a) * 3.1, false);
    add(g, tube(0.03, 0.03, 0.65, 6), goldMat, Math.sin(a) * 3.1, 3.6, Math.cos(a) * 3.1, false);
  }

  // Curved glass curtain wall + detailed gold mullions & horizontal transoms
  add(g, new THREE.CylinderGeometry(4.75, 4.75, 3.7, 36, 1, false, -0.35, Math.PI * 1.15), warmGlass, 0, 2.25, 0, false);
  for (let i = 0; i <= 8; i++) {
    const a = -0.35 + (i / 8) * Math.PI * 1.15;
    add(g, box(0.14, 3.8, 0.22), goldMat, Math.sin(a) * 4.82, 2.25, Math.cos(a) * 4.82);
  }
  for (const ty of [1.2, 2.6, 3.85]) {
    const tr = add(g, new THREE.TorusGeometry(4.82, 0.055, 8, 36, Math.PI * 1.15), goldMat, 0, ty, 0, false);
    tr.rotation.x = Math.PI / 2;
    tr.rotation.z = -Math.PI * 0.5 + 0.35;
  }

  // Double-tier cantilevered futuristic roof with illuminated soffit & parapet
  add(g, tube(6.15, 5.75, 0.36, 40), marbleMat, 0, 4.25, 0, true);
  add(g, tube(5.1, 5.4, 0.28, 36), trimMarble, 0, 4.56, 0, true);
  add(g, new THREE.TorusGeometry(6.16, 0.11, 10, 48), goldGlow, 0, 4.22, 0, false).rotation.x = Math.PI / 2;
  add(g, new THREE.TorusGeometry(5.12, 0.06, 8, 44), goldGlow, 0, 4.68, 0, false).rotation.x = Math.PI / 2;
  // Hanging warm soffit bulb drops along the cantilevered roof rim
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    add(g, ball(0.06, 8), warmLamp, Math.cos(a) * 5.9, 4.02, Math.sin(a) * 5.9, false);
  }

  // High-res illuminated "★ BCOPZ / FRIEND SELECTION" glass sign
  const signMap = canvasTexture(1024, 384, (c, W, H) => {
    c.fillStyle = "rgba(28, 16, 10, 0.94)";
    c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(255, 218, 130, 0.85)";
    c.lineWidth = 8;
    c.strokeRect(12, 12, W - 24, H - 24);
    c.fillStyle = "#ffe8aa";
    c.textAlign = "center";
    c.shadowColor = "rgba(255, 200, 90, 0.75)";
    c.shadowBlur = isMobileDevice ? 0 : 18;
    c.font = '700 46px "Playfair Display", Georgia, serif';
    c.fillText("★", W / 2, 78);
    c.font = '700 112px "Playfair Display", Georgia, serif';
    c.fillText("BCOPZ", W / 2, 202);
    c.font = '600 44px "Outfit", system-ui, sans-serif';
    c.fillStyle = "#fff5dc";
    c.fillText("FRIEND SELECTION", W / 2, 290);
  });
  add(g, box(4.5, 1.65, 0.14), new THREE.MeshBasicMaterial({ map: signMap }), 2.55, 2.75, 4.25, false).rotation.y = 0.55;

  // Outdoor cafe bistro tables with glowing table lamps, coffee cups & paired chairs
  const chairWood = std("#5c3520", { roughness: 0.65 });
  for (const [tx, tz] of [[5.6, 2.8], [4.2, 5.1], [6.2, 0.4]]) {
    add(g, tube(0.45, 0.45, 0.06, 20), marbleMat, tx, 0.82, tz, false);
    add(g, new THREE.TorusGeometry(0.45, 0.02, 8, 24), goldMat, tx, 0.82, tz, false).rotation.x = Math.PI / 2;
    add(g, tube(0.06, 0.22, 0.8, 12), goldMat, tx, 0.4, tz, false);
    add(g, ball(0.09, 10), warmLamp, tx, 0.94, tz, false);
    // Tiny porcelain espresso cups on table
    add(g, tube(0.045, 0.035, 0.07, 10), marbleMat, tx - 0.18, 0.88, tz + 0.14, false);
    add(g, tube(0.045, 0.035, 0.07, 10), marbleMat, tx + 0.18, 0.88, tz - 0.14, false);
    // Paired cafe chairs flanking each table
    for (const s of [-1, 1]) {
      const cx = tx + s * 0.68;
      add(g, tube(0.2, 0.2, 0.05, 14), chairWood, cx, 0.46, tz, false);
      add(g, tube(0.03, 0.04, 0.46, 8), goldMat, cx, 0.23, tz, false);
      add(g, box(0.05, 0.4, 0.34), chairWood, cx + s * 0.18, 0.68, tz, false);
    }
  }

  // Two detailed golden-lit courtyard trees flanking the pavilion
  addDetailedTree(g, 5.7, 0.2, 5.2, 0.88, "#4c3222", [{ color: "#1d5e3f", emissive: "#523a12", ei: 0.2 }, { color: "#27704c" }], "#ffd578");
  addDetailedTree(g, -0.6, 0.2, 6.2, 0.78, "#4c3222", [{ color: "#1d5e3f", emissive: "#523a12", ei: 0.2 }, { color: "#27704c" }], "#ffd578");

  const glow = new THREE.PointLight("#ffc66d", 32, 18, 1.6);
  glow.position.set(2.8, 2.4, 5.4);
  g.add(glow);
  pool(g, "#ffc468", 10, 9, 2.6, 4.8, 0.48);
  return { group: g, glow };
}

export function skyGarden() {
  const g = new THREE.Group();
  const wfMap = makeWaterfallTexture();
  const rock = std("#38395d", { roughness: 0.88, flatShading: true });
  const grass = std("#1e6245", { roughness: 0.75 });
  const cyanCrystal = light("#7ce6ff", 2.2);
  const goldGlow = light("#ffd574", 2.2);

  // Craggy layered island underside + crystal veins
  addCraggyIslandBase(g, 5.5, 6.8, rock, cyanCrystal);
  add(g, tube(5.7, 5.4, 0.5, 28), marbleMat, 0, 0.18, 0, true);
  add(g, tube(5.2, 5.2, 0.22, 28), grass, 0, 0.48, 0, false);
  add(g, new THREE.TorusGeometry(5.72, 0.09, 10, 42), goldGlow, 0, 0.45, 0, false).rotation.x = Math.PI / 2;

  // Perimeter marble & gold garden gazebo pillars + glowing stone lanterns
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI * 0.75 + (i / 5) * Math.PI * 1.1;
    add(g, tube(0.12, 0.15, 1.5, 14), trimMarble, Math.cos(a) * 4.8, 1.25, Math.sin(a) * 4.8, false);
    add(g, ball(0.14, 12), goldGlow, Math.cos(a) * 4.8, 2.08, Math.sin(a) * 4.8, false);
  }
  for (const [lx, lz] of [[2.8, 2.6], [-3.2, -2.1]]) {
    add(g, box(0.36, 0.65, 0.36), trimMarble, lx, 0.82, lz, false);
    add(g, ball(0.14, 10), goldGlow, lx, 1.25, lz, false);
    add(g, cone(0.3, 0.25, 4), goldMat, lx, 1.46, lz, false).rotation.y = Math.PI / 4;
  }

  // Hero Bioluminescent Blossom Sky Tree with twisted limbs & 36+ blossom clusters
  addDetailedTree(g, -0.3, 0.5, -0.4, 1.75, "#563222", [
    { color: "#ff5db1", emissive: "#941c64", ei: 0.42 },
    { color: "#ff8ad0", emissive: "#ad2a78", ei: 0.38 },
    { color: "#e64998", emissive: "#821856", ei: 0.35 }
  ], "#ffd578");
  halo(g, "#ffd478", 8.0, -0.2, 4.4, 0.2, 0.68);

  // Multi-layer cascading waterfall with foaming lip & mist halo
  const wfMat = new THREE.MeshBasicMaterial({ map: wfMap, transparent: true, opacity: 0.92, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
  const wf1 = add(g, new THREE.PlaneGeometry(2.3, 10.2, 4, 8), wfMat, -1.6, -4.7, 4.4, false);
  wf1.rotation.y = -0.35;
  const wf2 = add(g, new THREE.PlaneGeometry(1.5, 9.6, 4, 8), wfMat, -1.45, -4.5, 4.55, false);
  wf2.rotation.y = -0.35;
  halo(g, "#a6f0ff", 4.2, -1.6, 0.15, 4.5, 0.65);

  // Detailed Curved Spiral Sky-Bridge with individual marble steps, dual gold balusters & handrails
  const curve = new THREE.CatmullRomCurve3([
    V(-3.4, 0.35, 3.8),
    V(-6.8, -0.8, 5.4),
    V(-9.4, -2.5, 3.6),
    V(-11.2, -4.3, 0.6)
  ]);
  const bridgeDeck = add(g, new THREE.TubeGeometry(curve, 32, 0.72, 10, false), marbleMat, 0, 0, 0, false);
  bridgeDeck.scale.y = 0.24;

  const steps = 22;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const pt = curve.getPoint(t);
    const tan = curve.getTangent(t);
    const side = V(-tan.z, 0, tan.x).normalize();
    // Individual marble step riser
    const stepBox = add(g, box(1.38, 0.14, 0.44), trimMarble, pt.x, pt.y + 0.08, pt.z, false);
    stepBox.rotation.y = Math.atan2(tan.x, tan.z);
    if (i % 2 === 0) {
      for (const s of [-1, 1]) {
        const bx = pt.x + side.x * s * 0.66, bz = pt.z + side.z * s * 0.66;
        add(g, tube(0.035, 0.045, 0.55, 6), goldMat, bx, pt.y + 0.36, bz, false);
        if (i % 4 === 0) add(g, ball(0.065, 8), goldGlow, bx, pt.y + 0.68, bz, false);
      }
    }
  }
  // Continuous curved handrails on both sides
  for (const s of [-1, 1]) {
    const railPts = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16, pt = curve.getPoint(t), tan = curve.getTangent(t);
      const side = V(-tan.z, 0, tan.x).normalize();
      railPts.push(V(pt.x + side.x * s * 0.66, pt.y + 0.62, pt.z + side.z * s * 0.66));
    }
    add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 24, 0.05, 6, false), goldGlow, 0, 0, 0, false);
  }

  return { group: g, wfMap };
}

export function floatingIslands() {
  const g = new THREE.Group();
  const wfMap = makeWaterfallTexture();
  const rock = std("#383a60", { roughness: 0.88, flatShading: true });
  const grass = std("#1e5b44", { roughness: 0.78 });
  const goldGlow = light("#ffd574", 2.1);
  const cyanCrystal = light("#7ce6ff", 2.2);
  const islands = [];

  const specs = [
    [-22, 11.5, -36, 1.35, true],
    [-13, 18.8, -52, 0.95, false],
    [14, 19.6, -48, 1.18, true],
    [25, 13.8, -38, 0.88, false]
  ];
  for (const [x, y, z, s, hasWf] of specs) {
    const isl = new THREE.Group();
    isl.position.set(x, y, z);
    isl.scale.setScalar(s);
    isl.userData.baseY = y;
    isl.userData.phase = x * 0.3;

    addCraggyIslandBase(isl, 3.7, 5.4, rock, cyanCrystal);
    add(isl, tube(3.8, 3.5, 0.45, 22), marbleMat, 0, 0.15, 0, false);
    add(isl, tube(3.4, 3.4, 0.18, 22), grass, 0, 0.42, 0, false);
    add(isl, new THREE.TorusGeometry(3.82, 0.06, 8, 28), goldGlow, 0, 0.38, 0, false).rotation.x = Math.PI / 2;

    // Multi-towered miniature citadel & spires
    for (const [tx, tz, th, tr] of [[0, 0, 3.6, 0.85], [-1.45, 0.5, 2.4, 0.55], [1.35, -0.4, 2.7, 0.6]]) {
      add(isl, tube(tr * 0.8, tr, th, 10), marbleMat, tx, th * 0.5 + 0.4, tz, false);
      add(isl, cone(tr * 0.95, th * 0.55, 10), goldMat, tx, th + th * 0.27 + 0.4, tz, false);
      add(isl, ball(0.18, 8), goldGlow, tx, th + th * 0.56 + 0.45, tz, false);
      add(isl, box(0.14, th * 0.5, 0.14), cyanCrystal, tx, th * 0.5 + 0.4, tz + tr * 0.85, false);
    }
    if (hasWf) {
      add(isl, new THREE.PlaneGeometry(1.45, 9.0), new THREE.MeshBasicMaterial({ map: wfMap, transparent: true, opacity: 0.88, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }), 0.2, -4.2, 3.4, false);
      halo(isl, "#9ceeff", 3.2, 0.2, 0.1, 3.4, 0.55);
    }
    g.add(isl);
    islands.push(isl);
  }
  return { group: g, islands };
}

export function streetLamp() {
  const g = new THREE.Group();
  const baseMat = shared("futGold", () => std("#c9963f", { metalness: 0.88, roughness: 0.25 }));
  const glass = shared("bollardGlass", () => light("#ffe394", 2.6));
  add(g, tube(0.24, 0.32, 0.24, 16), trimMarble, 0, 0.12, 0);
  add(g, tube(0.16, 0.22, 0.26, 16), baseMat, 0, 0.36, 0);
  add(g, tube(0.08, 0.11, 2.05, 14), baseMat, 0, 1.5, 0);
  add(g, tube(0.19, 0.19, 0.12, 16), baseMat, 0, 2.5, 0);
  add(g, tube(0.16, 0.16, 0.72, 16), glass, 0, 2.9, 0, false);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    add(g, box(0.04, 0.74, 0.04), baseMat, Math.cos(a) * 0.18, 2.9, Math.sin(a) * 0.18, false);
  }
  add(g, cone(0.27, 0.26, 16), baseMat, 0, 3.38, 0);
  add(g, ball(0.08, 8), glass, 0, 3.55, 0, false);
  // Festive pine collar, crimson bow & gold bells on lamp post
  const pine = shared("lampPine", () => std("#1d633d", { roughness: 0.72 }));
  const bow = shared("lampBow", () => std("#d62828", { roughness: 0.45 }));
  add(g, new THREE.TorusGeometry(0.19, 0.065, 8, 18), pine, 0, 2.38, 0, false).rotation.x = Math.PI / 2;
  add(g, ball(0.085, 8), bow, 0, 2.38, 0.24, false).scale.set(1.5, 0.85, 0.7);
  add(g, ball(0.045, 8), goldMat, -0.14, 2.26, 0.16, false);
  add(g, ball(0.045, 8), goldMat, 0.14, 2.26, 0.16, false);
  halo(g, "#ffcb6e", 3.0, 0, 2.9, 0, 0.65);
  pool(g, "#ffc060", 7.8, 7.8, 0, 0, 0.48);
  return g;
}

export function sleigh() {
  const g = new THREE.Group(), dark = new THREE.MeshBasicMaterial({ color: "#ffe29a", fog: false });
  const part = (geo, x, y, rz = 0, sx = 1, sy = 1) => {
    const m = new THREE.Mesh(geo, dark);
    m.position.set(x, y, 0);
    m.rotation.z = rz;
    m.scale.set(sx, sy, 0.3);
    g.add(m);
    return m;
  };
  const s = new THREE.Shape();
  s.moveTo(-1.5, 0.9); s.quadraticCurveTo(-1.3, 0, -0.4, 0); s.lineTo(0.7, 0);
  s.quadraticCurveTo(1.4, 0.2, 1.2, 0.8); s.quadraticCurveTo(0.6, 0.4, -0.5, 0.55); s.lineTo(-1.5, 0.9);
  part(new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false }), 0, 0);
  part(new THREE.TorusGeometry(1.5, 0.06, 6, 24, Math.PI * 0.55), 0, 1.2, Math.PI * 1.22);
  part(ball(0.42), -0.3, 0.85); part(ball(0.24), -0.15, 1.38); part(cone(0.2, 0.5, 8), -0.35, 1.65, 0.7); part(ball(0.45), -1.05, 1.05);
  const legs = [];
  for (let i = 0; i < 3; i++) {
    const x = 2.7 + i * 1.8;
    part(ball(0.4), x, 0.7, 0, 1.5, 0.8);
    part(tube(0.12, 0.18, 0.7, 8), x + 0.55, 1.05, -0.6);
    part(ball(0.2), x + 0.8, 1.4, 0, 1.4, 1);
    for (const k of [-1, 1]) part(tube(0.025, 0.035, 0.55, 5), x + 0.75 + k * 0.1, 1.8, -k * 0.45);
    for (const k of [-0.35, 0.3]) legs.push(part(tube(0.05, 0.05, 0.75, 6), x + k, 0.25, k * 2));
    part(box(1.3, 0.03, 0.05), x - 0.95, 0.75);
  }
  halo(g, "#ffd474", 1.2, 7.4, 1.35, 0.3, 1);
  return { group: g, legs };
}

export function nameBoard(brand = "BCOPZ") {
  const g = new THREE.Group();
  const wood = shared("boardWood", () => std("#784828", { roughness: 0.68, metalness: 0.05, envMapIntensity: 0.9 }));
  const snow = shared("boardSnow", () => std("#eef5ff", { roughness: 0.42, metalness: 0.02, envMapIntensity: 1.0 }));
  const crimson = shared("boardCrimson", () => std("#941624", { roughness: 0.46, metalness: 0.14, envMapIntensity: 1.15 }));
  const crimsonBack = shared("boardCrimsonBack", () => std("#640c16", { roughness: 0.52, metalness: 0.1 }));
  const hollyLeaf = shared("boardHollyLeaf", () => std("#1d7042", { roughness: 0.4, metalness: 0.08, envMapIntensity: 1.1 }));
  const hollyDark = shared("boardHollyDark", () => std("#124d2c", { roughness: 0.48, metalness: 0.05 }));
  const berry = shared("boardBerry", () => std("#e03140", { roughness: 0.2, metalness: 0.15, envMapIntensity: 1.5 }));
  const wireMat = shared("boardWire", () => std("#c9a258", { roughness: 0.35, metalness: 0.7 }));

  // Soft warm light & ambient ground shadow pools to anchor board into the marble plaza
  pool(g, "#080c1c", 14.5, 2.2, 0, 0, 0.44);
  pool(g, "#ffd484", 7.8, 2.8, 0, 0.25, 0.28);

  // Subtle warm local fill light on desktop (skipped on mobile to cut fragment shader light count)
  if (!isMobileDevice) {
    const boardLight = new THREE.PointLight("#ffd688", 5.2, 9.0, 1.75);
    boardLight.position.set(0, 1.35, 0.95);
    g.add(boardLight);
  }

  // Sculpted marble & gold base plinth embedded into snowy floor tufts
  add(g, box(4.96, 0.16, 0.68), trimMarble, 0, 0.08, 0);
  add(g, box(4.56, 0.12, 0.48), goldMat, 0, 0.19, 0);
  for (const [sx, sz, w, h, d] of [
    [-2.05, 0.33, 1.1, 0.14, 0.32], [0.1, 0.35, 1.35, 0.12, 0.28], [2.05, 0.33, 1.05, 0.14, 0.32],
    [-1.4, -0.32, 1.2, 0.13, 0.28], [1.4, -0.32, 1.2, 0.13, 0.28]
  ]) {
    add(g, ball(0.5, 10), snow, sx, h * 0.35, sz, false).scale.set(w, h * 1.4, d);
  }

  // Sculpted Crimson MERRY CHRISTMAS Ribbon Banner + Folded Tail Flaps
  add(g, box(3.96, 0.42, 0.16), crimson, 0, 0.44, 0);
  add(g, box(4.02, 0.045, 0.18), goldMat, 0, 0.65, 0);
  add(g, box(4.02, 0.045, 0.18), goldMat, 0, 0.23, 0);
  for (const s of [-1, 1]) {
    const tail = add(g, box(0.7, 0.36, 0.1), crimsonBack, s * 2.18, 0.4, -0.09);
    tail.rotation.y = s * 0.34;
    tail.rotation.z = s * -0.06;
  }

  const ribbonTex = canvasTexture(768, 128, (c, W, H) => {
    const rg = c.createLinearGradient(0, 0, 0, H);
    rg.addColorStop(0, "#b01b2b");
    rg.addColorStop(0.5, "#921422");
    rg.addColorStop(1, "#690c16");
    c.fillStyle = rg;
    c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(255, 218, 134, 0.88)";
    c.lineWidth = 4;
    c.strokeRect(5, 5, W - 10, H - 10);
    c.fillStyle = "#fff5dc";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.shadowColor = "rgba(0,0,0,0.45)";
    c.shadowBlur = isMobileDevice ? 0 : 6;
    c.font = '700 46px "Outfit", system-ui, sans-serif';
    c.fillText("❄  MERRY CHRISTMAS  ❄", W / 2, H / 2 + 2);
  });
  const ribFace = new THREE.MeshStandardMaterial({
    map: ribbonTex,
    roughness: 0.44,
    metalness: 0.16,
    emissive: new THREE.Color("#2e060b"),
    emissiveIntensity: 0.35,
    envMapIntensity: 1.15
  });
  add(g, new THREE.PlaneGeometry(3.86, 0.35), ribFace, 0, 0.44, 0.084, false);
  const ribBackMesh = add(g, new THREE.PlaneGeometry(3.86, 0.35), ribFace, 0, 0.44, -0.084, false);
  ribBackMesh.rotation.y = Math.PI;

  // PBR Lit Extruded Architectural Gold BCOPZ Letters (reflects sky, sun, rim & aurora lights)
  const makeWordTex = (front) => canvasTexture(1024, 300, (c, W, H) => {
    c.clearRect(0, 0, W, H);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = '800 220px "Playfair Display", Georgia, serif';
    if (front) {
      const grad = c.createLinearGradient(0, 42, 0, H - 42);
      grad.addColorStop(0, "#fffdf6");
      grad.addColorStop(0.32, "#ffebb0");
      grad.addColorStop(0.7, "#e2ae52");
      grad.addColorStop(1, "#a66d20");
      c.lineJoin = "round";
      c.lineWidth = 6;
      c.strokeStyle = "#8a5718";
      c.strokeText(brand, W / 2, H / 2 + 8);
      c.fillStyle = grad;
      c.fillText(brand, W / 2, H / 2 + 8);
      c.lineWidth = 2;
      c.strokeStyle = "rgba(255, 250, 224, 0.85)";
      c.strokeText(brand, W / 2, H / 2 + 8);
    } else {
      c.lineJoin = "round";
      c.lineWidth = 8;
      c.strokeStyle = "#5c360c";
      c.strokeText(brand, W / 2, H / 2 + 8);
      c.fillStyle = "#8c571c";
      c.fillText(brand, W / 2, H / 2 + 8);
    }
  });
  const wordFrontMat = new THREE.MeshStandardMaterial({
    map: makeWordTex(true),
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.22,
    metalness: isLowEndDevice ? 0.54 : 0.82,
    emissive: new THREE.Color("#6e4710"),
    emissiveIntensity: 0.28,
    envMapIntensity: 2.2
  });
  const wordBackMat = new THREE.MeshStandardMaterial({
    map: makeWordTex(false),
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.34,
    metalness: isLowEndDevice ? 0.42 : 0.68,
    emissive: new THREE.Color("#3a2206"),
    emissiveIntensity: 0.22,
    envMapIntensity: 1.45
  });
  const wordGeo = new THREE.PlaneGeometry(4.4, 1.3);
  const layers = isLowEndDevice ? 7 : 10;
  const stepZ = layers > 1 ? 0.22 / (layers - 1) : 0;
  for (let i = 0; i < layers; i++) {
    const isFace = i === layers - 1 || i === 0;
    add(g, wordGeo, isFace ? wordFrontMat : wordBackMat, 0, 1.24, -0.11 + i * stepZ, false);
  }
  const boardHalo = halo(g, "#ffd472", 3.6, 0, 1.22, 0.14, 0.24);
  const starMat = light("#fff0b5", 2.2);
  const stars = [-2.42, 2.42].map((sx, idx) => {
    const st = add(g, new THREE.OctahedronGeometry(0.16, 0), starMat, sx, 1.3, 0.08, false);
    st.scale.set(0.85, 1.35, 0.45);
    st.userData.phase = idx * 1.6;
    halo(g, "#ffe28e", 1.15, sx, 1.3, 0.08, 0.48);
    return st;
  });

  // Left & Right 3D Holly Leaf & Glossy Red Berry Clusters
  for (const s of [-1, 1]) {
    const hx = s * 2.24;
    for (const [ox, oy, oz, rx, ry, rz, dark] of [
      [0, 0.05, 0, 0.15, s * 0.4, s * -0.5, false],
      [s * 0.14, 0.22, -0.04, 0.1, s * 0.2, s * -1.05, true],
      [s * 0.18, -0.1, 0.03, -0.1, s * 0.3, s * 0.35, false],
      [s * -0.1, 0.14, 0.05, 0.2, s * -0.2, s * 0.65, true]
    ]) {
      const leaf = add(g, ball(0.18, 10), dark ? hollyDark : hollyLeaf, hx + ox, 0.44 + oy, 0.14 + oz);
      leaf.scale.set(1.75, 0.72, 0.28);
      leaf.rotation.set(rx, ry, rz);
    }
    for (const [bx, by, bz] of [[0, 0.04, 0.09], [s * -0.11, 0.14, 0.07], [s * -0.07, -0.06, 0.1]]) {
      add(g, ball(0.082, 10), berry, hx + bx, 0.44 + by, 0.14 + bz);
    }
  }

  // Gently Arched Fairy-Lit Wooden Fence Wings with Plaza Lantern Finials
  const finialGlow = light("#ffe096", 2.0);
  const bulbs = [];
  for (const s of [-1, 1]) {
    const startX = s * 2.65;
    const endX = s * 6.95;
    const posts = 4;
    const arcZ = (x) => -Math.pow(Math.abs(x) - 2.4, 2) * 0.042;
    const postPts = Array.from({ length: posts }, (_, i) => {
      const px = THREE.MathUtils.lerp(startX, endX, i / (posts - 1));
      return [px, arcZ(px)];
    });

    for (let i = 0; i < postPts.length; i++) {
      const [px, pz] = postPts[i];
      add(g, box(0.24, 0.14, 0.22), trimMarble, px, 0.07, pz);
      add(g, box(0.18, 0.94, 0.16), wood, px, 0.52, pz);
      const cap = add(g, cone(0.14, 0.16, 4), wood, px, 1.06, pz);
      cap.rotation.y = Math.PI / 4;
      add(g, ball(0.11, 8), snow, px, 1.09, pz, false).scale.set(1.25, 0.45, 1.2);
      if (i === 0 || i === postPts.length - 1) {
        add(g, box(0.22, 0.05, 0.2), goldMat, px, 0.99, pz, false);
        add(g, ball(0.085, 8), finialGlow, px, 1.21, pz, false);
        halo(g, "#ffd470", 0.75, px, 1.21, pz, 0.36);
      }
      // Soft snow mound anchoring post base into marble floor
      add(g, ball(0.16, 8), snow, px, 0.03, pz + 0.06, false).scale.set(1.3, 0.32, 1.15);

      if (i < postPts.length - 1) {
        const [nx, nz] = postPts[i + 1];
        const mx = (px + nx) / 2, mz = (pz + nz) / 2;
        const segLen = Math.hypot(nx - px, nz - pz);
        const yaw = -Math.atan2(nz - pz, nx - px);
        const rTop = add(g, box(segLen, 0.1, 0.08), wood, mx, 0.74, mz);
        rTop.rotation.y = yaw;
        const rBot = add(g, box(segLen, 0.1, 0.08), wood, mx, 0.38, mz);
        rBot.rotation.y = yaw;
        // Delicate snow ridge atop fence rail
        const rSnow = add(g, box(segLen * 0.94, 0.035, 0.085), snow, mx, 0.8, mz, false);
        rSnow.rotation.y = yaw;
      }
    }

    // Fairy light garlands & glowing bulbs draped along curved fence
    const lightsCount = 7;
    for (let i = 0; i < lightsCount; i++) {
      const f = i / (lightsCount - 1);
      const lx = THREE.MathUtils.lerp(startX, endX, f);
      const lz = arcZ(lx) + 0.09;
      const sag = Math.sin(f * Math.PI * 3) * 0.08;
      const ly = 0.88 - Math.abs(sag);
      const mat = new THREE.MeshBasicMaterial({ color: "#ffe596" });
      const b = add(g, ball(0.055, 8), mat, lx, ly, lz, false);
      bulbs.push({ mesh: b, phase: i * 0.9 + (s > 0 ? 1.5 : 0) });
      if (!isLowEndDevice) halo(g, "#ffd470", 0.48, lx, ly, lz + 0.01, 0.38);
      if (i < lightsCount - 1) {
        const nf = (i + 1) / (lightsCount - 1);
        const nx = THREE.MathUtils.lerp(startX, endX, nf);
        const nz = arcZ(nx) + 0.08;
        const segW = Math.hypot(nx - lx, nz - lz);
        const wire = add(g, box(segW, 0.016, 0.016), wireMat, (lx + nx) / 2, ly, (lz + nz) / 2, false);
        wire.rotation.y = -Math.atan2(nz - lz, nx - lx);
        wire.rotation.z = Math.cos(f * Math.PI * 3) * 0.1 * s;
      }
    }
  }

  return {
    group: g,
    bulbs: [...bulbs.map((b) => b.mesh), ...stars],
    update(t) {
      for (const b of bulbs) {
        const k = 0.74 + 0.26 * Math.sin(t * 3.1 + b.phase);
        b.mesh.material.color.setRGB(1.0 * k, 0.88 * k, 0.56 * k);
      }
      const shimmer = 0.5 + 0.5 * Math.sin(t * 2.4);
      wordFrontMat.emissiveIntensity = 0.2 + shimmer * 0.28;
      boardHalo.scale.setScalar(1.45 + shimmer * 0.35);
      boardHalo.material.opacity = 0.22 + shimmer * 0.14;
      for (const st of stars) {
        st.rotation.y = t * 1.6 + st.userData.phase;
        st.position.y = 1.3 + Math.sin(t * 2.6 + st.userData.phase) * 0.09;
      }
    }
  };
}

/**
 * Glowing Winter Full Moon with Crater Detail & Silver Lunar Halo
 */
export function fullMoon() {
  const g = new THREE.Group();
  const moonTex = canvasTexture(256, 256, (c, W, H) => {
    const gr = c.createRadialGradient(W * 0.42, H * 0.38, 12, W / 2, H / 2, W * 0.5);
    gr.addColorStop(0, "#fffef6");
    gr.addColorStop(0.65, "#f0f5ff");
    gr.addColorStop(1, "#c7daf7");
    c.fillStyle = gr;
    c.fillRect(0, 0, W, H);
    seed = 51;
    for (let i = 0; i < 24; i++) {
      c.fillStyle = `rgba(145, 172, 214, ${rnd(0.08, 0.2)})`;
      c.beginPath();
      c.arc(rnd(26, W - 26), rnd(26, H - 26), rnd(6, 22), 0, Math.PI * 2);
      c.fill();
    }
  });
  const m = add(g, new THREE.SphereGeometry(5.6, 28, 22), new THREE.MeshBasicMaterial({ map: moonTex, fog: false }), 0, 0, 0, false);
  m.renderOrder = -1;
  halo(g, "#d8ecff", 34, 0, 0, 0, 0.62);
  g.position.set(-42, 37, -124);
  return g;
}

/**
 * Scenic Shimmering Frozen Lakes, Wooden Dock Piers, Snowbanks & Pine Groves
 */
export function frozenLakes() {
  const g = new THREE.Group();
  const iceTex = canvasTexture(512, 512, (c, W, H) => {
    const gr = c.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, W * 0.48);
    gr.addColorStop(0, "#8ed8f8");
    gr.addColorStop(0.55, "#59aee6");
    gr.addColorStop(0.88, "#84c4ec");
    gr.addColorStop(1, "#dbeeff");
    c.fillStyle = gr;
    c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(240, 250, 255, 0.45)";
    c.lineWidth = 2;
    seed = 83;
    for (let i = 0; i < 22; i++) {
      c.beginPath();
      const x = rnd(40, W - 40), y = rnd(40, H - 40);
      c.moveTo(x, y);
      c.lineTo(x + rnd(-90, 90), y + rnd(-90, 90));
      c.stroke();
    }
  });
  const iceMat = new THREE.MeshStandardMaterial({
    map: iceTex,
    roughness: 0.08,
    metalness: 0.45,
    envMapIntensity: 2.2
  });
  const snowBank = shared("lakeSnow", () => std("#eaf3ff", { roughness: 0.55 }));
  const pineLeaf = shared("lakePine", () => std("#135232", { roughness: 0.72 }));
  const pineTrunk = shared("lakeTrunk", () => std("#56341e", { roughness: 0.86 }));
  const wood = shared("lakeDock", () => std("#784828", { roughness: 0.72 }));
  const lanternGlow = light("#ffe394", 2.4);

  const lakeSpecs = [
    { x: -34.5, z: -1.5, rx: 12.5, rz: 16.5, dockDir: 1 },
    { x: 34.5, z: 1.5, rx: 12.5, rz: 16.5, dockDir: -1 }
  ];

  for (const lk of lakeSpecs) {
    const sub = new THREE.Group();
    sub.position.set(lk.x, -0.14, lk.z);

    // Glazed frozen ice surface
    const ice = add(sub, new THREE.CircleGeometry(1, 48), iceMat, 0, 0.04, 0, false);
    ice.rotation.x = -Math.PI / 2;
    ice.scale.set(lk.rx, lk.rz, 1);

    // Snowbank shore boulders + snow-topped evergreen pines circling the outer shore
    seed = Math.round(Math.abs(lk.x) * 19);
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const sx = Math.cos(a) * (lk.rx + rnd(-0.2, 0.9));
      const sz = Math.sin(a) * (lk.rz + rnd(-0.2, 0.9));
      add(sub, ball(rnd(0.9, 1.7), 10), snowBank, sx, 0.05, sz, false).scale.set(1.4, 0.35, 1.2);
      // Place pine trees along outer shore facing away from main plaza
      if (Math.cos(a) * lk.dockDir < 0.35 && i % 2 === 0) {
        const px = Math.cos(a) * (lk.rx + rnd(1.8, 3.6));
        const pz = Math.sin(a) * (lk.rz + rnd(1.8, 3.6));
        const h = rnd(2.8, 4.4);
        add(sub, tube(0.16, 0.24, 1.2, 8), pineTrunk, px, 0.55, pz, false);
        add(sub, cone(h * 0.36, h * 0.72, 10), pineLeaf, px, 1.2 + h * 0.25, pz, false);
        add(sub, cone(h * 0.28, h * 0.52, 10), pineLeaf, px, 1.6 + h * 0.48, pz, false);
        add(sub, cone(h * 0.24, h * 0.28, 10), snowBank, px, 1.78 + h * 0.56, pz, false);
      }
    }

    // Wooden dock pier extending onto the frozen lake + warm glowing pier lantern
    const dx = lk.dockDir * (lk.rx - 1.8);
    add(sub, box(4.2, 0.14, 1.7), wood, dx, 0.18, 0, false);
    for (const pz of [-0.68, 0.68]) {
      add(sub, tube(0.1, 0.12, 0.65, 8), wood, dx - lk.dockDir * 1.8, 0.32, pz, false);
    }
    const lanX = dx - lk.dockDir * 1.7;
    add(sub, tube(0.06, 0.08, 1.15, 8), wood, lanX, 0.75, 0.72, false);
    add(sub, ball(0.12, 8), lanternGlow, lanX, 1.38, 0.72, false);
    halo(sub, "#ffd678", 1.8, lanX, 1.38, 0.72, 0.52);

    g.add(sub);
  }
  return g;
}
