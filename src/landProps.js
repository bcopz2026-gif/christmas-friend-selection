// Interactive Moving & Funny Land Objects: Ground Choo-Choo Train, Belly-Sliding Penguins, Prancing Reindeer, Runaway Gift Boxes, Wind-Up Nutcrackers & Bouncing Baubles.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { halo, isLowEndDevice, isMobileDevice, microBump } from "./scenery.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function paint(geo, color, pos = [0, 0, 0], scale = [1, 1, 1], rot = [0, 0, 0]) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.deleteAttribute("uv");
  g.applyMatrix4(
    new THREE.Matrix4().compose(
      new THREE.Vector3(...pos),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)),
      new THREE.Vector3(...scale)
    )
  );
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(a, i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g;
}

const seg = (s) => (isLowEndDevice ? Math.max(6, Math.round(s * 0.6)) : s);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const ball = (r, s = 18) => { const n = seg(s); return new THREE.SphereGeometry(r, n, Math.max(5, Math.round(n * 0.8))); };
const tube = (a, b, h, s = 16) => new THREE.CylinderGeometry(a, b, h, seg(s));
const cone = (r, h, s = 16) => new THREE.ConeGeometry(r, h, seg(s));
const ring = (r, t, s = 22) => new THREE.TorusGeometry(r, t, isLowEndDevice ? 6 : 10, seg(s));

const softMat = new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0.5, metalness: 0.08, bumpMap: isLowEndDevice ? null : microBump, bumpScale: 0.012, envMapIntensity: 1.2
});
const shinyMat = new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0.16, metalness: isLowEndDevice ? 0.36 : 0.86, envMapIntensity: 1.9
});
const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });

function flush(parent, buckets) {
  for (const [mat, list] of buckets) {
    if (!list.length) continue;
    const m = new THREE.Mesh(mergeGeometries(list), mat);
    m.castShadow = mat !== glowMat;
    m.receiveShadow = mat !== glowMat;
    parent.add(m);
  }
}

function makePenguin(scarfCol) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const solid = [], glow = [];
  solid.push(
    paint(ball(0.28, 14), "#1f2437", [0, 0.34, 0], [1, 1.25, 0.95]),
    paint(ball(0.22, 12), "#f8fbff", [0, 0.32, 0.12], [0.92, 1.15, 0.75]),
    paint(ball(0.21, 12), "#1f2437", [0, 0.68, 0]),
    paint(cone(0.06, 0.14, 8), "#ff8c00", [0, 0.66, 0.23], [1, 1, 1], [Math.PI / 2, 0, 0]),
    paint(ball(0.032, 8), "#ffffff", [-0.075, 0.72, 0.17]),
    paint(ball(0.032, 8), "#ffffff", [0.075, 0.72, 0.17]),
    paint(ball(0.018, 6), "#111", [-0.075, 0.72, 0.198]),
    paint(ball(0.018, 6), "#111", [0.075, 0.72, 0.198]),
    paint(ring(0.18, 0.048, 14), scarfCol, [0, 0.54, 0], [1, 1, 1], [Math.PI / 2, 0, 0]),
    paint(box(0.08, 0.2, 0.04), scarfCol, [0.1, 0.44, 0.18], [1, 1, 1], [0, 0, -0.25]),
    paint(box(0.12, 0.04, 0.16), "#ff8c00", [-0.11, 0.03, 0.08]),
    paint(box(0.12, 0.04, 0.16), "#ff8c00", [0.11, 0.03, 0.08]),
    // Rosy penguin cheeks & cozy winter earmuffs
    paint(ball(0.032, 8), "#ff8fa3", [-0.13, 0.65, 0.15]),
    paint(ball(0.032, 8), "#ff8fa3", [0.13, 0.65, 0.15]),
    paint(ring(0.21, 0.02, 16), scarfCol, [0, 0.72, 0], [1, 1, 1], [0, Math.PI / 2, 0]),
    paint(ball(0.065, 10), "#fff6ee", [-0.21, 0.7, 0]),
    paint(ball(0.065, 10), "#fff6ee", [0.21, 0.7, 0])
  );
  glow.push(paint(ball(0.04, 6), "#ffe38e", [0, 0.54, 0.22]));
  flush(body, [[softMat, solid], [glowMat, glow]]);

  const wingL = new THREE.Mesh(paint(ball(0.08, 10), "#1f2437", [-0.06, -0.1, 0], [0.55, 1.8, 0.9]), softMat);
  wingL.position.set(-0.24, 0.46, 0);
  const wingR = new THREE.Mesh(paint(ball(0.08, 10), "#1f2437", [0.06, -0.1, 0], [0.55, 1.8, 0.9]), softMat);
  wingR.position.set(0.24, 0.46, 0);
  body.add(wingL, wingR);

  return { root, body, wingL, wingR };
}

