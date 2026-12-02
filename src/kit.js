import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export { THREE };
export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- materiales ----------
const std = (color, metalness, roughness, extra = {}) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
export const M = {
  steel: std(0xd3dade, 0.9, 0.28),
  steelDark: std(0x8f9aa3, 0.85, 0.4),
  brushed: std(0xbcc5cb, 0.75, 0.48),
  white: std(0xf4f6f7, 0.05, 0.55),
  dark: std(0x1f2a33, 0.3, 0.6),
  rubber: std(0x2b3238, 0.0, 0.9),
  red: std(0xd8232a, 0.2, 0.45),
  blue: std(0x2f6fb5, 0.25, 0.5),
  green: std(0x63b07c, 0.1, 0.6, { side: THREE.DoubleSide }),
  greenDark: std(0x3f8f5c, 0.2, 0.5),
  cream: std(0xf7ecd2, 0.0, 0.5),
  cheese: std(0xf3dc9a, 0.0, 0.65),
  copper: std(0xc77b45, 0.9, 0.35),
  film: new THREE.MeshPhysicalMaterial({ color: 0xcfe6f5, transparent: true, opacity: 0.35, roughness: 0.1, metalness: 0, side: THREE.DoubleSide }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xdfe7ec, transparent: true, opacity: 0.28, roughness: 0.08, metalness: 0.4, side: THREE.DoubleSide, depthWrite: false }),
  screen: std(0x0f2233, 0.2, 0.3, { emissive: 0x2a86c9, emissiveIntensity: 0.9 }),
};
export const glow = (color) => new THREE.MeshBasicMaterial({ color });
export const tinted = (color, opacity = 0.32) => new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, roughness: 0.15, metalness: 0.1, depthWrite: false });

// ---------- primitivas ----------
export function add(parent, mesh, x = 0, y = 0, z = 0) { mesh.position.set(x, y, z); parent.add(mesh); return mesh; }
export const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
export const cyl = (r, h, mat, seg = 40, r2 = r) => new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, seg), mat);
export const sph = (r, mat) => new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), mat);
// cilindro acostado sobre el eje X o Z
export function cylX(r, len, mat, seg = 32) { const m = cyl(r, len, mat, seg); m.rotation.z = Math.PI / 2; return m; }
export function cylZ(r, len, mat, seg = 32) { const m = cyl(r, len, mat, seg); m.rotation.x = Math.PI / 2; return m; }
export function dome(r, mat, squash = 0.45) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat); m.scale.y = squash; return m;
}
export function legs(parent, pts, h, r = 0.04, mat = M.steelDark) {
  pts.forEach(([x, z]) => { add(parent, cyl(r, h, mat, 12), x, h / 2, z); add(parent, cyl(r * 1.9, 0.03, mat, 16), x, 0.015, z); });
}

// canal en U a lo largo del eje X, abierto hacia arriba
export function trough(r, len, mat) {
  const g = new THREE.Group(); const m = mat.clone(); m.side = THREE.DoubleSide;
  const geo = new THREE.CylinderGeometry(r, r, len, 40, 1, true, 0, Math.PI); geo.rotateZ(-Math.PI / 2);
  g.add(new THREE.Mesh(geo, m));
  [-len / 2, len / 2].forEach((x) => { const c = new THREE.CircleGeometry(r, 40, Math.PI, Math.PI); c.rotateY(Math.PI / 2); const e = new THREE.Mesh(c, m); e.position.x = x; g.add(e); });
  return g;
}

