// High-detail soft-3D collector Santas: each body part is one InstancedMesh, so 200 Santas cost the same draw calls as one.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export const MAX = 200;

export function paint(geo, color, pos = [0, 0, 0], scale = [1, 1, 1], rot = [0, 0, 0]) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.applyMatrix4(new THREE.Matrix4().compose(
    new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(...scale)));
  const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(a, i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g;
}

const ball = (r, s = 18) => new THREE.SphereGeometry(r, s, Math.round(s * 0.78));
const tube = (a, b, h, s = 16) => new THREE.CylinderGeometry(a, b, h, s);
const ring = (r, t, s = 26) => new THREE.TorusGeometry(r, t, 12, s);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const flat = [Math.PI / 2, 0, 0];
const RED = "#c81523", RED_DARK = "#9e0e1a", WHITE = "#fcfaf5", FUR = "#f4f1ea", BLACK = "#1b1411", SKIN = "#f6be9a";

function parts() {
  const torso = [
    paint(ball(0.37, 22), RED, [0, 0.72, 0], [1, 1.06, 0.94]),
    paint(tube(0.32, 0.4, 0.24), RED, [0, 0.56, 0]),
    paint(ring(0.38, 0.056), WHITE, [0, 0.45, 0], [1, 0.93, 1], flat),
    paint(ring(0.36, 0.044), BLACK, [0, 0.65, 0], [1, 0.93, 1.28], flat),
    paint(tube(0.048, 0.048, 0.36), WHITE, [0, 0.85, 0.328], [1, 1, 0.5], [-0.3, 0, 0]),
    paint(ring(0.195, 0.056), WHITE, [0, 1.04, 0], [1, 1, 1], flat)
  ];
  // Scalloped plush fur puffs around coat hem & collar
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    torso.push(paint(ball(0.072, 10), FUR, [Math.cos(a) * 0.38, 0.45, Math.sin(a) * 0.35], [1, 0.82, 1]));
  }
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    torso.push(paint(ball(0.056, 10), FUR, [Math.cos(a) * 0.19, 1.03, Math.sin(a) * 0.19], [1, 0.8, 1]));
  }

  // Beveled gold belt buckle frame + tongue + coat buttons
  const buckle = [
    paint(box(0.15, 0.025, 0.03), "#ffd56b", [0, 0.705, 0.375]),
    paint(box(0.15, 0.025, 0.03), "#ffd56b", [0, 0.595, 0.375]),
    paint(box(0.028, 0.13, 0.03), "#ffd56b", [-0.062, 0.65, 0.375]),
    paint(box(0.028, 0.13, 0.03), "#ffd56b", [0.062, 0.65, 0.375]),
    paint(box(0.045, 0.022, 0.032), "#ffe89e", [-0.02, 0.65, 0.38]),
    paint(ball(0.024, 10), "#ffd56b", [0, 0.94, 0.345]),
    paint(ball(0.024, 10), "#ffd56b", [0, 0.82, 0.365]),
    paint(ball(0.024, 10), "#ffd56b", [0, 0.53, 0.378])
  ];

  const head = [
    paint(ball(0.255, 22), SKIN, [0, 1.24, 0]),
    // Layered full fluffy beard
    paint(ball(0.175, 18), WHITE, [0, 1.07, 0.145], [1.18, 1.06, 0.72]),
    paint(ball(0.11, 14), FUR, [-0.145, 1.12, 0.145]),
    paint(ball(0.11, 14), FUR, [0.145, 1.12, 0.145]),
    paint(ball(0.095, 14), WHITE, [0, 0.93, 0.195]),
    paint(ball(0.075, 12), FUR, [-0.085, 0.98, 0.18]),
    paint(ball(0.075, 12), FUR, [0.085, 0.98, 0.18]),
    // Handlebar mustache
    paint(ball(0.07, 14), WHITE, [-0.068, 1.165, 0.252], [1.4, 0.62, 0.72], [0, 0, 0.28]),
    paint(ball(0.07, 14), WHITE, [0.068, 1.165, 0.252], [1.4, 0.62, 0.72], [0, 0, -0.28]),
    // Nose + rosy cheeks + ears
    paint(ball(0.052, 14), "#eb7e70", [0, 1.215, 0.272]),
    paint(ball(0.015, 8), "#ffd4cc", [0.014, 1.23, 0.315]),
    paint(ball(0.048, 12), "#f48f88", [-0.148, 1.215, 0.195], [1, 0.78, 0.5]),
    paint(ball(0.048, 12), "#f48f88", [0.148, 1.215, 0.195], [1, 0.78, 0.5]),
    paint(ball(0.042, 10), SKIN, [-0.25, 1.24, 0.01], [0.7, 1.1, 0.8]),
    paint(ball(0.042, 10), SKIN, [0.25, 1.24, 0.01], [0.7, 1.1, 0.8]),
    // Back hair + hat + fur brim puffs
    paint(ball(0.155, 16), WHITE, [0, 1.19, -0.14], [1.55, 1, 0.9]),
    paint(ring(0.22, 0.056), WHITE, [0, 1.37, -0.01], [1, 1, 1], [Math.PI / 2 - 0.12, 0, 0]),
    paint(new THREE.ConeGeometry(0.225, 0.27, 20), RED, [0, 1.5, -0.03], [1, 1, 1], [-0.12, 0, -0.08]),
    paint(new THREE.ConeGeometry(0.115, 0.27, 16), RED, [0.09, 1.62, -0.06], [1, 1, 1], [0, 0, -1.2]),
    paint(ball(0.078, 14), WHITE, [0.225, 1.6, -0.06])
  ];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    head.push(paint(ball(0.052, 10), FUR, [Math.cos(a) * 0.22, 1.37 + Math.sin(a) * 0.02, Math.sin(a) * 0.22 - 0.01]));
  }
  for (const x of [-0.085, 0.085]) {
    head.push(
      paint(ball(0.038, 12), "#1d1410", [x, 1.275, 0.232]),
      paint(ball(0.013, 8), "#ffffff", [x + 0.012, 1.292, 0.267]),
      paint(ball(0.008, 6), "#ffffff", [x - 0.01, 1.268, 0.264]),
      paint(ball(0.044, 12), WHITE, [x, 1.334, 0.226], [1.35, 0.45, 0.62])
    );
  }

  // Arms with fur cuffs & green knitted mittens with thumbs
  const arm = [
    paint(ball(0.115, 14), RED),
    paint(tube(0.088, 0.098, 0.3, 14), RED, [0, -0.15, 0]),
    paint(ring(0.088, 0.04, 20), WHITE, [0, -0.3, 0], [1, 1, 1], flat),
    paint(ball(0.085, 14), "#1f6b45", [0, -0.38, 0.01], [0.95, 1.15, 1.05]),
    paint(ball(0.038, 10), "#277d52", [0.06, -0.36, 0.05], [1, 1.3, 0.9], [0, 0, -0.5])
  ];

  // Legs with burgundy trousers, leather cuffs, boots & sole tread
  const leg = [
    paint(tube(0.112, 0.092, 0.24, 14), RED_DARK, [0, -0.11, 0]),
    paint(ring(0.102, 0.026, 18), "#4f3726", [0, -0.22, 0], [1, 1, 1], flat),
    paint(tube(0.1, 0.108, 0.16, 14), BLACK, [0, -0.29, 0]),
    paint(ball(0.112, 14), BLACK, [0, -0.36, 0.055], [1, 0.62, 1.52]),
    paint(box(0.15, 0.026, 0.24), "#2b221e", [0, -0.405, 0.05])
  ];

  // Detailed gathered gift sack with golden tie, wrapped presents & candy cane
  const sack = [
    paint(ball(0.32, 18), "#955f32", [0, 0, 0], [1, 1.14, 0.94]),
    paint(tube(0.08, 0.13, 0.16, 14), "#955f32", [0.06, 0.34, 0], [1, 1, 1], [0, 0, -0.35]),
    paint(ring(0.095, 0.024, 20), "#e8ba58", [0.05, 0.32, 0], [1, 1, 1], [Math.PI / 2, -0.35, 0]),
    paint(box(0.15, 0.15, 0.15), "#1f7a4c", [0.09, 0.44, 0], [1, 1, 1], [0.4, 0.5, 0.2]),
    paint(box(0.16, 0.035, 0.16), "#ffd56b", [0.09, 0.44, 0], [1, 1, 1], [0.4, 0.5, 0.2]),
    paint(box(0.12, 0.12, 0.12), "#d62828", [-0.07, 0.43, 0.06], [1, 1, 1], [-0.3, 0.2, 0.4]),
    paint(tube(0.02, 0.02, 0.18, 8), "#ffffff", [-0.01, 0.48, -0.06], [1, 1, 1], [0.2, 0, 0.3])
  ];

  return { torso, buckle, head, arm, leg, sack };
}

