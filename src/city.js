// Soft-3D Christmas City & Minute Corner Details: alpine townhouses, clock tower, market stalls, decorated trees, snowmen, benches, candy canes, gift piles, signposts & chimney smoke.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { canvasTexture, glowTexture, halo, isLowEndDevice, isMobileDevice, microBump } from "./scenery.js";

let seed = 409;
const rnd = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);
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

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const ball = (r, s = 18) => new THREE.SphereGeometry(r, s, Math.round(s * 0.8));
const tube = (a, b, h, s = 16) => new THREE.CylinderGeometry(a, b, h, s);
const cone = (r, h, s = 16) => new THREE.ConeGeometry(r, h, s);
const ring = (r, t, s = 24) => new THREE.TorusGeometry(r, t, 10, s);

// Shared realistic PBR soft-3D materials (uses fast MeshStandardMaterial on mobile to eliminate Android shader lag)
const softMat = isMobileDevice
  ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.64, metalness: 0.04 })
  : new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.64,
      metalness: 0.04,
      sheen: 0.48,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color("#fff6eb"),
      bumpMap: microBump,
      bumpScale: 0.014
    });
const snowMat = isMobileDevice
  ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.46, metalness: 0.02 })
  : new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.46,
      metalness: 0.02,
      sheen: 0.9,
      sheenRoughness: 0.35,
      sheenColor: new THREE.Color("#e8f4ff"),
      bumpMap: microBump,
      bumpScale: 0.02
    });
const shinyMat = isMobileDevice
  ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.18, metalness: 0.82, envMapIntensity: 1.7 })
  : new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.16,
      metalness: 0.82,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.8
    });
const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });

function flushParts(parent, buckets, castShadow = true) {
  for (const [mat, list] of buckets) {
    if (!list.length) continue;
    const m = new THREE.Mesh(mergeGeometries(list), mat);
    m.castShadow = castShadow && mat !== glowMat;
    m.receiveShadow = mat !== glowMat;
    parent.add(m);
  }
}

function addBoxGift(solid, shiny, x, y, z, w, h, d, wrapCol, ribbonCol, ry = 0) {
  const rot = [0, ry, 0];
  solid.push(paint(box(w, h, d), wrapCol, [x, y + h / 2, z], [1, 1, 1], rot));
  solid.push(paint(box(w * 1.04, h * 0.18, d * 1.04), wrapCol, [x, y + h * 0.92, z], [1, 1, 1], rot));
  shiny.push(
    paint(box(w * 1.06, h * 1.04, d * 0.16), ribbonCol, [x, y + h / 2, z], [1, 1, 1], rot),
    paint(box(w * 0.16, h * 1.04, d * 1.06), ribbonCol, [x, y + h / 2, z], [1, 1, 1], rot),
    paint(ring(Math.min(w, d) * 0.16, Math.min(w, d) * 0.045, 10), ribbonCol, [x - w * 0.09, y + h + 0.04, z], [1, 1, 1], [0.4, ry, 0.35]),
    paint(ring(Math.min(w, d) * 0.16, Math.min(w, d) * 0.045, 10), ribbonCol, [x + w * 0.09, y + h + 0.04, z], [1, 1, 1], [0.4, ry, -0.35])
  );
}

function addWreath(solid, shiny, x, y, z, r = 0.32, ry = 0) {
  const rot = [0, ry, 0];
  solid.push(paint(ring(r, r * 0.28, 14), "#1f683e", [x, y, z], [1, 1, 1], rot));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const dx = Math.cos(ry) * Math.cos(a) * r;
    const dz = -Math.sin(ry) * Math.cos(a) * r;
    shiny.push(paint(ball(r * 0.14, 8), i % 2 ? "#ffd468" : "#e63946", [x + dx, y + Math.sin(a) * r, z + dz]));
  }
  const bx = x + Math.sin(ry) * r * 0.25;
  const bz = z + Math.cos(ry) * r * 0.25;
  solid.push(paint(ball(r * 0.22, 8), "#d62828", [bx, y - r * 0.85, bz], [1.4, 0.8, 0.7], rot));
}

function addIcicles(snow, x0, y, z0, x1, z1, count, len = 0.28) {
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const h = len * rnd(0.55, 1.25);
    snow.push(
      paint(
        cone(0.045, h, 6),
        "#d8f3ff",
        [THREE.MathUtils.lerp(x0, x1, t), y - h * 0.5, THREE.MathUtils.lerp(z0, z1, t)],
        [1, 1, 1],
        [Math.PI, 0, 0]
      )
    );
  }
}

/**
 * Cozy Soft-3D Alpine Christmas Townhouse / Shopfront
 */
