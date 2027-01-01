import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { Water } from 'three/addons/objects/Water.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const W = 1080, H = 1920;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eo = x => 1 - Math.pow(1 - cl(x), 3);
const lerp = (a, b, k) => a + (b - a) * k;

// ---------- deterministic noise ----------
let seed = 1234;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const P = new Uint8Array(512); { const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const grad = (h, x, y) => { const u = (h & 1) ? x : -x, v = (h & 2) ? y : -y; return ((h & 4) ? u + v : u - v) * .7; };
function noise2(x, y) { const X = Math.floor(x) & 255, Y = Math.floor(y) & 255; x -= Math.floor(x); y -= Math.floor(y); const u = x * x * (3 - 2 * x), v = y * y * (3 - 2 * y);
  const a = P[X] + Y, b = P[X + 1] + Y; return lerp(lerp(grad(P[a], x, y), grad(P[b], x - 1, y), u), lerp(grad(P[a + 1], x, y - 1), grad(P[b + 1], x - 1, y - 1), u), v); }
const fbm = (x, y, o = 5) => { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * noise2(x * f, y * f); f *= 2.03; a *= .5; } return s; };
const ridged = (x, y, o = 6) => { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { const n = 1 - Math.abs(noise2(x * f, y * f)); s += a * n * n; f *= 2.1; a *= .5; } return s; };

// procedural textures (normal + roughness maps)
function noiseTex(size, scale, fn) { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'); const d = x.createImageData(size, size);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) { const v = fn(i / size * scale, j / size * scale); const k = (j * size + i) * 4; d.data[k] = v[0]; d.data[k + 1] = v[1]; d.data[k + 2] = v[2]; d.data[k + 3] = 255; }
  x.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function normalFromHeight(size, scale, strength, hf) { return noiseTex(size, scale, (u, v) => { const e = scale / size; const h = hf(u, v), hx = hf(u + e, v), hy = hf(u, v + e); const nx = (h - hx) * strength, ny = (h - hy) * strength; const l = Math.hypot(nx, ny, 1); return [(nx / l * .5 + .5) * 255, (ny / l * .5 + .5) * 255, (1 / l * .5 + .5) * 255]; }); }

// ---------- renderer ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .55;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('gl').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(48, W / H, .5, 6000);
scene.fog = new THREE.FogExp2(0x9a8aa8, .0011);

// sky (HDRI-style environment lighting)
const sky = new Sky(); sky.scale.setScalar(10000); scene.add(sky);
const su = sky.material.uniforms; su.turbidity.value = 9; su.rayleigh.value = 3.2; su.mieCoefficient.value = .005; su.mieDirectionalG.value = .88;
const pmrem = new THREE.PMREMGenerator(renderer); const skyScene = new THREE.Scene(); const sky2 = new Sky(); sky2.scale.setScalar(10000); skyScene.add(sky2);
let envRT = null, envKey = null;
const sun = new THREE.Vector3();

// stars on a big dome, fading at dawn
seed = 5; const sN = 1600, spos = new Float32Array(sN * 3); for (let i = 0; i < sN; i++) { const th = rnd() * Math.PI * 2, ph = Math.acos(rnd() * .9); const r = 3000; spos[i * 3] = r * Math.sin(ph) * Math.cos(th); spos[i * 3 + 1] = r * Math.cos(ph); spos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th); }
const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(spos, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, color: 0xfff2dd, transparent: true, fog: false, depthWrite: false })); scene.add(stars);
// lights
const sunLight = new THREE.DirectionalLight(0xffd2a0, 2.2); sunLight.castShadow = true; sunLight.shadow.mapSize.set(2048, 2048);
Object.assign(sunLight.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 1, far: 1500 }); sunLight.shadow.radius = 6; sunLight.shadow.bias = -.0004;
scene.add(sunLight); scene.add(sunLight.target);
const hemi = new THREE.HemisphereLight(0x8fa0ff, 0x2a1a20, .35); scene.add(hemi);

