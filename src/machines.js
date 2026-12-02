import { THREE, M, add, box, cyl, cylX, cylZ, sph, dome, legs, pipe, helix, trough, glow, tinted, route, flow } from './kit.js';

const G = () => new THREE.Group();

function malaxadora() {
  const g = G();
  add(g, trough(0.62, 2.6, M.green), 0, 1.25, 0);
  add(g, box(2.7, 0.06, 0.06, M.steel), 0, 1.25, 0.63); add(g, box(2.7, 0.06, 0.06, M.steel), 0, 1.25, -0.63);
  legs(g, [[1.1, 0.5], [-1.1, 0.5], [1.1, -0.5], [-1.1, -0.5]], 0.75, 0.05);
  add(g, box(2.3, 0.05, 0.05, M.steelDark), 0, 0.3, 0.5); add(g, box(2.3, 0.05, 0.05, M.steelDark), 0, 0.3, -0.5);
  const rotor = G(); g.add(rotor); rotor.position.y = 1.25;
  rotor.add(cylX(0.045, 3.0, M.steelDark, 16));
  rotor.add(helix(0.5, 2.4, 2.5, 0.035, M.greenDark, 1)); rotor.add(helix(0.5, 2.4, 2.5, 0.035, M.greenDark, 1).rotateX(Math.PI));
  rotor.add(helix(0.26, 2.4, 2.5, 0.03, M.steel, -1)); rotor.add(helix(0.26, 2.4, 2.5, 0.03, M.steel, -1).rotateX(Math.PI));
  for (let i = 0; i < 5; i++) { const s = cyl(0.02, 1.0, M.steelDark, 8); s.position.x = -1.1 + i * 0.55; s.rotation.x = i * 0.9; rotor.add(s); }
  add(g, box(0.34, 0.4, 0.4, M.blue), 1.62, 1.25, 0); add(g, cylX(0.17, 0.5, M.blue), 2.0, 1.25, 0);
  add(g, box(0.5, 0.05, 0.5, M.steelDark), 1.8, 1.0, 0); add(g, box(0.06, 1.0, 0.06, M.steelDark), 1.8, 0.5, 0);
  add(g, cyl(0.1, 0.25, M.steel), 0, 0.55, 0); add(g, box(0.3, 0.03, 0.22, M.steelDark), 0, 0.42, 0);
  return { group: g, update: (t) => { rotor.rotation.x = t * 1.1; } };
}

function homogeneizador() {
  const g = G();
  add(g, box(1.5, 1.0, 0.9, M.brushed), 0, 0.75, 0);
  add(g, box(1.56, 0.06, 0.96, M.steelDark), 0, 1.28, 0);
  legs(g, [[0.6, 0.35], [-0.6, 0.35], [0.6, -0.35], [-0.6, -0.35]], 0.25, 0.05);
  add(g, box(0.45, 0.5, 0.74, M.steel), -1.42, 0.85, 0);
  add(g, box(0.9, 0.06, 0.74, M.steelDark), -1.2, 0.5, 0); add(g, box(0.06, 0.5, 0.06, M.steelDark), -1.55, 0.25, 0.3); add(g, box(0.06, 0.5, 0.06, M.steelDark), -1.55, 0.25, -0.3);
  const pist = [];
  for (let i = 0; i < 3; i++) {
    const z = -0.24 + i * 0.24;
    add(g, cylX(0.085, 0.46, M.glass), -0.97, 0.85, z);
    add(g, cylX(0.03, 0.5, M.steelDark, 12), -0.85, 0.85, z);
    pist.push(add(g, cylX(0.07, 0.12, M.red, 20), -0.97, 0.85, z));
    add(g, cyl(0.05, 0.16, M.steel, 16), -1.42, 1.18, z);
  }
  pipe(g, [[-1.42, 1.25, 0], [-1.42, 1.7, 0], [-2.1, 1.7, 0]], 0.05);
  pipe(g, [[-1.64, 0.85, 0], [-2.1, 0.85, 0], [-2.1, 0.2, 0]], 0.05);
  const gauge = G(); g.add(gauge); gauge.position.set(-1.42, 1.55, 0.34);
  gauge.add(cylZ(0.13, 0.05, M.steel)); add(gauge, cylZ(0.11, 0.01, M.white), 0, 0, 0.03);
  const needle = add(gauge, box(0.012, 0.09, 0.005, M.red), 0, 0, 0.04); needle.geometry.translate(0, 0.04, 0);
  add(g, cyl(0.02, 0.3, M.steelDark, 8), -1.42, 1.3, 0.34);
  const wheel = add(g, cylZ(0.3, 0.06, M.dark), 0.2, 0.75, 0.47); add(g, cylZ(0.12, 0.06, M.dark), 0.62, 0.55, 0.47);
  for (let i = 0; i < 4; i++) { const sp = box(0.5, 0.04, 0.02, M.steelDark); sp.rotation.z = i * 0.785; wheel.add(sp); sp.position.y = 0.035; sp.rotation.set(Math.PI / 2, 0, 0); sp.rotation.y = i * 0.785; }
  add(g, box(0.34, 0.24, 0.03, M.screen), 0.35, 1.48, 0.3); add(g, box(0.04, 0.3, 0.04, M.steelDark), 0.35, 1.4, 0.26);
  return { group: g, update: (t) => {
    pist.forEach((p, i) => { p.position.x = -0.97 + Math.sin(t * 6 + i * 2.094) * 0.14; });
    needle.rotation.z = -0.6 + Math.sin(t * 6) * 0.12 + Math.sin(t * 0.7) * 0.3; wheel.rotation.y = -t * 3;
  } };
}