function buildTownhouse(opts) {
  const { w, h, d, wallCol, roofCol, trimCol, awningCol, signLabel, hasChimney = true } = opts;
  const g = new THREE.Group();
  const solid = [], snow = [], shiny = [], glow = [];

  // Stone plinth + rounded corner timber columns + main plaster walls
  solid.push(paint(box(w + 0.36, 0.5, d + 0.36), "#5d6584", [0, 0.25, 0]));
  snow.push(paint(ball(0.45, 10), "#eef6ff", [w * 0.42, 0.2, d * 0.54], [1.6, 0.45, 0.75]));
  snow.push(paint(ball(0.4, 10), "#eef6ff", [-w * 0.4, 0.18, d * 0.54], [1.4, 0.42, 0.7]));
  solid.push(paint(box(w, h, d), wallCol, [0, 0.5 + h / 2, 0]));

  // Timber framing beams + upper half-timber diagonal braces
  for (const sx of [-1, 1]) {
    solid.push(paint(tube(0.11, 0.11, h + 0.05, 10), trimCol, [sx * (w / 2), 0.5 + h / 2, d / 2]));
    solid.push(paint(tube(0.11, 0.11, h + 0.05, 10), trimCol, [sx * (w / 2), 0.5 + h / 2, -d / 2]));
    solid.push(paint(box(0.12, 1.35, 0.08), trimCol, [sx * w * 0.25, 0.5 + h * 0.76, d / 2 + 0.02], [1, 1, 1], [0, 0, sx * 0.68]));
  }
  solid.push(paint(box(w + 0.16, 0.16, d + 0.16), trimCol, [0, 0.5 + h * 0.52, 0]));

  // Steep pitched roof + thick plush snow blanket + icicles
  const roofH = w * 0.62;
  const roofY = 0.5 + h;
  const sideLen = Math.hypot(w * 0.56, roofH);
  const slopeAng = Math.atan2(roofH, w * 0.5);
  for (const s of [-1, 1]) {
    const rx = s * (w * 0.28);
    const ry = roofY + roofH * 0.48;
    solid.push(paint(box(sideLen, 0.2, d + 0.55), roofCol, [rx, ry, 0], [1, 1, 1], [0, 0, -s * slopeAng]));
    snow.push(paint(box(sideLen * 0.96, 0.22, d + 0.62), "#f4f9ff", [rx, ry + 0.14, 0], [1, 1, 1], [0, 0, -s * slopeAng]));
    snow.push(paint(ball(0.32, 10), "#f4f9ff", [s * (w * 0.52), roofY - 0.04, 0], [0.9, 0.55, d * 1.55]));
  }
  // Gable front & back triangle fill (pitched prism via 4-sided cylinder)
  solid.push(paint(cone(w * 0.68, roofH, 4), wallCol, [0, roofY + roofH * 0.46, 0], [1.02, 1, d / (w * 0.92)], [0, Math.PI / 4, 0]));
  // Icicles along front & side eaves
  addIcicles(snow, -w * 0.52, roofY - 0.1, d * 0.56, w * 0.52, d * 0.56, 7, 0.26);

  // Cozy front dormer window on the roof
  solid.push(paint(box(1.15, 0.95, 1.15), wallCol, [0, roofY + roofH * 0.42, d * 0.26]));
  snow.push(paint(cone(0.9, 0.65, 4), "#f4f9ff", [0, roofY + roofH * 0.42 + 0.72, d * 0.26], [1, 1, 1], [0, Math.PI / 4, 0]));
  glow.push(paint(box(0.62, 0.56, 0.08), "#ffdf8c", [0, roofY + roofH * 0.42, d * 0.26 + 0.58]));

  // Ground-floor arched doorway + wreath + warm shop windows + striped awning
  solid.push(paint(box(0.95, 1.45, 0.16), "#543222", [-w * 0.24, 1.22, d / 2 + 0.04]));
  solid.push(paint(tube(0.47, 0.47, 0.16, 12), "#543222", [-w * 0.24, 1.95, d / 2 + 0.04], [1, 1, 1], [Math.PI / 2, 0, 0]));
  shiny.push(paint(ball(0.065, 8), "#ffd875", [-w * 0.24 + 0.28, 1.24, d / 2 + 0.14]));
  addWreath(solid, shiny, -w * 0.24, 1.56, d / 2 + 0.16, 0.26, 0);
  // Warm porch carriage lantern & welcome doorstep mat + parcel
  solid.push(paint(box(0.16, 0.06, 0.2), trimCol, [-w * 0.24 - 0.62, 1.92, d / 2 + 0.12]));
  glow.push(paint(ball(0.09, 10), "#ffe394", [-w * 0.24 - 0.62, 1.8, d / 2 + 0.2]));
  solid.push(paint(box(0.85, 0.04, 0.42), "#9e2a2b", [-w * 0.24, 0.52, d / 2 + 0.28]));
  addBoxGift(solid, shiny, -w * 0.24 + 0.48, 0.5, d / 2 + 0.34, 0.3, 0.24, 0.28, "#1f7a4c", "#ffd468", 0.2);

  // Glowing shop window on right of door
  const winW = Math.min(1.5, w * 0.36);
  glow.push(paint(box(winW, 1.05, 0.1), "#ffe296", [w * 0.2, 1.4, d / 2 + 0.03]));
  solid.push(
    paint(box(winW + 0.18, 0.1, 0.2), trimCol, [w * 0.2, 1.95, d / 2 + 0.06]),
    paint(box(winW + 0.2, 0.22, 0.3), "#6b4228", [w * 0.2, 0.85, d / 2 + 0.14]),
    paint(box(0.08, 1.05, 0.12), trimCol, [w * 0.2, 1.4, d / 2 + 0.06])
  );
  // Snow + tiny flowers in window box
  snow.push(paint(ball(0.18, 8), "#f4f9ff", [w * 0.2, 1.0, d / 2 + 0.22], [winW * 2.2, 0.55, 0.7]));
  for (let i = -1; i <= 1; i++) {
    solid.push(paint(ball(0.11, 8), "#1f683e", [w * 0.2 + i * 0.32, 1.03, d / 2 + 0.22]));
    shiny.push(paint(ball(0.05, 6), "#e63946", [w * 0.2 + i * 0.32, 1.1, d / 2 + 0.25]));
  }

  // Striped candy shop awning
  const awnW = w * 0.86;
  const segs = 7;
  for (let i = 0; i < segs; i++) {
    const col = i % 2 === 0 ? awningCol : "#fff6ea";
    const ax = -awnW / 2 + ((i + 0.5) / segs) * awnW;
    solid.push(paint(box(awnW / segs, 0.12, 0.78), col, [ax, 2.34, d / 2 + 0.32], [1, 1, 1], [0.34, 0, 0]));
    solid.push(paint(ball(awnW / (segs * 2), 8), col, [ax, 2.18, d / 2 + 0.68], [1, 0.8, 0.5]));
  }

  // Upper floor glowing twin windows with shutters
  const upperY = 0.5 + h * 0.75;
  for (const sx of [-1, 1]) {
    const wx = sx * (w * 0.25);
    glow.push(paint(box(0.76, 0.88, 0.08), "#ffe59e", [wx, upperY, d / 2 + 0.03]));
    solid.push(
      paint(box(0.07, 0.88, 0.12), trimCol, [wx, upperY, d / 2 + 0.05]),
      paint(box(0.76, 0.07, 0.12), trimCol, [wx, upperY, d / 2 + 0.05]),
      paint(box(0.22, 0.9, 0.1), roofCol, [wx - 0.5, upperY, d / 2 + 0.04]),
      paint(box(0.22, 0.9, 0.1), roofCol, [wx + 0.5, upperY, d / 2 + 0.04])
    );
    snow.push(paint(box(0.88, 0.12, 0.22), "#f4f9ff", [wx, upperY - 0.46, d / 2 + 0.1]));
  }

  // Glowing shop signboard
  if (signLabel) {
    const signTex = canvasTexture(512, 160, (c, W, H) => {
      c.fillStyle = "#2b1610";
      c.fillRect(0, 0, W, H);
      c.strokeStyle = "#ffd574";
      c.lineWidth = 8;
      c.strokeRect(10, 10, W - 20, H - 20);
      c.fillStyle = "#fff4d2";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = '700 48px "Outfit", system-ui, sans-serif';
      c.fillText(signLabel, W / 2, H / 2);
    });
    const sign = new THREE.Mesh(box(1.9, 0.58, 0.1), new THREE.MeshBasicMaterial({ map: signTex }));
    sign.position.set(0, 2.75, d / 2 + 0.12);
    g.add(sign);
  }

  // Stone chimney with snow rim (and smoke anchor)
  let chimneyTop = null;
  if (hasChimney) {
    const cx = w * 0.28, cz = -d * 0.18, cy = roofY + roofH * 0.65;
    solid.push(paint(box(0.68, 1.5, 0.68), "#736578", [cx, cy, cz]));
    solid.push(paint(box(0.82, 0.18, 0.82), "#584d5e", [cx, cy + 0.78, cz]));
    snow.push(paint(ball(0.4, 10), "#f4f9ff", [cx, cy + 0.9, cz], [1.1, 0.35, 1.1]));
    chimneyTop = V(cx, cy + 1.0, cz);
  }

  flushParts(g, [[softMat, solid], [snowMat, snow], [shinyMat, shiny], [glowMat, glow]]);
  halo(g, "#ffd480", 4.2, 0, 2.0, d / 2 + 1.1, 0.22);
  return { group: g, chimneyTop };
}

/**
 * Snowy Christmas Clock Tower & Belfry
 */
function buildClockTower() {
  const g = new THREE.Group();
  const solid = [], snow = [], shiny = [], glow = [];

  // Stepped stone foundation + lower clock body + belfry + spire
  solid.push(paint(box(3.4, 0.7, 3.4), "#5b6484", [0, 0.35, 0]));
  solid.push(paint(box(2.7, 5.2, 2.7), "#e3cfb4", [0, 3.3, 0]));
  for (const [sx, sz] of [[-1.35, -1.35], [1.35, -1.35], [-1.35, 1.35], [1.35, 1.35]]) {
    solid.push(paint(box(0.28, 5.3, 0.28), "#5a3928", [sx, 3.3, sz]));
  }
  solid.push(paint(box(3.0, 0.28, 3.0), "#5a3928", [0, 6.0, 0]));
  snow.push(paint(box(3.08, 0.16, 3.08), "#f4f9ff", [0, 6.18, 0]));

  // Four belfry corner pillars, stone pinnacles & arched timber roof
  for (const [sx, sz] of [[-1.05, -1.05], [1.05, -1.05], [-1.05, 1.05], [1.05, 1.05]]) {
    solid.push(paint(tube(0.16, 0.18, 2.1, 12), "#5a3928", [sx, 7.25, sz]));
    solid.push(paint(cone(0.24, 0.65, 4), "#736578", [sx * 1.28, 6.55, sz * 1.28], [1, 1, 1], [0, Math.PI / 4, 0]));
    shiny.push(paint(ball(0.08, 10), "#ffd468", [sx * 1.28, 6.92, sz * 1.28]));
  }
  solid.push(paint(cone(2.15, 3.6, 4), "#9e2a2b", [0, 10.0, 0], [1, 1, 1], [0, Math.PI / 4, 0]));
  snow.push(paint(cone(2.22, 1.4, 4), "#f4f9ff", [0, 10.95, 0], [1, 1, 1], [0, Math.PI / 4, 0]));
  shiny.push(paint(tube(0.06, 0.09, 0.9, 8), "#ffd56b", [0, 12.1, 0]));

  // Warm lantern glow inside belfry & swinging golden bell
  glow.push(paint(ball(0.32, 10), "#ffe394", [0, 7.6, 0]));
  const bell = new THREE.Mesh(paint(cone(0.45, 0.72, 14), "#ffd369", [0, -0.35, 0]), shinyMat);
  bell.position.set(0, 7.95, 0);
  g.add(bell);

  // Rotating golden star finial
  const star = new THREE.Mesh(paint(new THREE.OctahedronGeometry(0.42, 0), "#ffe48f", [0, 0, 0], [1, 1.25, 0.45]), glowMat);
  star.position.set(0, 12.65, 0);
  g.add(star);

  // Glowing clock face on front & side
  const clockTex = canvasTexture(256, 256, (c, W, H) => {
    c.fillStyle = "#fff7df";
    c.beginPath(); c.arc(W / 2, H / 2, 118, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#5a3928"; c.lineWidth = 10; c.stroke();
    c.fillStyle = "#2b1b12";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.beginPath(); c.arc(W / 2 + Math.cos(a) * 92, H / 2 + Math.sin(a) * 92, i % 3 === 0 ? 7 : 4, 0, Math.PI * 2); c.fill();
    }
  });
  const faceMat = new THREE.MeshBasicMaterial({ map: clockTex });
  for (const [px, py, pz, ry] of [[0, 4.7, 1.38, 0], [1.38, 4.7, 0, Math.PI / 2], [-1.38, 4.7, 0, -Math.PI / 2]]) {
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.86, 24), faceMat);
    face.position.set(px, py, pz);
    face.rotation.y = ry;
    g.add(face);
    shiny.push(paint(ring(0.88, 0.08, 20), "#ffd369", [px, py, pz], [1, 1, 1], [0, ry, 0]));
  }
  // Animated minute & hour clock hands on front face
  const handMin = new THREE.Mesh(box(0.05, 0.62, 0.04), new THREE.MeshBasicMaterial({ color: "#2b1b12" }));
  handMin.geometry.translate(0, 0.25, 0);
  handMin.position.set(0, 4.7, 1.4);
  const handHr = new THREE.Mesh(box(0.07, 0.42, 0.04), new THREE.MeshBasicMaterial({ color: "#5a3928" }));
  handHr.geometry.translate(0, 0.16, 0);
  handHr.position.set(0, 4.7, 1.395);
  handHr.rotation.z = 0.85;
  g.add(handMin, handHr);

  // Arched glowing lower window + wreath
  glow.push(paint(box(0.82, 1.3, 0.08), "#ffe08c", [0, 2.0, 1.36]));
  addWreath(solid, shiny, 0, 3.25, 1.42, 0.34, 0);

  flushParts(g, [[softMat, solid], [snowMat, snow], [shinyMat, shiny], [glowMat, glow]]);
  halo(g, "#ffd478", 5.5, 0, 7.6, 0, 0.38);
  return { group: g, bell, star, handMin };
}

