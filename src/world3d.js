// Real-time 3D village. Same public API as the original 2D WorldEngine, so app.js keeps working.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { createSantaMeshes, MAX } from "./santas.js";
import * as S from "./scenery.js";

const THEMES = {
  classic:     { top: "#030816", mid: "#0a1b3d", low: "#243b66", fog: "#152544", hemi: "#adc2eb", moon: "#ffe6b8", a: "#38d9a9", b: "#3298db", bloom: 0.34, aurora: 0.38, orn: ["#e11d2e", "#ffc93c", "#e11d2e", "#f4f4f4"] },
  candlelight: { top: "#12050a", mid: "#3a1512", low: "#8a4526", fog: "#3d2019", hemi: "#ffc99a", moon: "#ffd2a0", a: "#ffb347", b: "#ff6f91", bloom: 0.55, aurora: 0.32, orn: ["#ffb000", "#ff5a1f", "#ffe599", "#c1121f"] },
  frost:       { top: "#01101b", mid: "#07334d", low: "#2a86a8", fog: "#14465e", hemi: "#a9ecff", moon: "#d5f6ff", a: "#43f5b0", b: "#38d9ff", bloom: 0.5, aurora: 1.15, orn: ["#67e8f9", "#ffffff", "#38bdf8", "#fde68a"] },
  crimson:     { top: "#14030b", mid: "#40091c", low: "#8c2a3c", fog: "#3f1422", hemi: "#ffb3c1", moon: "#ffd9c2", a: "#ff6b81", b: "#ffc14d", bloom: 0.5, aurora: 0.5, orn: ["#ef233c", "#ffd166", "#d90429", "#ffb703"] }
};
const rand = (a, b) => a + Math.random() * (b - a);
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const TiltShift = {
  uniforms: { tDiffuse: { value: null }, px: { value: new THREE.Vector2() } },
  vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 px; varying vec2 v;
    void main(){
      float k = max(smoothstep(.80,1.,v.y), smoothstep(.14,0.,v.y)) * 0.85;
      vec4 c = texture2D(tDiffuse,v)*2.;
      for(int i=0;i<8;i++){ float a=float(i)*.785398; c+=texture2D(tDiffuse, v+vec2(cos(a),sin(a))*px*k); }
      c/=10.;
      c.rgb *= 1. - .28*smoothstep(.45,.85,distance(v,vec2(.5)));
      gl_FragColor=c;
    }`
};

const CleanPixels = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: TiltShift.vertexShader,
  fragmentShader: "uniform sampler2D tDiffuse; varying vec2 v; void main(){ vec4 c=texture2D(tDiffuse,v); bvec3 ok=lessThan(abs(c.rgb),vec3(6e4)); gl_FragColor=vec4(all(ok)?max(c.rgb,0.):vec3(0.),1.); }"
};

// A fixed pool of glowing particles for bursts, smoke, trails and fireworks.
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
    this.items.forEach((p, i) => {
      if (p.life <= 0) return size.setX(i, 0);
      p.life -= dt; p.vy -= p.gravity * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      position.setXYZ(i, p.x, p.y, p.z);
      color.setXYZW(i, p.c.r, p.c.g, p.c.b, Math.max(0, Math.min(1, (p.life / p.max) * 1.6)));
      size.setX(i, p.size + p.grow * (p.max - p.life));
    });
    position.needsUpdate = color.needsUpdate = size.needsUpdate = true;
  }
}

class WorldEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.onSelectSanta = options.onSelectSanta || (() => {});
    this.onHoverSanta = options.onHoverSanta || (() => {});
    this.onPropInteract = options.onPropInteract || (() => {});
    this.santas = [];
    this.revealedIds = new Set();
    this.participantMap = new Map();
    this.hideRevealed = true;
    this.showNameTags = true;
    this.highlightedSantaId = null;
    this.themeId = "classic";
    this.hovered = null;
    this.timers = { tree: 0, church: 0, snowman: 0, sleigh: 0 };
    this.time = 0;
    this.tags = [];
    this.layer = document.createElement("div");
    this.layer.className = "tag-layer";
    canvas.parentElement.insertBefore(this.layer, canvas.nextSibling);
    this.bounds = { hw: 13, z0: -2.5, z1: 11 };

    try {
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    } catch {
      this.renderer = null;
      this.layer.innerHTML = '<p class="no-webgl">3D graphics are not available in this browser. You can still use “Surprise Pick” and the roster.</p>';
      return;
    }
    const coarse = matchMedia("(pointer: coarse)").matches;
    this.quality = coarse ? 1 : 2;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.98;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this._buildScene();
    this._buildCamera();
    this._buildComposer();
    this._bindEvents();
    this.setTheme("classic");
    this._applyQuality();
  }

  _buildScene() {
    const scene = (this.scene = new THREE.Scene());
    scene.fog = new THREE.FogExp2("#1a2e55", 0.0125);
    this.uni = { time: { value: 0 }, top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, low: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, strength: { value: 0.6 }, scale: { value: 1 } };
    const u = this.uni;

    this.sky = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 20), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
      vertexShader: "varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: "uniform vec3 top,mid,low,horizon; varying vec3 p; void main(){ float h=normalize(p).y; vec3 c=mix(low,mid,smoothstep(-.02,.13,h)); c=mix(c,top,smoothstep(.12,.55,h)); c=mix(horizon,c,smoothstep(-.03,.07,h)); gl_FragColor=vec4(c,1.); }"
    }));
    scene.add(this.sky);

    for (let i = 0; i < 3; i++) {
      const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(230, 30, 120, 1), new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        uniforms: { time: u.time, a: u.a, b: u.b, strength: u.strength, seed: { value: i * 2.3 } },
        vertexShader: "uniform float time,seed; varying vec2 v; void main(){ v=uv; vec3 p=position; p.y+=sin(p.x*.045+time*.25+seed)*7.; p.z+=cos(p.x*.07+time*.18+seed)*9.; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",
        fragmentShader: "uniform float time,seed,strength; uniform vec3 a,b; varying vec2 v; void main(){ float ray=.55+.45*sin(v.x*90.+sin(v.x*23.+time*.4+seed)*4.); float f=smoothstep(0.,.18,v.y)*pow(max(0.,1.-v.y),1.6)*smoothstep(0.,.2,v.x)*smoothstep(1.,.8,v.x); gl_FragColor=vec4(mix(a,b,v.y+.3*sin(v.x*6.+seed)),f*ray*strength*.55); }"
      }));
      ribbon.position.set((i - 1) * 25, 24 + i * 6, -120 - i * 8);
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
    points(1400, () => { const a = rand(0, 6.283), y = Math.pow(Math.random(), 1.4) * 0.9 + 0.03, r = Math.sqrt(1 - y * y); return V(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(165); },
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, uniforms: u,
        vertexShader: "attribute float seed; uniform float time,scale; varying float a; void main(){ a=.45+.55*sin(time*(1.+seed*3.)+seed*40.); gl_PointSize=(1.2+seed*seed*3.)*scale; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
        fragmentShader: "varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.96,.86,a*smoothstep(.5,.1,d)); }"
      }));

    // Three depths of snow, animated entirely on the GPU.
    this.snow = [[1700, 0.07, 0.75], [700, 0.13, 1.1], [180, 0.26, 1.5]].map(([count, size, speed]) =>
      points(count, () => V(rand(-28, 28), rand(0, 20), rand(-18, 26)), new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, uniforms: { time: u.time, scale: u.scale, size: { value: size }, speed: { value: speed } },
        vertexShader: "attribute float seed; uniform float time,scale,size,speed; varying float a; void main(){ vec3 p=position; p.y=mod(p.y-time*speed*(.7+seed*.6),20.); p.x+=sin(time*.8+seed*30.)*.6; p.z+=cos(time*.6+seed*17.)*.4; vec4 m=modelViewMatrix*vec4(p,1.); a=.45+.5*seed; gl_PointSize=size*scale*700./-m.z; gl_Position=projectionMatrix*m; }",
        fragmentShader: "varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(.93,.96,1.,a*smoothstep(.5,.15,d)); }"
      })));

    const moonMap = S.canvasTexture(256, 256, (c) => {
      c.fillStyle = "#fff4d2"; c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(170,150,120,${S.rnd(0.05, 0.22)})`; c.beginPath(); c.arc(S.rnd(0, 256), S.rnd(0, 256), S.rnd(4, 26), 0, 7); c.fill(); }
    });
    this.moon = new THREE.Mesh(new THREE.SphereGeometry(4.6, 32, 24), new THREE.MeshBasicMaterial({ map: moonMap, color: new THREE.Color(1.25, 1.2, 1.1), fog: false }));
    scene.add(this.moon);
    this.moonHalo = S.halo(scene, "#ffeeb8", 19, 0, 0, 0, 0.36);

    this.sleigh = S.sleigh();
    this.sleigh.group.scale.setScalar(1.05);
    scene.add(this.sleigh.group);

    this.hemi = new THREE.HemisphereLight("#8fb0ff", "#2a2230", 1.15);
    this.sun = new THREE.DirectionalLight("#b8ccff", 1.7);
    this.sun.position.set(-14, 26, 16);
    this.sun.castShadow = true;
    Object.assign(this.sun.shadow.camera, { left: -26, right: 26, top: 24, bottom: -20, near: 1, far: 80 });
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.03;
    this.sun.shadow.radius = 3;
    const fill = new THREE.DirectionalLight("#ffd3a0", 0.65);
    fill.position.set(8, 9, 24);
    scene.add(this.hemi, this.sun, fill);

    const floor = S.ground();
    scene.add(floor.group, S.forest());
    this.tree = S.christmasTree();
    this.church = S.church();
    this.snowman = S.snowman();
    this.sign = S.signpost();
    this.gifts = S.gifts();
    this.emblem = S.emblem();
    this.lamps = [0, 1, 2, 3].map(() => S.streetLamp());
    scene.add(this.tree.group, this.church.group, this.snowman.group, this.sign, this.gifts.group, this.emblem, ...this.lamps);
    S.mergeStatic(this.church.group); S.mergeStatic(this.sign); S.mergeStatic(this.emblem); this.lamps.forEach((l) => S.mergeStatic(l));
    S.mergeStatic(this.gifts.group, [this.gifts.flame]);
    S.mergeStatic(this.snowman.group, [this.snowman.head]);
    this.lampLights = [0, 1].map(() => { const l = new THREE.PointLight("#ffb45c", 18, 12, 1.8); scene.add(l); return l; });
    this.fences = new THREE.Group(); scene.add(this.fences);

    this.actors = createSantaMeshes(scene);
    const flatPlane = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const decal = (color, opacity, max, map = S.glowTexture) => {
      const m = new THREE.InstancedMesh(flatPlane, new THREE.MeshBasicMaterial({ map, color, opacity, transparent: true, depthWrite: false }), max);
      m.frustumCulled = false; m.count = 0; scene.add(m); return m;
    };
    this.contact = decal("#000000", 0.62, MAX);
    this.prints = decal("#1b2846", 0.3, 260);
    this.printList = [];
    const ringMap = S.canvasTexture(256, 256, (c) => {
      c.strokeStyle = "#fff"; c.shadowColor = "#fff"; c.shadowBlur = 16;
      c.lineWidth = 9; c.beginPath(); c.arc(128, 128, 92, 0, 7); c.stroke();
      c.lineWidth = 3; c.setLineDash([14, 12]); c.beginPath(); c.arc(128, 128, 112, 0, 7); c.stroke();
    });
    this.rings = decal("#ffffff", 1, MAX, ringMap);
    this.rings.material.blending = THREE.AdditiveBlending;
    this.rings.setColorAt(0, new THREE.Color());

    this.fx = new Particles(scene, 1800, THREE.AdditiveBlending);
    this.smoke = new Particles(scene, 90, THREE.NormalBlending);
    this.rockets = [];

    this.ray = new THREE.Raycaster();
    this.proxies = [];
    const proxy = (id, label, geo) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false }));
      m.userData = { id, label }; scene.add(m); this.proxies.push(m); return m;
    };
    this.hit = {
      tree: proxy("tree", "✨ Tap Tree to Sparkle!", new THREE.ConeGeometry(3.6, 10, 10)),
      church: proxy("church", "🔔 Ring Church Bells!", new THREE.BoxGeometry(7, 9, 4)),
      snowman: proxy("snowman", "⛄ Say Hi to Snowman!", new THREE.CylinderGeometry(1.1, 1.1, 4, 8)),
      moon: proxy("moon", "🌠 Wish Upon the Moon!", new THREE.SphereGeometry(7, 8, 6)),
      bcopz: proxy("bcopz", "🎄 Celebrate BCOPZ!", new THREE.BoxGeometry(6.4, 2, 1.5))
    };
  }

  // Wide screens get a wide courtyard; phones get a narrow, deeper one.
  _layout(aspect) {
    const tall = aspect < 0.95;
    const hw = tall ? 6.2 : Math.min(13, 6.5 + (aspect - 0.95) * 8);
    const z1 = tall ? 14 : 9;
    this.bounds = { hw, z0: -2.5, z1 };
    this.moon.position.set(tall ? 9 : 15, tall ? 18 : 16, -72);
    this.moonHalo.position.copy(this.moon.position).z -= 1;
    this.hit.moon.position.copy(this.moon.position);
    this.tree.group.position.set(0, 0, -7);
    this.church.group.position.set(tall ? 6.2 : hw + 0.8, 0, tall ? -13 : -8);
    this.church.group.scale.setScalar(tall ? 0.85 : 1);
    this.snowman.group.position.set(hw - (tall ? 0.6 : -0.6), 0, tall ? -3.5 : 2);
    this.snowman.group.rotation.y = -0.35;
    this.sign.position.set(-(hw - (tall ? 1.1 : -0.3)), 0, tall ? -4.5 : -1);
    this.sign.rotation.y = 0.28;
    this.sign.scale.setScalar(tall ? 0.8 : 1);
    this.gifts.group.position.set(-(hw - (tall ? 0.5 : 0.8)), 0, z1 - 0.6);
    this.emblem.position.set(0, 0, z1 + (tall ? 1.9 : 2.1));
    this.emblem.rotation.x = -0.15;
    this.emblem.scale.setScalar(tall ? 0.75 : 1);
    const spots = [[-hw * 0.6, -4.2], [hw * 0.6, -4.2], [-hw - 1.4, 6], [hw + 1.4, 7]];
    this.lamps.forEach((l, i) => l.position.set(spots[i][0], 0, spots[i][1]));
    this.lampLights.forEach((l, i) => l.position.set(spots[i + 2][0], 3.4, spots[i + 2][1]));
    this.fences.clear();
    const len = Math.max(2, hw - 3.4);
    for (const x of [-hw - 0.5, hw + 0.5 - len]) {
      const f = S.mergeStatic(S.fence(len)); f.position.set(x, 0, z1 + 1.4); this.fences.add(f);
    }
    this.hit.tree.position.set(0, 5.5, -7);
    this.hit.church.position.copy(this.church.group.position).add(V(0, 4, 1));
    this.hit.snowman.position.copy(this.snowman.group.position).add(V(0, 2, 0));
    this.hit.bcopz.position.copy(this.emblem.position).add(V(0, 0.9, 0));

    this.home = tall
      ? { pos: V(0, 14, 38), target: V(0, 5, 0), fov: 2 * THREE.MathUtils.radToDeg(Math.atan(8.6 / (39 * aspect))) }
      : { pos: V(0, 9, 28.5), target: V(0, 4.1, -1), fov: Math.max(40, 2 * THREE.MathUtils.radToDeg(Math.atan(15 / (25 * aspect)))) };
    this.camera.fov = Math.min(68, this.home.fov);
    this.camera.updateProjectionMatrix();
    this.tall = tall;
  }

  _buildCamera() {
    this.camera = new THREE.PerspectiveCamera(42, 1.6, 0.5, 400);
    const c = (this.controls = new OrbitControls(this.camera, this.canvas));
    c.enableDamping = true; c.dampingFactor = 0.08; c.rotateSpeed = 0.45; c.zoomToCursor = false;
    c.minDistance = 9; c.maxDistance = 48;
    c.minAzimuthAngle = -0.65; c.maxAzimuthAngle = 0.65;
    c.minPolarAngle = 0.85; c.maxPolarAngle = 1.52;
    c.screenSpacePanning = true;
    c.addEventListener("start", () => (this.flight = null));

    // Sky reflections for the metals and wet cobbles.
    const env = new THREE.Scene();
    env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 16, 10), new THREE.MeshBasicMaterial({ color: "#26396a", side: THREE.BackSide })));
    for (const [color, k, x, y, z, r] of [["#ffc56b", 6, 8, 6, 8, 2.5], ["#8fb4ff", 3, -10, 10, 2, 3], ["#ffd9a0", 4, -4, 2, -12, 2]]) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) }));
      m.position.set(x, y, z); env.add(m);
    }
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pm.fromScene(env, 0.04).texture;
    this.scene.environmentIntensity = 0.55;
    pm.dispose();
  }

  _buildComposer() {
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(this.renderer, target);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.composer.addPass(new ShaderPass(CleanPixels));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.62, 0.5, 0.92);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.tilt = new ShaderPass(TiltShift);
    this.composer.addPass(this.tilt);
  }

  // 2 = full effects, 1 = lighter, 0 = bloom off and no shadows.
  _applyQuality() {
    const q = this.quality;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, [1, 1.3, 1.75][q]);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.composer.setPixelRatio(this.pixelRatio);
    this.sun.castShadow = q > 0;
    const size = q === 2 ? 2048 : 1024;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      this.sun.shadow.map?.dispose(); this.sun.shadow.map = null;
    }
    this.tilt.enabled = q === 2;
    this.snow[0].visible = q > 0;
    this._resize();
  }

  _resize() {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.camera.aspect = w / h;
    this._layout(w / h);
    this.width = w; this.height = h;
    this.uni.scale.value = (this.pixelRatio * h) / 900;
    this.fx.material.uniforms.scale.value = this.smoke.material.uniforms.scale.value = (this.pixelRatio * h) / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
    this.tilt.uniforms.px.value.set(1 / w, 1 / h);
    this.resetCamera(true);
  }

  setParticipants(participants, shuffleOrder) {
    this.participantMap = new Map(participants.map((p) => [p.id, p]));
    const order = shuffleOrder && shuffleOrder.length === participants.length ? shuffleOrder : participants.map((p) => p.id);
    const total = Math.min(MAX, order.length);
    const { hw, z0, z1 } = this.bounds;
    const cols = Math.max(1, Math.ceil(Math.sqrt((total * hw * 2) / (z1 - z0)))), rows = Math.max(1, Math.ceil(total / cols));
    const size = Math.max(0.74, Math.min(1.12, 1.12 - (total - 65) * 0.0028));
    this.santas = order.slice(0, total).map((participantId, i) => {
      const s = this.santas[i] || {
        santaIndex: i + 1,
        x: -hw + (((i % cols) + rand(0.25, 0.75)) / cols) * hw * 2,
        z: z0 + ((Math.floor(i / cols) + rand(0.25, 0.75)) / rows) * (z1 - z0),
        heading: rand(0, 6.283), yaw: rand(-1, 1), speed: rand(0.55, 1.05), walkPhase: rand(0, 6.283),
        pauseTimer: Math.random() < 0.2 ? rand(1, 3) : 0, waveTimer: 0, jumpTimer: 0, vanishTimer: 0, vanishing: false, visible: 1, moving: false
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
    for (const k of ["top", "mid", "low", "a", "b"]) this.uni[k].value.set(t[k]);
    this.uni.strength.value = t.aurora;
    this.scene.fog.color.set(t.fog);
    this.uni.horizon.value.set(t.fog);
    this.hemi.color.set(t.hemi);
    this.sun.color.set(t.moon);
    this.bloom.strength = this.bloomBase = t.bloom;
    const c = new THREE.Color();
    for (let i = 0; i < this.tree.ornaments.count; i++) this.tree.ornaments.setColorAt(i, c.set(t.orn[i % t.orn.length]));
    this.tree.ornaments.instanceColor.needsUpdate = true;
  }

  setRevealedIds(ids) {
    this.revealedIds = new Set(ids);
    for (const s of this.santas) if (!this.revealedIds.has(s.participantId)) { s.vanishing = false; s.vanishTimer = 0; }
  }

  setOptions({ hideRevealed, showNameTags }) {
    if (typeof hideRevealed === "boolean") this.hideRevealed = hideRevealed;
    if (typeof showNameTags === "boolean") this.showNameTags = showNameTags;
  }

  _chest(s, y = 0.9) { return V(s.x, y * s.size, s.z); }

  _isShown(s) { return s.vanishing || !(this.hideRevealed && this.revealedIds.has(s.participantId)); }

  startSantaVanish(santa) {
    if (!santa) return;
    santa.vanishing = true;
    santa.vanishTimer = 1.1;
    santa.waveTimer = 1.1;
    if (!this.fx) return;
    const at = this._chest(santa);
    this.fx.burst(at, "#ffd166", 90, 5, 0.34, 1.2);
    this.fx.burst(at, "#fff6d0", 30, 8, 0.22, 0.7, 0);
    this.fx.burst(at, "#dcebff", 45, 1.8, 0.75, 1.1, 0.5);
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
    this.fx.burst(this._chest(s, 1.4), "#8dffc4", 30, 2, 0.24, 1);
    this._flyTo(this._chest(s), 15);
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
    const d = THREE.MathUtils.clamp(offset.length() * (1 - delta), 9, 48);
    this.flight = { target: this.controls.target.clone(), pos: this.controls.target.clone().add(offset.setLength(d)) };
  }

  spawnShootingStar(from) {
    this.shooting = { pos: from ? from.clone() : V(rand(-50, 30), rand(22, 34), -80), vel: V(rand(30, 45), rand(-12, -6), 0), life: 1.1 };
  }

  _screen(v) {
    const p = v.clone().project(this.camera);
    return { x: ((p.x + 1) / 2) * this.width, y: ((1 - p.y) / 2) * this.height, visible: p.z < 1 };
  }

  _pickSanta(x, y) {
    let best = null, bestDepth = Infinity;
    for (const s of this.santas) {
      if (s.vanishing || !this._isShown(s)) continue;
      const foot = this._screen(V(s.x, 0, s.z)), top = this._screen(V(s.x, 1.7 * s.size, s.z));
      const h = foot.y - top.y, w = Math.max(14, h * 0.36);
      if (Math.abs(x - foot.x) > w || y < top.y - 4 || y > foot.y + 6) continue;
      const depth = this.camera.position.distanceToSquared(V(s.x, 1, s.z));
      if (depth < bestDepth) { best = s; bestDepth = depth; }
    }
    return best;
  }

  _rayFrom(x, y) {
    this.ray.setFromCamera(new THREE.Vector2((x / this.width) * 2 - 1, 1 - (y / this.height) * 2), this.camera);
    return this.ray;
  }
  _pickProp(x, y) { return this._rayFrom(x, y).intersectObjects(this.proxies, false)[0]?.object || null; }

  _interact(prop) {
    const id = prop.userData.id;
    if (id === "tree") {
      this.timers.tree = 3.2;
      this.fx.burst(V(0, 10, -7), "#fff0a8", 90, 6, 0.4, 1.6);
      for (let i = 0; i < 90; i++) { const a = rand(0, 6.283), h = rand(1.5, 9); this.fx.emit(V(Math.cos(a) * (3.8 - h * 0.34), h, -7 + Math.sin(a) * (3.8 - h * 0.34)), V(0, rand(0.3, 1.4), 0), "#ffcc55", rand(0.2, 0.45), rand(1, 2.6)); }
    } else if (id === "church") {
      this.timers.church = 2.6;
      this.fx.burst(this.church.group.position.clone().add(V(0, 8.8, 1.4)), "#ffcf70", 60, 4, 0.35, 1.4, 0.5);
    } else if (id === "snowman") {
      this.timers.snowman = 2;
      this.fx.burst(this.snowman.group.position.clone().add(V(0, 3.4, 0)), "#e0f2fe", 45, 2.5, 0.3, 1.2);
    } else if (id === "moon") {
      this.timers.sleigh = 3;
      this.spawnShootingStar(this.moon.position.clone().add(V(-6, 3, 1)));
      this.fx.burst(this.moon.position, "#fff3b0", 60, 12, 1.8, 1.4, 0);
    } else if (id === "bcopz") {
      const colors = ["#ffd166", "#ef233c", "#4ade80", "#7dd3fc", "#ffffff"];
      for (let i = 0; i < 7; i++) this.rockets.push({ delay: i * 0.22, at: V(rand(-9, 9), rand(6, 11), rand(-2, 7)), color: colors[i % 5] });
    }
    this.onPropInteract(id);
  }

  _bindEvents() {
    let resizeTimer;
    window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => this._resize(), 120); });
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
      if (e.buttons === 0 && this.time - lastTrail > 0.05) {
        lastTrail = this.time;
        const ray = this._rayFrom(x, y).ray;
        this.fx.emit(ray.at(12, new THREE.Vector3()), V(rand(-0.2, 0.2), rand(0, 0.5), 0), "#ffeaa7", 0.09, 0.5);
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
      if (ground && ground.length() < 40) this.fx.burst(ground.setY(0.2), "#e0f2fe", 16, 1.6, 0.18, 0.7);
      else {
        this.spawnShootingStar(ray.at(110, new THREE.Vector3()));
        this.onPropInteract("sky");
      }
    });
    c.addEventListener("pointerleave", () => { this.pointer = null; });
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
  }

  start() {
    if (!this.renderer) return;
    let last = performance.now(), frames = 0, since = last, warm = 0;
    this.renderer.setAnimationLoop((now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      // A long gap means the tab was hidden; don't count it against performance.
      if (now - last > 500) { frames = 0; since = now; }
      last = now;
      this.update(dt);
      if (this.quality > 0) this.composer.render(); else this.renderer.render(this.scene, this.camera);
      frames++;
      if (now - since > 3000) {
        const fps = (frames * 1000) / (now - since);
        frames = 0; since = now;
        if (warm++ > 0 && fps < 45 && this.quality > 0) { this.quality--; this._applyQuality(); }
      }
    });
  }

  _walk(dt) {
    const { hw, z0, z1 } = this.bounds;
    const obstacles = [this.snowman.group.position, this.sign.position, this.gifts.group.position, ...this.lamps.map((l) => l.position)];
    const radius = [1.6, 1.5, 2.2, 0.8, 0.8, 0.8, 0.8];
    for (const s of this.santas) {
      s.waveTimer = Math.max(0, s.waveTimer - dt);
      s.jumpTimer = Math.max(0, s.jumpTimer - dt);
      s.visible = this._isShown(s) ? 1 : 0;
      s.moving = false;
      if (s.vanishing) {
        s.vanishTimer -= dt;
        if (s.vanishTimer <= 0) { s.vanishTimer = 0; s.vanishing = false; s.visible = this._isShown(s) ? 1 : 0; }
        continue;
      }
      if (!s.visible) continue;
      const toCamera = Math.atan2(this.camera.position.x - s.x, this.camera.position.z - s.z);
      let want = s.yaw;
      if (s === this.hovered) { s.waveTimer = Math.max(s.waveTimer, 0.25); want = toCamera; }
      else if (s.pauseTimer > 0) { s.pauseTimer -= dt; want = toCamera; }
      else if (Math.random() < dt * 0.14) { s.pauseTimer = rand(1, 2.8); if (Math.random() < 0.65) s.waveTimer = s.pauseTimer; }
      else {
        if (Math.random() < dt * 0.8) s.heading += rand(-0.8, 0.8);
        let vx = Math.sin(s.heading), vz = Math.cos(s.heading);
        const push = (ox, oz, r, k) => {
          const dx = s.x - ox, dz = s.z - oz, d = Math.hypot(dx, dz);
          if (d < r && d > 0.01) { const f = ((r - d) / r) * k; vx += (dx / d) * f; vz += (dz / d) * f; }
        };
        for (const o of this.santas) if (o !== s && o.visible) push(o.x, o.z, 1.3 * s.size, 2.6);
        obstacles.forEach((o, i) => push(o.x, o.z, radius[i] + 0.4, 4));
        if (s.x < -hw + 1) vx += 1.5; if (s.x > hw - 1) vx -= 1.5;
        if (s.z < z0 + 1) vz += 1.5; if (s.z > z1 - 1) vz -= 1.5;
        const len = Math.hypot(vx, vz) || 1;
        s.heading = Math.atan2(vx, vz);
        s.x = THREE.MathUtils.clamp(s.x + (vx / len) * s.speed * dt, -hw, hw);
        s.z = THREE.MathUtils.clamp(s.z + (vz / len) * s.speed * dt, z0, z1);
        s.moving = true;
        want = s.heading;
        const before = s.walkPhase;
        s.walkPhase += dt * (4 + s.speed * 3);
        const step = Math.floor(s.walkPhase / Math.PI);
        if (step !== Math.floor(before / Math.PI)) {
          const side = step % 2 ? 0.14 : -0.14;
          this.printList.push({ x: s.x + Math.cos(s.yaw) * side, z: s.z - Math.sin(s.yaw) * side, yaw: s.yaw, life: 2.4 });
          if (this.printList.length > 260) this.printList.shift();
        }
      }
      s.yaw += Math.atan2(Math.sin(want - s.yaw), Math.cos(want - s.yaw)) * Math.min(1, dt * 8);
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
    const tg = this.controls.target;
    tg.set(THREE.MathUtils.clamp(tg.x, -14, 14), THREE.MathUtils.clamp(tg.y, 0.5, 7), THREE.MathUtils.clamp(tg.z, -9, 12));
    this.controls.update();

    const hovered = this.pointer ? this._pickSanta(this.pointer.x, this.pointer.y) : null;
    if (hovered !== this.hovered) { this.hovered = hovered; this.onHoverSanta(hovered); }
    const prop = this.pointer && !hovered ? this._pickProp(this.pointer.x, this.pointer.y) : null;
    this.canvas.style.cursor = hovered || prop ? "pointer" : "grab";

    this._walk(dt);
    const o = (this.dummy ||= new THREE.Object3D());
    const set = (mesh, i, x, y, z, sx, sz, yaw = 0) => {
      o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.set(sx, 1, sz); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
    };
    let rings = 0;
    const color = new THREE.Color();
    this.santas.forEach((s, i) => {
      this.actors.pose(i, s, t);
      const size = s.visible * s.size * (s.vanishing ? s.vanishTimer / 1.1 : 1);
      set(this.contact, i, s.x, 0.045, s.z, size * 1.25, size * 1.05);
      const hot = s === this.hovered, found = this.highlightedSantaId === s.santaIndex;
      if (s.visible && !s.vanishing && (hot || found || this.revealedIds.has(s.participantId))) {
        const r = s.size * (hot || found ? 1.7 + Math.sin(t * 6) * 0.12 : 1.3);
        set(this.rings, rings, s.x, 0.07, s.z, r, r, t * 1.4);
        this.rings.setColorAt(rings++, color.set(found ? "#6effb4" : hot ? "#ffd166" : "#4fbf8a").multiplyScalar(hot || found ? 2 : 0.8));
        if ((hot || found) && Math.random() < dt * 14) this.fx.emit(V(s.x + rand(-0.6, 0.6), 0.15, s.z + rand(-0.6, 0.6)), V(0, rand(0.6, 1.4), 0), "#ffd166", 0.14, 0.8);
      }
    });
    this.actors.commit(this.santas.length);
    this.contact.count = this.santas.length;
    this.rings.count = rings;
    this.printList = this.printList.filter((p) => (p.life -= dt) > 0);
    this.printList.forEach((p, i) => { const k = Math.min(1, p.life); set(this.prints, i, p.x, 0.04, p.z, 0.2 * k, 0.32 * k, p.yaw); });
    this.prints.count = this.printList.length;
    for (const m of [this.contact, this.rings, this.prints]) m.instanceMatrix.needsUpdate = true;
    if (this.rings.instanceColor) this.rings.instanceColor.needsUpdate = true;

    // Scenery animation
    const surge = T.tree > 0 ? 1 + Math.abs(Math.sin(t * 9)) * 0.9 : 1;
    this.tree.garland.material.color.set("#ffc457").multiplyScalar((2.4 + Math.sin(t * 3) * 0.7) * surge);
    this.tree.lamp.intensity = 40 * surge;
    this.tree.starHalo.scale.setScalar((4 + Math.sin(t * 2.4) * 0.5) * surge);
    this.tree.star.rotation.y = Math.sin(t * 0.7) * 0.5;
    const bell = T.church > 0 ? 1 + Math.abs(Math.sin(t * 7)) * 0.7 : 1;
    this.church.glow.intensity = 26 * bell;
    this.church.glassMat.color.setRGB(1.5, 1.35, 1.1).multiplyScalar(bell);
    const w = T.snowman > 0 ? Math.sin(t * 16) * Math.min(1, T.snowman) : 0;
    this.snowman.head.rotation.z = w * 0.16;
    this.snowman.hat.rotation.z = -w * 0.3;
    this.snowman.hat.position.y = 0.36 + Math.abs(w) * 0.35;
    this.gifts.flame.scale.set(1, 1.8 + Math.sin(t * 17) * 0.25, 1);
    this.gifts.lamp.intensity = 9 + Math.sin(t * 13) * 1.4 + Math.sin(t * 29) * 0.8;

    // Sleigh crosses the sky past the moon, trailing stardust.
    this.sleighT = ((this.sleighT ?? 0.28) + dt * (T.sleigh > 0 ? 0.14 : 0.028)) % 1;
    const sx = -65 + this.sleighT * 130, sy = 15.5 + Math.sin(this.sleighT * 9) * 1.6;
    this.sleigh.group.position.set(sx, sy, -66);
    this.sleigh.group.rotation.z = Math.cos(this.sleighT * 9) * 0.09;
    this.sleigh.legs.forEach((l, i) => (l.rotation.z = Math.sin(t * 9 + i * 1.7) * 0.7));
    this.fx.emit(V(sx - 1.6, sy + 0.4 + rand(-0.3, 0.3), -66), V(rand(-1.5, -0.3), rand(-0.8, 0.4), 0), Math.random() < 0.6 ? "#ffd166" : "#ffffff", rand(0.4, 0.9), rand(0.8, 2));

    if (t > (this.nextStar ??= 6)) { this.nextStar = t + rand(9, 18); this.spawnShootingStar(); }
    if (this.shooting) {
      const s = this.shooting;
      for (let i = 0; i < 4; i++) { s.pos.addScaledVector(s.vel, dt / 4); this.fx.emit(s.pos, V(0, 0, 0), "#fff6d8", 0.9, 0.5); }
      if ((s.life -= dt) <= 0) this.shooting = null;
    }
    this.rockets = this.rockets.filter((r) => {
      if ((r.delay -= dt) > 0) return true;
      this.fx.burst(r.at, r.color, 110, 6.5, 0.38, 1.7, 2.4);
      this.fx.emit(r.at, V(0, 0, 0), r.color, 6, 0.35);
      return false;
    });
    if (t > (this.nextSmoke ??= 0)) {
      this.nextSmoke = t + 0.28;
      const at = this.church.chimney.clone().multiply(this.church.group.scale).add(this.church.group.position);
      this.smoke.emit(at, V(rand(0.2, 0.6), rand(0.7, 1.1), 0), "#8d97ad", 0.7, 4, 0, 0.45);
    }
    if (Math.random() < dt * 6) this.fx.emit(V(rand(-this.bounds.hw, this.bounds.hw), rand(0.4, 3), rand(-3, 10)), V(rand(-0.2, 0.2), rand(-0.05, 0.25), rand(-0.2, 0.2)), "#ffdf8a", 0.11, rand(1.5, 3.5));
    this.fx.update(dt);
    this.smoke.update(dt);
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
      el.className = `tag ${kind}`;
      el.style.display = "";
      el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`;
    };
    for (const s of this.santas) {
      if (!s.visible || s.vanishing) continue;
      const hot = s === this.hovered, found = this.highlightedSantaId === s.santaIndex, done = this.revealedIds.has(s.participantId);
      if (!hot && !found && !(done && this.showNameTags)) continue;
      const person = this.participantMap.get(s.participantId);
      const text = done && person && (this.showNameTags || hot) ? `✓ ${person.name}` : `Santa #${String(s.santaIndex).padStart(2, "0")}`;
      show(text, V(s.x, 1.95 * s.size, s.z), done ? "done" : hot || found ? "hot" : "");
    }
    if (prop) show(prop.userData.label, V(prop.position.x, prop.userData.id === "moon" ? prop.position.y - 7 : prop.position.y + 2, prop.position.z), "prop");
    for (let i = n; i < this.tags.length; i++) this.tags[i].style.display = "none";
  }
}

window.ChristmasWorld = { WorldEngine };
