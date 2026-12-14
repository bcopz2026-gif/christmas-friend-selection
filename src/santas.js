// Storybook Santas: each body part is one InstancedMesh, so 200 Santas cost the same draw calls as one.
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
const ball = (r, s = 12) => new THREE.SphereGeometry(r, s, Math.round(s * 0.75));
const tube = (a, b, h) => new THREE.CylinderGeometry(a, b, h, 14);
const ring = (r, t) => new THREE.TorusGeometry(r, t, 8, 22);
const flat = [Math.PI / 2, 0, 0];
const RED = "#b3121f", WHITE = "#fbf7ef", BLACK = "#17120f", SKIN = "#f2b48f";

function parts() {
  const torso = [
    paint(ball(0.36, 16), RED, [0, 0.72, 0], [1, 1.06, 0.92]),
    paint(tube(0.31, 0.39, 0.24), RED, [0, 0.56, 0]),
    paint(ring(0.37, 0.055), WHITE, [0, 0.45, 0], [1, 0.93, 1], flat),
    paint(ring(0.352, 0.042), BLACK, [0, 0.65, 0], [1, 0.93, 1.3], flat),
    paint(tube(0.045, 0.045, 0.34), WHITE, [0, 0.86, 0.315], [1, 1, 0.5], [-0.3, 0, 0]),
    paint(ring(0.19, 0.055), WHITE, [0, 1.04, 0], [1, 1, 1], flat)
  ];
  const buckle = [paint(ring(0.07, 0.02), "#ffd36b", [0, 0.65, 0.355], [1.15, 1, 1])];
  const head = [
    paint(ball(0.25, 18), SKIN, [0, 1.24, 0]),
    paint(ball(0.17, 14), WHITE, [0, 1.07, 0.14], [1.15, 1.05, 0.7]),
    paint(ball(0.1), WHITE, [-0.15, 1.13, 0.14]), paint(ball(0.1), WHITE, [0.15, 1.13, 0.14]),
    paint(ball(0.08), WHITE, [0, 0.93, 0.19]),
    paint(ball(0.065), WHITE, [-0.065, 1.165, 0.245], [1.35, 0.6, 0.7], [0, 0, 0.25]),
    paint(ball(0.065), WHITE, [0.065, 1.165, 0.245], [1.35, 0.6, 0.7], [0, 0, -0.25]),
    paint(ball(0.048), "#e8806f", [0, 1.215, 0.265]),
    paint(ball(0.045), "#f08d86", [-0.145, 1.215, 0.19], [1, 0.8, 0.5]),
    paint(ball(0.045), "#f08d86", [0.145, 1.215, 0.19], [1, 0.8, 0.5]),
    paint(ball(0.15), WHITE, [0, 1.19, -0.14], [1.55, 1, 0.9]),
    paint(ring(0.215, 0.055), WHITE, [0, 1.37, -0.01], [1, 1, 1], [Math.PI / 2 - 0.12, 0, 0]),
    paint(new THREE.ConeGeometry(0.22, 0.26, 16), RED, [0, 1.5, -0.03], [1, 1, 1], [-0.12, 0, -0.08]),
    paint(new THREE.ConeGeometry(0.11, 0.26, 12), RED, [0.09, 1.62, -0.06], [1, 1, 1], [0, 0, -1.2]),
    paint(ball(0.07), WHITE, [0.22, 1.6, -0.06])
  ];
  for (const x of [-0.085, 0.085]) {
    head.push(paint(ball(0.036), "#1d1410", [x, 1.275, 0.228]), paint(ball(0.011, 6), "#ffffff", [x + 0.012, 1.29, 0.262]),
      paint(ball(0.04), WHITE, [x, 1.33, 0.222], [1.3, 0.45, 0.6]));
  }
  // Limbs hang below their pivot so they can swing.
  const arm = [
    paint(ball(0.11), RED), paint(tube(0.085, 0.095, 0.3), RED, [0, -0.15, 0]),
    paint(ring(0.085, 0.038), WHITE, [0, -0.3, 0], [1, 1, 1], flat),
    paint(ball(0.085), "#1f6b45", [0, -0.38, 0.01], [1, 1.1, 1])
  ];
  const leg = [
    paint(tube(0.11, 0.09, 0.26), "#8d0f19", [0, -0.12, 0]),
    paint(tube(0.098, 0.105, 0.16), BLACK, [0, -0.28, 0]),
    paint(ball(0.11), BLACK, [0, -0.355, 0.055], [1, 0.62, 1.5]),
    paint(ring(0.098, 0.022), "#3a2c22", [0, -0.22, 0], [1, 1, 1], flat)
  ];
  const sack = [
    paint(ball(0.29, 14), "#8a5a2e", [0, 0, 0], [1, 1.1, 0.92]),
    paint(tube(0.07, 0.12, 0.14), "#8a5a2e", [0.06, 0.33, 0], [1, 1, 1], [0, 0, -0.35]),
    paint(ring(0.085, 0.022), "#e2b457", [0.05, 0.31, 0], [1, 1, 1], [Math.PI / 2, -0.35, 0]),
    paint(new THREE.BoxGeometry(0.14, 0.14, 0.14), "#1d7a52", [0.09, 0.42, 0], [1, 1, 1], [0.4, 0.5, 0.2])
  ];
  return { torso, buckle, head, arm, leg, sack };
}

export function createSantaMeshes(scene) {
  const cloth = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.78, sheen: 0.5, sheenRoughness: 0.6, sheenColor: new THREE.Color("#ffb7a0") });
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.22, metalness: 1 });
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

  // One reusable skeleton poses every Santa in turn.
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
