// CarbonTwin Lab: 3D hero scenes (Three.js, vendored in assets/vendor, no build step).
// Each <div class="stage" data-scene="mark|ladder"> holds an SVG poster; this module adds a
// WebGL canvas on top and fades it in once the first frame is drawn. If WebGL is missing the
// poster simply stays. Interaction: cursor parallax, scroll, hover/tap. All motion is off under
// prefers-reduced-motion (a still 3D frame is drawn instead). Rendering pauses off-screen.
import * as THREE from './vendor/three.module.min.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const C = { deep: '#0F3D5E', teal: '#14A098', mint: '#7FE0D6', white: '#f4f8fa' };
const LADDER = ['#1a9641', '#5bb450', '#a6d96a', '#f2d64b', '#fdae61', '#f46d43', '#d73027'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const { damp, clamp } = THREE.MathUtils;

// Pointer in -1..1 across the window (shared by every stage)
const pointer = { x: 0, y: 0, touched: 0 };
addEventListener('pointermove', e => {
  pointer.x = (e.clientX / innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / innerHeight) * 2 + 1;
}, { passive: true });

function start(stage) {
  const kind = stage.dataset.scene;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  stage.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping; // keeps brand colours true
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100); // narrow lens, product-shot look
  camera.position.set(0, 0, 8.2);
  const key = new THREE.DirectionalLight('#ffffff', 1.6);
  key.position.set(3, 4, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(C.mint, 0.9);
  rim.position.set(-4, -1, -3);
  scene.add(rim);

  const rig = new THREE.Group(); // parallax lives here, so it never fights the scene's own motion
  scene.add(rig);
  const api = kind === 'ladder' ? buildLadder(rig, camera) : buildMark(rig);

  // Size to the stage, cap pixel ratio (1.5 on phones, 2 elsewhere)
  function resize() {
    const r = stage.getBoundingClientRect();
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 760 ? 1.5 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduce) draw(0, 0);
  }

  // Hover / tap inside the stage
  const local = new THREE.Vector2(9, 9);
  let inside = false;
  stage.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    local.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    inside = true;
  });
  stage.addEventListener('pointerleave', () => { inside = false; local.set(9, 9); });
  stage.addEventListener('pointerdown', e => {
    const r = canvas.getBoundingClientRect();
    local.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    pointer.touched = performance.now();
    if (api.tap) api.tap(local, camera);
  });

  // How far the hero has been scrolled out of view: 0 at rest, 1 when gone
  const hero = stage.closest('section') || stage;
  const scrollP = () => {
    const r = hero.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, r.height), 0, 1);
  };

  let last = 0, t0 = performance.now(), shown = false;
  function draw(time, dt) {
    const s = { t: (time - t0) / 1000, dt, scroll: reduce ? 0 : scrollP(), local, inside, camera, reduce };
    if (!reduce) {
      rig.rotation.y = damp(rig.rotation.y, pointer.x * 0.38, 3.5, dt);
      rig.rotation.x = damp(rig.rotation.x, -pointer.y * 0.22, 3.5, dt);
      camera.position.x = damp(camera.position.x, pointer.x * 0.35, 2.5, dt);
      camera.lookAt(0, 0, 0);
    }
    api.update(s);
    renderer.render(scene, camera);
    if (!shown) { shown = true; requestAnimationFrame(() => stage.classList.add('live')); }
  }
  function tick(time) {
    const dt = last ? Math.min((time - last) / 1000, 0.1) : 0.016; // frame-rate independent
    last = time;
    draw(time, dt);
  }

  resize();
  new ResizeObserver(resize).observe(stage);
  if (reduce) { draw(performance.now(), 0); return; }
  new IntersectionObserver(([e]) => {
    last = 0;
    renderer.setAnimationLoop(e.isIntersecting ? tick : null);
  }).observe(stage);
}