/**
 * Cozy Soft-3D Christmas Market Stall (Cocoa Booth or Toy Shop)
 */
function buildMarketStall(kind) {
  const g = new THREE.Group();
  const solid = [], snow = [], shiny = [], glow = [];

  // Wooden base & counter
  solid.push(
    paint(box(3.0, 0.95, 1.75), "#6b4228", [0, 0.48, 0]),
    paint(box(3.16, 0.14, 1.96), "#8c5838", [0, 0.98, 0.06])
  );
  // Corner timber posts with peppermint candy stripes & rear wall
  for (const sx of [-1.36, 1.36]) {
    solid.push(paint(tube(0.09, 0.1, 2.55, 12), "#d62828", [sx, 1.35, 0.72]));
    for (let k = 0; k < 4; k++) {
      solid.push(paint(tube(0.098, 0.098, 0.14, 12), "#fff8f0", [sx, 0.6 + k * 0.52, 0.72]));
    }
    solid.push(paint(tube(0.09, 0.1, 2.45, 12), "#5a3520", [sx, 1.3, -0.72]));
  }
  shiny.push(paint(ball(0.11, 10), "#ffd468", [-1.52, 3.05, 0]));
  shiny.push(paint(ball(0.11, 10), "#ffd468", [1.52, 3.05, 0]));
  solid.push(paint(box(2.9, 1.6, 0.12), "#51301d", [0, 1.8, -0.75]));

  // Striped gable roof + snow pillow
  const roofCol = kind === "cocoa" ? "#c92a2a" : "#1f7a4c";
  for (let i = 0; i < 8; i++) {
    const col = i % 2 === 0 ? roofCol : "#fff5e4";
    const x = -1.5 + (i + 0.5) * (3.0 / 8);
    solid.push(paint(box(3.0 / 8, 0.14, 1.3), col, [x, 2.75, 0.45], [1, 1, 1], [0.35, 0, 0]));
    solid.push(paint(box(3.0 / 8, 0.14, 1.2), col, [x, 2.72, -0.45], [1, 1, 1], [-0.35, 0, 0]));
  }
  snow.push(paint(ball(0.45, 10), "#f4f9ff", [0, 3.05, 0], [3.6, 0.45, 1.2]));
  addIcicles(snow, -1.45, 2.45, 0.95, 1.45, 0.95, 6, 0.22);

  // Garland & fairy bulbs along stall fascia
  solid.push(paint(tube(0.09, 0.09, 2.9, 10), "#1c633b", [0, 2.38, 0.82], [1, 1, 1], [0, 0, Math.PI / 2]));
  for (let i = 0; i < 7; i++) {
    const bx = -1.2 + i * 0.4;
    glow.push(paint(ball(0.065, 8), i % 2 ? "#ffd875" : "#ff9fb8", [bx, 2.3, 0.88]));
  }

  // Stall signboard
  const label = kind === "cocoa" ? "HOT COCOA" : "TOYS & GIFTS";
  const signTex = canvasTexture(512, 128, (c, W, H) => {
    c.fillStyle = "#2b1610";
    c.fillRect(0, 0, W, H);
    c.strokeStyle = "#ffd574";
    c.lineWidth = 7;
    c.strokeRect(8, 8, W - 16, H - 16);
    c.fillStyle = "#fff5dc";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = '700 44px "Outfit", system-ui, sans-serif';
    c.fillText(label, W / 2, H / 2);
  });
  const sign = new THREE.Mesh(box(1.9, 0.46, 0.08), new THREE.MeshBasicMaterial({ map: signTex }));
  sign.position.set(0, 2.95, 0.56);
  g.add(sign);

  // Minute counter-top props!
  if (kind === "cocoa") {
    // Steaming mugs of hot cocoa with whipped cream
    for (const [mx, mz, col] of [[-0.85, 0.3, "#d62828"], [-0.52, 0.42, "#1f7a4c"], [-0.2, 0.26, "#d62828"]]) {
      solid.push(paint(tube(0.085, 0.075, 0.16, 10), col, [mx, 1.13, mz]));
      snow.push(paint(ball(0.075, 8), "#fffaf2", [mx, 1.22, mz], [1, 0.75, 1]));
    }
    // Frosted miniature gingerbread house
    solid.push(paint(box(0.54, 0.36, 0.44), "#a65e2e", [0.45, 1.23, 0.3]));
    snow.push(paint(cone(0.42, 0.34, 4), "#fff8ee", [0.45, 1.54, 0.3], [1, 1, 1], [0, Math.PI / 4, 0]));
    glow.push(paint(box(0.14, 0.18, 0.04), "#ffe08c", [0.45, 1.18, 0.53]));
    // Peppermint candy jars
    for (const jx of [0.95, 1.18]) {
      shiny.push(paint(tube(0.08, 0.08, 0.26, 10), "#ff6b6b", [jx, 1.18, 0.35]));
      shiny.push(paint(ball(0.075, 8), "#ffd468", [jx, 1.32, 0.35]));
    }
  } else {
    // Wooden toy nutcracker + snow globe + stacked toys
    solid.push(
      paint(tube(0.08, 0.09, 0.28, 10), "#d62828", [-0.75, 1.2, 0.32]),
      paint(ball(0.08, 10), "#f6be9a", [-0.75, 1.38, 0.32]),
      paint(tube(0.09, 0.08, 0.16, 10), "#1d1b2e", [-0.75, 1.5, 0.32])
    );
    // Snow globe
    solid.push(paint(tube(0.14, 0.16, 0.1, 12), "#6b4228", [0.05, 1.1, 0.35]));
    glow.push(paint(ball(0.16, 12), "#d8f5ff", [0.05, 1.26, 0.35]));
    // Miniature toy train engine
    solid.push(paint(box(0.42, 0.18, 0.18), "#1f7a4c", [0.85, 1.14, 0.32]));
    solid.push(paint(tube(0.07, 0.07, 0.22, 10), "#d62828", [0.92, 1.26, 0.32], [1, 1, 1], [0, 0, Math.PI / 2]));
    shiny.push(paint(tube(0.04, 0.06, 0.14, 8), "#ffd468", [1.0, 1.35, 0.32]));
  }

  // Stacked gift boxes beside the stall
  addBoxGift(solid, shiny, -1.78, 0, 0.3, 0.56, 0.44, 0.52, "#d62828", "#ffd468", 0.2);
  addBoxGift(solid, shiny, -1.75, 0.44, 0.28, 0.38, 0.32, 0.38, "#1f7a4c", "#ffe6a0", -0.3);
  addBoxGift(solid, shiny, 1.76, 0, 0.35, 0.5, 0.4, 0.48, "#2b6cb0", "#ffd468", -0.25);

  // Swaying brass hanging lantern
  const lanternPivot = new THREE.Group();
  lanternPivot.position.set(1.18, 2.34, 0.72);
  const lSolid = [], lGlow = [];
  lSolid.push(paint(tube(0.018, 0.018, 0.32, 6), "#3a2a1e", [0, -0.16, 0]));
  lGlow.push(paint(ball(0.11, 10), "#ffe394", [0, -0.36, 0]));
  lSolid.push(paint(cone(0.15, 0.12, 8), "#3a2a1e", [0, -0.26, 0]));
  flushParts(lanternPivot, [[softMat, lSolid], [glowMat, lGlow]], false);
  g.add(lanternPivot);

  flushParts(g, [[softMat, solid], [snowMat, snow], [shinyMat, shiny], [glowMat, glow]]);
  halo(g, "#ffd078", 4.6, 0, 1.9, 0.5, 0.26);
  return { group: g, lanternPivot };
}