export function createSantaMeshes(scene) {
  const cloth = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.62,
    sheen: 0.75,
    sheenRoughness: 0.46,
    sheenColor: new THREE.Color("#ffd4c8")
  });
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.18, metalness: 0.95 });
  const p = parts(), meshes = {};
  for (const [name, list] of Object.entries(p)) {
    const pair = name === "arm" || name === "leg" ? 2 : 1;
    const m = new THREE.InstancedMesh(mergeGeometries(list), name === "buckle" ? metal : cloth, MAX * pair);
    m.castShadow = name !== "buckle";
    m.receiveShadow = false;
    m.frustumCulled = false;
    scene.add(m);
    meshes[name] = m;
  }

  const node = (parent, x = 0, y = 0, z = 0) => { const o = new THREE.Object3D(); o.position.set(x, y, z); parent.add(o); return o; };
  const root = new THREE.Object3D(), body = node(root);
  const rig = {
    root, body, head: node(body), armL: node(body, -0.34, 0.95, 0), armR: node(body, 0.34, 0.95, 0),
    legL: node(body, -0.14, 0.42, 0), legR: node(body, 0.14, 0.42, 0), sack: node(body, -0.1, 0.82, -0.4)
  };

  function pose(i, s, t) {
    const walk = s.moving ? Math.sin(s.walkPhase) : 0;
    const vanish = s.vanishing ? 1 - s.vanishTimer / 1.1 : 0;
    let size = s.size * s.visible;
    if (s.vanishing) size *= vanish < 0.3 ? 1 + vanish : Math.max(0, 1.3 * (1 - (vanish - 0.3) / 0.7));
    const hop = s.jumpTimer > 0 ? Math.abs(Math.sin(s.jumpTimer * Math.PI * 3)) * 0.4 : 0;
    root.position.set(s.x, hop + vanish * 1.6, s.z);
    root.rotation.y = s.yaw + vanish * 9;
    root.scale.setScalar(size);
    body.position.y = s.moving ? Math.abs(Math.cos(s.walkPhase)) * 0.07 : Math.sin(t * 2 + i) * 0.012;
    body.rotation.z = walk * 0.05;
    rig.head.rotation.z = -walk * 0.03;
    rig.legL.rotation.x = walk * 0.6;
    rig.legR.rotation.x = -walk * 0.6;
    rig.armL.rotation.set(-walk * 0.55, 0, -0.22);
    if (s.waveTimer > 0) rig.armR.rotation.set(0, 0, 2.45 + Math.sin(t * 11) * 0.35);
    else rig.armR.rotation.set(walk * 0.55, 0, 0.22);
    rig.sack.position.y = 0.82 + (s.moving ? Math.abs(Math.sin(s.walkPhase)) * 0.07 : 0);
    rig.sack.rotation.z = walk * 0.12;
    root.updateMatrixWorld(true);
    meshes.torso.setMatrixAt(i, body.matrixWorld);
    meshes.buckle.setMatrixAt(i, body.matrixWorld);
    meshes.head.setMatrixAt(i, rig.head.matrixWorld);
    meshes.arm.setMatrixAt(i * 2, rig.armL.matrixWorld);
    meshes.arm.setMatrixAt(i * 2 + 1, rig.armR.matrixWorld);
    meshes.leg.setMatrixAt(i * 2, rig.legL.matrixWorld);
    meshes.leg.setMatrixAt(i * 2 + 1, rig.legR.matrixWorld);
    meshes.sack.setMatrixAt(i, rig.sack.matrixWorld);
  }

  function commit(count) {
    for (const [name, m] of Object.entries(meshes)) {
      m.count = count * (name === "arm" || name === "leg" ? 2 : 1);
      m.instanceMatrix.needsUpdate = true;
    }
  }
  return { pose, commit };
}