function emplayadora() {
  const g = G();
  add(g, box(3.4, 0.5, 0.8, M.brushed), 0, 0.75, 0);
  legs(g, [[1.5, 0.3], [-1.5, 0.3], [1.5, -0.3], [-1.5, -0.3], [0, 0.3], [0, -0.3]], 0.5, 0.04);
  const rolls = [add(g, cylZ(0.22, 0.6, M.film), -1.75, 0.55, 0), add(g, cylZ(0.2, 0.6, M.film), 0.55, 1.75, 0)];
  add(g, cylZ(0.05, 0.75, M.steelDark, 12), -1.75, 0.55, 0); add(g, cylZ(0.05, 0.75, M.steelDark, 12), 0.55, 1.75, 0);
  add(g, box(0.05, 0.9, 0.05, M.steelDark), 0.55, 1.4, 0.36); add(g, box(0.05, 0.9, 0.05, M.steelDark), 0.55, 1.4, -0.36);
  add(g, box(0.6, 0.3, 0.7, M.steel), -1.0, 1.22, 0);
  const seal = add(g, box(0.6, 0.22, 0.7, M.steel), 0.9, 1.3, 0);
  add(g, box(0.7, 0.06, 0.8, M.steelDark), 0.9, 1.62, 0);
  [[0.6, 0.36], [1.2, 0.36], [0.6, -0.36], [1.2, -0.36]].forEach(([x, z]) => add(g, cyl(0.025, 0.6, M.steelDark, 8), x, 1.32, z));
  const film = add(g, box(3.3, 0.006, 0.62, M.film), 0, 1.012, 0);
  const trays = [];
  for (let i = 0; i < 9; i++) { const t = G(); add(t, box(0.26, 0.07, 0.42, M.film), 0, -0.035, 0); add(t, box(0.2, 0.06, 0.34, M.cheese), 0, -0.02, 0); g.add(t); trays.push(t); }
  add(g, box(0.36, 0.26, 0.04, M.screen), 1.45, 1.75, 0.5); add(g, box(0.05, 0.75, 0.05, M.steelDark), 1.45, 1.35, 0.45);
  return { group: g, update: (t) => {
    const cyc = (t * 0.5) % 1; const step = Math.min(1, cyc / 0.6);
    trays.forEach((tr, i) => { const x = -1.5 + ((i + step) % 9) * 0.36; tr.position.set(x, 1.0, 0); tr.children[1].visible = x > -0.5; });
    seal.position.y = 1.3 - (cyc > 0.65 ? Math.sin(((cyc - 0.65) / 0.35) * Math.PI) * 0.17 : 0);
    rolls.forEach((r) => { r.rotation.y = -(Math.floor(t * 0.5) + step) * 1.2; }); film.visible = true;
  } };
}