function makeReindeer(noseCol) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const solid = [], shiny = [], glow = [];
  solid.push(
    paint(ball(0.32, 14), "#8c5230", [0, 0.52, 0], [0.85, 0.85, 1.35]),
    paint(ball(0.14, 10), "#f3e5d0", [0, 0.52, -0.44]),
    paint(tube(0.11, 0.14, 0.34, 10), "#8c5230", [0, 0.74, 0.28], [1, 1, 1], [0.35, 0, 0]),
    paint(ball(0.19, 12), "#9c5e38", [0, 0.94, 0.38], [0.95, 0.95, 1.18]),
    paint(ball(0.05, 8), "#221814", [-0.08, 0.98, 0.51]),
    paint(ball(0.05, 8), "#221814", [0.08, 0.98, 0.51]),
    paint(ring(0.14, 0.038, 12), "#d62828", [0, 0.72, 0.26], [1, 1, 1], [Math.PI / 2 - 0.3, 0, 0]),
    // Cozy white chest ruff & leather saddle harness
    paint(ball(0.18, 12), "#f8efe4", [0, 0.62, 0.22], [1, 1.1, 0.85]),
    paint(ring(0.28, 0.028, 16), "#d62828", [0, 0.54, -0.02], [1, 0.9, 1.1])
  );
  // Antlers & triple jingle bells
  shiny.push(
    paint(tube(0.02, 0.028, 0.36, 8), "#e6ba64", [-0.11, 1.18, 0.34], [1, 1, 1], [0, 0, 0.35]),
    paint(tube(0.02, 0.028, 0.36, 8), "#e6ba64", [0.11, 1.18, 0.34], [1, 1, 1], [0, 0, -0.35]),
    paint(tube(0.015, 0.02, 0.18, 6), "#e6ba64", [-0.2, 1.24, 0.36], [1, 1, 1], [0.3, 0, 0.85]),
    paint(tube(0.015, 0.02, 0.18, 6), "#e6ba64", [0.2, 1.24, 0.36], [1, 1, 1], [0.3, 0, -0.85]),
    paint(ball(0.045, 8), "#ffd468", [0, 0.65, 0.4]),
    paint(ball(0.036, 8), "#ffd468", [-0.09, 0.68, 0.36]),
    paint(ball(0.036, 8), "#ffd468", [0.09, 0.68, 0.36])
  );
  glow.push(paint(ball(0.055, 8), noseCol, [0, 0.93, 0.6]));
  flush(body, [[softMat, solid], [shinyMat, shiny], [glowMat, glow]]);

  const legs = [];
  for (const [lx, lz] of [[-0.14, 0.24], [0.14, 0.24], [-0.14, -0.24], [0.14, -0.24]]) {
    const leg = new THREE.Mesh(paint(tube(0.045, 0.038, 0.38, 8), "#6e3d21", [0, -0.18, 0]), softMat);
    leg.position.set(lx, 0.38, lz);
    body.add(leg);
    legs.push(leg);
  }
  return { root, body, legs };
}

function makeRunawayGift(wrapCol) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const solid = [], shiny = [];
  solid.push(
    paint(box(0.54, 0.48, 0.54), wrapCol, [0, 0.38, 0]),
    paint(ball(0.045, 8), "#ffffff", [-0.1, 0.44, 0.28]),
    paint(ball(0.045, 8), "#ffffff", [0.1, 0.44, 0.28]),
    paint(ball(0.024, 6), "#111", [-0.1, 0.44, 0.315]),
    paint(ball(0.024, 6), "#111", [0.1, 0.44, 0.315])
  );
  shiny.push(
    paint(box(0.58, 0.48, 0.1), "#ffd468", [0, 0.38, 0]),
    paint(box(0.1, 0.48, 0.58), "#ffd468", [0, 0.38, 0])
  );
  flush(body, [[softMat, solid], [shinyMat, shiny]]);

  // Hinged gift lid that peeks open as it runs!
  const lid = new THREE.Group();
  lid.position.set(0, 0.62, -0.26);
  const lSld = [], lShn = [];
  lSld.push(paint(box(0.58, 0.11, 0.58), wrapCol, [0, 0, 0.26]));
  lShn.push(
    paint(ring(0.12, 0.035, 12), "#ffd468", [-0.08, 0.1, 0.26], [1, 1, 1], [0.4, 0, 0.35]),
    paint(ring(0.12, 0.035, 12), "#ffd468", [0.08, 0.1, 0.26], [1, 1, 1], [0.4, 0, -0.35])
  );
  flush(lid, [[softMat, lSld], [shinyMat, lShn]]);
  body.add(lid);

  const footL = new THREE.Mesh(paint(ball(0.075, 8), "#1f1916", [0, 0.06, 0.03], [1, 0.7, 1.4]), softMat);
  footL.position.set(-0.13, 0, 0);
  const footR = new THREE.Mesh(paint(ball(0.075, 8), "#1f1916", [0, 0.06, 0.03], [1, 0.7, 1.4]), softMat);
  footR.position.set(0.13, 0, 0);
  root.add(footL, footR);

  return { root, body, lid, footL, footR };
}

