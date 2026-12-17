// Fine-detail layer: flowing marble inlay, rotating astrolabe, glowing bollards, twinkling fairy garlands, floor glints.
import * as THREE from "three";
import { canvasTexture, glowTexture, halo, isLowEndDevice, isMobileDevice } from "./scenery.js";

let s = 311;
const r = (a = 0, b = 1) => a + ((s = (s * 16807) % 2147483647) / 2147483647) * (b - a);
const CZ = 2; // plaza centre z (matches ground())

function inlayTexture() {
  return canvasTexture(2048, 2048, (c, w, h) => {
    const cx = w / 2, cy = h / 2, k = w / 61;
    c.clearRect(0, 0, w, h);
    c.lineCap = "round";
    const bands = [
      { R: 8.6, A: 1.5, n: 3, ph: 0.4, a0: 0.15, a1: 2.9, wd: 1.5 },
      { R: 8.6, A: 1.5, n: 3, ph: 0.4, a0: 3.5, a1: 6.0, wd: 1.5 },
      { R: 15.2, A: 2.2, n: 4, ph: 1.7, a0: 0.5, a1: 3.4, wd: 1.9 },
      { R: 15.2, A: 2.2, n: 4, ph: 1.7, a0: 3.9, a1: 6.1, wd: 1.9 },
      { R: 21.6, A: 2.6, n: 5, ph: 2.6, a0: 0.0, a1: 2.4, wd: 2.2 },
      { R: 21.6, A: 2.6, n: 5, ph: 2.6, a0: 2.9, a1: 5.4, wd: 2.2 }
    ];
    const path = (b, off) => {
      c.beginPath();
      for (let i = 0; i <= 160; i++) {
        const t = b.a0 + (i / 160) * (b.a1 - b.a0);
        const rad = (b.R + Math.sin(t * b.n + b.ph) * b.A + off) * k;
        const x = cx + Math.cos(t) * rad, y = cy + Math.sin(t) * rad;
        i ? c.lineTo(x, y) : c.moveTo(x, y);
      }
    };
    for (const b of bands) {
      // dark polished-stone band with soft shadowed halo
      c.shadowColor = "rgba(0,0,0,.55)"; c.shadowBlur = isMobileDevice ? 0 : 14;
      c.strokeStyle = "rgba(18,22,48,.78)"; c.lineWidth = b.wd * 2 * k; path(b, 0); c.stroke();
      c.shadowBlur = 0;
      // marble veining inside the band
      c.strokeStyle = "rgba(190,205,240,.18)"; c.lineWidth = 1.4;
      for (let v = -0.6; v <= 0.6; v += 0.3) { path(b, v * b.wd); c.stroke(); }
      // golden inlay edges + fine inner pin line
      c.shadowColor = "#ffd27a"; c.shadowBlur = isMobileDevice ? 0 : 10;
      c.strokeStyle = "rgba(255,221,140,.95)"; c.lineWidth = 5;
      path(b, b.wd); c.stroke(); path(b, -b.wd); c.stroke();
      c.shadowBlur = 0; c.strokeStyle = "rgba(255,240,200,.5)"; c.lineWidth = 1.6;
      path(b, b.wd * 0.82); c.stroke(); path(b, -b.wd * 0.82); c.stroke();
      // tiny gold studs along the centreline
      c.fillStyle = "rgba(255,226,150,.9)";
      for (let i = 0; i <= 38; i++) {
        const t = b.a0 + (i / 38) * (b.a1 - b.a0), rad = (b.R + Math.sin(t * b.n + b.ph) * b.A) * k;
        c.beginPath(); c.arc(cx + Math.cos(t) * rad, cy + Math.sin(t) * rad, 3.2, 0, 6.283); c.fill();
      }
    }
  });
}

