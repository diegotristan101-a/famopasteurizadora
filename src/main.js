import { THREE, createStage, frame, dispose, webglOK, REDUCED } from './kit.js';
import { buildPasteurizer, TOUR } from './pasteurizer.js';
import { BUILDERS } from './machines.js';
import { EQUIPOS, ISHIKAWA, FASES, WEIBULL } from './data.js';
import * as charts from './charts.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = (n, d = 1) => n.toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d });
const GL = webglOK();
if (!GL) document.documentElement.classList.add('no-webgl');

// ---------- barra de avance (tubería) ----------
const bar = $('.pipebar i');
addEventListener('scroll', () => { const h = document.documentElement; bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`; }, { passive: true });

// ---------- recorrido de la pasteurizadora ----------
const PASOS = [
  ['Vista general', 'Pasteurizadora HTST de flujo continuo', 'La leche entra fría, recupera calor de la que ya va de salida, llega a 73.5 °C, se sostiene 15.4 segundos y se enfría a 37 °C para la tina. Arrastra el modelo para girarlo.'],
  ['Tanque de balance', 'Entra la leche cruda a 6.0 °C', 'El tanque de balance alimenta a la bomba P1, que mantiene el flujo de producto en 5,850 litros por hora.'],
  ['Regeneración', 'De 6.0 a 38.8 °C sin gastar energía nueva', 'La leche fría que entra absorbe el calor de la leche pasteurizada que sale. Con los datos del simulador, el equipo calculó 214 kW recuperados en esta sección.'],
  ['Calentamiento', 'De 38.8 a 73.5 °C con agua caliente', 'El calentador entrega agua a 74.8 °C a la última sección de placas. El calor transferido a la leche es de 226.5 kW.'],
  ['Tubo de retención', '15.4 segundos a temperatura de pasteurización', 'El tubo está dimensionado para que la leche tarde por lo menos 15 segundos en recorrerlo. Al final marca 72.3 °C, arriba del mínimo legal de 72.0 °C.'],
  ['Válvula de desvío', 'Si la temperatura cae, la leche no avanza', 'La válvula V1 manda el producto de regreso al tanque de balance cuando el sensor al final de la retención baja del mínimo. Así ningún lote mal tratado llega a la tina.'],
  ['Enfriamiento y tina', 'Sale a 37.0 °C, lista para cuajar', 'La leche pasteurizada cede calor en regeneración, termina de enfriarse con agua y llega a la tina quesera de 1,211 litros a temperatura de cuajado.'],
];

function initTour() {
  const wrap = $('#visor'); const canvas = $('#c-past'); const steps = $('#pasos'); const out = $('#paso-texto');
  PASOS.forEach((p, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'paso'; b.setAttribute('role', 'tab'); b.innerHTML = `<span>${i}</span>${p[0]}`; b.addEventListener('click', () => go(i)); steps.appendChild(b); });
  let stage, model, cur = 0, tw = null, divertTimer = null;
  const tags = $$('.tag', wrap); const v = new THREE.Vector3();
  const VER = [['balance', 'tt3', 'tt4', 'tt2'], ['balance'], ['balance', 'tt3'], ['tt3', 'tt1', 'tt5'], ['tt1', 'ret', 'tt4'], ['tt4'], ['tt2']];
  const btnDivert = $('#btn-desvio'); const tt4 = $('[data-anchor="tt4"] .v', wrap);

  function go(i) {
    cur = i; $$('.paso', steps).forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); });
    out.innerHTML = `<h3>${PASOS[i][1]}</h3><p>${PASOS[i][2]}</p>`;
    btnDivert.hidden = i !== 5;
    if (!stage) return;
    const mob = Math.max(1, 1.45 / (canvas.clientWidth / canvas.clientHeight)); const T = TOUR[i];
    const to = new THREE.Vector3(...T.target); const cp = new THREE.Vector3(...T.cam).sub(to).multiplyScalar(mob).add(to);
    tw = { p0: stage.camera.position.clone(), t0: stage.controls.target.clone(), p1: cp, t1: to, k: REDUCED ? 1 : 0 };
    stage.controls.autoRotate = i === 0 && !REDUCED;
  }
  if (GL) {
    stage = createStage(canvas, { orbit: true, fov: 30 });
    model = buildPasteurizer(); stage.scene.add(model.group);
    stage.shadow.scale.set(12, 7, 1); stage.shadow.position.set(0, 0.002, 0);
    stage.controls.autoRotateSpeed = 0.5; stage.controls.target.set(...TOUR[0].target); stage.camera.position.set(...TOUR[0].cam);
    stage.onFrame = (t, dt) => {
      model.update(t);
      if (tw) {
        tw.k = Math.min(1, tw.k + dt / 1.1); const e = tw.k < 0.5 ? 4 * tw.k ** 3 : 1 - Math.pow(-2 * tw.k + 2, 3) / 2;
        stage.camera.position.lerpVectors(tw.p0, tw.p1, e); stage.controls.target.lerpVectors(tw.t0, tw.t1, e);
        if (tw.k >= 1) tw = null;
      }
      const w = canvas.clientWidth, h = canvas.clientHeight;
      tags.forEach((el) => {
        v.set(...model.anchors[el.dataset.anchor]).project(stage.camera);
        const show = VER[cur].includes(el.dataset.anchor) && v.z < 1 && Math.abs(v.x) < 0.98 && Math.abs(v.y) < 0.96;
        el.style.opacity = show ? 1 : 0;
        el.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px) translate(-50%, -100%)`;
      });
    };
    wrap.classList.add('listo');
  }
  btnDivert.addEventListener('click', () => {
    if (!model) return; clearTimeout(divertTimer);
    model.setDivert(true); tt4.textContent = '71.6'; tt4.parentElement.classList.add('alarma'); btnDivert.disabled = true;
    out.querySelector('p').textContent = 'TT4 bajó a 71.6 °C (valor de demostración): V1 cierra el paso a la tina y la leche regresa por la línea gris al tanque de balance.';
    divertTimer = setTimeout(() => { model.setDivert(false); tt4.textContent = '72.3'; tt4.parentElement.classList.remove('alarma'); btnDivert.disabled = false; if (cur === 5) go(5); }, 7000);
  });
  go(0);
}