// ---------- water (planar reflection + animated normal map) ----------
const waterNormals = normalFromHeight(256, 8, 3.2, (u, v) => fbm(u, v, 4));
const water = new Water(new THREE.PlaneGeometry(4000, 4000), { textureWidth: 768, textureHeight: 768, waterNormals, sunDirection: new THREE.Vector3(), sunColor: 0xffe0b0, waterColor: 0x140f1c, distortionScale: 1.6, fog: true });
water.rotation.x = -Math.PI / 2; water.material.uniforms.size.value = 6; scene.add(water);

// ---------- mountains (procedural noise terrain, snow by height, normal + roughness maps) ----------
const rockN = normalFromHeight(512, 24, 2.5, (u, v) => ridged(u, v, 5));
const rockR = noiseTex(256, 10, (u, v) => { const r = 150 + fbm(u, v, 4) * 180; return [r, r, r]; });
function range(w, d, segW, segD, z, hMax, sx, sz, off) {
  const g = new THREE.PlaneGeometry(w, d, segW, segD); g.rotateX(-Math.PI / 2); const p = g.attributes.position; const col = [];
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), zz = p.getZ(i);
    const mask = Math.pow(cl(1 - Math.abs(zz) / (d * .5)), .6);
    let h = ridged(x * sx + off, zz * sz + off, 6) * hMax * mask; h += fbm(x * .02, zz * .02) * 6;
    // saddle where the sun rises
    h *= 1 - .55 * Math.exp(-Math.pow((x - 0) / 110, 2));
    p.setY(i, h - 8); }
  g.computeVertexNormals(); const n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { const h = p.getY(i), slope = n.getY(i); const snow = cl((h - hMax * .45) / (hMax * .12)) * cl((slope - .55) / .25);
    const rk = .16 + fbm(p.getX(i) * .05, p.getZ(i) * .05) * .06; const c = [lerp(rk, .92, snow), lerp(rk * .92, .94, snow), lerp(rk * .9, 1, snow)]; col.push(...c); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .92, roughnessMap: rockR, normalMap: rockN, normalScale: new THREE.Vector2(1.2, 1.2), envMapIntensity: .8 });
  const mesh = new THREE.Mesh(g, m); mesh.position.z = z; mesh.receiveShadow = true; mesh.castShadow = true; scene.add(mesh); return mesh; }
range(2600, 700, 260, 80, -1050, 420, .0042, .0060, 11);
range(1800, 360, 200, 48, -520, 150, .006, .009, 47);

// ---------- rock island + temple ----------
const stoneN = normalFromHeight(512, 18, 3.0, (u, v) => fbm(u, v, 5) + .3 * Math.abs(noise2(u * 6, v * 1.2)));
const stoneR = noiseTex(256, 8, (u, v) => { const r = 120 + fbm(u, v, 4) * 200; return [r, r, r]; });
const stone = new THREE.MeshStandardMaterial({ color: 0xb8a08a, roughness: .85, roughnessMap: stoneR, normalMap: stoneN, normalScale: new THREE.Vector2(1.4, 1.4) });
const darkStone = stone.clone(); darkStone.color.set(0x6a5a52);
const island = new THREE.Group(); island.position.set(9, 0, -22); scene.add(island);
{ const g = new THREE.IcosahedronGeometry(9, 5); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i); const n = 1 + fbm(v.x * .3, v.z * .3 + v.y * .2) * .35; v.multiplyScalar(n); v.y = Math.min(v.y * .55, 1.6); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals();
  const rock = new THREE.Mesh(g, darkStone); rock.castShadow = rock.receiveShadow = true; island.add(rock); }