function astrolabeTexture() {
  return canvasTexture(1024, 1024, (c, w, h) => {
    const cx = w / 2, cy = h / 2;
    c.clearRect(0, 0, w, h);
    c.shadowColor = "#ffd47a"; c.shadowBlur = isMobileDevice ? 0 : 8;
    c.strokeStyle = "rgba(255,226,150,.95)";
    for (const [rad, lw] of [[470, 4], [430, 2], [330, 3], [210, 2]]) { c.lineWidth = lw; c.beginPath(); c.arc(cx, cy, rad, 0, 6.283); c.stroke(); }
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * 6.283, big = i % 10 === 0, mid = i % 5 === 0, r0 = big ? 392 : mid ? 410 : 420;
      c.lineWidth = big ? 4 : 2;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * 430, cy + Math.sin(a) * 430); c.stroke();
    }
    c.fillStyle = "rgba(255,240,190,.95)";
    const star = (x, y, o, n) => { c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283 - 1.5708, q = i % 2 ? n : o; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; star(cx + Math.cos(a) * 270, cy + Math.sin(a) * 270, i % 3 ? 14 : 24, 4); }
    c.lineWidth = 1.6; c.strokeStyle = "rgba(255,226,150,.6)";
    for (let i = 0; i < 6; i++) { const a = (i / 6) * 3.1416; c.beginPath(); c.moveTo(cx + Math.cos(a) * 330, cy + Math.sin(a) * 330); c.lineTo(cx - Math.cos(a) * 330, cy - Math.sin(a) * 330); c.stroke(); }
    c.beginPath(); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; c.lineTo(cx + Math.cos(a) * 210, cy + Math.sin(a) * 210); } c.closePath(); c.stroke();
    star(cx, cy, 60, 12);
  }, true);
}

function twinkle(count, place, color, size, uniforms) {
  const pos = new Float32Array(count * 3), seed = new Float32Array(count), col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const p = place(i);
    pos.set([p.x, p.y, p.z], i * 3);
    seed[i] = r();
    const c = new THREE.Color(typeof color === "function" ? color(i) : color);
    col.set([c.r, c.g, c.b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
  g.setAttribute("col", new THREE.BufferAttribute(col, 3));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { ...uniforms, map: { value: glowTexture }, size: { value: size }, px: { value: 520 } },
    vertexShader: `attribute float seed; attribute vec3 col; uniform float time,size,px; varying float a; varying vec3 c;
      void main(){ c=col; a=.35+.65*pow(.5+.5*sin(time*(1.2+seed*2.6)+seed*50.),2.);
      vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*(.6+.7*a)*px/-m.z; gl_Position=projectionMatrix*m; }`,
    fragmentShader: "uniform sampler2D map; varying float a; varying vec3 c; void main(){ gl_FragColor=vec4(c*a*1.6,1.)*texture2D(map,gl_PointCoord).a; }"
  });
  const pts = new THREE.Points(g, m);
  pts.frustumCulled = false;
  return pts;
}