// ---------- calculadora ----------
function initCalc() {
  const DEF = { q: 5850, tin: 6.0, treg: 38.8, tp: 73.5 }; const RHO = 1030, CP = 3900;
  const inp = Object.fromEntries(Object.keys(DEF).map((k) => [k, $('#in-' + k)]));
  function run() {
    const q = +inp.q.value, tin = +inp.tin.value, treg = +inp.treg.value, tp = +inp.tp.value;
    const m = RHO * (q / 1000 / 3600); const qc = (m * CP * (tp - treg)) / 1000; const qr = (m * CP * (treg - tin)) / 1000;
    $('#o-q').textContent = q.toLocaleString('es-MX'); $('#o-tin').textContent = fmt(tin); $('#o-treg').textContent = fmt(treg); $('#o-tp').textContent = fmt(tp);
    $('#r-m').textContent = fmt(m, 3); $('#r-qc').textContent = fmt(qc); $('#r-qr').textContent = fmt(qr);
    const pct = (qr / (qr + qc)) * 100; $('#r-pct').textContent = fmt(pct); $('#split-reg').style.width = pct + '%';
    $('#calc-reset').hidden = Object.keys(DEF).every((k) => +inp[k].value === DEF[k]);
  }
  Object.values(inp).forEach((i) => i.addEventListener('input', run));
  $('#calc-reset').addEventListener('click', () => { Object.keys(DEF).forEach((k) => { inp[k].value = DEF[k]; }); run(); });
  run();
}