/**
 * Lush Soft-3D Decorated Corner Christmas Tree + Wrapped Gifts
 */
function buildChristmasTree(scale = 1) {
  const g = new THREE.Group();
  g.scale.setScalar(scale);
  const solid = [], snow = [], shiny = [], glow = [];

  // Carved marble planter ring + trunk
  solid.push(paint(tube(0.95, 1.05, 0.28, 18), "#dce4f4", [0, 0.14, 0]));
  solid.push(paint(tube(0.28, 0.38, 0.9, 10), "#5a3520", [0, 0.55, 0]));

  // 5 layered evergreen boughs with soft snow frosting & baubles
  const tiers = [
    [1.65, 1.4, 1.35],
    [1.38, 1.25, 2.05],
    [1.1, 1.15, 2.75],
    [0.82, 1.0, 3.38],
    [0.54, 0.85, 3.92]
  ];
  const baubleCols = ["#ff595e", "#ffd166", "#7fe2ff", "#ff9ce6"];
  tiers.forEach(([r, h, y], tIdx) => {
    solid.push(paint(cone(r, h, 14), tIdx % 2 ? "#195c3c" : "#1e6b46", [0, y, 0]));
    snow.push(paint(cone(r * 0.92, h * 0.35, 14), "#f0f7ff", [0, y + h * 0.25, 0]));
    const count = 9 - tIdx;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + tIdx * 0.5;
      const bx = Math.cos(a) * r * 0.78;
      const bz = Math.sin(a) * r * 0.78;
      const by = y - h * 0.24;
      shiny.push(paint(ball(0.095, 8), baubleCols[(i + tIdx) % baubleCols.length], [bx, by, bz]));
      if (i % 2 === 0) glow.push(paint(ball(0.055, 6), "#ffe69c", [bx * 1.06, by + 0.12, bz * 1.06]));
    }
  });

  // Spiral golden tinsel garland wrapping up the tree
  const tinselPts = [];
  for (let i = 0; i <= 48; i++) {
    const u = i / 48;
    const rad = THREE.MathUtils.lerp(1.58, 0.22, u);
    const ang = u * Math.PI * 8;
    tinselPts.push(V(Math.cos(ang) * rad, 0.88 + u * 3.35, Math.sin(ang) * rad));
  }
  shiny.push(paint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tinselPts), 54, 0.032, 6, false), "#ffd468"));

  // Spinning 3D Bethlehem star topper
  const star = new THREE.Mesh(paint(new THREE.OctahedronGeometry(0.32, 0), "#ffe99e", [0, 0, 0], [1, 1.3, 0.45]), glowMat);
  star.position.set(0, 4.52, 0);
  g.add(star);

  // Clustered presents tucked neatly around the planter base
  const gifts = [
    [-1.25, 0, 0.65, 0.48, 0.38, 0.46, "#d62828", "#ffd468", 0.3],
    [1.18, 0, 0.72, 0.44, 0.34, 0.44, "#2b6cb0", "#fff2c6", -0.4],
    [0.2, 0, 1.25, 0.52, 0.36, 0.42, "#1f7a4c", "#ffd468", 0.15],
    [-0.52, 0, 1.24, 0.38, 0.3, 0.38, "#9c36b5", "#ffe08c", -0.25],
    [1.12, 0, -0.68, 0.46, 0.42, 0.46, "#e85d04", "#fff4d6", 0.5]
  ];
  for (const gp of gifts) addBoxGift(solid, shiny, ...gp);

  flushParts(g, [[softMat, solid], [snowMat, snow], [shinyMat, shiny], [glowMat, glow]]);
  halo(g, "#ffe08a", 4.6, 0, 4.5, 0, 0.45);
  return { group: g, star };
}

/**
 * Grand Spinning Starlight Christmas Ferris Wheel
 */
function buildFerrisWheel() {
  const g = new THREE.Group();
  const solid = [], shiny = [], glow = [];
  // A-frame support base & legs
  solid.push(paint(box(4.8, 0.5, 3.6), "#4f597a", [0, 0.25, 0]));
  for (const sz of [-1.25, 1.25]) {
    for (const sx of [-1, 1]) {
      shiny.push(paint(tube(0.14, 0.18, 7.6, 10), "#f2cb79", [sx * 1.45, 3.6, sz], [1, 1, 1], [0, 0, -sx * 0.38]));
    }
  }
  flushParts(g, [[softMat, solid], [shinyMat, shiny]]);

  const wheel = new THREE.Group();
  wheel.position.set(0, 6.9, 0);
  const wShn = [], wGlw = [];
  const R = 5.0;
  for (const sz of [-0.65, 0.65]) {
    wShn.push(paint(ring(R, 0.11, 48), "#f2cb79", [0, 0, sz]));
    wShn.push(paint(ring(R * 0.65, 0.06, 36), "#d62828", [0, 0, sz]));
  }
  wShn.push(paint(tube(0.36, 0.36, 1.8, 16), "#f2cb79", [0, 0, 0], [1, 1, 1], [Math.PI / 2, 0, 0]));
  const gondolas = [];
  const gCols = ["#d62828", "#1f7a4c", "#2b6cb0", "#9c36b5"];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const gx = Math.cos(a) * R, gy = Math.sin(a) * R;
    for (const sz of [-0.65, 0.65]) {
      wShn.push(paint(tube(0.04, 0.04, R, 6), "#f2cb79", [gx * 0.5, gy * 0.5, sz], [1, 1, 1], [0, 0, a - Math.PI / 2]));
      wGlw.push(paint(ball(0.11, 8), i % 2 ? "#ffe394" : "#7fe2ff", [gx, gy, sz * 1.12]));
    }
    const car = new THREE.Group();
    car.position.set(gx, gy, 0);
    const cSld = [], cShn = [], cGlw = [];
    cShn.push(paint(tube(0.03, 0.03, 0.4, 6), "#f2cb79", [0, -0.2, 0]));
    cSld.push(paint(box(0.86, 0.62, 0.86), gCols[i % gCols.length], [0, -0.68, 0]));
    cShn.push(paint(cone(0.68, 0.38, 4), "#f2cb79", [0, -0.24, 0], [1, 1, 1], [0, Math.PI / 4, 0]));
    cGlw.push(paint(box(0.7, 0.24, 0.88), "#ffe394", [0, -0.64, 0]));
    flushParts(car, [[softMat, cSld], [shinyMat, cShn], [glowMat, cGlw]], false);
    wheel.add(car);
    gondolas.push(car);
  }
  flushParts(wheel, [[shinyMat, wShn], [glowMat, wGlw]], false);
  g.add(wheel);
  return { group: g, wheel, gondolas };
}

/**
 * Spinning Musical Christmas Carousel with Bobbing Steeds
 */
