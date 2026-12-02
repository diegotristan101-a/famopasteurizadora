import { THREE, M, add, box, cyl, cylX, cylZ, sph, dome, legs, route, tube, flow, tinted, glow, trough } from './kit.js';

// Colores de línea por temperatura (igual que en el simulador del reporte: frío → caliente)
export const TEMP = { cold: 0x3c8dd9, warm: 0xe2a53a, hot: 0xe4572e, mild: 0xf0b866, water: 0xc8323c, chill: 0x7fb7e6, divert: 0x9aa7b1 };

export function buildPasteurizer() {
  const g = new THREE.Group();
  const flows = [];
  const line = (pts, color, r = 0.055, opt = {}) => {
    const path = route(pts, 0.14);
    g.add(tube(path, r, tinted(color, 0.46)));
    const f = flow(g, path, color, { speed: opt.speed || 0.55, r: r * 0.62 }); flows.push(f); return f;
  };

  // --- tanque de balance ---
  const tk = new THREE.Group(); g.add(tk); tk.position.set(-3.4, 0, 0.4);
  add(tk, cyl(0.55, 1.15, M.steel), 0, 1.05, 0);
  add(tk, dome(0.55, M.steel, 0.3), 0, 1.625, 0);
  const cone = add(tk, cyl(0.08, 0.28, M.steel, 40, 0.55), 0, 0.335, 0);
  legs(tk, [[0.42, 0.42], [-0.42, 0.42], [0.42, -0.42], [-0.42, -0.42]], 0.6);
  add(tk, cyl(0.16, 0.05, M.steelDark), 0.2, 1.74, 0.15);

  // --- bomba P1 ---
  const pump = new THREE.Group(); g.add(pump); pump.position.set(-2.3, 0.3, 0.9);
  add(pump, cylZ(0.17, 0.42, M.blue), 0, 0, 0.36);
  add(pump, cylZ(0.2, 0.12, M.steel), 0, 0, 0.06);
  add(pump, box(0.3, 0.06, 0.6, M.steelDark), 0, -0.2, 0.25);
  const fan = add(pump, cylZ(0.12, 0.02, M.dark, 6), 0, 0, 0.59);

  // --- intercambiador de placas (3 secciones) ---
  const phe = new THREE.Group(); g.add(phe);
  const plateGeo = new THREE.BoxGeometry(0.022, 1.42, 0.62);
  const tints = [new THREE.MeshStandardMaterial({ color: 0xc4d6e6, metalness: 0.85, roughness: 0.32 }), M.steel, new THREE.MeshStandardMaterial({ color: 0xe9cdbb, metalness: 0.85, roughness: 0.32 })];
  const heatPlates = tints[2];
  for (let i = 0; i < 51; i++) {
    const x = -0.9 + i * 0.036; const sec = x < -0.31 ? 0 : x < 0.29 ? 1 : 2;
    const p = new THREE.Mesh(plateGeo, tints[sec]); p.position.set(x, 1.05, 0); phe.add(p);
  }
  [-1.0, -0.31, 0.29, 1.0].forEach((x, i) => add(phe, box(i % 3 ? 0.06 : 0.1, 1.66, 0.78, i % 3 ? M.brushed : M.steelDark), x, 1.05, 0));
  add(phe, cylX(0.04, 2.5, M.steelDark), 0.1, 1.96, 0); add(phe, cylX(0.04, 2.5, M.steelDark), 0.1, 0.16, 0);
  add(phe, box(0.08, 1.96, 0.3, M.steelDark), 1.32, 0.98, 0);
  [[-1.0, 0.3], [-1.0, -0.3], [1.32, 0]].forEach(([x, z]) => add(phe, box(0.16, 0.04, 0.2, M.steelDark), x, 0.02, z));
  for (let i = 0; i < 4; i++) add(phe, cylX(0.022, 2.06, M.brushed, 10), 0, 0.42 + i * 0.42, i % 2 ? 0.36 : -0.36);

  // --- tubo de retención (serpentín) ---
  const hold = [[0.62, 1.55, -0.33], [0.62, 1.55, -0.9], [1.6, 1.0, -0.9], [3.4, 1.0, -0.9], [3.4, 1.35, -0.9], [1.6, 1.35, -0.9], [1.6, 1.7, -0.9], [3.4, 1.7, -0.9], [3.4, 2.05, -0.9], [1.3, 2.05, -0.9]];
  line(hold, TEMP.hot, 0.065);
  [1.75, 3.25].forEach((x) => { add(g, box(0.05, 2.2, 0.05, M.steelDark), x, 1.1, -1.02); add(g, box(0.3, 0.03, 0.3, M.steelDark), x, 0.015, -1.02); });

  // --- válvula de desvío V1 ---
  const v1 = new THREE.Group(); g.add(v1); v1.position.set(1.3, 2.05, -0.9);
  add(v1, sph(0.13, M.steel));
  add(v1, cyl(0.035, 0.2, M.steelDark), 0, 0.2, 0);
  const cap = add(v1, cyl(0.1, 0.24, new THREE.MeshStandardMaterial({ color: 0x2e9e5b, metalness: 0.2, roughness: 0.5 })), 0, 0.4, 0);

  // --- líneas de producto ---
  line([[-3.4, 0.2, 0.4], [-3.4, 0.2, 0.9], [-2.3, 0.3, 0.9], [-0.1, 0.3, 0.9], [-0.1, 0.3, 0.45], [-0.1, 0.5, 0.33]], TEMP.cold);
  line([[0.1, 1.75, -0.33], [0.1, 1.95, -0.5], [0.5, 1.95, -0.5], [0.5, 1.75, -0.33]], TEMP.warm);
  const forward = line([[1.3, 2.05, -0.9], [-0.05, 2.05, -0.9], [-0.05, 2.05, -0.5], [-0.05, 1.7, -0.33]], TEMP.hot);
  const toVat = line([[-0.6, 0.45, 0.33], [-0.6, 0.45, 1.3], [2.3, 0.45, 1.3], [2.3, 1.3, 1.3], [2.75, 1.3, 1.3], [2.75, 1.1, 1.3]], TEMP.mild);
  const divert = line([[1.3, 2.5, -0.9], [-3.4, 2.5, -0.9], [-3.4, 2.5, 0.4], [-3.4, 1.72, 0.4]], TEMP.divert, 0.05);
  add(g, cyl(0.05, 0.2, tinted(TEMP.divert, 0.3), 14), 1.3, 2.62 - 0.22, -0.9);

  // --- calentador de agua y servicios ---
  const heater = new THREE.Group(); g.add(heater); heater.position.set(0.6, 0, -1.7);
  add(heater, cyl(0.3, 0.9, M.steel), 0, 0.75, 0); add(heater, dome(0.3, M.steel, 0.35), 0, 1.2, 0);
  legs(heater, [[0.2, 0.2], [-0.2, 0.2], [0, -0.26]], 0.3, 0.03);
  line([[0.75, 1.0, -1.45], [0.75, 1.25, -1.1], [0.75, 1.25, -0.33]], TEMP.water, 0.045);
  line([[0.45, 0.5, -0.33], [0.45, 0.5, -1.1], [0.45, 0.7, -1.45]], TEMP.water, 0.045);
  line([[-0.75, 0.05, -1.5], [-0.75, 1.3, -1.5], [-0.75, 1.3, -0.33]], TEMP.chill, 0.045);
  line([[-0.45, 0.5, -0.33], [-0.45, 0.5, -1.5], [-0.45, 0.05, -1.5]], TEMP.chill, 0.045);

  // --- tina quesera ---
  const vat = new THREE.Group(); g.add(vat); vat.position.set(3.15, 0, 1.55);
  add(vat, trough(0.62, 1.6, M.steel), 0, 0.95, 0);
  add(vat, box(1.58, 0.02, 1.14, M.cream), 0, 0.78, 0);
  legs(vat, [[0.6, 0.35], [-0.6, 0.35], [0.6, -0.35], [-0.6, -0.35]], 0.42);
  const paddle = new THREE.Group(); vat.add(paddle); paddle.position.set(0, 0.86, 0);
  add(paddle, box(0.9, 0.05, 0.05, M.steelDark)); add(paddle, cyl(0.025, 0.5, M.steelDark, 10), 0, 0.25, 0);

  // --- tablero con HMI ---
  const cab = new THREE.Group(); g.add(cab); cab.position.set(-1.9, 0, -1.5);
  add(cab, box(0.7, 1.5, 0.3, M.brushed), 0, 1.05, 0); add(cab, box(0.5, 0.3, 0.02, M.screen), 0, 1.4, 0.16);
  add(cab, box(0.06, 0.3, 0.06, M.steelDark), -0.25, 0.15, 0); add(cab, box(0.06, 0.3, 0.06, M.steelDark), 0.25, 0.15, 0);
  [0xd8232a, 0x2e9e5b, 0xe2a53a].forEach((c, i) => add(cab, cyl(0.03, 0.03, glow(c), 14), -0.12 + i * 0.12, 1.08, 0.16).rotation.x = Math.PI / 2);

  // puntos de anclaje para las etiquetas tipo HMI
  const anchors = {
    balance: [-3.4, 1.95, 0.4], tt3: [0.3, 2.05, -0.5], tt1: [0.62, 1.6, -0.75], tt4: [1.3, 2.75, -0.9],
    tt2: [2.75, 1.45, 1.3], tt5: [0.6, 1.45, -1.7], ret: [2.5, 2.25, -0.9],
  };

  const state = { divert: false };
  function setDivert(on) {
    state.divert = on;
    forward.mesh.visible = !on; toVat.mesh.visible = !on; divert.mesh.visible = on;
    cap.material.color.set(on ? 0xd8232a : 0x2e9e5b);
  }
  setDivert(false);

  return {
    group: g, anchors, setDivert, state,
    update(t) {
      flows.forEach((f) => f.mesh.visible && f.update(t));
      fan.rotation.z = t * 9; paddle.rotation.y = t * 0.8;
      heatPlates.emissive.setHex(0xe4572e); heatPlates.emissiveIntensity = 0.1 + 0.06 * Math.sin(t * 2);
    },
  };
}

// Recorrido: qué mirar en cada etapa. target = punto de interés, cam = posición de la cámara
export const TOUR = [
  { target: [0.1, 1.05, 0.2], cam: [5.6, 3.5, 8.6] },
  { target: [-3.0, 1.0, 0.6], cam: [-4.6, 2.3, 4.6] },
  { target: [-0.1, 1.1, 0], cam: [-1.2, 2.0, 4.6] },
  { target: [0.6, 1.1, -0.8], cam: [4.4, 3.4, -6.4] },
  { target: [2.4, 1.5, -0.9], cam: [3.6, 2.2, 3.4] },
  { target: [1.1, 2.1, -0.8], cam: [-1.6, 3.9, 3.9] },
  { target: [2.0, 0.8, 1.3], cam: [3.4, 3.0, 6.4] },
];