function makeBunny(earCol) {
  const root = new THREE.Group();
  const sld = [];
  sld.push(
    paint(ball(0.24, 16), "#f8fbff", [0, 0.22, 0], [0.92, 0.88, 1.15]),
    paint(ball(0.18, 14), "#f8fbff", [0, 0.44, 0.14]),
    paint(ball(0.1, 10), "#ffffff", [0, 0.22, -0.24]),
    paint(ball(0.025, 8), "#ff8fa3", [0, 0.44, 0.31]),
    paint(ball(0.022, 6), "#1f1c2e", [-0.065, 0.48, 0.26]),
    paint(ball(0.022, 6), "#1f1c2e", [0.065, 0.48, 0.26])
  );
  flush(root, [[softMat, sld]]);
  const earL = new THREE.Mesh(paint(ball(0.055, 10), earCol, [0, 0.14, 0], [0.7, 2.2, 0.5]), softMat);
  earL.position.set(-0.07, 0.58, 0.12);
  const earR = new THREE.Mesh(paint(ball(0.055, 10), earCol, [0, 0.14, 0], [0.7, 2.2, 0.5]), softMat);
  earR.position.set(0.07, 0.58, 0.12);
  root.add(earL, earR);
  return { root, earL, earR };
}

function makePinwheel() {
  const root = new THREE.Group();
  const sld = [], shn = [];
  sld.push(paint(tube(0.06, 0.08, 2.2, 12), "#d62828", [0, 1.1, 0]));
  for (let k = 0; k < 5; k++) sld.push(paint(tube(0.065, 0.065, 0.16, 12), "#fff8f0", [0, 0.3 + k * 0.42, 0]));
  flush(root, [[softMat, sld]]);

  const rotor = new THREE.Group();
  rotor.position.set(0, 2.15, 0.1);
  const rShn = [], rGlw = [];
  const cols = ["#ff595e", "#ffd166", "#56f5c8", "#4cc9f0", "#ff9ce6", "#ffffff"];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    rShn.push(paint(cone(0.24, 0.72, 6), cols[i], [Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0], [0.55, 1, 0.25], [0, 0, a - Math.PI / 2]));
  }
  rGlw.push(paint(ball(0.14, 12), "#ffe394", [0, 0, 0.06]));
  flush(rotor, [[shinyMat, rShn], [glowMat, rGlw]], false);
  root.add(rotor);
  return { root, rotor };
}

function makeNutcracker(coatCol) {
  const root = new THREE.Group();
  const solid = [], shiny = [];
  solid.push(
    paint(box(0.38, 0.44, 0.28), coatCol, [0, 0.62, 0]),
    paint(box(0.32, 0.3, 0.28), "#f6be9a", [0, 0.99, 0]),
    paint(box(0.24, 0.08, 0.08), "#ffffff", [0, 0.88, 0.15]),
    paint(ball(0.03, 6), "#111", [-0.07, 1.03, 0.15]),
    paint(ball(0.03, 6), "#111", [0.07, 1.03, 0.15]),
    paint(tube(0.19, 0.21, 0.34, 12), "#1f2437", [0, 1.31, 0]),
    paint(box(0.14, 0.36, 0.12), coatCol, [-0.27, 0.66, 0]),
    paint(box(0.14, 0.36, 0.12), coatCol, [0.27, 0.66, 0]),
    // White cross-belt, tall shako plume & front marching drum
    paint(box(0.07, 0.48, 0.3), "#f8fbff", [0, 0.66, 0], [1, 1, 1], [0, 0, 0.48]),
    paint(tube(0.12, 0.12, 0.16, 14), "#d62828", [0, 0.5, 0.24]),
    paint(tube(0.13, 0.13, 0.03, 14), "#fff8ee", [0, 0.58, 0.24])
  );
  shiny.push(
    paint(box(0.4, 0.08, 0.3), "#ffd468", [0, 0.5, 0]),
    paint(ball(0.06, 10), "#ffd468", [-0.27, 0.86, 0]),
    paint(ball(0.06, 10), "#ffd468", [0.27, 0.86, 0]),
    paint(ball(0.06, 10), "#ffd468", [0, 1.54, 0]),
    paint(box(0.28, 0.04, 0.04), "#ffd468", [0, 0.72, 0.16]),
    paint(ring(0.125, 0.015, 14), "#ffd468", [0, 0.56, 0.24], [1, 1, 1], [Math.PI / 2, 0, 0])
  );
  flush(root, [[softMat, solid], [shinyMat, shiny]]);

  const legL = new THREE.Mesh(paint(box(0.12, 0.38, 0.14), "#1f2437", [0, -0.19, 0]), softMat);
  legL.position.set(-0.1, 0.4, 0);
  const legR = new THREE.Mesh(paint(box(0.12, 0.38, 0.14), "#1f2437", [0, -0.19, 0]), softMat);
  legR.position.set(0.1, 0.4, 0);
  const key = new THREE.Mesh(
    mergeGeometries([
      paint(tube(0.025, 0.025, 0.2, 8), "#ffd468", [0, 0, -0.1], [1, 1, 1], [Math.PI / 2, 0, 0]),
      paint(ring(0.08, 0.02, 10), "#ffd468", [0, 0.07, -0.2]),
      paint(ring(0.08, 0.02, 10), "#ffd468", [0, -0.07, -0.2])
    ]),
    shinyMat
  );
  key.position.set(0, 0.66, -0.15);
  root.add(legL, legR, key);
  return { root, legL, legR, key };
}