// trayectoria con esquinas redondeadas, para tuberías
export function route(pts, radius = 0.12) {
  const v = pts.map((p) => new THREE.Vector3(...p));
  const path = new THREE.CurvePath();
  let prev = v[0];
  for (let i = 1; i < v.length - 1; i++) {
    const a = v[i].clone().sub(v[i - 1]), b = v[i + 1].clone().sub(v[i]);
    const r = Math.min(radius, a.length() / 2, b.length() / 2);
    const p1 = v[i].clone().sub(a.normalize().multiplyScalar(r));
    const p2 = v[i].clone().add(b.normalize().multiplyScalar(r));
    path.add(new THREE.LineCurve3(prev, p1));
    path.add(new THREE.QuadraticBezierCurve3(p1, v[i], p2));
    prev = p2;
  }
  path.add(new THREE.LineCurve3(prev, v[v.length - 1]));
  return path;
}
export function tube(path, r, mat, seg) {
  const len = path.getLength();
  return new THREE.Mesh(new THREE.TubeGeometry(path, seg || Math.max(24, Math.round(len * 26)), r, 14, false), mat);
}
export const pipe = (parent, pts, r = 0.05, mat = M.steel, bend = 0.12) => { const m = tube(route(pts, bend), r, mat); parent.add(m); return m; };

// partículas que recorren una trayectoria (flujo dentro de una tubería)
export function flow(parent, path, color, { n, r = 0.028, speed = 0.5 } = {}) {
  const len = path.getLength();
  const count = n || Math.max(4, Math.round(len * 3.2));
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), glow(color), count);
  const d = new THREE.Object3D();
  parent.add(mesh);
  return {
    mesh,
    update(t) {
      for (let i = 0; i < count; i++) {
        const u = (((t * speed) / len + i / count) % 1 + 1) % 1;
        d.position.copy(path.getPointAt(u)); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}

export function helix(radius, length, turns, r, mat, hand = 1) {
  class H extends THREE.Curve {
    getPoint(u, target = new THREE.Vector3()) {
      const a = u * turns * Math.PI * 2 * hand;
      return target.set((u - 0.5) * length, Math.cos(a) * radius, Math.sin(a) * radius);
    }
  }
  return new THREE.Mesh(new THREE.TubeGeometry(new H(), Math.round(turns * 48), r, 8, false), mat);
}

// ---------- escenario ----------
function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'); const grd = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  grd.addColorStop(0, 'rgba(23,33,43,.34)'); grd.addColorStop(0.55, 'rgba(23,33,43,.12)'); grd.addColorStop(1, 'rgba(23,33,43,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

export function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}

export function createStage(canvas, { orbit = false, fov = 32 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 8, 6); scene.add(key);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9e0e5, 0.55));
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.002; scene.add(shadow);

  let controls = null;
  if (orbit) {
    controls = new OrbitControls(camera, canvas);
    controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = true;
    controls.minPolarAngle = 0.5; controls.maxPolarAngle = 1.5;
    controls.autoRotate = !REDUCED; controls.autoRotateSpeed = 1.1;
    canvas.addEventListener('pointerdown', () => { controls.autoRotate = false; });
  }

  const stage = { renderer, scene, camera, controls, shadow, onFrame: null, visible: false, t: 0 };
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  stage.resize = resize;
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver((es) => { stage.visible = es[0].isIntersecting; }, { rootMargin: '120px' }).observe(canvas);
  let last = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!stage.visible || document.hidden) return;
    stage.t += dt * (REDUCED ? 0.25 : 1);
    if (stage.onFrame) stage.onFrame(stage.t, dt);
    if (controls) controls.update();
    renderer.render(scene, camera);
  }
  resize(); requestAnimationFrame(loop);
  return stage;
}

// encuadra un objeto: coloca cámara y sombra según su caja
export function frame(stage, obj, { dir = [1, 0.55, 1.25], pad = 1.25 } = {}) {
  const b = new THREE.Box3().setFromObject(obj); const s = b.getSize(new THREE.Vector3()); const c = b.getCenter(new THREE.Vector3());
  const rad = Math.max(s.x, s.y, s.z) * 0.5 * pad;
  const dist = rad / Math.tan((stage.camera.fov * Math.PI) / 360);
  const d = new THREE.Vector3(...dir).normalize().multiplyScalar(dist * 1.05);
  stage.camera.position.copy(c).add(d); stage.camera.lookAt(c);
  if (stage.controls) { stage.controls.target.copy(c); stage.controls.update(); }
  stage.shadow.scale.set(Math.max(s.x, 1) * 1.9, Math.max(s.z, 1) * 1.9, 1); stage.shadow.position.set(c.x, 0.002, c.z);
}

export function dispose(obj) {
  obj.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
}