const temple = new THREE.Group(); temple.position.y = 1.6; island.add(temple);
const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; temple.add(m); return m; };
add(new THREE.BoxGeometry(9, .8, 9), darkStone, 0, .4, 0);
add(new THREE.BoxGeometry(7.6, .5, 7.6), stone, 0, 1.05, 0);
add(new THREE.BoxGeometry(5.2, 4.2, 5.2), stone, 0, 3.4, 0);
// shikhara: curved lathe with ribs
{ const pts = []; for (let i = 0; i <= 40; i++) { const k = i / 40; pts.push(new THREE.Vector2(2.9 * Math.pow(1 - k, .62) + .25, 5.5 + k * 10)); }
  add(new THREE.LatheGeometry(pts, 16), stone, 0, 0, 0);
  for (let i = 0; i < 14; i++) { const k = i / 14, r = 2.9 * Math.pow(1 - k, .62) + .26; const ring = add(new THREE.TorusGeometry(r, .035, 5, 16), darkStone, 0, 5.8 + k * 10, 0); ring.rotation.x = Math.PI / 2; }
  const am = add(new THREE.TorusGeometry(.75, .35, 10, 20), stone, 0, 15.7, 0); am.rotation.x = Math.PI / 2;
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc463, metalness: 1, roughness: .28 });
  add(new THREE.SphereGeometry(.45, 20, 14), gold, 0, 16.5, 0); add(new THREE.ConeGeometry(.2, .8, 12), gold, 0, 17.2, 0);
  add(new THREE.CylinderGeometry(.05, .05, 4, 6), darkStone, .1, 18.4, 0);
  const flag = add(new THREE.PlaneGeometry(2.2, 1.2, 10, 4), new THREE.MeshStandardMaterial({ color: 0xff6a10, side: THREE.DoubleSide, roughness: .7, emissive: 0x401000 }), 1.2, 19.6, 0); flag.name = 'flag'; }
// porch pillars + doorway glow
for (const x of [-1.8, 1.8]) add(new THREE.CylinderGeometry(.22, .26, 3, 10), stone, x, 2.8, 2.9);
add(new THREE.BoxGeometry(4.6, .45, 1.4), stone, 0, 4.5, 3.0);
const doorMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffb15a, emissiveIntensity: 3 });
add(new THREE.PlaneGeometry(1.4, 2.4), doorMat, 0, 2.5, 2.61);
const doorLight = new THREE.PointLight(0xffa04a, 18, 14, 2); doorLight.position.set(0, 2.6, 3.6); temple.add(doorLight);

// ---------- floating diyas (clay + flame glow: subsurface-like) ----------
const clay = new THREE.MeshStandardMaterial({ color: 0x8a3a16, roughness: .75, normalMap: stoneN, normalScale: new THREE.Vector2(.6, .6) });
const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 4.2, 1.6) });
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,230,170,1)'); g.addColorStop(.25, 'rgba(255,170,80,.55)'); g.addColorStop(1, 'rgba(255,120,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const diyaGeo = new THREE.LatheGeometry([new THREE.Vector2(0, 0), new THREE.Vector2(.55, .05), new THREE.Vector2(.7, .25), new THREE.Vector2(.62, .3), new THREE.Vector2(.05, .12)], 20);
const diyas = [];
seed = 99; for (let i = 0; i < 14; i++) { const g = new THREE.Group(); const b = new THREE.Mesh(diyaGeo, clay); b.castShadow = true; g.add(b);
  const f = new THREE.Mesh(new THREE.ConeGeometry(.09, .42, 10), flameMat); f.position.y = .5; g.add(f);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb860, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.set(2.6, 2.6, 1); s.position.y = .5; s.visible = false; g.add(s);
  g.userData = { x: -14 + rnd() * 30, z: -4 + rnd() * 30, sp: .25 + rnd() * .4, ph: rnd() * 7, t0: 15.0 + rnd() * 1.8, flame: f, glow: s };
  g.visible = false; scene.add(g); diyas.push(g); }
const diyaLights = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight(0xffa850, 0, 10, 2); scene.add(l); return l; });