function envasadora() {
  const g = G();
  add(g, box(2.4, 0.75, 1.0, M.brushed), 0, 0.5, 0);
  [[1.1, 0.4], [-1.1, 0.4], [1.1, -0.4], [-1.1, -0.4]].forEach(([x, z]) => add(g, cyl(0.06, 0.12, M.rubber, 14), x, 0.06, z));
  add(g, box(2.44, 0.05, 1.04, M.steel), 0, 0.9, 0);
  [-0.6, 0.6].forEach((x) => {
    add(g, box(1.0, 0.02, 0.8, M.steelDark), x, 0.935, 0);
    add(g, box(0.9, 0.03, 0.03, M.red), x, 0.96, 0.33);
    add(g, box(0.36, 0.08, 0.4, M.cheese), x - 0.2, 0.99, -0.05); add(g, box(0.36, 0.08, 0.4, M.cheese), x + 0.22, 0.99, -0.05);
  });
  const arm = G(); g.add(arm); arm.position.set(0, 0.95, -0.5);
  const lid = G(); arm.add(lid);
  add(lid, box(1.08, 0.22, 0.9, M.steel), 0, 0.3, 0.5); add(lid, box(0.7, 0.02, 0.5, M.glass), 0, 0.42, 0.5);
  add(lid, cylX(0.02, 0.8, M.dark, 8), 0, 0.3, 1.0);
  add(g, box(0.5, 0.3, 0.03, M.dark), 0, 0.6, 0.51); add(g, box(0.2, 0.12, 0.02, M.screen), -0.1, 0.63, 0.53);
  add(g, cylZ(0.035, 0.03, M.red, 16), 0.15, 0.63, 0.53);
  return { group: g, update: (t) => {
    const c = (t * 0.22) % 1; const side = Math.floor(t * 0.22) % 2 ? 1 : -1;
    // baja, sella, sube, cruza
    let x = side * 0.6, y = 0;
    if (c < 0.15) y = (1 - c / 0.15) * 0.3; else if (c < 0.6) y = 0; else if (c < 0.75) y = ((c - 0.6) / 0.15) * 0.3;
    else { y = 0.3; const k = (c - 0.75) / 0.25; x = side * 0.6 * (1 - 2 * (k * k * (3 - 2 * k))); }
    lid.position.set(x, y - 0.19, 0);
  } };
}

function banda() {
  const g = G();
  add(g, box(3.6, 0.1, 0.06, M.steel), 0, 0.92, 0.38); add(g, box(3.6, 0.1, 0.06, M.steel), 0, 0.92, -0.38);
  legs(g, [[1.5, 0.38], [-1.5, 0.38], [1.5, -0.38], [-1.5, -0.38], [0, 0.38], [0, -0.38]], 0.9, 0.035);
  add(g, box(3.0, 0.04, 0.04, M.steelDark), 0, 0.35, 0.38); add(g, box(3.0, 0.04, 0.04, M.steelDark), 0, 0.35, -0.38);
  const rollers = [-1.75, 1.75].map((x) => add(g, cylZ(0.09, 0.7, M.steelDark, 20), x, 0.9, 0));
  const N = 44, slats = new THREE.InstancedMesh(new THREE.BoxGeometry(0.15, 0.02, 0.68), M.white, N); g.add(slats);
  const L = 3.5, per = 2 * L + Math.PI * 0.18, d = new THREE.Object3D();
  const cheeses = [0, 1, 2, 3].map(() => add(g, box(0.34, 0.14, 0.26, M.cheese)));
  add(g, box(0.3, 0.3, 0.3, M.blue), 1.75, 0.9, 0.62); add(g, cylZ(0.13, 0.4, M.blue), 1.75, 0.9, 0.95);
  add(g, box(0.25, 0.35, 0.12, M.brushed), -1.2, 1.25, 0.5); add(g, box(0.04, 0.3, 0.04, M.steelDark), -1.2, 1.0, 0.45);
  return { group: g, update: (t) => {
    const off = t * 0.35;
    for (let i = 0; i < N; i++) {
      const s = (((i / N) * per + off) % per + per) % per; let x, y, rz = 0;
      if (s < L) { x = -L / 2 + s; y = 0.995; } else if (s < L + Math.PI * 0.09) { const a = (s - L) / 0.09; x = L / 2 + Math.sin(a) * 0.09; y = 0.905 + Math.cos(a) * 0.09; rz = -a; }
      else if (s < 2 * L + Math.PI * 0.09) { x = L / 2 - (s - L - Math.PI * 0.09); y = 0.815; rz = Math.PI; } else { const a = (s - 2 * L - Math.PI * 0.09) / 0.09; x = -L / 2 - Math.sin(a) * 0.09; y = 0.905 - Math.cos(a) * 0.09; rz = -a - Math.PI; }
      d.position.set(x, y, 0); d.rotation.set(0, 0, rz); d.updateMatrix(); slats.setMatrixAt(i, d.matrix);
    }
    slats.instanceMatrix.needsUpdate = true;
    cheeses.forEach((c, i) => { c.position.set(-L / 2 + ((off + i * (L / 4)) % L), 1.075, 0); });
    rollers.forEach((r) => { r.rotation.y = -off / 0.09; });
  } };
}