export function createDetails(scene) {
  const group = new THREE.Group();
  scene.add(group);
  const time = { value: 0 };
  const uni = { time };
  const gold = new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffd574").multiplyScalar(2.2) });
  const marble = new THREE.MeshStandardMaterial({ color: "#e6ecf8", roughness: 0.28, metalness: 0.15 });

  // 1) Flowing dark-marble & gold inlay pathways (lightweight Basic shader on low-end Windows GPUs to avoid double fullscreen PBR pass)
  const tex = inlayTexture();
  const inlayMat = isLowEndDevice
    ? new THREE.MeshBasicMaterial({
        map: tex, transparent: true, opacity: 0.9, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
      })
    : new THREE.MeshStandardMaterial({
        map: tex, emissiveMap: tex, emissive: "#ffffff", emissiveIntensity: 0.22, transparent: true, depthWrite: false,
        roughness: 0.16, metalness: 0.25, envMapIntensity: 1.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
      });
  const inlay = new THREE.Mesh(new THREE.CircleGeometry(30.5, isLowEndDevice ? 40 : 72), inlayMat);
  inlay.rotation.x = -Math.PI / 2; inlay.position.set(0, 0.022, CZ); inlay.receiveShadow = !isLowEndDevice;
  group.add(inlay);

  // 2) Slowly turning astrolabe medallion at the plaza heart
  const astro = new THREE.Mesh(new THREE.PlaneGeometry(15, 15), new THREE.MeshBasicMaterial({
    map: astrolabeTexture(), transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -3
  }));
  astro.rotation.x = -Math.PI / 2; astro.position.set(0, 0.04, CZ + 1.5);
  group.add(astro);

  // 3) Glowing bollards around the rim (instanced) + twinkling garlands strung between them
  const N = 30, RAD = 29.2;
  const post = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.16, 1.5, isLowEndDevice ? 7 : 10), marble, N);
  const band = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.17, 0.17, 0.07, isLowEndDevice ? 8 : 12), new THREE.MeshStandardMaterial({ color: "#ffd478", metalness: isLowEndDevice ? 0.36 : 0.9, roughness: 0.2 }), N);
  const orb = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, isLowEndDevice ? 8 : 14, isLowEndDevice ? 6 : 10), gold, N);
  const pineCollar = new THREE.InstancedMesh(new THREE.TorusGeometry(0.18, 0.055, isLowEndDevice ? 6 : 8, isLowEndDevice ? 10 : 16), new THREE.MeshStandardMaterial({ color: "#1d633d", roughness: 0.72 }), N);
  const berry = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 6, 5), new THREE.MeshStandardMaterial({ color: "#d62828", roughness: 0.4 }), N);
  const m4 = new THREE.Matrix4(), mRot = new THREE.Matrix4().makeRotationX(Math.PI / 2), spots = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2, x = Math.cos(a) * RAD, z = CZ + Math.sin(a) * RAD;
    spots.push(new THREE.Vector3(x, 1.5, z));
    post.setMatrixAt(i, m4.makeTranslation(x, 0.75, z));
    band.setMatrixAt(i, m4.makeTranslation(x, 1.28, z));
    orb.setMatrixAt(i, m4.makeTranslation(x, 1.68, z));
    pineCollar.setMatrixAt(i, m4.makeTranslation(x, 1.44, z).multiply(mRot));
    berry.setMatrixAt(i, m4.makeTranslation(x - Math.cos(a) * 0.22, 1.44, z - Math.sin(a) * 0.22));
  }
  group.add(post, band, orb, pineCollar, berry);
  post.castShadow = !isLowEndDevice;

  const lineMat = new THREE.LineBasicMaterial({ color: "#ffe2a0", transparent: true, opacity: 0.55 });
  const bulbPos = [];
  const segPts = [];
  for (let i = 0; i < N; i++) {
    const A = spots[i], B = spots[(i + 1) % N];
    let prev = null;
    for (let j = 0; j <= 14; j++) {
      const t = j / 14, p = A.clone().lerp(B, t);
      p.y = 1.6 - Math.sin(t * Math.PI) * 0.55;
      if (prev) { segPts.push(prev, p); }
      prev = p;
      if (j % 2 === 1) bulbPos.push(p);
    }
  }
  group.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(segPts), lineMat));
  const palette = ["#ffd88a", "#fff4d8", "#ffa8c4", "#9fe8ff"];
  group.add(twinkle(bulbPos.length, (i) => bulbPos[i], (i) => palette[i % 4], 0.5, uni));
  if (!isLowEndDevice) {
    for (let i = 0; i < N; i += 3) halo(group, "#ffcf7a", 2.4, spots[i].x, 1.68, spots[i].z, 0.35);
  }

  // 4) Micro glints scattered across the polished floor
  group.add(twinkle(isLowEndDevice ? 36 : isMobileDevice ? 220 : 650, () => {
    const a = r(0, 6.283), d = Math.sqrt(r()) * 28;
    return new THREE.Vector3(Math.cos(a) * d, 0.07, CZ + Math.sin(a) * d);
  }, (i) => (i % 3 ? "#ffe9b0" : "#bfe6ff"), 0.22, uni));

  // 5) Drifting golden fireflies rising around the crystal citadel
  const fly = twinkle(isLowEndDevice ? 14 : isMobileDevice ? 48 : 120, () => new THREE.Vector3(r(-9, 9), r(1, 15), -10.8 + r(-5, 5)), "#ffe08a", 0.34, uni);
  group.add(fly);

  return {
    group,
    update(t) {
      time.value = t;
      astro.rotation.z = t * 0.05;
      fly.position.y = Math.sin(t * 0.6) * 0.35;
    }
  };
}