// ---------- particles: dust/embers + marigold petals ----------
seed = 7; const dustN = 700, dpos = new Float32Array(dustN * 3), dseed = [];
for (let i = 0; i < dustN; i++) { dseed.push([rnd() * 80 - 40, rnd() * 30, rnd() * 70 - 45, rnd()]); }
const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: .16, map: glowTex, color: 0xffe0b0, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true })); scene.add(dust);
const petalGeo = new THREE.SphereGeometry(.22, 8, 6); petalGeo.scale(1, .18, .6);
const petalMat = new THREE.MeshStandardMaterial({ color: 0xff8a10, emissive: 0xff5a00, emissiveIntensity: .35, roughness: .55 });
const petals = new THREE.InstancedMesh(petalGeo, petalMat, 220); seed = 21; const pseed = []; for (let i = 0; i < 220; i++) pseed.push([rnd() * 40 - 20, rnd() * 30 - 5, rnd() * 40 - 20, rnd() * 7, .7 + rnd() * .8, rnd()]);
for (let i = 0; i < 220; i++) if (pseed[i][5] > .55) petals.setColorAt(i, new THREE.Color(0xffc21a)); else petals.setColorAt(i, new THREE.Color(0xff7a10));
petals.visible = false; scene.add(petals);

// ---------- post: AO, volumetric light scattering (god rays), bloom, output ----------
const composer = new EffectComposer(renderer); composer.setPixelRatio(1); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const gtao = new GTAOPass(scene, camera, W, H); gtao.output = GTAOPass.OUTPUT.Default; gtao.blendIntensity = .9; gtao.updateGtaoMaterial({ radius: 1.2, distanceFallOff: 1, thickness: 1.5 }); composer.addPass(gtao);
const godRays = new ShaderPass({ uniforms: { tDiffuse: { value: null }, sunPos: { value: new THREE.Vector2(.5, .5) }, strength: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 sunPos; uniform float strength; varying vec2 vUv;
  void main(){ vec4 base=texture2D(tDiffuse,vUv); vec2 d=(vUv-sunPos)/64.*0.9; vec2 uv=vUv; float decay=1.; vec3 acc=vec3(0.);
    for(int i=0;i<64;i++){ uv-=d; vec3 s=texture2D(tDiffuse,uv).rgb; float l=dot(s,vec3(.299,.587,.114)); acc+=s*smoothstep(.75,1.3,l)*decay; decay*=.965; }
    gl_FragColor=vec4(base.rgb+acc/64.*strength*vec3(1.,.82,.6),base.a); }` });
composer.addPass(godRays);
const bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), .4, .5, .9); composer.addPass(bloom);
composer.addPass(new OutputPass());

// ---------- animate ----------
const D = 21;
const flagGeo = temple.getObjectByName('flag').geometry, flag0 = flagGeo.attributes.position.array.slice();
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3();
window.setT = function (t) {
  // sun: from below horizon to low golden angle behind the saddle
  const elev = lerp(-4.5, 4.2, eo((t - 2.0) / 11)), az = 180;
  const phi = THREE.MathUtils.degToRad(90 - elev), th = THREE.MathUtils.degToRad(az); sun.setFromSphericalCoords(1, phi, th);
  su.sunPosition.value.copy(sun); water.material.uniforms.sunDirection.value.copy(sun).normalize();
  const key = Math.round(elev * 4) / 4; if (key !== envKey) { envKey = key; sky2.material.uniforms.sunPosition.value.copy(sun); Object.assign(sky2.material.uniforms, {}); ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG'].forEach(k => sky2.material.uniforms[k].value = su[k].value); if (envRT) envRT.dispose(); envRT = pmrem.fromScene(skyScene); scene.environment = envRT.texture; }
  const day = cl((elev + 4.5) / 8.7);
  sunLight.position.copy(sun).multiplyScalar(600).add(new THREE.Vector3(0, 0, -40)); sunLight.intensity = lerp(0, 3.0, cl((elev + 1) / 6));
  sunLight.color.setHSL(.07, .9, lerp(.55, .72, day)); hemi.intensity = lerp(.18, .45, day);
  renderer.toneMappingExposure = lerp(.30, .22, ease(day));
  scene.fog.color.setHSL(lerp(.66, .05, day), lerp(.3, .5, day), lerp(.12, .32, day)); scene.fog.density = lerp(.0012, .0008, day);
  water.material.uniforms.time.value = t * .55; stars.material.opacity = cl(1 - day * 1.6) * .9;
  // camera: slow dolly forward and rise
  const k = ease(t / D); camera.position.set(lerp(-2, 1, k), lerp(3.2, 5.2, k), lerp(46, 30, k)); camera.lookAt(lerp(2, 4, k), lerp(14, 11, k), -60);
  // flag wave
  const fp = flagGeo.attributes.position; for (let i = 0; i < fp.count; i++) { const x = flag0[i * 3]; fp.setZ(i, Math.sin(x * 3 - t * 6) * .12 * (x + 1.1)); } fp.needsUpdate = true; flagGeo.computeVertexNormals();
  doorMat.emissiveIntensity = 3 + .4 * Math.sin(t * 9); doorLight.intensity = lerp(22, 10, day) + 2 * Math.sin(t * 11);
  // diyas
  let li = 0; for (const g of diyas) { const u = g.userData; const a = cl((t - u.t0) / 1.0); g.visible = a > 0; if (!g.visible) continue;
    g.position.set(u.x + (t - u.t0) * u.sp, .05 + Math.sin(t * 1.3 + u.ph) * .04, u.z - (t - u.t0) * .3); g.rotation.z = Math.sin(t * 1.1 + u.ph) * .05; g.scale.setScalar(lerp(.2, 1, eo(a)));
    const fl = 1 + .15 * Math.sin(t * 13 + u.ph) + .07 * Math.sin(t * 21 + u.ph); u.flame.scale.set(1, fl, 1); 
    if (li < diyaLights.length && u.z > 4) { diyaLights[li].position.copy(g.position).add(V.set(0, .8, 0)); diyaLights[li].intensity = 3 * a * fl; li++; } }
  for (; li < diyaLights.length; li++) diyaLights[li].intensity = 0;
  // dust drifting in the light
  for (let i = 0; i < dustN; i++) { const [x, y, z, s] = dseed[i]; dpos[i * 3] = x + Math.sin(t * .3 + s * 9) * 1.5; dpos[i * 3 + 1] = (y + t * (.2 + s * .3)) % 30; dpos[i * 3 + 2] = z + t * .4; }
  dustGeo.attributes.position.needsUpdate = true; dust.material.opacity = lerp(.25, .7, day);
  // petals from 14.6s
  petals.visible = t > 14.6; if (petals.visible) { const tt = t - 14.6; for (let i = 0; i < 220; i++) { const [x, y, z, ph, sp] = pseed[i];
      V.set(x + Math.sin(tt * 1.2 + ph) * 1.5 + camera.position.x, 16 + y - tt * sp * 2.2, z + camera.position.z - 22); Q.setFromEuler(new THREE.Euler(tt * 2 + ph, tt * 1.3 + ph, tt + ph)); M.compose(V, Q, S.setScalar(1)); petals.setMatrixAt(i, M); } petals.instanceMatrix.needsUpdate = true; }
  // god rays toward the sun's screen position
  V.copy(sun).multiplyScalar(4000).add(camera.position).project(camera); godRays.uniforms.sunPos.value.set(V.x * .5 + .5, V.y * .5 + .5);
  godRays.uniforms.strength.value = lerp(0, .9, cl((elev + 2) / 5)) * (V.z < 1 ? 1 : 0);
  bloom.strength = lerp(.5, .35, day);
  composer.render();
  if (window.setText) window.setText(t);
};
window.ready = document.fonts.ready.then(() => { window.setT(0); return true; });