function makeGroundTrain() {
  const cars = [];
  const makePart = (isLoco, col) => {
    const g = new THREE.Group();
    const sld = [], shn = [], glw = [];
    if (isLoco) {
      sld.push(
        paint(box(0.76, 0.46, 1.38), col, [0, 0.32, 0]),
        paint(tube(0.28, 0.28, 0.82, 12), "#9e1c26", [0, 0.5, 0.28], [1, 1, 1], [Math.PI / 2, 0, 0]),
        paint(box(0.78, 0.55, 0.58), col, [0, 0.64, -0.36]),
        paint(tube(0.1, 0.07, 0.36, 10), "#25293d", [0, 0.88, 0.52])
      );
      shn.push(
        paint(ring(0.29, 0.03, 14), "#ffd468", [0, 0.5, 0.65]),
        paint(tube(0.09, 0.09, 0.14, 12), "#ffd468", [0, 0.82, 0.22]),
        paint(box(0.04, 0.04, 0.85), "#ffd468", [-0.42, 0.13, 0]),
        paint(box(0.04, 0.04, 0.85), "#ffd468", [0.42, 0.13, 0]),
        paint(cone(0.32, 0.34, 4), "#ffd468", [0, 0.24, 0.85], [1, 0.7, 1], [Math.PI / 2, Math.PI / 4, 0])
      );
      glw.push(paint(ball(0.12, 10), "#fff2b2", [0, 0.52, 0.78]));
      glw.push(paint(box(0.62, 0.24, 0.04), "#ffe08c", [0, 0.7, -0.36]));
      if (!isLowEndDevice) halo(g, "#ffe28a", 2.4, 0, 0.55, 0.95, 0.55);
    } else {
      sld.push(
        paint(box(0.72, 0.54, 1.15), col, [0, 0.38, 0]),
        paint(box(0.78, 0.09, 1.22), "#f4f9ff", [0, 0.68, 0])
      );
      shn.push(paint(box(0.74, 0.07, 1.18), "#ffd468", [0, 0.16, 0]));
      for (const wz of [-0.32, 0.32]) {
        glw.push(paint(box(0.75, 0.22, 0.22), "#ffe394", [0, 0.42, wz]));
      }
    }
    for (const wz of [-0.4, 0.4]) {
      for (const wx of [-0.38, 0.38]) {
        shn.push(paint(tube(0.12, 0.12, 0.06, 10), "#ffd468", [wx, 0.12, wz], [1, 1, 1], [0, 0, Math.PI / 2]));
      }
    }
    flush(g, [[softMat, sld], [shinyMat, shn], [glowMat, glw]]);
    return g;
  };
  cars.push(makePart(true, "#d62828"), makePart(false, "#1f7a4c"));
  if (!isLowEndDevice) cars.push(makePart(false, "#2b6cb0"));
  return cars;
}

function makeBouncingBauble(col) {
  const g = new THREE.Group();
  const sld = [], shn = [], glw = [];
  shn.push(
    paint(ball(0.42, 24), col, [0, 0.42, 0]),
    paint(ring(0.425, 0.035, 24), "#ffd468", [0, 0.42, 0], [1, 1, 1], [Math.PI / 2, 0, 0]),
    paint(ring(0.422, 0.02, 24), "#fff4d6", [0, 0.56, 0], [0.94, 0.94, 1], [Math.PI / 2, 0, 0]),
    paint(ring(0.422, 0.02, 24), "#fff4d6", [0, 0.28, 0], [0.94, 0.94, 1], [Math.PI / 2, 0, 0]),
    paint(tube(0.09, 0.11, 0.12, 16), "#ffd468", [0, 0.86, 0]),
    paint(ring(0.06, 0.02, 16), "#ffd468", [0, 0.96, 0])
  );
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    glw.push(paint(ball(0.055, 10), "#fff2b2", [Math.cos(a) * 0.43, 0.42, Math.sin(a) * 0.43]));
  }
  flush(g, [[softMat, sld], [shinyMat, shn], [glowMat, glw]]);
  return g;
}

/**
 * Create all moving, interactive, funny land objects across the plaza
 */