function tanque() {
  const g = G();
  add(g, cyl(0.9, 2.0, M.glass, 48), 0, 1.75, 0);
  add(g, dome(0.9, M.steel, 0.3), 0, 2.75, 0);
  add(g, cyl(0.12, 0.35, M.steel, 40, 0.9), 0, 0.575, 0);
  [0.76, 2.74].forEach((y) => add(g, new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.025, 10, 60), M.steel), 0, y, 0).rotation.x = Math.PI / 2);
  add(g, cyl(0.86, 1.2, M.cream, 48), 0, 1.36, 0);
  legs(g, [[0.62, 0.62], [-0.62, 0.62], [0.62, -0.62], [-0.62, -0.62]], 0.85, 0.05);
  add(g, box(0.3, 0.3, 0.3, M.blue), 0, 3.15, 0); add(g, cyl(0.13, 0.4, M.blue), 0, 3.5, 0);
  const ag = G(); g.add(ag); ag.position.y = 0.85;
  add(ag, cyl(0.03, 2.2, M.steelDark, 12), 0, 1.1, 0);
  const anchor = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.03, 10, 40, Math.PI), M.steelDark); anchor.rotation.z = Math.PI; anchor.position.y = 0.75; ag.add(anchor);
  add(ag, box(0.05, 0.9, 0.03, M.steelDark), 0.72, 1.2, 0); add(ag, box(0.05, 0.9, 0.03, M.steelDark), -0.72, 1.2, 0);
  add(ag, box(1.44, 0.04, 0.03, M.steelDark), 0, 1.4, 0);
  const man = add(g, cylZ(0.25, 0.08, M.steel), 0, 1.3, 0.9); add(g, cylZ(0.2, 0.09, M.steelDark), 0, 1.3, 0.905);
  pipe(g, [[0, 0.42, 0], [0, 0.2, 0], [0.9, 0.2, 0]], 0.05);
  return { group: g, update: (t) => { ag.rotation.y = t * 0.7; man.rotation.z = 0; } };
}