/* ---------- Scene 1: the CarbonTwin mark (plant ring dissolving into data pixels) ---------- */
function buildMark(rig) {
  const R = 1.4, TUBE = 0.23;
  const mark = new THREE.Group();
  rig.add(mark);

  const white = new THREE.MeshPhysicalMaterial({ color: C.white, roughness: 0.28, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.15 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R, TUBE, 40, 120, Math.PI), white);
  ring.rotation.z = Math.PI / 2; // left half: from the top, round the left, to the bottom
  mark.add(ring);
  const capGeo = new THREE.SphereGeometry(TUBE, 32, 16);
  [1, -1].forEach(sy => { const c = new THREE.Mesh(capGeo, white); c.position.set(0, sy * R, 0); mark.add(c); });

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 48, 32),
    new THREE.MeshPhysicalMaterial({ color: C.teal, roughness: 0.2, clearcoat: 1, emissive: C.teal, emissiveIntensity: 0.25 })
  );
  mark.add(core);

  // 9 pixels on the right half, shrinking, mint then teal (same maths as the SVG logo)
  const mint = new THREE.MeshStandardMaterial({ color: C.mint, roughness: 0.32, metalness: 0.1, emissive: C.mint, emissiveIntensity: 0.12 });
  const teal = new THREE.MeshStandardMaterial({ color: C.teal, roughness: 0.32, metalness: 0.1 });
  const box = new THREE.BoxGeometry(1, 1, 1);
  const px = [];
  for (let i = 0; i < 9; i++) {
    const a = (-90 + 180 * (i + 0.5) / 9) * Math.PI / 180, s = (40 - 2.8 * i) / 100;
    const m = new THREE.Mesh(box, i < 5 ? mint : teal);
    const home = new THREE.Vector3(R * Math.cos(a), -R * Math.sin(a), 0);
    m.scale.setScalar(s);
    m.position.copy(home);
    m.userData = { home, dir: home.clone().normalize(), i, spin: (i % 2 ? 1 : -1) * (0.4 + i * 0.07) };
    mark.add(m);
    px.push(m);
  }

  // A thin orbit with three data points travelling on it
  const orbit = new THREE.Group();
  orbit.rotation.set(1.15, 0.25, 0);
  rig.add(orbit);
  const pts = new THREE.EllipseCurve(0, 0, 2.35, 2.35).getPoints(160);
  orbit.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: C.mint, transparent: true, opacity: 0.32 })));
  const dotMat = new THREE.MeshBasicMaterial({ color: C.mint });
  const dots = [0, 1, 2].map(k => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.045 + k * 0.01, 16, 8), dotMat); orbit.add(d); return d; });

  let spread = 0;
  return {
    update({ t, dt, scroll, inside, reduce }) {
      const tapBoost = performance.now() - pointer.touched < 1200 ? 1 : 0;
      spread = reduce ? 0 : damp(spread, Math.max(inside ? 0.55 : 0, tapBoost), 3, dt);
      const out = spread + scroll * 2.2; // scrolling away dissolves the ring further into data
      px.forEach(m => {
        const { home, dir, i, spin } = m.userData;
        const bob = reduce ? 0 : Math.sin(t * 1.3 + i * 0.7) * 0.05;
        m.position.set(
          home.x + dir.x * out * (0.25 + i * 0.09),
          home.y + dir.y * out * (0.25 + i * 0.09) + bob,
          (i - 4) * 0.08 * out
        );
        m.rotation.set(reduce ? 0 : t * spin * 0.35 + out * i * 0.25, reduce ? 0.5 : t * spin * 0.5 + 0.5, out * 0.4);
      });
      mark.rotation.y = reduce ? -0.35 : Math.sin(t * 0.35) * 0.22 - 0.2 + scroll * 0.9;
      mark.rotation.x = reduce ? 0.12 : Math.sin(t * 0.27) * 0.06 + 0.1;
      core.scale.setScalar(reduce ? 1 : 1 + Math.sin(t * 2) * 0.05);
      orbit.rotation.z = reduce ? 0.4 : t * 0.06;
      dots.forEach((d, k) => {
        const a = (reduce ? 0 : t * (0.35 + k * 0.08)) + k * 2.1;
        d.position.set(Math.cos(a) * 2.35, Math.sin(a) * 2.35, 0);
      });
    }
  };
}

/* ---------- Scene 2: the A–G class ladder as 3D bars ---------- */
function buildLadder(rig, camera) {
  camera.position.z = 9;
  const group = new THREE.Group();
  group.rotation.set(0.18, -0.42, 0);
  rig.add(group);

  // An arrow-shaped bar, like the 2D ladder
  function chevron(w) {
    const h = 0.46, tip = 0.22, sh = new THREE.Shape();
    sh.moveTo(0, -h / 2); sh.lineTo(w - tip, -h / 2); sh.lineTo(w, 0); sh.lineTo(w - tip, h / 2); sh.lineTo(0, h / 2); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 3 });
    g.translate(0, 0, -0.17);
    return g;
  }
  // White letter on the front face (drawn once to a small canvas)
  function letter(ch) {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d');
    x.fillStyle = '#fff'; x.font = '800 92px Inter, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(ch, 64, 70);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.4), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  }

  const bars = LADDER.map((col, i) => {
    const w = 1.9 + i * 0.42, y = (3 - i) * 0.6;
    const g = new THREE.Group();
    const mesh = new THREE.Mesh(chevron(w), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.25 }));
    const l = letter('ABCDEFG'[i]); l.position.set(0.32, 0, 0.215);
    g.add(mesh, l);
    g.position.set(-2.4, y, 0);
    g.userData = { i, y, w, lift: 0 };
    mesh.userData.bar = g;
    group.add(g);
    return g;
  });

  const ray = new THREE.Raycaster();
  const meshes = bars.map(b => b.children[0]);
  let hovered = null, tapped = null, tapAt = 0;
  const pick = (v) => { ray.setFromCamera(v, camera); const h = ray.intersectObjects(meshes, false)[0]; return h ? h.object.userData.bar : null; };

  return {
    tap(v) { tapped = pick(v); tapAt = performance.now(); },
    update({ t, dt, scroll, local, inside, reduce }) {
      hovered = inside ? pick(local) : null;
      if (performance.now() - tapAt < 1600 && tapped) hovered = hovered || tapped;
      document.body.style.cursor = hovered ? 'pointer' : '';
      bars.forEach(b => {
        const { i, y } = b.userData;
        const grow = reduce ? 1 : clamp((t - 0.15 - i * 0.09) / 0.7, 0, 1);
        const e = 1 - Math.pow(1 - grow, 3); // ease out
        b.scale.set(Math.max(e, 0.001), 1, 1);
        b.userData.lift = damp(b.userData.lift, b === hovered ? 1 : 0, 8, dt || 1);
        const lift = b.userData.lift;
        b.position.z = lift * 0.55 + (reduce ? 0 : scroll * (i - 3) * 0.35);
        b.position.x = -2.4 + lift * 0.18;
        b.position.y = y + (reduce ? 0 : Math.sin(t * 1.1 + i * 0.6) * 0.035);
      });
      group.rotation.y = reduce ? -0.42 : -0.42 + Math.sin(t * 0.3) * 0.08 + scroll * 0.6;
    }
  };
}

function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
  catch (e) { return false; }
}

if (hasWebGL()) {
  const go = () => document.querySelectorAll('.stage[data-scene]').forEach(s => { try { start(s); } catch (e) { console.warn('3D off:', e); } });
  // Fonts first (for the ladder letters), then the scene
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(go);
} else {
  document.documentElement.classList.add('no-webgl');
}
