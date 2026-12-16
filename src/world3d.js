// Real-time Futuristic Celestial Sky-Citadel 3D village. Same public API as WorldEngine so app.js keeps working.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Reflector } from "three/addons/objects/Reflector.js";
import { createSantaMeshes, MAX } from "./santas.js";
import * as S from "./scenery.js";
import { createDetails } from "./details.js";
import { createChristmasCity } from "./city.js";
import { createLandObjects } from "./landProps.js";

const THEMES = {
  classic:     { top: "#020614", mid: "#112259", low: "#453d8c", horizon: "#e89862", fog: "#1f2a54", hemi: "#d8e6ff", groundHemi: "#191e42", sun: "#ffe8c6", a: "#38d9ff", b: "#ffd166", bloom: 0.3, aurora: 0.38 },
  candlelight: { top: "#0a0314", mid: "#2e103b", low: "#8c323b", horizon: "#f29d44", fog: "#3b1c2e", hemi: "#ffe0be", groundHemi: "#241022", sun: "#ffd89e", a: "#ffaa33", b: "#ff5c8a", bloom: 0.32, aurora: 0.3 },
  frost:       { top: "#020817", mid: "#07254d", low: "#0e4f7d", horizon: "#2ba4d8", fog: "#103052", hemi: "#cceeff", groundHemi: "#132240", sun: "#fff4e0", a: "#00f5b8", b: "#38d9ff", bloom: 0.3, aurora: 1.0 },
  crimson:     { top: "#10020d", mid: "#3b0a24", low: "#8c2444", horizon: "#eb6f75", fog: "#3b1224", hemi: "#ffd2de", groundHemi: "#260c1a", sun: "#ffe0d4", a: "#ff4d79", b: "#ffd166", bloom: 0.32, aurora: 0.35 }
};
const rand = (a, b) => a + Math.random() * (b - a);
const V = (x, y, z) => new THREE.Vector3(x, y, z);

class Particles {
  constructor(scene, max, blending) {
    this.max = max; this.next = 0;
    this.items = Array.from({ length: max }, () => ({ life: 0 }));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(max * 3), 3));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(max * 4), 4));
    g.setAttribute("size", new THREE.BufferAttribute(new Float32Array(max), 1));
    this.material = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending, uniforms: { map: { value: S.glowTexture }, scale: { value: 600 } },
      vertexShader: "attribute float size; attribute vec4 color; uniform float scale; varying vec4 c; void main(){ c=color; vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*scale/-m.z; gl_Position=projectionMatrix*m; }",
      fragmentShader: "uniform sampler2D map; varying vec4 c; void main(){ gl_FragColor=c*texture2D(map,gl_PointCoord); }"
    });
    this.points = new THREE.Points(g, this.material);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }
  emit(p, v, color, size, life, gravity = 0, grow = 0) {
    Object.assign(this.items[(this.next = (this.next + 1) % this.max)], { x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, c: new THREE.Color(color), size, life, max: life, gravity, grow });
  }
  burst(at, color, count, speed, size, life, gravity = 2) {
    for (let i = 0; i < count; i++) {
      const d = V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().multiplyScalar(rand(0.3, 1) * speed);
      this.emit(at, d, color, size * rand(0.5, 1.3), life * rand(0.6, 1.2), gravity);
    }
  }
  update(dt) {
    const { position, color, size } = this.points.geometry.attributes;
    let dirty = false;
    for (let i = 0; i < this.max; i++) {
      const p = this.items[i];
      if (p.life <= 0) {
        if (size.getX(i) !== 0) { size.setX(i, 0); dirty = true; }
        continue;
      }
      dirty = true;
      p.life -= dt; p.vy -= p.gravity * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      position.setXYZ(i, p.x, p.y, p.z);
      const a = p.life / p.max;
      color.setXYZW(i, p.c.r, p.c.g, p.c.b, a > 0.625 ? 1 : a < 0 ? 0 : a * 1.6);
      size.setX(i, p.size + p.grow * (p.max - p.life));
    }
    if (dirty) position.needsUpdate = color.needsUpdate = size.needsUpdate = true;
  }
}

class WorldEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.onSelectSanta = options.onSelectSanta || (() => {});
    this.onHoverSanta = options.onHoverSanta || (() => {});
    this.onPropInteract = options.onPropInteract || (() => {});
    this.onProximityChange = options.onProximityChange || (() => {});
    this.santas = [];
    this.keys = {};
    this.touchMove = { x: 0, z: 0 };
    this.nearestTarget = null;
    this._lastProxKey = "";
    this.revealedIds = new Set();
    this.participantMap = new Map();
    this.hideRevealed = true;
    this.showNameTags = true;
    this.highlightedSantaId = null;
    this.themeId = "frost";
    this.hovered = null;
    this.timers = { tree: 0, church: 0, snowman: 0, sleigh: 0 };
    this.time = 0;
    this.tags = [];
    this.layer = document.createElement("div");
    this.layer.className = "tag-layer";
    canvas.parentElement.insertBefore(this.layer, canvas.nextSibling);
    this.bounds = { hw: 13, z0: -2.5, z1: 11 };

    this.mobile = S.isMobileDevice;
    this.lowEnd = S.isLowEndDevice;
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas,
        stencil: false,
        antialias: !this.lowEnd,
        precision: this.lowEnd ? "mediump" : "highp",
        powerPreference: "high-performance"
      });
    } catch {
      this.renderer = null;
      this.layer.innerHTML = '<p class="no-webgl">3D graphics are not available in this browser. You can still use “Random Pick” and the roster.</p>';
      return;
    }
    this.quality = this.lowEnd ? 0 : (this.mobile ? 1 : 2);
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = !(this.lowEnd && this.mobile);
    this.renderer.shadowMap.type = this.mobile || this.lowEnd ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate = !(this.mobile || this.lowEnd);
    this._shadowFrame = 2;
    this._tmpA = new THREE.Vector3();
    this._tmpB = new THREE.Vector3();
    this._tmpFwd = new THREE.Vector3();
    this._tmpRight = new THREE.Vector3();
    this._tmpV2 = new THREE.Vector2();
    this._upAxis = new THREE.Vector3(0, 1, 0);
    this._lastPropCheck = 0;
    this._hoveredProp = null;
    this._pointerDirty = false;

    this._buildScene();
    this._buildCamera();
    this._bindEvents();
    this.setTheme("frost");
    this._applyQuality(false);
  }

  _buildScene() {
    const scene = (this.scene = new THREE.Scene());
    scene.fog = null;
    this.uni = { time: { value: 0 }, top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, low: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, strength: { value: 0.25 }, scale: { value: 1 } };
    const u = this.uni;

    this.sky = new THREE.Mesh(new THREE.SphereGeometry(190, this.lowEnd ? 18 : 36, this.lowEnd ? 12 : 24), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
      vertexShader: "varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: `uniform vec3 top,mid,low,horizon; uniform float time; varying vec3 p;
        void main(){
          vec3 d = normalize(p);
          float h = d.y;
          vec3 c = mix(horizon, low, smoothstep(-0.02, 0.12, h));
          c = mix(c, mid, smoothstep(0.10, 0.30, h));
          c = mix(c, top, smoothstep(0.26, 0.62, h));
          c = mix(c, mix(horizon * 0.48, top * 0.9, smoothstep(0.02, -0.32, h)), smoothstep(0.02, -0.14, h));
          // Right-horizon crisp twilight glow behind Sky Garden
          float sunGlow = pow(max(0.0, dot(normalize(vec3(d.x, max(0.0, d.y), d.z)), normalize(vec3(0.55, 0.06, -0.82)))), 4.5);
          c = mix(c, horizon * 1.12, sunGlow * 0.42);
          gl_FragColor = vec4(c, 1.);
        }`
    }));
    scene.add(this.sky);

    const ribbonCount = this.lowEnd ? 2 : 4;
    const ribbonSegs = this.lowEnd ? 48 : 120;
    for (let i = 0; i < ribbonCount; i++) {
      const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(250, 38, ribbonSegs, 1), new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        uniforms: { time: u.time, a: u.a, b: u.b, strength: u.strength, seed: { value: i * 2.1 } },
        vertexShader: "uniform float time,seed; varying vec2 v; void main(){ v=uv; vec3 p=position; p.y+=sin(p.x*.04+time*.28+seed)*8.; p.z+=cos(p.x*.065+time*.22+seed)*11.; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",
        fragmentShader: "uniform float time,seed,strength; uniform vec3 a,b; varying vec2 v; void main(){ float ray=.5+.5*sin(v.x*105.+sin(v.x*25.+time*.45+seed)*4.5); float f=smoothstep(0.,.18,v.y)*pow(max(0.,1.-v.y),1.45)*smoothstep(0.,.16,v.x)*smoothstep(1.,.84,v.x); gl_FragColor=vec4(mix(a,b,v.y+.35*sin(v.x*5.+seed)),f*ray*strength*.62); }"
      }));
      ribbon.position.set((i - 1.5) * 20, 22 + i * 5.2, -124 - i * 6);
      scene.add(ribbon);
    }

    const points = (count, place, material) => {
      const pos = new Float32Array(count * 3), seed = new Float32Array(count);
      for (let i = 0; i < count; i++) { place().toArray(pos, i * 3); seed[i] = Math.random(); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
      const p = new THREE.Points(g, material);
      p.frustumCulled = false; scene.add(p);
      return p;
    };
    points(this.lowEnd ? 450 : this.mobile ? 900 : 1600, () => { const a = rand(0, 6.283), y = Math.pow(Math.random(), 1.15) * 0.9 + 0.08, r = Math.sqrt(1 - y * y); return V(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(170); },
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, uniforms: u,
        vertexShader: "attribute float seed; uniform float time,scale; varying float a; void main(){ a=.42+.58*sin(time*(1.+seed*3.)+seed*40.); gl_PointSize=(1.1+seed*seed*2.8)*scale; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
        fragmentShader: "varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(.95,.97,1.,a*smoothstep(.5,.1,d)); }"
      }));

    // Crisp subtle snowfall sparkles (kept light & clear of camera lens)
    const snowCfg = this.lowEnd ? [[90, 0.055, 0.6]] : (this.mobile ? [[140, 0.045, 0.55], [75, 0.075, 0.85]] : [[260, 0.045, 0.55], [140, 0.075, 0.85]]);
    this.snow = snowCfg.map(([count, size, speed]) =>
      points(count, () => V(rand(-28, 28), rand(0, 20), rand(-20, 14)), new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { time: u.time, scale: u.scale, size: { value: size }, speed: { value: speed } },
        vertexShader: "attribute float seed; uniform float time,scale,size,speed; varying float a; varying vec3 col; void main(){ vec3 p=position; p.y=mod(p.y-time*speed*(.6+seed*.5),20.); p.x+=sin(time*.7+seed*30.)*.55; p.z+=cos(time*.5+seed*17.)*.4; vec4 m=modelViewMatrix*vec4(p,1.); a=.45+.45*seed; col=mix(vec3(0.85,0.96,1.0), vec3(1.0,0.9,0.65), step(0.65, seed)); gl_PointSize=min(12.,size*scale*650./max(1.,-m.z)); gl_Position=projectionMatrix*m; }",
        fragmentShader: "varying float a; varying vec3 col; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,a*smoothstep(.5,.12,d)); }"
      })));

    this.sleigh = S.sleigh();
    this.sleigh.group.scale.setScalar(0.95);
    scene.add(this.sleigh.group);

    this.hemi = new THREE.HemisphereLight("#cceeff", "#132240", this.lowEnd ? 1.12 : 0.78);
    this.sun = new THREE.DirectionalLight("#fff2dc", 1.62);
    this.sun.position.set(16, 22, 18);
    this.sun.castShadow = true;
    Object.assign(this.sun.shadow.camera, { left: -26, right: 26, top: 24, bottom: -20, near: 1, far: 80 });
    this.sun.shadow.bias = -0.00035;
    this.sun.shadow.normalBias = 0.025;
    this.sun.shadow.radius = 4;
    const rim = new THREE.DirectionalLight("#48cfff", 0.85);
    rim.position.set(-10, 14, -24);
    const fill = new THREE.DirectionalLight("#fff0de", 0.44);
    fill.position.set(-4, 9, 26);
    scene.add(this.hemi, this.sun, rim, fill);

    const floor = (this.floor = S.ground());
    if (!this.mobile) {
      this.reflector = new Reflector(new THREE.CircleGeometry(30.4, 72), {
        clipBias: 0.003,
        textureWidth: 512,
        textureHeight: 512,
        color: 0x3f5280,
        multisample: 0
      });
      this.reflector.rotation.x = -Math.PI / 2;
      this.reflector.position.set(0, -0.02, 2);
      scene.add(this.reflector);
    }
    scene.add(this.floor.group, S.mountains());
    this.moon = S.fullMoon();
    this.lakes = S.frozenLakes();
    scene.add(this.moon, this.lakes);
    this.details = createDetails(scene);
    this.city = createChristmasCity(scene);
    this.land = createLandObjects(scene);
    this.citadel = S.citadel();
    this.pavilion = S.pavilion();
    this.skyGarden = S.skyGarden();
    this.islands = S.floatingIslands();
    this.nameBoard = S.nameBoard(window.BCOPZ_CONFIG?.batchName || "BCOPZ");
    this.lamps = [0, 1, 2, 3].map(() => S.streetLamp());
    scene.add(this.citadel.group, this.pavilion.group, this.skyGarden.group, this.islands.group, this.nameBoard.group, ...this.lamps);
    S.mergeStatic(this.pavilion.group);
    S.mergeStatic(this.citadel.group, [this.citadel.crystalGroup, this.citadel.fountainJet, this.citadel.ripple1, this.citadel.ripple2]);
    S.mergeStatic(this.lakes);
    S.mergeStatic(this.nameBoard.group, this.nameBoard.bulbs || []);
    this.lamps.forEach((l) => S.mergeStatic(l));
    this.lampLights = this.mobile ? [] : [0, 1].map(() => { const l = new THREE.PointLight("#ffc468", 22, 16, 1.6); scene.add(l); return l; });
    if (!this.mobile) {
      for (const cx of [-13.5, 13.5]) {
        const cornerGlow = new THREE.PointLight("#ffca76", 20, 18, 1.5);
        cornerGlow.position.set(cx, 3.8, 12.5);
        scene.add(cornerGlow);
      }
    }

    this.actors = createSantaMeshes(scene);
    const flatPlane = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const decal = (color, opacity, max, map = S.glowTexture) => {
      const m = new THREE.InstancedMesh(flatPlane, new THREE.MeshBasicMaterial({ map, color, opacity, transparent: true, depthWrite: false }), max);
      m.frustumCulled = false; m.count = 0; scene.add(m); return m;
    };
    this.contact = decal("#121630", 0.48, MAX);
    this.prints = decal("#4c5c88", 0.14, 260);
    this.printList = [];

    // Holographic multi-ring futuristic golden target pedestal
    const ringMap = S.canvasTexture(512, 512, (c) => {
      const g = c.createRadialGradient(256, 256, 20, 256, 256, 240);
      g.addColorStop(0, "rgba(255,240,180,0.65)");
      g.addColorStop(0.55, "rgba(255,205,95,0.22)");
      g.addColorStop(1, "rgba(255,200,80,0)");
      c.fillStyle = g;
      c.fillRect(0, 0, 512, 512);
      c.strokeStyle = "#ffffff";
      c.shadowColor = "#ffe28a";
      c.shadowBlur = this.mobile ? 0 : 18;
      c.lineWidth = 10;
      c.beginPath(); c.arc(256, 256, 150, 0, Math.PI * 2); c.stroke();
      c.lineWidth = 5;
      c.beginPath(); c.arc(256, 256, 195, 0, Math.PI * 2); c.stroke();
      c.lineWidth = 4;
      c.setLineDash([22, 16]);
      c.beginPath(); c.arc(256, 256, 224, 0, Math.PI * 2); c.stroke();
    });
    this.rings = decal("#ffffff", 1, MAX, ringMap);
    this.rings.material.blending = THREE.AdditiveBlending;
    this.rings.setColorAt(0, new THREE.Color());

    // Dedicated glowing 3D proximity indicator ring when exploring near objects/gift boxes
    this.proxRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.92, 0.05, 10, 36).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: "#7ef0ff", transparent: true, opacity: 0.88 })
    );
    this.proxRing.visible = false;
    scene.add(this.proxRing);

    this.fx = new Particles(scene, this.lowEnd ? 360 : this.mobile ? 800 : 1800, THREE.AdditiveBlending);
    this.rockets = [];

    this.ray = new THREE.Raycaster();
    this.proxies = [];
    const proxy = (id, label, geo) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false }));
      m.userData = { id, label }; scene.add(m); this.proxies.push(m); return m;
    };
    this.hit = {
      citadel: proxy("citadel", "🎄 Tap the Grand Christmas Tree!", new THREE.CylinderGeometry(4.5, 5.5, 14, 12)),
      workshop: proxy("workshop", "🎅 Visit Santa's Workshop!", new THREE.BoxGeometry(6.5, 6.0, 5.5)),
      lakeL: proxy("lake", "❄️ Frozen Crystal Lake!", new THREE.CylinderGeometry(12, 12, 1.8, 16)),
      lakeR: proxy("lake", "❄️ Frozen Crystal Lake!", new THREE.CylinderGeometry(12, 12, 1.8, 16)),
      pavilion: proxy("pavilion", "🏛 Explore Santa Town Pavilion!", new THREE.BoxGeometry(9, 5, 9)),
      garden: proxy("garden", "🌸 Visit Sky Garden Island!", new THREE.SphereGeometry(6, 10, 8)),
      islands: proxy("islands", "✨ Wish Upon Magic Islands!", new THREE.BoxGeometry(20, 8, 10)),
      board: proxy("board", "🎄 BCOPZ Merry Christmas!", new THREE.BoxGeometry(6.5, 2.0, 1.1))
    };
    this.proxies.push(...this.land.proxies);
  }

  _layout(aspect) {
    const tall = aspect < 0.95;
    const hw = tall ? 6.6 : Math.min(15.5, 8.2 + (aspect - 0.95) * 8);
    const z1 = tall ? 12.6 : 9.4;
    this.bounds = { hw, z0: -4.2, z1 };

    this.citadel.group.position.set(0, 0, -10.8);
    this.citadel.group.scale.setScalar(tall ? 0.85 : 1);
    this.pavilion.group.position.set(tall ? -7.2 : -hw - 2.6, 0, tall ? -4 : -1.5);
    this.pavilion.group.rotation.y = 0.35;
    this.pavilion.group.scale.setScalar(tall ? 0.72 : 1);
    this.skyGarden.group.position.set(tall ? 6.8 : hw + 3.4, tall ? 4.2 : 4.8, tall ? -7.5 : -4.2);
    this.skyGarden.group.scale.setScalar(tall ? 0.72 : 1);
    this.nameBoard.group.position.set(0, 0, tall ? 14.0 : 10.7);
    this.nameBoard.group.scale.setScalar(tall ? 0.72 : 1);

    const spots = [[-hw * 0.62, -3.5], [hw * 0.62, -3.5], [-hw - 0.5, 6.2], [hw + 0.5, 6.2]];
    this.lamps.forEach((l, i) => l.position.set(spots[i][0], 0, spots[i][1]));
    this.lampLights.forEach((l, i) => l.position.set(spots[i + 2][0], 3.0, spots[i + 2][1]));

    this.hit.citadel.position.set(0, 6.5, -10.8);
    this.hit.workshop.position.set(20.2, 2.6, -21.0);
    this.hit.lakeL.position.set(-34.5, 0.5, -1.5);
    this.hit.lakeR.position.set(34.5, 0.5, 1.5);
    this.hit.pavilion.position.copy(this.pavilion.group.position).add(V(2, 2.2, 2));
    this.hit.garden.position.copy(this.skyGarden.group.position).add(V(0, 2.5, 0));
    this.hit.islands.position.set(-14, 14, -40);
    this.hit.board.position.set(0, 0.95, tall ? 14.0 : 10.7);
    this.hit.board.scale.setScalar(tall ? 0.72 : 1);

    this.home = tall
      ? { pos: V(0, 14, 38), target: V(0, 5, 0), fov: 2 * THREE.MathUtils.radToDeg(Math.atan(8.6 / (39 * aspect))) }
      : { pos: V(0, 9.2, 28.4), target: V(0, 4.3, -1.5), fov: Math.max(40, 2 * THREE.MathUtils.radToDeg(Math.atan(15 / (25 * aspect)))) };
    this.camera.fov = Math.min(68, this.home.fov);
    this.camera.updateProjectionMatrix();
    this.tall = tall;
  }

  _buildCamera() {
    this.camera = new THREE.PerspectiveCamera(42, 1.6, 0.5, 420);
    const c = (this.controls = new OrbitControls(this.camera, this.canvas));
    c.enableDamping = true; c.dampingFactor = 0.065; c.rotateSpeed = 0.52; c.zoomToCursor = false;
    c.minDistance = 4.5; c.maxDistance = 58;
    c.minPolarAngle = 0.35; c.maxPolarAngle = 1.48;
    c.screenSpacePanning = true;
    c.addEventListener("start", () => (this.flight = null));

    if (!this.lowEnd) {
      const env = new THREE.Scene();
      env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 16, 10), new THREE.MeshBasicMaterial({ color: "#2c3c72", side: THREE.BackSide })));
      for (const [color, k, x, y, z, r] of [["#ffd68a", 7, 8, 6, 8, 2.8], ["#7fe0ff", 5.5, -10, 10, 2, 3.2], ["#ffe4b8", 5, -4, 2, -12, 2.2], ["#ff9eb8", 3.5, 14, 4, -8, 2.0]]) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(r), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) }));
        m.position.set(x, y, z); env.add(m);
      }
      const pm = new THREE.PMREMGenerator(this.renderer);
      this.scene.environment = pm.fromScene(env, 0.04).texture;
      this.scene.environmentIntensity = 0.68;
      pm.dispose();
    }
  }

  _syncPixelRatio() {
    const dpr = window.devicePixelRatio || 1;
    const w = this.canvas.clientWidth || window.innerWidth || 1280;
    const h = this.canvas.clientHeight || window.innerHeight || 720;
    const largeScreen = w * h > 2000000;
    const cap = this.mobile
      ? (this.quality === 1 ? 1.3 : 1.0)
      : (this.quality === 2 ? (largeScreen ? 1.5 : 2) : (dpr >= 1.5 ? 1.5 : dpr));
    this.pixelRatio = Math.min(dpr, cap);
    this.renderer.setPixelRatio(this.pixelRatio);
  }

  _applyQuality(preserveCamera = true) {
    const q = this.quality;
    this._syncPixelRatio();
    this.renderer.shadowMap.enabled = q > 0;
    this.sun.castShadow = q > 0;
    const size = this.mobile ? 768 : (q === 2 ? 2048 : 1024);
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      this.sun.shadow.map?.dispose(); this.sun.shadow.map = null;
    }
    this.snow[0].visible = this.lowEnd || q > 0;
    if (this.reflector) this.reflector.visible = !this.mobile && q === 2;
    this._resize(preserveCamera);
  }

  _resize(preserveCamera = false) {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    if (!w || !h) return;
    const prevTall = this.tall;
    this._syncPixelRatio();
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this._layout(w / h);
    this.width = w; this.height = h;
    this.uni.scale.value = (this.pixelRatio * h) / 900;
    this.fx.material.uniforms.scale.value = (this.pixelRatio * h) / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
    if (!preserveCamera || prevTall !== this.tall) this.resetCamera(true);
  }

  flyToLandmark(id) {
    if (!this.camera) return;
    if (id === "plaza") return this.resetCamera();
    if (id === "tree" || id === "citadel") {
      this.flight = { target: V(0, 4.6, -11.4), pos: V(0, 8.2, 5.5) };
    } else if (id === "workshop") {
      this.flight = { target: V(20.2, 2.5, -21.0), pos: V(13.5, 5.8, -11.5) };
    } else if (id === "lake") {
      this.flight = { target: V(-31.5, 1.0, -1.5), pos: V(-17.5, 6.5, 8.5) };
    } else if (id === "town" || id === "village") {
      this.flight = { target: V(-17.5, 2.6, -15.5), pos: V(-8.5, 6.8, -2.5) };
    } else if (id === "island") {
      this.flight = { target: V(-4, 11.5, -24), pos: V(-2, 11.5, 16) };
    } else if (id === "garden") {
      const target = this.skyGarden.group.position.clone().add(V(-1.5, 2.2, 0));
      this.flight = { target, pos: target.clone().add(V(-8.5, 3.2, 14.5)) };
    }
  }

  setMoveInput(dx, dz) {
    this.touchMove.x = THREE.MathUtils.clamp(dx || 0, -1, 1);
    this.touchMove.z = THREE.MathUtils.clamp(dz || 0, -1, 1);
  }

  interactNearest() {
    const n = this.nearestTarget;
    if (!n) return false;
    if (n.kind === "santa") {
      n.santa.waveTimer = 2;
      n.santa.jumpTimer = 0.65;
      this.onSelectSanta(n.santa);
      return true;
    }
    if (n.kind === "prop") {
      this._interact(n.prop);
      return true;
    }
    return false;
  }

  updateParticipant(person) {
    if (person) this.participantMap.set(person.id, person);
  }

  setParticipants(participants, shuffleOrder) {
    this.participantMap = new Map(participants.map((p) => [p.id, p]));
    const order = shuffleOrder && shuffleOrder.length === participants.length ? shuffleOrder : participants.map((p) => p.id);
    const total = Math.min(MAX, order.length);
    const { hw, z0, z1 } = this.bounds;
    const cols = Math.max(1, Math.ceil(Math.sqrt((total * hw * 2) / (z1 - z0)))), rows = Math.max(1, Math.ceil(total / cols));
    const size = Math.max(0.76, Math.min(1.16, 1.16 - (total - 65) * 0.0028));
    this.santas = order.slice(0, total).map((participantId, i) => {
      const s = this.santas[i] || {
        santaIndex: i + 1,
        x: -hw + (((i % cols) + rand(0.25, 0.75)) / cols) * hw * 2,
        z: z0 + ((Math.floor(i / cols) + rand(0.25, 0.75)) / rows) * (z1 - z0),
        heading: rand(0, 6.283), yaw: rand(-1, 1), speed: rand(0.85, 1.35), walkPhase: rand(0, 6.283),
        pauseTimer: Math.random() < 0.16 ? rand(0.8, 2.2) : 0, waveTimer: 0, jumpTimer: 0, vanishTimer: 0,
        y: 0, climbing: false, vanishing: false, visible: 1, moving: false
      };
      s.participantId = participantId;
      s.size = size * (0.96 + (i % 5) * 0.022);
      return s;
    });
    if (this.hovered && !this.santas.includes(this.hovered)) this.hovered = null;
  }

  setTheme(id) {
    const t = THEMES[id];
    if (!t || !this.scene) return;
    this.themeId = id;
    for (const k of ["top", "mid", "low", "horizon", "a", "b"]) this.uni[k].value.set(t[k]);
    this.uni.strength.value = t.aurora;
    if (this.scene.fog) this.scene.fog.color.set(t.fog);
    this.hemi.color.set(t.hemi);
    this.hemi.groundColor.set(t.groundHemi);
    this.sun.color.set(t.sun);
    if (this.floor?.apronMat) {
      this.floor.apronMat.color.set(t.hemi).lerp(new THREE.Color(t.low), 0.38);
    }
    this.bloomBase = t.bloom;
  }

  setRevealedIds(ids) {
    this.revealedIds = new Set(ids);
    for (const s of this.santas) if (!this.revealedIds.has(s.participantId)) { s.vanishing = false; s.vanishTimer = 0; }
  }

  setOptions({ hideRevealed, showNameTags }) {
    if (typeof hideRevealed === "boolean") this.hideRevealed = hideRevealed;
    if (typeof showNameTags === "boolean") this.showNameTags = showNameTags;
  }

  _chest(s, y = 0.9) { return V(s.x, (s.y || 0) + y * s.size, s.z); }

  _surfaceAt(x, z) {
    let h = 0;
    // 1) Grand Citadel stepped terrace (up to y = 0.96, staying outside the fountain pool)
    const citSc = this.tall ? 0.85 : 1;
    const dCit = Math.hypot(x, z + 10.8) / citSc;
    const dFount = Math.hypot(x, z + 9.2) / citSc;
    if (dCit < 9.4 && dFount > 3.2) {
      const stepFrac = THREE.MathUtils.clamp((9.4 - dCit) / 2.2, 0, 1);
      h = Math.max(h, (0.16 + stepFrac * 0.8) * citSc);
    }
    // 2) Pavilion outer marble steps
    const pavPos = this.pavilion.group.position;
    const pavSc = this.tall ? 0.72 : 1;
    const dPav = Math.hypot(x - pavPos.x, z - pavPos.z) / pavSc;
    if (dPav < 6.8 && dPav > 4.6) {
      h = Math.max(h, (dPav < 6.0 ? 0.42 : 0.21) * pavSc);
    }
    // 3) 4 Floral marble planters
    for (const [px, pz, rad] of [[-12.8, 8.2, 2.5], [12.8, 8.2, 2.5], [-15.8, -1.5, 1.8], [15.8, -1.5, 1.8]]) {
      const d = Math.hypot(x - px, z - pz);
      if (d < rad + 0.15) h = Math.max(h, d < rad * 0.72 ? 0.72 : 0.6);
    }
    // 4) Corner tree pedestals & park benches
    for (const [tx, tz] of [[-11.6, 15.8], [11.6, 15.8], [-19.4, 5.2], [19.4, 5.2]]) {
      if (Math.hypot(x - tx, z - tz) < 1.15) h = Math.max(h, 0.28);
    }
    for (const [bx, bz] of [[-19.8, 1.2], [19.8, 1.2], [-17.2, 9.8], [17.2, 9.8], [-8.4, -15.6], [8.4, -15.6]]) {
      if (Math.hypot(x - bx, z - bz) < 0.95) h = Math.max(h, 0.52);
    }
    return h;
  }

  _isShown(s) { return s.vanishing || !(this.hideRevealed && this.revealedIds.has(s.participantId)); }

  startSantaVanish(santa) {
    if (!santa) return;
    santa.vanishing = true;
    santa.vanishTimer = 1.1;
    santa.waveTimer = 1.1;
    if (!this.fx) return;
    const at = this._chest(santa);
    this.fx.burst(at, "#ffd166", 90, 5, 0.34, 1.2);
    this.fx.burst(at, "#88e6ff", 40, 7, 0.24, 0.8, 0);
    this.fx.burst(at, "#ffffff", 35, 2.0, 0.6, 1.0, 0.5);
    this.fx.emit(at, V(0, 0, 0), "#ffd98a", 4.5, 0.5);
  }

  restoreSanta(santa) {
    santa.vanishing = false;
    santa.vanishTimer = 0;
    this.fx?.burst(this._chest(santa), "#ffd166", 40, 2.5, 0.28, 1);
  }

  spawnSparkles(x, z, count = 18, color = "#ffd166") {
    this.fx?.burst(V(x, 1, z), color, count, 3, 0.25, 1);
  }

  highlightSanta(santaIndex) {
    this.highlightedSantaId = santaIndex;
    const s = this.santas.find((i) => i.santaIndex === santaIndex);
    if (!s || !this.camera) return;
    s.pauseTimer = 4;
    this.fx.burst(this._chest(s, 1.4), "#ffd166", 35, 2.4, 0.26, 1);
    this._flyTo(this._chest(s), 14);
  }

  _flyTo(target, distance) {
    const dir = this.camera.position.clone().sub(this.controls.target).normalize();
    this.flight = { target: target.clone(), pos: target.clone().addScaledVector(dir, distance) };
  }

  resetCamera(instant) {
    if (!this.camera) return;
    this.flight = { target: this.home.target.clone(), pos: this.home.pos.clone() };
    if (instant === true) {
      this.camera.position.copy(this.home.pos);
      this.controls.target.copy(this.home.target);
      this.flight = null;
      this.controls.update();
    }
  }

  adjustZoom(delta) {
    if (!this.camera) return;
    const offset = this.camera.position.clone().sub(this.controls.target);
    const d = THREE.MathUtils.clamp(offset.length() * (1 - delta), 4.5, 58);
    this.flight = { target: this.controls.target.clone(), pos: this.controls.target.clone().add(offset.setLength(d)) };
  }

  spawnShootingStar(from) {
    this.shooting = { pos: from ? from.clone() : V(rand(-50, 30), rand(22, 34), -80), vel: V(rand(30, 45), rand(-12, -6), 0), life: 1.1 };
  }

  _screen(v) {
    const p = this._tmpA.copy(v).project(this.camera);
    return { x: ((p.x + 1) / 2) * this.width, y: ((1 - p.y) / 2) * this.height, visible: p.z < 1 };
  }

  _pickSanta(x, y) {
    let best = null, bestDepth = Infinity;
    for (const s of this.santas) {
      if (s.vanishing || !this._isShown(s)) continue;
      this._tmpB.set(s.x, s.y || 0, s.z);
      const foot = this._screen(this._tmpB);
      this._tmpB.set(s.x, (s.y || 0) + 1.7 * s.size, s.z);
      const top = this._screen(this._tmpB);
      const h = Math.max(16, foot.y - top.y), w = Math.max(20, h * 0.65);
      if (Math.abs(x - foot.x) > w || y < top.y - 4 || y > foot.y + 6) continue;
      const depth = this.camera.position.distanceToSquared(this._tmpB);
      if (depth < bestDepth) { best = s; bestDepth = depth; }
    }
    return best;
  }

  _rayFrom(x, y) {
    this._tmpV2.set((x / this.width) * 2 - 1, 1 - (y / this.height) * 2);
    this.ray.setFromCamera(this._tmpV2, this.camera);
    return this.ray;
  }
  _pickProp(x, y) { return this._rayFrom(x, y).intersectObjects(this.proxies, false)[0]?.object || null; }

  _interact(prop) {
    const id = prop.userData.id;
    if (id === "citadel") {
      this.timers.tree = 3.2;
      this.fx.burst(V(0, 12.2, -12.4), "#ffd478", 95, 7, 0.42, 1.6);
      this.fx.burst(V(0, 10.6, -12.4), "#8ae6ff", 75, 6, 0.36, 1.5);
    } else if (id === "workshop") {
      this.fx.burst(V(20.2, 3.6, -19.5), "#ffd478", 80, 5.2, 0.34, 1.4);
      this.fx.burst(V(20.2, 4.4, -19.5), "#ff5c7c", 50, 4.2, 0.28, 1.2);
    } else if (id === "lake") {
      const side = this.controls.target.x > 0 ? 34.5 : -34.5;
      this.fx.burst(V(side, 0.8, 0), "#9ceeff", 85, 5.5, 0.32, 1.4);
    } else if (id === "pavilion") {
      this.timers.church = 2.6;
      this.fx.burst(this.pavilion.group.position.clone().add(V(2.5, 3.6, 3.5)), "#ffd478", 55, 4, 0.32, 1.3, 0.5);
    } else if (id === "garden") {
      this.timers.snowman = 2.4;
      this.fx.burst(this.skyGarden.group.position.clone().add(V(0, 4.2, 0)), "#ff9ce6", 65, 3.6, 0.34, 1.4);
    } else if (id === "islands") {
      this.timers.sleigh = 3;
      this.spawnShootingStar();
      const colors = ["#ffd166", "#7fe0ff", "#ff9ce6", "#ffffff"];
      for (let i = 0; i < 6; i++) this.rockets.push({ delay: i * 0.2, at: V(rand(-10, 10), rand(7, 13), rand(-4, 6)), color: colors[i % 4] });
    } else if (id === "board") {
      const bp = this.nameBoard.group.position;
      this.fx.burst(V(bp.x, 1.35, bp.z), "#ffd478", 75, 4.2, 0.32, 1.3);
      this.fx.burst(V(bp.x, 1.1, bp.z), "#ff5c7c", 45, 3.6, 0.26, 1.1);
    } else if (prop.userData.land) {
      this.land.interact(id, this.fx);
    }
    this.onPropInteract(id);
  }

  _bindEvents() {
    let resizeTimer;
    const scheduleResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => this._resize(true), 120); };
    window.addEventListener("resize", scheduleResize);
    if (typeof ResizeObserver !== "undefined") {
      this._resizeObserver = new ResizeObserver(scheduleResize);
      this._resizeObserver.observe(this.canvas);
    }
    let lastDpr = window.devicePixelRatio || 1;
    const watchDpr = () => {
      const mql = matchMedia(`(resolution: ${lastDpr}dppx)`);
      const onChange = () => {
        mql.removeEventListener("change", onChange);
        lastDpr = window.devicePixelRatio || 1;
        this._resize(true);
        watchDpr();
      };
      mql.addEventListener("change", onChange);
    };
    watchDpr();
    const c = this.canvas;
    const local = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    let down = null, fingers = 0, lastTrail = 0;

    c.addEventListener("pointerdown", (e) => {
      fingers++;
      down = fingers === 1 && e.button === 0 ? { x: e.clientX, y: e.clientY, moved: false } : null;
    });
    c.addEventListener("pointermove", (e) => {
      if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7) down.moved = true;
      if (e.pointerType === "touch") return;
      const [x, y] = local(e);
      this.pointer = { x, y };
      this._pointerDirty = true;
      if (e.buttons === 0 && this.time - lastTrail > 0.05) {
        lastTrail = this.time;
        const ray = this._rayFrom(x, y).ray;
        this.fx.emit(ray.at(12, this._tmpA), V(rand(-0.2, 0.2), rand(0, 0.5), 0), "#ffeaa7", 0.09, 0.5);
      }
    });
    const release = () => { fingers = Math.max(0, fingers - 1); };
    c.addEventListener("pointercancel", () => { release(); down = null; });
    window.addEventListener("pointerup", release);
    c.addEventListener("pointerup", (e) => {
      if (!down || down.moved) return;
      down = null;
      const [x, y] = local(e);
      const santa = this._pickSanta(x, y);
      if (santa) {
        santa.waveTimer = 2;
        santa.jumpTimer = 0.65;
        this.onSelectSanta(santa);
        return;
      }
      const prop = this._pickProp(x, y);
      if (prop) return this._interact(prop);
      const ray = this._rayFrom(x, y).ray;
      const ground = ray.intersectPlane(new THREE.Plane(V(0, 1, 0), 0), new THREE.Vector3());
      if (ground && ground.length() < 32) this.fx.burst(ground.setY(0.2), "#8ce6ff", 16, 1.8, 0.18, 0.7);
      else {
        this.spawnShootingStar(ray.at(110, new THREE.Vector3()));
        this.onPropInteract("sky");
      }
    });
    c.addEventListener("pointerleave", () => { this.pointer = null; this._hoveredProp = null; });
    c.addEventListener("dblclick", (e) => {
      const [x, y] = local(e);
      if (this._pickSanta(x, y)) return;
      if (this.camera.position.distanceTo(this.controls.target) < this.home.pos.distanceTo(this.home.target) * 0.8) return this.resetCamera();
      const hit = this._rayFrom(x, y).intersectObjects(this.proxies, false)[0]?.point
        || this.ray.ray.intersectPlane(new THREE.Plane(V(0, 1, 0), -1), new THREE.Vector3());
      if (hit && hit.length() < 30) this._flyTo(hit, 14);
    });
    c.addEventListener("webglcontextlost", (e) => e.preventDefault());
    c.addEventListener("webglcontextrestored", () => location.reload());

    // WASD / Arrow-Key Village Exploration & [E]/[Space] Proximity Interaction
    window.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || document.querySelector(".modal-backdrop:not(.hidden)")) return;
      this.keys[e.code] = true;
      if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
        this.flight = null;
        if (e.code.startsWith("Arrow")) e.preventDefault();
      }
      if ((e.code === "KeyE" || e.code === "Space") && !e.repeat) {
        if (this.interactNearest()) e.preventDefault();
      }
    });
    window.addEventListener("keyup", (e) => { this.keys[e.code] = false; });
    window.addEventListener("blur", () => { this.keys = {}; this.touchMove = { x: 0, z: 0 }; });
  }

  start() {
    if (!this.renderer) return;
    const maxQuality = this.lowEnd || this.mobile ? 1 : 2;
    let last = performance.now(), frames = 0, since = last, lowStreak = 0, highStreak = 0;
    const resetWindow = (now = performance.now()) => { frames = 0; since = now; lowStreak = 0; highStreak = 0; };
    document.addEventListener("visibilitychange", () => resetWindow());
    window.addEventListener("focus", () => resetWindow());
    this.renderer.setAnimationLoop((now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      if (now - last > 300 || document.hidden) { frames = 0; since = now; last = now; }
      else last = now;
      this.update(dt);
      if ((this.mobile || this.lowEnd) && this.sun.castShadow && (this._shadowFrame = (this._shadowFrame + 1) % 3) === 0) {
        this.renderer.shadowMap.needsUpdate = true;
      }
      this.renderer.render(this.scene, this.camera);
      if (document.hidden || (document.hasFocus && !document.hasFocus())) {
        frames = 0; since = now;
        return;
      }
      frames++;
      if (now - since > 3000) {
        const fps = (frames * 1000) / (now - since);
        frames = 0; since = now;
        const dropThreshold = !this.mobile && this.quality === 2 ? 38 : 24;
        const recoverThreshold = !this.mobile && this.quality === 1 ? 56 : 48;
        if (fps < dropThreshold) {
          highStreak = 0;
          if (++lowStreak >= 2 && this.quality > 0) {
            this.quality--;
            lowStreak = 0;
            this._applyQuality(true);
          }
        } else if (fps >= recoverThreshold) {
          lowStreak = 0;
          if (++highStreak >= 2 && this.quality < maxQuality) {
            this.quality++;
            highStreak = 0;
            this._applyQuality(true);
          }
        } else {
          lowStreak = 0;
          highStreak = 0;
        }
      }
    });
  }

  _walk(dt) {
    const { hw, z0, z1 } = this.bounds;
    const citSc = this.tall ? 0.85 : 1;
    const pavPos = this.pavilion.group.position;
    const pavSc = this.tall ? 0.72 : 1;
    const obstacles = [
      ...this.lamps.map((l) => l.position),
      V(0, 0, -9.2),
      V(0, 0, -12.4),
      V(pavPos.x, 0, pavPos.z),
      V(-15.2, 0, 13.8), V(15.2, 0, 13.8),
      V(-9.6, 0, 12.2), V(9.6, 0, 12.2),
      ...this.land.obstacles.map((o) => o.pos)
    ];
    const radius = [
      0.85, 0.85, 0.85, 0.85,
      3.3 * citSc, 4.1 * citSc, 4.7 * pavSc,
      2.2, 2.2, 0.95, 0.95,
      ...this.land.obstacles.map((o) => o.r)
    ];

    // Animate all Santas walking, waving & climbing across Christmas Friendship Plaza
    for (const s of this.santas) {
      s.waveTimer = Math.max(0, s.waveTimer - dt);
      s.jumpTimer = Math.max(0, s.jumpTimer - dt);
      s.visible = this._isShown(s) ? 1 : 0;
      s.moving = false;
      s.climbing = false;
      if (s.vanishing) {
        s.vanishTimer -= dt;
        if (s.vanishTimer <= 0) { s.vanishTimer = 0; s.vanishing = false; s.visible = this._isShown(s) ? 1 : 0; }
        continue;
      }
      if (!s.visible) continue;
      const toCamera = Math.atan2(this.camera.position.x - s.x, this.camera.position.z - s.z);
      const distToExplorer = Math.hypot(this.controls.target.x - s.x, this.controls.target.z - s.z);
      let want = s.yaw;
      if (s === this.hovered || distToExplorer < 3.6) {
        s.waveTimer = Math.max(s.waveTimer, 0.38);
        if (s === this.hovered && s.jumpTimer <= 0) s.jumpTimer = 0.55;
        want = distToExplorer < 3.6 ? Math.atan2(this.controls.target.x - s.x, this.controls.target.z - s.z) : toCamera;
      } else if (s.pauseTimer > 0) {
        s.pauseTimer -= dt;
        want = toCamera;
      } else if (Math.random() < dt * 0.14) {
        s.pauseTimer = rand(0.9, 2.4);
        if (Math.random() < 0.6) s.waveTimer = s.pauseTimer;
      } else {
        if (Math.random() < dt * 0.85) s.heading += rand(-0.85, 0.85);
        let vx = Math.sin(s.heading), vz = Math.cos(s.heading);
        for (let oi = 0; oi < this.santas.length; oi++) {
          const o = this.santas[oi];
          if (o === s || !o.visible) continue;
          const r = 1.3 * s.size;
          const dx = s.x - o.x, dz = s.z - o.z, d2 = dx * dx + dz * dz;
          if (d2 < r * r && d2 > 0.0001) { const d = Math.sqrt(d2), f = ((r - d) / r) * 2.6; vx += (dx / d) * f; vz += (dz / d) * f; }
        }
        for (let oi = 0; oi < obstacles.length; oi++) {
          const o = obstacles[oi], r = radius[oi] + 0.4;
          const dx = s.x - o.x, dz = s.z - o.z, d2 = dx * dx + dz * dz;
          if (d2 < r * r && d2 > 0.0001) { const d = Math.sqrt(d2), f = ((r - d) / r) * 4; vx += (dx / d) * f; vz += (dz / d) * f; }
        }
        if (s.x < -hw + 1) vx += 1.5; if (s.x > hw - 1) vx -= 1.5;
        if (s.z < z0 + 1) vz += 1.5; if (s.z > z1 - 1) vz -= 1.5;
        const len = Math.hypot(vx, vz) || 1;
        s.heading = Math.atan2(vx, vz);
        s.x = THREE.MathUtils.clamp(s.x + (vx / len) * s.speed * dt, -hw, hw);
        s.z = THREE.MathUtils.clamp(s.z + (vz / len) * s.speed * dt, z0, z1);
        s.moving = true;
        want = s.heading;
        const before = s.walkPhase;
        s.walkPhase += dt * (4.2 + s.speed * 3);
        const step = Math.floor(s.walkPhase / Math.PI);
        if (step !== Math.floor(before / Math.PI)) {
          const side = step % 2 ? 0.14 : -0.14;
          this.printList.push({ x: s.x + Math.cos(s.yaw) * side, y: (s.y || 0) + 0.04, z: s.z - Math.sin(s.yaw) * side, yaw: s.yaw, life: 1.8 });
          if (this.printList.length > (this.mobile ? 90 : 260)) this.printList.shift();
        }
      }
      const targetY = this._surfaceAt(s.x, s.z);
      const curY = s.y || 0;
      const dy = targetY - curY;
      s.y = curY + dy * Math.min(1, dt * 8);
      if (dy > 0.04 && s.moving) s.climbing = true;
      else if (dy < -0.16 && s.jumpTimer <= 0) s.jumpTimer = 0.35;
      s.yaw += Math.atan2(Math.sin(want - s.yaw), Math.cos(want - s.yaw)) * Math.min(1, dt * 8);
    }
  }

  _updateMovement(dt) {
    const k = this.keys;
    let mx = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0) + this.touchMove.x;
    let mz = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0) + this.touchMove.z;
    if (!mx && !mz) return;
    const len = Math.hypot(mx, mz) || 1;
    mx /= len; mz /= len;

    const fwd = this._tmpFwd;
    this.camera.getWorldDirection(fwd);
    fwd.y = 0;
    if (fwd.lengthSq() < 1e-4) fwd.set(0, 0, -1);
    fwd.normalize();
    const right = this._tmpRight.crossVectors(fwd, this._upAxis).normalize();

    const sprint = k.ShiftLeft || k.ShiftRight ? 1.55 : 1;
    const step = dt * 10.5 * sprint;
    const dx = (fwd.x * mz + right.x * mx) * step;
    const dz = (fwd.z * mz + right.z * mx) * step;

    const tg = this.controls.target;
    const nx = THREE.MathUtils.clamp(tg.x + dx, -36, 36);
    const nz = THREE.MathUtils.clamp(tg.z + dz, -24, 24);
    const appliedX = nx - tg.x, appliedZ = nz - tg.z;
    tg.x = nx;
    tg.z = nz;
    const surfY = Math.max(0.9, this._surfaceAt(nx, nz) + 1.15);
    const dy = (surfY - tg.y) * Math.min(1, dt * 5);
    tg.y += dy;
    this.camera.position.x += appliedX;
    this.camera.position.z += appliedZ;
    this.camera.position.y = Math.max(1.8, this.camera.position.y + dy);

    if (Math.random() < dt * 10) {
      this.fx.emit(V(nx + rand(-0.4, 0.4), 0.15, nz + rand(-0.4, 0.4)), V(0, rand(0.3, 0.8), 0), "#9ceeff", 0.14, 0.7);
    }
  }

  _updateProximity(t) {
    const ex = this.controls.target.x, ez = this.controls.target.z;
    let best = null, bestDist = Infinity;

    for (const p of this.proxies) {
      const range = p.userData.id === "lake" ? 12 : 7.5;
      const d = Math.hypot(p.position.x - ex, p.position.z - ez);
      if (d < range && d < bestDist) {
        bestDist = d;
        best = { kind: "prop", prop: p, x: p.position.x, y: 0.18, z: p.position.z, r: 2.2, label: p.userData.label, hint: "Tap to Interact" };
      }
    }

    this.nearestTarget = best;
    if (best) {
      this.proxRing.visible = true;
      this.proxRing.position.set(best.x, best.y, best.z);
      const pulse = best.r * (1 + Math.sin(t * 5) * 0.08);
      this.proxRing.scale.setScalar(pulse);
      this.proxRing.material.color.set("#7ef0ff");
    } else {
      this.proxRing.visible = false;
    }

    const key = best ? `${best.kind}:${best.label}` : "";
    if (key !== this._lastProxKey) {
      this._lastProxKey = key;
      this.onProximityChange(best ? { label: best.label, hint: best.hint } : null);
    }
  }

  update(dt) {
    this.time += dt;
    const t = this.time, T = this.timers;
    this.uni.time.value = t;
    for (const k in T) T[k] = Math.max(0, T[k] - dt);

    if (this.flight) {
      const k = 1 - Math.exp(-dt * 5);
      this.camera.position.lerp(this.flight.pos, k);
      this.controls.target.lerp(this.flight.target, k);
      if (this.camera.position.distanceTo(this.flight.pos) < 0.05) this.flight = null;
    }
    this._updateMovement(dt);
    const tg = this.controls.target;
    tg.set(THREE.MathUtils.clamp(tg.x, -36, 36), THREE.MathUtils.clamp(tg.y, 0.5, 16), THREE.MathUtils.clamp(tg.z, -24, 24));
    this.controls.update();

    const hovered = this.pointer ? this._pickSanta(this.pointer.x, this.pointer.y) : null;
    if (hovered !== this.hovered) { this.hovered = hovered; this.onHoverSanta(hovered); }
    if (!this.pointer || hovered) {
      this._hoveredProp = null;
    } else if (this._pointerDirty || t - this._lastPropCheck > 0.09) {
      this._pointerDirty = false;
      this._lastPropCheck = t;
      this._hoveredProp = this._pickProp(this.pointer.x, this.pointer.y);
    }
    const prop = this._hoveredProp;
    this.canvas.style.cursor = hovered || prop ? "pointer" : "grab";

    this._walk(dt);
    this._updateProximity(t);
    const o = (this.dummy ||= new THREE.Object3D());
    const set = (mesh, i, x, y, z, sx, sz, yaw = 0) => {
      o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.set(sx, 1, sz); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
    };
    let rings = 0;
    const color = new THREE.Color();
    this.santas.forEach((s, i) => {
      const sy = s.y || 0;
      const hot = s === this.hovered, found = this.highlightedSantaId === s.santaIndex;
      const near = this.nearestTarget?.santa === s;
      this.actors.pose(i, s, t);
      const size = s.visible * s.size * (s.vanishing ? s.vanishTimer / 1.1 : 1);
      set(this.contact, i, s.x, sy + 0.045, s.z, size * 1.25, size * 1.05);
      if (s.visible && !s.vanishing && (hot || found || near || this.revealedIds.has(s.participantId))) {
        const r = s.size * (hot || found || near ? 2.5 + Math.sin(t * 5) * 0.14 : 1.5);
        set(this.rings, rings, s.x, sy + 0.075, s.z, r, r, t * 1.2);
        this.rings.setColorAt(rings++, color.set(found || near ? "#78ecff" : hot ? "#ffd875" : "#4fbf8a").multiplyScalar(hot || found || near ? 2.2 : 0.85));
        if ((hot || found || near) && Math.random() < dt * 16) this.fx.emit(V(s.x + rand(-0.7, 0.7), sy + 0.15, s.z + rand(-0.7, 0.7)), V(0, rand(0.7, 1.6), 0), "#ffd875", 0.14, 0.85);
      }
    });
    this.actors.commit(this.santas.length);
    this.contact.count = this.santas.length;
    this.rings.count = rings;
    let pk = 0;
    for (let i = 0; i < this.printList.length; i++) {
      const p = this.printList[i];
      if ((p.life -= dt) > 0) {
        this.printList[pk] = p;
        const k = p.life < 1 ? p.life : 1;
        set(this.prints, pk++, p.x, p.y ?? 0.04, p.z, 0.2 * k, 0.32 * k, p.yaw);
      }
    }
    this.printList.length = pk;
    this.prints.count = pk;
    for (const m of [this.contact, this.rings, this.prints]) m.instanceMatrix.needsUpdate = true;
    if (this.rings.instanceColor) this.rings.instanceColor.needsUpdate = true;

    // Grand Christmas Tree & Celestial Crown animation
    const surge = T.tree > 0 ? 1 + Math.abs(Math.sin(t * 9)) * 0.8 : 1;
    this.citadel.crystal.rotation.y = t * 0.45;
    this.citadel.innerCrystal.rotation.y = -t * 0.75;
    this.details.update(t);
    this.city.update(t);
    this.land.update(t, dt);
    this.nameBoard?.update(t);
    if (this.nameBoard && Math.random() < dt * (this.mobile ? 4 : 9)) {
      const bp = this.nameBoard.group.position;
      this.fx.emit(V(bp.x + rand(-2.3, 2.3), rand(0.6, 1.9), bp.z + rand(-0.2, 0.3)), V(rand(-0.12, 0.12), rand(0.35, 0.85), rand(-0.1, 0.1)), Math.random() < 0.7 ? "#ffe394" : "#9ceaff", rand(0.14, 0.24), rand(0.9, 1.6));
    }
    this.citadel.crystalGroup.position.y = 12.3 + Math.sin(t * 1.4) * 0.18;
    this.citadel.ring1.rotation.y += dt * 0.75 * surge;
    this.citadel.ring1.rotation.x += dt * 0.3;
    this.citadel.ring2.rotation.y -= dt * 0.55 * surge;
    this.citadel.ring2.rotation.z += dt * 0.25;
    this.citadel.crystalHalo.scale.setScalar((4.5 + Math.sin(t * 2) * 0.35) * surge);
    this.citadel.fountainJet.scale.y = 1 + Math.sin(t * 6) * 0.08 * surge;
    if (this.citadel.ripple1) {
      const p1 = (t * 0.55) % 1;
      const p2 = (t * 0.55 + 0.5) % 1;
      this.citadel.ripple1.scale.setScalar(0.6 + p1 * 1.8);
      this.citadel.ripple1.material.opacity = (1 - p1) * 0.5;
      this.citadel.ripple2.scale.setScalar(0.6 + p2 * 1.8);
      this.citadel.ripple2.material.opacity = (1 - p2) * 0.5;
    }
    this.citadel.lamp.intensity = 50 * surge;

    // Fountain water spray & orbiting crystal motes
    if (Math.random() < dt * 28) {
      this.fx.emit(V(rand(-0.6, 0.6), 4.2, -9.2 + rand(-0.6, 0.6)), V(rand(-1.1, 1.1), rand(1.4, 2.8), rand(-1.1, 1.1)), "#9cf0ff", rand(0.14, 0.28), rand(0.7, 1.2), 3.4);
    }
    if (Math.random() < dt * 16) {
      const ca = rand(0, 6.283), cr = rand(2.5, 4.2);
      this.fx.emit(V(Math.cos(ca) * cr, 11.4 + rand(-1.5, 1.5), -11.5 + Math.sin(ca) * cr), V(0, rand(0.2, 0.7), 0), Math.random() < 0.5 ? "#ffd578" : "#8ce6ff", rand(0.16, 0.3), rand(1.0, 1.8));
    }

    // Floating Islands gentle bob + waterfall UV scroll
    this.islands.islands.forEach((isl) => {
      isl.position.y = isl.userData.baseY + Math.sin(t * 0.7 + isl.userData.phase) * 0.45;
    });
    this.skyGarden.group.position.y = (this.tall ? 4.2 : 4.8) + Math.sin(t * 0.8) * 0.22;
    this.skyGarden.wfMap.offset.y = -(t * 0.55) % 1;

    // Sleigh across starry sky
    this.sleighT = ((this.sleighT ?? 0.28) + dt * (T.sleigh > 0 ? 0.14 : 0.025)) % 1;
    const sx = -65 + this.sleighT * 130, sy = 20 + Math.sin(this.sleighT * 9) * 1.6;
    this.sleigh.group.position.set(sx, sy, -76);
    this.sleigh.group.rotation.z = Math.cos(this.sleighT * 9) * 0.09;
    this.sleigh.legs.forEach((l, i) => (l.rotation.z = Math.sin(t * 9 + i * 1.7) * 0.7));
    this.fx.emit(V(sx - 1.6, sy + 0.4 + rand(-0.3, 0.3), -76), V(rand(-1.5, -0.3), rand(-0.8, 0.4), 0), Math.random() < 0.6 ? "#ffd166" : "#8ae6ff", rand(0.4, 0.9), rand(0.8, 2));

    if (t > (this.nextStar ??= 5)) { this.nextStar = t + rand(8, 16); this.spawnShootingStar(); }
    if (t > (this.nextFirework ??= 4)) {
      this.nextFirework = t + rand(6, 10);
      const colors = ["#ffd166", "#4ef7c0", "#5be0ff", "#ff85a1"];
      this.rockets.push({ delay: 0, at: V(rand(-24, 24), rand(18, 28), rand(-44, -26)), color: colors[Math.floor(rand(0, colors.length))] });
    }
    if (this.shooting) {
      const s = this.shooting;
      for (let i = 0; i < 4; i++) { s.pos.addScaledVector(s.vel, dt / 4); this.fx.emit(s.pos, V(0, 0, 0), "#fff6d8", 0.9, 0.5); }
      if ((s.life -= dt) <= 0) this.shooting = null;
    }
    this.rockets = this.rockets.filter((r) => {
      if ((r.delay -= dt) > 0) return true;
      this.fx.burst(r.at, r.color, this.mobile ? 48 : 110, 6.5, 0.38, 1.7, 2.4);
      this.fx.emit(r.at, V(0, 0, 0), r.color, 6, 0.35);
      return false;
    });
    if (Math.random() < dt * (this.mobile ? 3.5 : 7)) this.fx.emit(V(rand(-this.bounds.hw, this.bounds.hw), rand(0.4, 3.5), rand(-3, 10)), V(rand(-0.2, 0.2), rand(-0.05, 0.25), rand(-0.2, 0.2)), Math.random() < 0.5 ? "#ffe39a" : "#9ceaff", 0.11, rand(1.5, 3.5));
    this.fx.update(dt);
    this._updateTags(prop);
  }

  _updateTags(prop) {
    let n = 0;
    const show = (text, world, kind) => {
      const p = this._screen(world);
      if (!p.visible) return;
      const el = this.tags[n] || (this.tags[n] = this.layer.appendChild(document.createElement("div")));
      n++;
      if (el.textContent !== text) el.textContent = text;
      const cls = `tag ${kind}`;
      if (el._cls !== cls) { el._cls = cls; el.className = cls; }
      if (el._vis !== true) { el._vis = true; el.style.display = ""; }
      const rx = Math.round(p.x * 2) / 2, ry = Math.round(p.y * 2) / 2;
      if (el._lx !== rx || el._ly !== ry) {
        el._lx = rx; el._ly = ry;
        el.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -100%)`;
      }
    };
    for (const s of this.santas) {
      if (!s.visible || s.vanishing) continue;
      const hot = s === this.hovered, found = this.highlightedSantaId === s.santaIndex, done = this.revealedIds.has(s.participantId);
      if (!hot && !found && !(done && this.showNameTags)) continue;
      const person = this.participantMap.get(s.participantId);
      const text = done && person && (this.showNameTags || hot) ? `✓ ${person.name}` : `Santa #${String(s.santaIndex).padStart(2, "0")}`;
      this._tmpB.set(s.x, (s.y || 0) + 1.95 * s.size, s.z);
      show(text, this._tmpB, done ? "done" : hot || found ? "hot" : "");
    }
    if (prop) {
      this._tmpB.set(prop.position.x, prop.position.y + 2, prop.position.z);
      show(prop.userData.label, this._tmpB, "prop");
    }
    for (let i = n; i < this.tags.length; i++) {
      const el = this.tags[i];
      if (el._vis !== false) { el._vis = false; el.style.display = "none"; }
    }
  }
}

window.ChristmasWorld = { WorldEngine };