function valvula() {
  const g = G();
  [[0.75, 0], [1.35, Math.PI / 2]].forEach(([y, r]) => { const p = cylX(0.13, 1.7, M.glass); p.rotation.y = r; add(g, p, 0, y, 0); add(g, sph(0.24, M.glass), 0, y, 0);
    [-0.9, 0.9].forEach((x) => { const f = cylX(0.17, 0.05, M.steel); f.rotation.y = r; add(g, f, r ? 0 : x, y, r ? x : 0); }); });
  add(g, cyl(0.15, 0.4, M.glass), 0, 1.05, 0);
  add(g, cyl(0.16, 0.22, M.steel), 0, 1.72, 0);
  add(g, cyl(0.24, 0.7, M.brushed), 0, 2.2, 0); add(g, dome(0.24, M.brushed, 0.4), 0, 2.55, 0);
  add(g, cyl(0.2, 0.2, M.dark), 0, 2.72, 0);
  const led = add(g, cyl(0.205, 0.04, glow(0x2e9e5b), 30), 0, 2.72, 0);
  add(g, cyl(0.06, 0.3, M.steel), 0, 0.38, 0);
  const stem = G(); g.add(stem);
  add(stem, cyl(0.025, 1.7, M.steelDark, 10), 0, 1.4, 0);
  add(stem, cyl(0.13, 0.07, M.red, 30), 0, 1.2, 0); add(stem, cyl(0.13, 0.07, M.blue, 30), 0, 0.9, 0);
  const drip = add(g, sph(0.03, glow(0x3c8dd9)));
  const fA = flow(g, route([[-0.85, 0.75, 0], [0.85, 0.75, 0]]), 0x3c8dd9, { n: 6, r: 0.04, speed: 0.5 });
  const fB = flow(g, route([[0, 1.35, -0.85], [0, 1.35, 0.85]]), 0xe4572e, { n: 6, r: 0.04, speed: 0.5 });
  const fC = flow(g, route([[-0.85, 0.75, 0], [-0.1, 0.75, 0], [0, 1.0, 0], [0, 1.35, 0.1], [0, 1.35, 0.85]], 0.1), 0x3c8dd9, { n: 9, r: 0.04, speed: 0.5 });
  legs(g, [[0, 0]], 0.23, 0.05);
  return { group: g, update: (t) => {
    const c = (t * 0.16) % 1; const open = c > 0.5; const k = open ? Math.min(1, (c - 0.5) / 0.08) : 1 - Math.min(1, c / 0.08);
    stem.position.y = k * 0.3; fA.mesh.visible = fB.mesh.visible = !open; fC.mesh.visible = open;
    [fA, fB, fC].forEach((f) => f.mesh.visible && f.update(t));
    led.material.color.setHex(open ? 0xe2a53a : 0x2e9e5b);
    const dc = (t * 0.5) % 1; drip.visible = !open && dc < 0.5; drip.position.set(0, 0.22 - dc * 0.4, 0);
  } };
}

function silo() {
  const g = G();
  add(g, cyl(1.0, 4.2, M.steel, 56), 0, 2.9, 0);
  add(g, cyl(1.0, 0.5, M.steel, 56, 0.25), 0, 5.25, 0);
  add(g, cyl(1.02, 0.8, M.brushed, 56), 0, 0.4, 0);
  [1.6, 2.9, 4.2].forEach((y) => add(g, new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.02, 8, 70), M.steelDark), 0, y, 0).rotation.x = Math.PI / 2);
  // escalera
  [-0.16, 0.16].forEach((x) => add(g, box(0.035, 4.6, 0.035, M.steelDark), x, 2.9, 1.08));
  for (let i = 0; i < 15; i++) add(g, box(0.32, 0.025, 0.025, M.steelDark), 0, 0.75 + i * 0.3, 1.08);
  add(g, new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.025, 8, 60), M.steelDark), 0, 5.75, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; add(g, cyl(0.02, 0.75, M.steelDark, 6), Math.cos(a), 5.38, Math.sin(a)); }
  add(g, box(0.9, 1.0, 0.06, M.dark), 0.2, 0.55, -1.0).rotation.y = 0;
  const door = add(g, cylX(0.3, 0.07, M.steel), 1.02, 1.5, 0); add(g, cylX(0.22, 0.08, M.steelDark), 1.03, 1.5, 0);
  // indicador de nivel
  add(g, box(0.06, 3.6, 0.03, M.white), -0.5, 2.9, 0.9).rotation.y = -0.5;
  const lvl = add(g, box(0.07, 1, 0.035, glow(0x3c8dd9)), -0.5, 1.1, 0.9); lvl.rotation.y = -0.5; lvl.geometry.translate(0, 0.5, 0);
  const prop = G(); g.add(prop); prop.position.set(-1.05, 1.2, 0);
  add(g, cylX(0.12, 0.4, M.blue), -1.28, 1.2, 0);
  [0, 1, 2].forEach((i) => { const b = box(0.02, 0.36, 0.1, M.steelDark); b.geometry.translate(0, 0.18, 0); b.rotation.x = i * 2.094; prop.add(b); });
  const path = route([[2.0, 0.2, 0.6], [1.2, 0.2, 0.6], [1.2, 0.2, 1.3], [1.2, 5.6, 1.3], [0.5, 5.6, 0.6]], 0.15);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(path, 120, 0.05, 12), tinted(0x3c8dd9, 0.3)));
  const f = flow(g, path, 0x3c8dd9, { speed: 0.9, r: 0.03 });
  return { group: g, update: (t) => { lvl.scale.y = 1.9 + Math.sin(t * 0.35) * 1.5; prop.rotation.x = t * 5; f.update(t); door.rotation.x = 0; } };
}