function buildCarousel() {
  const g = new THREE.Group();
  const sld = [], snw = [], shn = [], glw = [];
  sld.push(paint(tube(2.45, 2.6, 0.34, 32), "#5a3520", [0, 0.17, 0]));
  shn.push(paint(ring(2.48, 0.06, 32), "#f2cb79", [0, 0.34, 0], [1, 1, 1], [Math.PI / 2, 0, 0]));
  flushParts(g, [[softMat, sld], [shinyMat, shn]]);

  const rotor = new THREE.Group();
  const rSld = [], rSnw = [], rShn = [], rGlw = [];
  rShn.push(paint(tube(0.32, 0.38, 2.9, 16), "#f2cb79", [0, 1.78, 0]));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    rSld.push(paint(cone(0.75, 1.35, 6), i % 2 ? "#c92a2a" : "#fff5e4", [Math.cos(a) * 1.35, 3.45, Math.sin(a) * 1.35], [1, 1, 1], [0, -a, 0]));
  }
  rSld.push(paint(cone(2.55, 1.35, 24), "#c92a2a", [0, 3.65, 0]));
  rSnw.push(paint(cone(2.58, 0.45, 24), "#f4f9ff", [0, 4.1, 0]));
  rShn.push(paint(ring(2.55, 0.08, 32), "#f2cb79", [0, 3.0, 0], [1, 1, 1], [Math.PI / 2, 0, 0]));
  rGlw.push(paint(new THREE.OctahedronGeometry(0.32, 0), "#ffe99e", [0, 4.55, 0], [1, 1.3, 0.5]));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    rGlw.push(paint(ball(0.08, 8), i % 2 ? "#ffe394" : "#8ae6ff", [Math.cos(a) * 2.58, 2.98, Math.sin(a) * 2.58]));
  }
  flushParts(rotor, [[softMat, rSld], [snowMat, rSnw], [shinyMat, rShn], [glowMat, rGlw]], false);

  const steeds = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const px = Math.cos(a) * 1.75, pz = Math.sin(a) * 1.75;
    const pole = new THREE.Mesh(paint(tube(0.035, 0.035, 2.65, 8), "#f2cb79", [px, 1.65, pz]), shinyMat);
    rotor.add(pole);
    const steed = new THREE.Group();
    steed.position.set(px, 1.25, pz);
    steed.rotation.y = -a + Math.PI / 2;
    const stSld = [], stShn = [];
    stShn.push(paint(ball(0.24, 12), i % 2 ? "#fff6e8" : "#f2cb79", [0, 0, 0], [0.75, 0.75, 1.45]));
    stShn.push(paint(ball(0.14, 10), i % 2 ? "#fff6e8" : "#f2cb79", [0, 0.24, 0.26], [0.75, 0.85, 1.15]));
    stSld.push(paint(box(0.28, 0.12, 0.22), "#d62828", [0, 0.16, 0]));
    flushParts(steed, [[softMat, stSld], [shinyMat, stShn]], false);
    rotor.add(steed);
    steeds.push({ mesh: steed, phase: i * 1.05 });
  }
  g.add(rotor);
  return { group: g, rotor, steeds };
}

/**
 * Cozy Animated Peppermint Toy Windmill Tower
 */
function buildWindmill() {
  const g = new THREE.Group();
  const sld = [], snw = [], shn = [], glw = [];
  sld.push(
    paint(tube(1.05, 1.35, 3.6, 16), "#f5e3c6", [0, 1.8, 0]),
    paint(cone(1.38, 1.6, 16), "#b81d24", [0, 4.4, 0])
  );
  snw.push(paint(cone(1.42, 0.65, 16), "#f4f9ff", [0, 4.88, 0]));
  shn.push(paint(ring(1.08, 0.06, 20), "#f2cb79", [0, 3.6, 0], [1, 1, 1], [Math.PI / 2, 0, 0]));
  glw.push(paint(ball(0.26, 12), "#ffe394", [0, 2.2, 1.12]));
  flushParts(g, [[softMat, sld], [snowMat, snw], [shinyMat, shn], [glowMat, glw]]);

  const blades = new THREE.Group();
  blades.position.set(0, 3.35, 1.18);
  const bSld = [], bShn = [];
  bShn.push(paint(ball(0.18, 12), "#f2cb79", [0, 0, 0.08]));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const arm = new THREE.Group();
    arm.rotation.z = a;
    bSld.push(
      paint(box(0.12, 2.0, 0.06), "#5a3520", [Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0], [1, 1, 1], [0, 0, a + Math.PI / 2]),
      paint(box(0.46, 1.45, 0.04), i % 2 ? "#d62828" : "#fff5e4", [Math.cos(a) * 1.25 - Math.sin(a) * 0.22, Math.sin(a) * 1.25 + Math.cos(a) * 0.22, 0.03], [1, 1, 1], [0.22, 0, a + Math.PI / 2])
    );
  }
  flushParts(blades, [[softMat, bSld], [shinyMat, bShn]], false);
  g.add(blades);
  return { group: g, blades };
}

/**
 * Jolly Soft-3D Snowman with Scarf, Top Hat, Holly & Hand-Lantern
 */
function buildSnowman(scarfCol = "#d62828") {
  const g = new THREE.Group();
  const solid = [], snow = [], shiny = [], glow = [];

  // Plump stacked snowballs
  snow.push(
    paint(ball(0.62, 16), "#f4f9ff", [0, 0.52, 0], [1.05, 0.92, 1.05]),
    paint(ball(0.45, 16), "#f4f9ff", [0, 1.24, 0], [1.02, 0.95, 1.02]),
    paint(ball(0.32, 16), "#f4f9ff", [0, 1.84, 0])
  );
  // Carrot nose + coal eyes, smile & coat buttons
  solid.push(paint(cone(0.055, 0.26, 10), "#f77f00", [0, 1.84, 0.38], [1, 1, 1], [Math.PI / 2, 0, 0]));
  for (const sx of [-0.1, 0.1]) solid.push(paint(ball(0.036, 8), "#1c1926", [sx, 1.92, 0.29]));
  for (let i = -2; i <= 2; i++) {
    solid.push(paint(ball(0.022, 6), "#1c1926", [i * 0.055, 1.73 + Math.abs(i) * 0.015, 0.3]));
  }
  for (const by of [1.05, 1.24, 1.42]) solid.push(paint(ball(0.042, 8), "#1c1926", [0, by, 0.44]));

  // Knitted scarf + trailing ends
  solid.push(
    paint(ring(0.3, 0.075, 16), scarfCol, [0, 1.56, 0], [1, 1, 1], [Math.PI / 2, 0, 0]),
    paint(box(0.13, 0.42, 0.06), scarfCol, [0.18, 1.35, 0.33], [1, 1, 1], [-0.18, 0, -0.22]),
    paint(box(0.11, 0.34, 0.06), "#ffd468", [0.07, 1.38, 0.34], [1, 1, 1], [-0.15, 0, 0.12])
  );

  // Top hat with crimson band & holly sprig
  solid.push(
    paint(tube(0.36, 0.36, 0.05, 16), "#221e2e", [0, 2.12, 0], [1, 1, 1], [-0.08, 0, 0.06]),
    paint(tube(0.22, 0.24, 0.38, 14), "#221e2e", [-0.02, 2.32, -0.02], [1, 1, 1], [-0.08, 0, 0.06]),
    paint(tube(0.245, 0.245, 0.08, 14), "#d62828", [-0.01, 2.18, 0], [1, 1, 1], [-0.08, 0, 0.06])
  );
  shiny.push(paint(ball(0.045, 8), "#e63946", [0.22, 2.18, 0.14]));

  // Twig arms + tiny warm hand-lantern
  solid.push(
    paint(tube(0.028, 0.04, 0.65, 8), "#6b4228", [-0.52, 1.36, 0.05], [1, 1, 1], [0, 0, 0.95]),
    paint(tube(0.028, 0.04, 0.65, 8), "#6b4228", [0.52, 1.36, 0.05], [1, 1, 1], [0, 0, -0.95])
  );
  glow.push(paint(ball(0.09, 10), "#ffe28a", [0.78, 1.24, 0.14]));
  solid.push(paint(cone(0.12, 0.1, 8), "#3a2a1e", [0.78, 1.33, 0.14]));

  flushParts(g, [[softMat, solid], [snowMat, snow], [shinyMat, shiny], [glowMat, glow]]);
  halo(g, "#ffd478", 1.8, 0.78, 1.24, 0.14, 0.32);
  return g;
}

/**
 * Storybook Wooden Christmas Signpost
 */