export function createLandObjects(scene) {
  const group = new THREE.Group();
  scene.add(group);

  const proxies = [];
  const interactables = new Map();
  const addProxy = (id, label, radius, obj) => {
    const p = new THREE.Mesh(new THREE.SphereGeometry(radius, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
    p.userData = { id, label, land: true };
    scene.add(p);
    proxies.push(p);
    interactables.set(id, obj);
    return p;
  };

  // 1) Plaza Ground Figure-8 Toy Express Train
  const trainCurve = new THREE.CatmullRomCurve3([
    V(0, 0, 2.2),
    V(6.8, 0, 3.6),
    V(8.6, 0, 6.2),
    V(4.2, 0, 7.8),
    V(0, 0, 5.2),
    V(-4.2, 0, 7.8),
    V(-8.6, 0, 6.2),
    V(-6.8, 0, 3.6)
  ], true);
  // Subtle glowing guide dots along the ground loop
  const trackDots = new THREE.InstancedMesh(ball(0.055, 6), new THREE.MeshBasicMaterial({ color: "#ffd884", transparent: true, opacity: 0.45 }), 48);
  const dObj = new THREE.Object3D();
  for (let i = 0; i < 48; i++) {
    trainCurve.getPointAt(i / 48, dObj.position);
    dObj.position.y = 0.03;
    dObj.updateMatrix();
    trackDots.setMatrixAt(i, dObj.matrix);
  }
  group.add(trackDots);

  const trainCars = makeGroundTrain();
  trainCars.forEach((c) => group.add(c));
  const trainState = { t: 0, boost: 0, proxy: null };
  trainState.proxy = addProxy("land-train", "🚂 Toot Santa's Plaza Train!", 1.15, {
    color: "#ffd166",
    trigger(fx) {
      trainState.boost = 3.5;
      fx.burst(trainCars[0].position.clone().add(V(0, 0.9, 0)), "#ffd166", 32, 3.5, 0.24, 1.0);
      fx.burst(trainCars[0].position.clone().add(V(0, 1.1, 0)), "#ffffff", 18, 2.2, 0.28, 1.1, 0.4);
    }
  });

  // 2) Waddling & Belly-Sliding Penguins
  const penguinSpecs = [
    { cx: -6.2, cz: 7.4, rx: 3.2, rz: 2.0, speed: 0.42, phase: 0.2, scarf: "#ff595e" },
    { cx: 6.4,  cz: 7.2, rx: 3.0, rz: 2.2, speed: -0.38, phase: 1.7, scarf: "#4cc9f0" },
    { cx: -8.2, cz: 2.0, rx: 2.4, rz: 2.8, speed: 0.36, phase: 3.1, scarf: "#ffd166" },
    { cx: 8.2,  cz: 2.2, rx: 2.4, rz: 2.6, speed: -0.4, phase: 4.5, scarf: "#80ed99" }
  ];
  const penguins = (isLowEndDevice ? penguinSpecs.slice(0, 2) : penguinSpecs).map((spec, idx) => {
    const p = makePenguin(spec.scarf);
    group.add(p.root);
    const st = { ...spec, ...p, flip: 0, slide: 0, pos: V(spec.cx, 0, spec.cz) };
    st.proxy = addProxy(`land-penguin-${idx}`, "🐧 Tickle Belly-Sliding Penguin!", 0.72, {
      color: "#8ce6ff",
      trigger(fx) {
        st.flip = 1.1;
        st.slide = 2.0;
        fx.burst(st.pos.clone().add(V(0, 0.6, 0)), "#9beeff", 26, 3.2, 0.22, 0.9);
      }
    });
    return st;
  });

  // 3) Prancing Mini Reindeer
  const reindeerSpecs = [
    { cx: -10.8, cz: 10.6, rx: 2.1, rz: 1.5, speed: 0.55, phase: 0.5, nose: "#ff4d6d" },
    { cx: 10.8,  cz: 10.6, rx: 2.1, rz: 1.5, speed: -0.52, phase: 2.4, nose: "#ffe082" }
  ];
  const reindeer = (isLowEndDevice ? reindeerSpecs.slice(0, 1) : reindeerSpecs).map((spec, idx) => {
    const r = makeReindeer(spec.nose);
    group.add(r.root);
    const st = { ...spec, ...r, leap: 0, pos: V(spec.cx, 0, spec.cz) };
    st.proxy = addProxy(`land-reindeer-${idx}`, "🦌 Pet Prancing Reindeer!", 0.85, {
      color: "#ffd166",
      trigger(fx) {
        st.leap = 1.4;
        fx.burst(st.pos.clone().add(V(0, 0.9, 0)), "#ffd478", 28, 3.4, 0.24, 0.95);
      }
    });
    return st;
  });

  // 4) Runaway Wiggling Gift Boxes with Boots
  const giftSpecs = [
    { cx: -3.8, cz: 9.2, rx: 2.4, rz: 1.4, speed: 0.68, phase: 1.1, col: "#e63946" },
    { cx: 3.8,  cz: 9.4, rx: 2.4, rz: 1.4, speed: -0.64, phase: 3.8, col: "#2a9d8f" }
  ];
  const gifts = (isLowEndDevice ? giftSpecs.slice(0, 1) : giftSpecs).map((spec, idx) => {
    const g = makeRunawayGift(spec.col);
    group.add(g.root);
    const st = { ...spec, ...g, panic: 0, pos: V(spec.cx, 0, spec.cz) };
    st.proxy = addProxy(`land-gift-${idx}`, "🎁 Catch the Runaway Gift!", 0.72, {
      color: "#ffd478",
      trigger(fx) {
        st.panic = 1.8;
        fx.burst(st.pos.clone().add(V(0, 0.6, 0)), "#ffd166", 30, 3.8, 0.22, 0.9);
        fx.burst(st.pos.clone().add(V(0, 0.6, 0)), "#ff758f", 16, 3.0, 0.2, 0.8);
      }
    });
    return st;
  });

  // 5) Wind-Up Marching Nutcrackers
  const nutcrackerSpecs = [
    { cx: -14.0, cz: 3.6, rx: 1.4, rz: 2.4, speed: 0.45, phase: 0.0, col: "#c92a2a" },
    { cx: 14.0,  cz: 3.6, rx: 1.4, rz: 2.4, speed: -0.45, phase: 2.0, col: "#1f6842" }
  ];
  const nutcrackers = (isLowEndDevice ? nutcrackerSpecs.slice(0, 1) : nutcrackerSpecs).map((spec, idx) => {
    const n = makeNutcracker(spec.col);
    group.add(n.root);
    const st = { ...spec, ...n, turbo: 0, pos: V(spec.cx, 0, spec.cz) };
    st.proxy = addProxy(`land-nutcracker-${idx}`, "💂 Wind Up Toy Nutcracker!", 0.82, {
      color: "#ff9ce6",
      trigger(fx) {
        st.turbo = 2.4;
        fx.burst(st.pos.clone().add(V(0, 1.1, 0)), "#ffd478", 24, 3.0, 0.22, 0.85);
      }
    });
    return st;
  });

  // 6) Bouncing Giant Holiday Baubles
  const baubleSpecs = [
    { cx: -17.2, cz: 7.4, rx: 1.3, rz: 1.5, speed: 0.48, phase: 0.8, col: "#d62828" },
    { cx: 17.2,  cz: 7.4, rx: 1.3, rz: 1.5, speed: -0.48, phase: 2.6, col: "#3a86ff" }
  ];
  const baubles = (isLowEndDevice ? baubleSpecs.slice(0, 1) : baubleSpecs).map((spec, idx) => {
    const b = makeBouncingBauble(spec.col);
    group.add(b);
    const st = { ...spec, mesh: b, boing: 0, pos: V(spec.cx, 0, spec.cz) };
    st.proxy = addProxy(`land-bauble-${idx}`, "🔮 Bounce Giant Bauble!", 0.72, {
      color: "#8ce6ff",
      trigger(fx) {
        st.boing = 1.6;
        fx.burst(st.pos.clone().add(V(0, 0.7, 0)), "#7fe2ff", 24, 3.2, 0.24, 0.9);
      }
    });
    return st;
  });

  // 7) Hopping Snow-Bunnies & Spinning Holiday Star Pinwheels
  const bunnySpecs = [
    { cx: -7.8, cz: 13.8, rx: 1.6, rz: 1.1, speed: 0.72, phase: 0.4, ear: "#f8fbff" },
    { cx: 7.8,  cz: 13.8, rx: 1.6, rz: 1.1, speed: -0.68, phase: 2.2, ear: "#ffe0eb" }
  ];
  const bunnies = (isLowEndDevice ? bunnySpecs.slice(0, 1) : bunnySpecs).map((spec, idx) => {
    const b = makeBunny(spec.ear);
    group.add(b.root);
    const st = { ...spec, ...b, hopBoost: 0, pos: V(spec.cx, 0, spec.cz) };
    st.proxy = addProxy(`land-bunny-${idx}`, "🐰 Boop Hopping Snow-Bunny!", 0.65, {
      color: "#ffffff",
      trigger(fx) {
        st.hopBoost = 1.6;
        fx.burst(st.pos.clone().add(V(0, 0.5, 0)), "#ffd4f0", 20, 3.0, 0.2, 0.85);
      }
    });
    return st;
  });

  const pinwheels = [
    { x: -13.6, z: 16.5, ry: 0.35 },
    { x: 13.6,  z: 16.5, ry: -0.35 }
  ].map((spec, idx) => {
    const pw = makePinwheel();
    pw.root.position.set(spec.x, 0, spec.z);
    pw.root.rotation.y = spec.ry;
    group.add(pw.root);
    const st = { ...spec, ...pw, spinBoost: 0 };
    st.proxy = addProxy(`land-pinwheel-${idx}`, "🎡 Spin Holiday Pinwheel!", 0.9, {
      color: "#ffd478",
      trigger(fx) {
        st.spinBoost = 2.8;
        fx.burst(V(spec.x, 2.2, spec.z), "#ffd478", 24, 3.2, 0.22, 0.9);
      }
    });
    st.proxy.position.set(spec.x, 2.1, spec.z);
    return st;
  });

  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();

  return {
    group,
    proxies,
    obstacles: [
      { pos: trainState.proxy.position, r: 1.3 }
    ],
    interact(id, fx) {
      const item = interactables.get(id);
      if (item) item.trigger(fx);
    },
    update(t, dt) {
      // 1) Ground Toy Train
      if (trainState.boost > 0) trainState.boost = Math.max(0, trainState.boost - dt);
      const tSpeed = trainState.boost > 0 ? 0.14 : 0.048;
      trainState.t = (trainState.t + dt * tSpeed) % 1;
      trainCars.forEach((car, idx) => {
        const u = (trainState.t - idx * 0.032 + 1) % 1;
        const u2 = (u + 0.006) % 1;
        trainCurve.getPointAt(u, tmpA);
        trainCurve.getPointAt(u2, tmpB);
        car.position.copy(tmpA);
        car.position.y = Math.abs(Math.sin(t * (trainState.boost > 0 ? 18 : 9) + idx)) * 0.04;
        car.lookAt(tmpB.x, car.position.y, tmpB.z);
      });
      trainState.proxy.position.copy(trainCars[0].position);
      trainState.proxy.position.y += 0.5;

      // 2) Penguins (waddling & occasional belly-sliding!)
      penguins.forEach((p, idx) => {
        if (p.flip > 0) p.flip = Math.max(0, p.flip - dt);
        if (p.slide > 0) p.slide = Math.max(0, p.slide - dt);
        else if (Math.random() < dt * 0.12) p.slide = 2.2;

        const mul = p.slide > 0 ? 1.8 : 1.0;
        p.phase += dt * p.speed * mul;
        const x = p.cx + Math.cos(p.phase) * p.rx;
        const z = p.cz + Math.sin(p.phase) * p.rz;
        const nx = p.cx + Math.cos(p.phase + p.speed * 0.04) * p.rx;
        const nz = p.cz + Math.sin(p.phase + p.speed * 0.04) * p.rz;
        p.pos.set(x, 0, z);
        const hop = p.flip > 0 ? Math.sin((1 - p.flip / 1.1) * Math.PI) * 1.35 : 0;
        p.root.position.set(x, hop, z);
        p.root.rotation.y = Math.atan2(nx - x, nz - z);
        p.root.rotation.x = p.flip > 0 ? (1 - p.flip / 1.1) * Math.PI * 2 : 0;

        if (p.slide > 0 && p.flip <= 0) {
          p.body.rotation.x = Math.PI * 0.42;
          p.body.position.y = 0.24;
          p.wingL.rotation.z = -0.7 + Math.sin(t * 14 + idx) * 0.35;
          p.wingR.rotation.z = 0.7 - Math.sin(t * 14 + idx) * 0.35;
        } else {
          p.body.rotation.x = 0;
          p.body.rotation.z = Math.sin(t * 9 + idx) * 0.18;
          p.body.position.y = Math.abs(Math.sin(t * 9 + idx)) * 0.05;
          p.wingL.rotation.z = Math.sin(t * 12 + idx) * 0.35;
          p.wingR.rotation.z = -Math.sin(t * 12 + idx) * 0.35;
        }
        p.proxy.position.set(x, 0.5 + hop, z);
      });

      // 3) Reindeer prancing
      reindeer.forEach((r, idx) => {
        if (r.leap > 0) r.leap = Math.max(0, r.leap - dt);
        const mul = r.leap > 0 ? 1.8 : 1.0;
        r.phase += dt * r.speed * mul;
        const x = r.cx + Math.cos(r.phase) * r.rx;
        const z = r.cz + Math.sin(r.phase) * r.rz;
        const nx = r.cx + Math.cos(r.phase + r.speed * 0.04) * r.rx;
        const nz = r.cz + Math.sin(r.phase + r.speed * 0.04) * r.rz;
        r.pos.set(x, 0, z);
        const prance = Math.abs(Math.sin(t * 7 + idx)) * 0.16 + (r.leap > 0 ? Math.sin((1 - r.leap / 1.4) * Math.PI) * 1.4 : 0);
        r.root.position.set(x, prance, z);
        r.root.rotation.y = Math.atan2(nx - x, nz - z);
        r.body.rotation.x = Math.sin(t * 7 + idx) * 0.12;
        const s = Math.sin(t * 10 + idx) * 0.65;
        r.legs[0].rotation.x = s; r.legs[1].rotation.x = -s;
        r.legs[2].rotation.x = -s; r.legs[3].rotation.x = s;
        r.proxy.position.set(x, 0.7 + prance, z);
      });

      // 4) Runaway Gift Boxes
      gifts.forEach((g, idx) => {
        if (g.panic > 0) g.panic = Math.max(0, g.panic - dt);
        const mul = g.panic > 0 ? 2.4 : 1.0;
        g.phase += dt * g.speed * mul;
        const x = g.cx + Math.cos(g.phase) * g.rx;
        const z = g.cz + Math.sin(g.phase) * g.rz;
        const nx = g.cx + Math.cos(g.phase + g.speed * 0.04) * g.rx;
        const nz = g.cz + Math.sin(g.phase + g.speed * 0.04) * g.rz;
        g.pos.set(x, 0, z);
        const hop = Math.abs(Math.sin(t * (g.panic > 0 ? 15 : 8) + idx)) * (g.panic > 0 ? 0.55 : 0.14);
        g.root.position.set(x, hop, z);
        g.root.rotation.y = Math.atan2(nx - x, nz - z);
        g.body.rotation.z = Math.sin(t * 11 + idx) * 0.14;
        g.lid.rotation.x = -Math.max(0, Math.sin(t * (g.panic > 0 ? 16 : 6) + idx)) * (g.panic > 0 ? 0.55 : 0.25);
        const stride = Math.sin(t * (g.panic > 0 ? 18 : 11) + idx) * 0.8;
        g.footL.rotation.x = stride;
        g.footR.rotation.x = -stride;
        g.proxy.position.set(x, 0.45 + hop, z);
      });

      // 5) Wind-Up Nutcrackers
      nutcrackers.forEach((n, idx) => {
        if (n.turbo > 0) n.turbo = Math.max(0, n.turbo - dt);
        const mul = n.turbo > 0 ? 2.5 : 1.0;
        n.phase += dt * n.speed * mul;
        const x = n.cx + Math.cos(n.phase) * n.rx;
        const z = n.cz + Math.sin(n.phase) * n.rz;
        const nx = n.cx + Math.cos(n.phase + n.speed * 0.04) * n.rx;
        const nz = n.cz + Math.sin(n.phase + n.speed * 0.04) * n.rz;
        n.pos.set(x, 0, z);
        const m = Math.sin(t * (n.turbo > 0 ? 14 : 6) + idx);
        n.root.position.set(x, Math.abs(m) * 0.08, z);
        n.root.rotation.y = Math.atan2(nx - x, nz - z);
        n.legL.rotation.x = m * 0.6;
        n.legR.rotation.x = -m * 0.6;
        n.key.rotation.z += dt * (n.turbo > 0 ? 14 : 4);
        n.proxy.position.set(x, 0.8, z);
      });

      // 6) Bouncing Baubles
      baubles.forEach((b, idx) => {
        if (b.boing > 0) b.boing = Math.max(0, b.boing - dt);
        b.phase += dt * b.speed;
        const x = b.cx + Math.cos(b.phase) * b.rx;
        const z = b.cz + Math.sin(b.phase) * b.rz;
        b.pos.set(x, 0, z);
        const bounce = Math.abs(Math.sin(t * 4.5 + idx)) * 0.35 + (b.boing > 0 ? Math.sin((1 - b.boing / 1.6) * Math.PI) * 1.7 : 0);
        b.mesh.position.set(x, bounce, z);
        b.mesh.rotation.y = t * 1.4 + idx;
        b.mesh.rotation.x = Math.sin(t * 2 + idx) * 0.25;
        b.proxy.position.set(x, 0.45 + bounce, z);
      });

      // 7) Hopping Snow-Bunnies & Spinning Pinwheels
      bunnies.forEach((b, idx) => {
        if (b.hopBoost > 0) b.hopBoost = Math.max(0, b.hopBoost - dt);
        b.phase += dt * b.speed * (b.hopBoost > 0 ? 1.8 : 1.0);
        const x = b.cx + Math.cos(b.phase) * b.rx;
        const z = b.cz + Math.sin(b.phase) * b.rz;
        const nx = b.cx + Math.cos(b.phase + b.speed * 0.04) * b.rx;
        const nz = b.cz + Math.sin(b.phase + b.speed * 0.04) * b.rz;
        b.pos.set(x, 0, z);
        const hop = Math.abs(Math.sin(t * 6.5 + idx)) * 0.28 + (b.hopBoost > 0 ? Math.sin((1 - b.hopBoost / 1.6) * Math.PI) * 1.4 : 0);
        b.root.position.set(x, hop, z);
        b.root.rotation.y = Math.atan2(nx - x, nz - z);
        b.earL.rotation.x = Math.sin(t * 12 + idx) * 0.22;
        b.earR.rotation.x = -Math.sin(t * 12 + idx) * 0.22;
        b.proxy.position.set(x, 0.4 + hop, z);
      });
      pinwheels.forEach((p, idx) => {
        if (p.spinBoost > 0) p.spinBoost = Math.max(0, p.spinBoost - dt);
        p.rotor.rotation.z += dt * (p.spinBoost > 0 ? 14 : 2.8) * (idx % 2 ? -1 : 1);
      });
    }
  };
}