function aire() {
  const g = G();
  add(g, box(3.2, 2.2, 0.08, M.white), 0, 1.5, -0.2);
  const body = add(g, box(1.9, 0.62, 0.42, M.white), 0, 1.95, 0.05);
  add(g, cylX(0.21, 1.9, M.white, 24), 0, 1.76, 0.13);
  add(g, box(1.7, 0.02, 0.3, M.brushed), 0, 2.265, 0.05);
  add(g, box(0.18, 0.05, 0.01, glow(0x2a86c9)), 0.7, 1.9, 0.27);
  const flap = add(g, box(1.7, 0.02, 0.16, M.white), 0, 1.6, 0.2); flap.geometry.translate(0, 0, 0.08);
  const N = 60, air = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.006, 0.02), new THREE.MeshBasicMaterial({ color: 0x7fb7e6, transparent: true, opacity: 0.75 }), N); g.add(air);
  const d = new THREE.Object3D(); const seed = [...Array(N)].map((_, i) => [((i * 37) % N) / N, ((i * 17) % 13) / 13]);
  pipe(g, [[0.9, 1.75, -0.1], [1.3, 1.75, -0.1], [1.3, 0.5, -0.1]], 0.03, M.copper, 0.1);
  return { group: g, update: (t) => {
    const sw = 0.55 + Math.sin(t * 0.8) * 0.3; flap.rotation.x = sw;
    for (let i = 0; i < N; i++) {
      const u = (seed[i][0] + t * 0.35) % 1;
      d.position.set(-0.8 + seed[i][1] * 1.6 + Math.sin(u * 5 + i) * 0.03, 1.58 - Math.sin(sw) * u * 1.3, 0.3 + Math.cos(sw) * u * 1.3);
      d.rotation.set(sw, Math.PI / 2, 0); d.scale.setScalar(1 - u * 0.7); d.updateMatrix(); air.setMatrixAt(i, d.matrix);
    }
    air.instanceMatrix.needsUpdate = true; body.rotation.x = 0;
  } };
}

function banco() {
  const g = G();
  add(g, box(1.3, 2.0, 0.06, M.brushed), 0, 1.1, -0.27);
  [[-0.65, 0], [0.65, 0]].forEach(([x]) => add(g, box(0.05, 2.0, 0.6, M.brushed), x, 1.1, 0));
  add(g, box(1.35, 0.05, 0.6, M.brushed), 0, 2.12, 0); add(g, box(1.35, 0.1, 0.6, M.steelDark), 0, 0.05, 0);
  const door = G(); g.add(door); door.position.set(0.67, 1.1, 0.3); door.rotation.y = 1.9;
  add(door, box(1.3, 2.0, 0.04, M.brushed), -0.65, 0, 0); add(door, box(0.22, 0.16, 0.02, M.screen), -0.65, 0.5, -0.03);
  add(g, box(1.2, 1.9, 0.02, M.white), 0, 1.1, -0.22);
  const leds = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
    const x = -0.45 + c * 0.3, y = 0.55 + r * 0.75;
    add(g, cyl(0.1, 0.42, M.steelDark, 24), x, y, 0);
    add(g, cyl(0.02, 0.06, M.copper, 8), x - 0.04, y + 0.24, 0); add(g, cyl(0.02, 0.06, M.copper, 8), x + 0.04, y + 0.24, 0);
    add(g, box(0.14, 0.16, 0.14, M.dark), x, y + 0.42, -0.1);
    leds.push(add(g, box(0.05, 0.03, 0.01, new THREE.MeshBasicMaterial({ color: 0x33414c })), x, y + 0.45, -0.025));
  }
  add(g, box(1.1, 0.03, 0.02, M.copper), 0, 1.95, -0.15); add(g, box(1.1, 0.03, 0.02, M.copper), 0, 1.88, -0.15); add(g, box(1.1, 0.03, 0.02, M.copper), 0, 1.81, -0.15);
  return { group: g, update: (t) => {
    const n = Math.round(4 + Math.sin(t * 0.6) * 3.6);
    leds.forEach((l, i) => l.material.color.setHex(i < n ? 0x2e9e5b : 0x33414c));
  } };
}

export const BUILDERS = { malaxadora, homogeneizador, emplayadora, envasadora, banda, tanque, valvula, silo, aire, banco };