function buildSignpost(lines) {
  const g = new THREE.Group();
  const solid = [], snow = [], shiny = [];
  solid.push(
    paint(tube(0.16, 0.22, 0.25, 10), "#5d6584", [0, 0.12, 0]),
    paint(tube(0.09, 0.11, 2.1, 10), "#6b4228", [0, 1.15, 0])
  );
  snow.push(paint(ball(0.15, 10), "#f4f9ff", [0, 2.22, 0], [1.1, 0.65, 1.1]));

  lines.forEach((text, i) => {
    const tex = canvasTexture(384, 96, (c, W, H) => {
      c.fillStyle = i % 2 === 0 ? "#7c4728" : "#5c331b";
      c.fillRect(0, 0, W, H);
      c.strokeStyle = "#ffd574";
      c.lineWidth = 5;
      c.strokeRect(6, 6, W - 12, H - 12);
      c.fillStyle = "#fff6de";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = '700 32px "Outfit", system-ui, sans-serif';
      c.fillText(text, W / 2, H / 2);
    });
    const plank = new THREE.Mesh(box(1.35, 0.34, 0.08), new THREE.MeshBasicMaterial({ map: tex }));
    plank.position.set(i % 2 ? -0.15 : 0.15, 1.86 - i * 0.44, 0.08);
    plank.rotation.z = i % 2 ? 0.06 : -0.06;
    g.add(plank);
    snow.push(paint(box(1.28, 0.07, 0.11), "#f4f9ff", [plank.position.x, plank.position.y + 0.19, 0.08], [1, 1, 1], [0, 0, plank.rotation.z]));
  });

  // Tiny perched red robin on top
  solid.push(paint(ball(0.09, 10), "#d62828", [0.06, 2.34, 0.02], [1.2, 0.9, 0.9]));
  shiny.push(paint(cone(0.03, 0.07, 6), "#ffd166", [0.16, 2.35, 0.02], [1, 1, 1], [0, 0, -Math.PI / 2]));

  flushParts(g, [[softMat, solid], [snowMat, snow], [shinyMat, shiny]]);
  return g;
}

/**
 * Ornate Soft-3D Park Bench + Gift Parcel + Snow Cushion
 */
function buildParkBench() {
  const g = new THREE.Group();
  const solid = [], snow = [], shiny = [];
  // Cedar seat & backrest slats + iron legs/armrests
  solid.push(
    paint(box(1.85, 0.09, 0.56), "#7a4a2a", [0, 0.48, 0]),
    paint(box(1.85, 0.44, 0.08), "#7a4a2a", [0, 0.84, -0.24], [1, 1, 1], [-0.14, 0, 0])
  );
  for (const sx of [-0.84, 0.84]) {
    solid.push(
      paint(box(0.09, 0.48, 0.56), "#2c324a", [sx, 0.24, 0]),
      paint(box(0.09, 0.62, 0.09), "#2c324a", [sx, 0.72, -0.24]),
      paint(ring(0.14, 0.035, 10), "#2c324a", [sx, 0.62, 0.12], [0.7, 1, 1], [0, Math.PI / 2, 0])
    );
  }
  snow.push(paint(ball(0.28, 10), "#f4f9ff", [0.35, 0.56, 0.04], [2.1, 0.28, 0.7]));
  addBoxGift(solid, shiny, -0.45, 0.53, 0.04, 0.34, 0.26, 0.32, "#d62828", "#ffd468", 0.25);

  flushParts(g, [[softMat, solid], [snowMat, snow], [shinyMat, shiny]]);
  return g;
}

/**
 * Build the complete Christmas City & Corner Details layer
 */