// ---------- equipos ----------
function initEquipos() {
  const list = $('#eq-lista'); const canvas = $('#c-eq'); const ficha = $('#eq-ficha');
  let stage = null, cur = null;
  if (GL) { stage = createStage(canvas, { orbit: true, fov: 30 }); }
  function show(e) {
    $$('button', list).forEach((b) => { const on = b.dataset.id === e.id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    ficha.innerHTML = `
      <p class="cod">${e.codigo}</p><h3>${e.nombre}</h3><p>${e.que}</p>
      <dl class="kv"><div><dt>Marca</dt><dd>${e.marca}</dd></div><div><dt>Ubicación</dt><dd>${e.ubicacion}</dd></div><div><dt>Área</dt><dd>${e.area}</dd></div><div><dt>Según ficha</dt><dd>${e.dims}</dd></div></dl>
      <ul class="datos">${e.datos.map((d) => `<li>${d}</li>`).join('')}</ul>
      ${e.horas != null ? `<dl class="ind"><div><dt>Horas de mantenimiento</dt><dd>${fmt(e.horas, 2)}</dd></div><div><dt>Folios</dt><dd>${e.folios}</dd></div><div><dt>Confiabilidad a 16 h</dt><dd>${fmt(e.r16 * 100, 2)}%</dd></div><div><dt>MTBF estimado</dt><dd>${fmt(e.mtbf)} h</dd></div></dl>` : '<p class="nota">Sin folios de mantenimiento registrados en el periodo, por eso no entra al Pareto ni tiene indicadores.</p>'}
      <figure class="foto"><img src="assets/img/m-${e.id}.webp" alt="Foto en planta: ${e.nombre}" loading="lazy"><figcaption>Foto en planta, de la ficha técnica</figcaption></figure>`;
    if (!stage) return;
    if (cur) { stage.scene.remove(cur.group); dispose(cur.group); }
    cur = BUILDERS[e.id](); stage.scene.add(cur.group); cur.update(0);
    frame(stage, cur.group, { dir: e.id === 'aire' || e.id === 'banco' ? [0.7, 0.3, 1.5] : [1, 0.5, 1.3], pad: e.id === 'banco' ? 1.5 : 1.2 });
    stage.controls.autoRotate = !REDUCED && e.id !== 'aire' && e.id !== 'banco';
    stage.onFrame = (t) => cur.update(t);
  }
  EQUIPOS.forEach((e) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = e.id; b.setAttribute('role', 'tab'); b.innerHTML = `${e.nombre}<small>${e.area}</small>`; b.addEventListener('click', () => show(e)); list.appendChild(b); });
  show(EQUIPOS[0]);
}

// ---------- análisis ----------
function initAnalisis() {
  const tabs = $$('#an-tabs button'); const panels = $$('.an-panel'); const drawn = new Set();
  const draw = {
    pareto: () => charts.pareto($('#g-pareto')),
    conf: () => {
      charts.weibullPlot($('#g-weibull')); charts.r16($('#g-r16'));
      const sl = $('#in-t'); const upd = () => { const r = charts.reliabilityCurve($('#g-rt'), +sl.value); $('#o-t').textContent = sl.value; $('#o-r').textContent = fmt(r * 100); $('#o-f').textContent = fmt((1 - r) * 100); };
      sl.addEventListener('input', upd); upd();
    },
    estr: () => charts.strata($('#g-estr')),
    disp: () => charts.scatter($('#g-disp')),
    ctrl: () => { const r = charts.control($('#g-ctrl')); $('#o-lc').textContent = fmt(r.mean); $('#o-lsc').textContent = fmt(r.ucl); },
    davies: () => charts.davies($('#g-davies')),
    ishi: () => { $('#g-ishi').innerHTML = ISHIKAWA.map(([m, t]) => `<li><b>${m}</b><span>${t}</span></li>`).join(''); },
    cpm: () => charts.gantt($('#g-gantt')),
  };
  function open(id) {
    tabs.forEach((b) => { const on = b.dataset.t === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    panels.forEach((p) => { p.hidden = p.id !== 'an-' + id; });
    if (!drawn.has(id)) { draw[id](); drawn.add(id); }
  }
  tabs.forEach((b) => b.addEventListener('click', () => open(b.dataset.t)));
  open('pareto');
}

function initPlan() {
  const host = $('#fases');
  FASES.forEach((f, i) => {
    const avg = Math.round(f.tareas.reduce((a, t) => a + t[4], 0) / f.tareas.length);
    const d = document.createElement('details'); if (i === 0) d.open = true;
    d.innerHTML = `<summary><span class="f-nom">${f.nombre}</span><span class="f-rango">${f.rango}</span><span class="f-bar"><i style="width:${avg}%"></i></span><span class="f-pct">${avg}%</span></summary><div class="g"></div>`;
    host.appendChild(d); charts.phases(d.querySelector('.g'), f);
  });
}

// navegación: marca la sección visible
function initNav() {
  const links = $$('.nav a[href^="#"]'); const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { links.forEach((a) => a.removeAttribute('aria-current')); map.get(e.target.id)?.setAttribute('aria-current', 'true'); } }), { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  const t = $('.nav-toggle'); t.addEventListener('click', () => { const o = document.body.classList.toggle('menu'); t.setAttribute('aria-expanded', o); });
  links.forEach((a) => a.addEventListener('click', () => document.body.classList.remove('menu')));
}

for (const f of [initNav, initTour, initCalc, initEquipos, initAnalisis, initPlan]) { try { f(); } catch (e) { console.error('[famo]', f.name, e); } }
void WEIBULL;