export function createChristmasCity(scene) {
  const group = new THREE.Group();
  scene.add(group);

  const chimneys = [];
  const animated = { clockTower: null, lanterns: [], snowmen: [], treeStars: [], ferris: null, carousel: null, windmill: null };

  // 1) Snowy Christmas City Skyline Crescent (back-left & back-right wings, clear of central Citadel)
  const houseSpecs = [
    // Back-left row
    { x: -15.8, z: -18.5, ry: 0.45, w: 4.2, h: 4.0, d: 3.6, wallCol: "#f5dec4", roofCol: "#b81d24", trimCol: "#4a2a18", awningCol: "#d62828", signLabel: "BAKERY" },
    { x: -21.2, z: -14.2, ry: 0.72, w: 3.8, h: 3.5, d: 3.4, wallCol: "#99c2eb", roofCol: "#1d4e89", trimCol: "#3f2518", awningCol: "#198754", signLabel: "SWEETS" },
    { x: -24.5, z: -8.6,  ry: 1.05, w: 4.0, h: 3.8, d: 3.5, wallCol: "#f0b7aa", roofCol: "#9e1b32", trimCol: "#4a2a18", awningCol: "#d62828", signLabel: "GIFTS" },
    // Back-right row
    { x: 15.8,  z: -18.5, ry: -0.45, w: 4.2, h: 3.9, d: 3.6, wallCol: "#f5e3c6", roofCol: "#157a48", trimCol: "#4a2a18", awningCol: "#d62828", signLabel: "TOYS" },
    { x: 21.4,  z: -14.2, ry: -0.72, w: 3.9, h: 3.6, d: 3.4, wallCol: "#e89892", roofCol: "#a81c2c", trimCol: "#3f2518", awningCol: "#198754", signLabel: "CAFE" },
    { x: 24.5,  z: -8.6,  ry: -1.05, w: 4.0, h: 3.8, d: 3.5, wallCol: "#a8c5eb", roofCol: "#264b8a", trimCol: "#4a2a18", awningCol: "#d62828", signLabel: "CAROLS" }
  ];
  for (const spec of houseSpecs) {
    const h = buildTownhouse(spec);
    h.group.position.set(spec.x, 0, spec.z);
    h.group.rotation.y = spec.ry;
    group.add(h.group);
    if (h.chimneyTop) {
      const worldChimney = h.chimneyTop.clone().applyAxisAngle(V(0, 1, 0), spec.ry).add(V(spec.x, 0, spec.z));
      chimneys.push(worldChimney);
    }
  }

  // Snowy Clock Tower on back-left crest + Toy Workshop on back-right crest
  const tower = buildClockTower();
  tower.group.position.set(-19.5, 0, -21.2);
  tower.group.rotation.y = 0.52;
  group.add(tower.group);
  animated.clockTower = tower;

  const workshop = buildTownhouse({
    w: 5.2, h: 4.8, d: 4.2,
    wallCol: "#eed3b3", roofCol: "#a81d25", trimCol: "#4f2d1c", awningCol: "#1f7a4c",
    signLabel: "SANTA WORKSHOP"
  });
  workshop.group.position.set(20.2, 0, -21.0);
  workshop.group.rotation.y = -0.55;
  // Add candy-cane workshop pillars & rotating golden toy-maker cogwheel on gable
  const wsPillars = [], wsGearGold = [];
  for (const sx of [-1.45, 1.45]) {
    wsPillars.push(
      paint(tube(0.18, 0.2, 2.2, 10), "#d62828", [sx, 1.1, 2.22]),
      paint(tube(0.195, 0.195, 0.36, 10), "#fff7ee", [sx, 0.6, 2.22]),
      paint(tube(0.195, 0.195, 0.36, 10), "#fff7ee", [sx, 1.4, 2.22])
    );
  }
  flushParts(workshop.group, [[softMat, wsPillars]]);
  const gearWheel = new THREE.Group();
  gearWheel.position.set(0, 5.2, 2.15);
  wsGearGold.push(paint(ring(0.7, 0.12, 16), "#f2cb79", [0, 0, 0]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    wsGearGold.push(paint(box(0.18, 0.28, 0.12), "#f2cb79", [Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0], [1, 1, 1], [0, 0, a]));
  }
  wsGearGold.push(paint(ball(0.24, 10), "#ffe28a", [0, 0, 0.05]));
  flushParts(gearWheel, [[shinyMat, wsGearGold]], false);
  workshop.group.add(gearWheel);
  halo(workshop.group, "#ffd27a", 5.5, 0, 2.6, 2.4, 0.45);
  animated.workshopGear = gearWheel;

  group.add(workshop.group);
  if (workshop.chimneyTop) {
    chimneys.push(workshop.chimneyTop.clone().applyAxisAngle(V(0, 1, 0), -0.55).add(V(20.2, 0, -21.0)));
  }

  // 2) Foreground Corner Christmas Market Stalls & Grand Trees
  const cocoaStall = buildMarketStall("cocoa");
  cocoaStall.group.position.set(-15.2, 0, 13.8);
  cocoaStall.group.rotation.y = 0.65;
  group.add(cocoaStall.group);
  animated.lanterns.push(cocoaStall.lanternPivot);

  const toyStall = buildMarketStall("toys");
  toyStall.group.position.set(15.2, 0, 13.8);
  toyStall.group.rotation.y = -0.65;
  group.add(toyStall.group);
  animated.lanterns.push(toyStall.lanternPivot);

  // Corner decorated Christmas trees (front-left, front-right, mid-left, mid-right)
  for (const [tx, tz, sc] of [[-11.6, 15.8, 1.08], [11.6, 15.8, 1.08], [-19.4, 5.2, 0.95], [19.4, 5.2, 0.95]]) {
    const tree = buildChristmasTree(sc);
    tree.group.position.set(tx, 0, tz);
    group.add(tree.group);
    animated.treeStars.push(tree.star);
  }

  // Spinning Starlight Ferris Wheel, Musical Carousel & Peppermint Windmill
  const ferris = buildFerrisWheel();
  ferris.group.position.set(26.2, 0, -16.5);
  ferris.group.rotation.y = -0.45;
  group.add(ferris.group);
  animated.ferris = ferris;

  const carousel = buildCarousel();
  carousel.group.position.set(-21.6, 0, 9.5);
  group.add(carousel.group);
  animated.carousel = carousel;

  const windmill = buildWindmill();
  windmill.group.position.set(21.6, 0, 9.5);
  windmill.group.rotation.y = -0.52;
  group.add(windmill.group);
  animated.windmill = windmill;

  // 3) Jolly Corner Snowmen & Storybook Wooden Signposts
  for (const [sx, sz, ry, col] of [[-9.6, 12.2, 0.45, "#d62828"], [9.6, 12.2, -0.45, "#1f7a4c"]]) {
    const sm = buildSnowman(col);
    sm.position.set(sx, 0, sz);
    sm.rotation.y = ry;
    group.add(sm);
    animated.snowmen.push({ mesh: sm, baseY: 0, phase: sx });
  }

  const signL = buildSignpost(["Merry Christmas ♡", "BCOPZ Town →"]);
  signL.position.set(-14.2, 0, 9.8);
  signL.rotation.y = 0.42;
  group.add(signL);

  const signR = buildSignpost(["Spread Love ♥", "← Sky Garden"]);
  signR.position.set(14.2, 0, 9.8);
  signR.rotation.y = -0.42;
  group.add(signR);

  // 4) Ornate Park Benches around the plaza curve
  const benchCoords = [
    [-19.8, 1.2, 1.35],
    [19.8, 1.2, -1.35],
    [-17.2, 9.8, 0.82],
    [17.2, 9.8, -0.82],
    [-8.4, -15.6, 0.25],
    [8.4, -15.6, -0.25]
  ];
  for (const [bx, bz, bry] of benchCoords) {
    const b = buildParkBench();
    b.position.set(bx, 0, bz);
    b.rotation.y = bry;
    group.add(b);
  }

  // 5) Instanced Candy Canes flanking corner walkways & planters
  const candyCurve = new THREE.CatmullRomCurve3([
    V(0, 0, 0), V(0, 0.72, 0), V(0.06, 0.92, 0), V(0.2, 0.94, 0), V(0.28, 0.8, 0)
  ]);
  const candyStick = new THREE.Mesh(new THREE.TubeGeometry(candyCurve, 16, 0.048, 8, false), new THREE.MeshStandardMaterial({ color: "#e63946", roughness: 0.3 }));
  const candyRing = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.14, 8), new THREE.MeshStandardMaterial({ color: "#fff8f0", roughness: 0.35 }));
  const candySpots = [];
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    candySpots.push([-14.6 + t * 5.2, 11.4 + t * 3.8, 0.4]);
    candySpots.push([14.6 - t * 5.2, 11.4 + t * 3.8, Math.PI - 0.4]);
  }
  // Extra candy canes flanking the back citadel steps
  for (const sx of [-1, 1]) {
    candySpots.push([sx * 9.8, -5.2, sx > 0 ? Math.PI : 0]);
    candySpots.push([sx * 10.6, -2.4, sx > 0 ? Math.PI : 0]);
  }
  const instCandy = new THREE.InstancedMesh(candyStick.geometry, candyStick.material, candySpots.length);
  const instStripe = new THREE.InstancedMesh(candyRing.geometry, candyRing.material, candySpots.length * 2);
  const dummy = new THREE.Object3D();
  candySpots.forEach(([cx, cz, cry], idx) => {
    dummy.position.set(cx, 0, cz);
    dummy.rotation.set(0, cry, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    instCandy.setMatrixAt(idx, dummy.matrix);
    dummy.position.set(cx, 0.24, cz);
    dummy.updateMatrix();
    instStripe.setMatrixAt(idx * 2, dummy.matrix);
    dummy.position.set(cx, 0.54, cz);
    dummy.updateMatrix();
    instStripe.setMatrixAt(idx * 2 + 1, dummy.matrix);
  });
  group.add(instCandy, instStripe);

  // Minute gift clusters & holly wreaths tucked flush on the 4 marble planters
  const planterDecoSolid = [], planterDecoShiny = [];
  for (const [px, pz, rad, side] of [[-12.8, 8.2, 2.5, 1], [12.8, 8.2, 2.5, -1], [-15.8, -1.5, 1.8, 1], [15.8, -1.5, 1.8, -1]]) {
    addBoxGift(planterDecoSolid, planterDecoShiny, px + side * (rad + 0.38), 0, pz + 0.85, 0.44, 0.34, 0.42, "#d62828", "#ffd468", 0.3 * side);
    addBoxGift(planterDecoSolid, planterDecoShiny, px + side * (rad + 0.12), 0, pz + 1.35, 0.34, 0.28, 0.34, "#1f7a4c", "#ffe6a0", -0.25 * side);
    addWreath(planterDecoSolid, planterDecoShiny, px, 0.36, pz + rad + 0.12, 0.24, 0);
  }
  flushParts(group, [[softMat, planterDecoSolid], [shinyMat, planterDecoShiny]]);

  // Plush perimeter snowdrifts tucked neatly around the rim curb
  const driftGeo = ball(1, 12);
  const driftMat = isMobileDevice
    ? new THREE.MeshStandardMaterial({ color: "#eef6ff", roughness: 0.55 })
    : new THREE.MeshPhysicalMaterial({ color: "#eef6ff", roughness: 0.55, sheen: 0.75, sheenColor: new THREE.Color("#dceeff") });
  const driftCount = isLowEndDevice ? 10 : 24;
  const drifts = new THREE.InstancedMesh(driftGeo, driftMat, driftCount);
  for (let i = 0; i < driftCount; i++) {
    const a = (i / driftCount) * Math.PI * 2;
    const rad = 28.6 + rnd(-0.6, 0.8);
    dummy.position.set(Math.cos(a) * rad, 0.08, 2 + Math.sin(a) * rad);
    dummy.rotation.set(0, a, 0);
    dummy.scale.set(rnd(1.8, 3.2), rnd(0.22, 0.42), rnd(1.0, 1.8));
    dummy.updateMatrix();
    drifts.setMatrixAt(i, dummy.matrix);
  }
  drifts.receiveShadow = true;
  group.add(drifts);

  // 6) Clear sky above chimneys (no smoky fog particles)

  // 7) Overhead Festive Fairy-Light Canopies across Christmas City wings
  const canopyLinks = [
    [V(-15.2, 3.1, 13.8), V(-19.4, 4.1, 5.2)],
    [V(-19.4, 4.1, 5.2), V(-24.5, 4.4, -8.6)],
    [V(-24.5, 4.4, -8.6), V(-21.2, 4.4, -14.2)],
    [V(-21.2, 4.4, -14.2), V(-15.8, 4.6, -18.5)],
    [V(15.2, 3.1, 13.8), V(19.4, 4.1, 5.2)],
    [V(19.4, 4.1, 5.2), V(24.5, 4.4, -8.6)],
    [V(24.5, 4.4, -8.6), V(21.4, 4.4, -14.2)],
    [V(21.4, 4.4, -14.2), V(15.8, 4.6, -18.5)]
  ];
  const wireMat = new THREE.LineBasicMaterial({ color: "#f2cb79", transparent: true, opacity: 0.6 });
  const canopyBulbs = [];
  for (const [A, B] of canopyLinks) {
    const pts = [];
    for (let j = 0; j <= 14; j++) {
      const u = j / 14;
      const p = A.clone().lerp(B, u);
      p.y -= Math.sin(u * Math.PI) * 1.15;
      pts.push(p);
      if (j > 0 && j < 14 && j % 2 === 0) canopyBulbs.push(p);
    }
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireMat));
  }
  const bulbPalette = ["#ffe294", "#ff8fab", "#8ae6ff", "#fff5d6"];
  const bulbInst = new THREE.InstancedMesh(ball(0.085, 8), new THREE.MeshBasicMaterial({ color: "#ffffff" }), canopyBulbs.length);
  const cColor = new THREE.Color();
  canopyBulbs.forEach((p, idx) => {
    dummy.position.copy(p);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    bulbInst.setMatrixAt(idx, dummy.matrix);
    bulbInst.setColorAt(idx, cColor.set(bulbPalette[idx % bulbPalette.length]).multiplyScalar(1.6));
  });
  bulbInst.instanceMatrix.needsUpdate = true;
  if (bulbInst.instanceColor) bulbInst.instanceColor.needsUpdate = true;
  group.add(bulbInst);

  // 8) Animated Santa Express Sky-Train gliding on an elevated golden starlight track
  const trackCurve = new THREE.CatmullRomCurve3([
    V(-32, 16.5, -28),
    V(-16, 17.8, -36),
    V(0, 18.6, -30),
    V(16, 17.8, -36),
    V(32, 16.5, -28),
    V(24, 15.2, -18),
    V(0, 14.8, -22),
    V(-24, 15.2, -18)
  ], true);
  const railMat = new THREE.MeshBasicMaterial({ color: "#f6d482", transparent: true, opacity: 0.7 });
  const trackMesh = new THREE.Mesh(new THREE.TubeGeometry(trackCurve, 120, 0.06, 6, true), railMat);
  group.add(trackMesh);

  const makeCar = (isLoco, col) => {
    const cg = new THREE.Group();
    const sld = [], shn = [], glw = [];
    if (isLoco) {
      sld.push(
        paint(box(1.1, 0.72, 2.2), col, [0, 0.45, 0]),
        paint(tube(0.42, 0.42, 1.35, 12), "#9e1c26", [0, 0.68, 0.45], [1, 1, 1], [Math.PI / 2, 0, 0]),
        paint(box(1.14, 0.85, 0.9), col, [0, 0.92, -0.55]),
        paint(tube(0.14, 0.1, 0.55, 10), "#2c324a", [0, 1.25, 0.82])
      );
      shn.push(
        paint(ring(0.44, 0.04, 14), "#ffd468", [0, 0.68, 0.95]),
        paint(cone(0.48, 0.5, 4), "#ffd468", [0, 0.35, 1.32], [1, 0.7, 1], [Math.PI / 2, Math.PI / 4, 0])
      );
      glw.push(paint(ball(0.18, 10), "#fff2b2", [0, 0.72, 1.18]));
      glw.push(paint(box(0.86, 0.36, 0.06), "#ffe08c", [0, 1.0, -0.55]));
      halo(cg, "#ffe28a", 3.6, 0, 0.75, 1.35, 0.65);
    } else {
      sld.push(
        paint(box(1.04, 0.85, 1.85), col, [0, 0.55, 0]),
        paint(box(1.14, 0.14, 1.98), "#f4f9ff", [0, 1.02, 0])
      );
      shn.push(paint(box(1.08, 0.1, 1.9), "#ffd468", [0, 0.22, 0]));
      for (const wz of [-0.52, 0, 0.52]) {
        glw.push(paint(box(1.08, 0.34, 0.3), "#ffe394", [0, 0.62, wz]));
      }
    }
    for (const wz of [-0.65, 0.65]) {
      for (const wx of [-0.54, 0.54]) {
        shn.push(paint(tube(0.18, 0.18, 0.08, 10), "#ffd468", [wx, 0.18, wz], [1, 1, 1], [0, 0, Math.PI / 2]));
      }
    }
    flushParts(cg, [[softMat, sld], [shinyMat, shn], [glowMat, glw]], false);
    return cg;
  };
  const trainCars = [
    makeCar(true, "#c81d25"),
    makeCar(false, "#1f6842"),
    makeCar(false, "#c81d25"),
    makeCar(false, "#2b5b84")
  ];
  trainCars.forEach((c) => group.add(c));

  // 9) Floating Warm Sky Lanterns drifting gently in the starry night sky
  const lanternCount = isLowEndDevice ? 10 : 24;
  const skyLanterns = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.28, 0.2, 0.52, 10),
    new THREE.MeshBasicMaterial({ color: "#ffd884" }),
    lanternCount
  );
  const lanternSpecs = Array.from({ length: lanternCount }, (_, i) => ({
    x: rnd(-46, 46),
    baseY: rnd(8, 28),
    z: rnd(-68, -26),
    speed: rnd(0.28, 0.55),
    phase: i * 0.8 + rnd(0, 3)
  }));
  group.add(skyLanterns);

  // Obstacles list so Santas walk gracefully around foreground trees, snowmen & stalls
  const obstacles = [
    { pos: V(-15.2, 0, 13.8), r: 2.3 },
    { pos: V(15.2, 0, 13.8), r: 2.3 },
    { pos: V(-11.6, 0, 15.8), r: 1.7 },
    { pos: V(11.6, 0, 15.8), r: 1.7 },
    { pos: V(-9.6, 0, 12.2), r: 1.1 },
    { pos: V(9.6, 0, 12.2), r: 1.1 },
    { pos: V(-14.2, 0, 9.8), r: 0.9 },
    { pos: V(14.2, 0, 9.8), r: 0.9 }
  ];

  const trainPos = new THREE.Vector3();
  const trainAhead = new THREE.Vector3();

  return {
    group,
    obstacles,
    update(t) {
      if (animated.clockTower) {
        animated.clockTower.star.rotation.y = t * 0.9;
        animated.clockTower.bell.rotation.z = Math.sin(t * 2.1) * 0.16;
        animated.clockTower.handMin.rotation.z = -t * 0.25;
      }
      animated.treeStars.forEach((star, i) => {
        star.rotation.y = t * 0.8 + i;
      });
      if (animated.ferris) {
        animated.ferris.wheel.rotation.z = t * 0.22;
        animated.ferris.gondolas.forEach((car) => {
          car.rotation.z = -animated.ferris.wheel.rotation.z;
        });
      }
      if (animated.carousel) {
        animated.carousel.rotor.rotation.y = t * 0.65;
        animated.carousel.steeds.forEach((st) => {
          st.mesh.position.y = 1.25 + Math.sin(t * 3.4 + st.phase) * 0.28;
        });
      }
      if (animated.windmill) {
        animated.windmill.blades.rotation.z = -t * 0.95;
      }
      if (animated.workshopGear) {
        animated.workshopGear.rotation.z = t * 0.65;
      }
      if (!isLowEndDevice || (Math.floor(t * 15) & 3) === 0) {
        canopyBulbs.forEach((_, idx) => {
          const pulse = 1.1 + 0.75 * Math.sin(t * 4.5 - idx * 0.7);
          bulbInst.setColorAt(idx, cColor.set(bulbPalette[idx % bulbPalette.length]).multiplyScalar(pulse));
        });
        if (bulbInst.instanceColor) bulbInst.instanceColor.needsUpdate = true;
      }
      animated.lanterns.forEach((p, i) => {
        p.rotation.z = Math.sin(t * 1.9 + i * 1.4) * 0.08;
      });
      animated.snowmen.forEach((s) => {
        const bob = Math.abs(Math.sin(t * 3.2 + s.phase)) * 0.06;
        s.mesh.position.y = s.baseY + bob;
        s.mesh.rotation.z = Math.sin(t * 2.2 + s.phase) * 0.065;
      });
      // Animate Santa Express Sky-Train
      const baseT = (t * 0.024) % 1;
      trainCars.forEach((car, idx) => {
        const u = (baseT - idx * 0.019 + 1) % 1;
        const u2 = (u + 0.005) % 1;
        trackCurve.getPointAt(u, trainPos);
        trackCurve.getPointAt(u2, trainAhead);
        car.position.copy(trainPos);
        car.lookAt(trainAhead);
      });
      // Animate floating sky lanterns
      lanternSpecs.forEach((l, i) => {
        const y = 7 + ((l.baseY + t * l.speed) % 24);
        dummy.position.set(l.x + Math.sin(t * 0.5 + l.phase) * 1.1, y, l.z);
        dummy.rotation.set(Math.sin(t * 0.8 + l.phase) * 0.06, t * 0.3 + l.phase, Math.cos(t * 0.7 + l.phase) * 0.06);
        dummy.scale.setScalar(0.85 + 0.15 * Math.sin(t * 2 + l.phase));
        dummy.updateMatrix();
        skyLanterns.setMatrixAt(i, dummy.matrix);
      });
      skyLanterns.instanceMatrix.needsUpdate = true;
    }
  };
}
