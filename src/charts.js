import { EQUIPOS, FOLIOS, WEIBULL, ESTRATOS, CPM } from './data.js';

const NS = 'http://www.w3.org/2000/svg';
const C = { ink: '#17212b', mute: '#6a7783', line: '#d9e0e5', red: '#d8232a', hot: '#e4572e', cold: '#3c8dd9', warm: '#e2a53a', steel: '#9aa7b1', green: '#2e9e5b' };
const f1 = (n) => n.toLocaleString('es-MX', { maximumFractionDigits: 1 });

function el(tag, attrs = {}, parent, text) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
function svg(host, w, h, label) {
  host.innerHTML = '';
  return el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': label, class: 'chart' }, host);
}
const lin = (d0, d1, r0, r1) => (v) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
function yAxis(s, y, ticks, x0, x1, fmt = (v) => v, right = false) {
  ticks.forEach((t) => {
    if (!right) el('line', { x1: x0, x2: x1, y1: y(t), y2: y(t), stroke: C.line, 'stroke-width': 1 }, s);
    el('text', { x: right ? x1 + 8 : x0 - 8, y: y(t) + 4, 'text-anchor': right ? 'start' : 'end', class: 'tick' }, s, fmt(t));
  });
}
function xAxis(s, x, ticks, y0, fmt = (v) => v) { ticks.forEach((t) => el('text', { x: x(t), y: y0 + 18, 'text-anchor': 'middle', class: 'tick' }, s, fmt(t))); }
const title = (node, text) => el('title', {}, node, text);
const short = (n) => n.replace(' doble listón 250', '').replace(' al vacío doble campana', ' al vacío').replace(' transportadora asadero', ' asadero').replace(' vertical de crema', ' de crema').replace(' de crema', ' crema').replace(' (R32)', '').replace('Aire acondicionado', 'Aire acond.').replace(' doble asiento', '');
const wrap = (s, x, y, words, cls = 'tick') => { const t = el('text', { x, y, 'text-anchor': 'middle', class: cls }, s); words.forEach((w, i) => el('tspan', { x, dy: i ? 13 : 0 }, t, w)); };

export function pareto(host) {
  const data = EQUIPOS.filter((e) => e.horas != null).sort((a, b) => b.horas - a.horas);
  const total = data.reduce((a, e) => a + e.horas, 0);
  const W = 860, H = 400, L = 54, R = 54, T = 20, B = 62; const s = svg(host, W, H, 'Diagrama de Pareto: horas de mantenimiento por equipo');
  const y = lin(0, 300, H - B, T), yp = lin(0, 100, H - B, T); const bw = (W - L - R) / data.length;
  yAxis(s, y, [0, 100, 200, 300], L, W - R, (v) => v + ' h'); yAxis(s, yp, [0, 50, 80, 100], L, W - R, (v) => v + '%', true);
  el('line', { x1: L, x2: W - R, y1: yp(80), y2: yp(80), stroke: C.steel, 'stroke-dasharray': '5 5' }, s);
  let acc = 0; const pts = [];
  data.forEach((e, i) => {
    acc += e.horas; const pc = (acc / total) * 100; const x = L + i * bw; const vital = pc - (e.horas / total) * 100 < 80;
    const r = el('rect', { x: x + bw * 0.16, y: y(e.horas), width: bw * 0.68, height: H - B - y(e.horas), rx: 4, fill: vital ? C.red : '#c9d2d9' }, s);
    title(r, `${e.nombre}: ${e.horas} h en ${e.folios} folios (${f1((e.horas / total) * 100)}% del total)`);
    el('text', { x: x + bw / 2, y: y(e.horas) - 7, 'text-anchor': 'middle', class: 'val' }, s, f1(e.horas));
    wrap(s, x + bw / 2, H - B + 18, short(e.nombre).split(' ').slice(0, 2)); pts.push([x + bw / 2, yp(pc), pc]);
  });
  el('polyline', { points: pts.map((p) => p[0] + ',' + p[1]).join(' '), fill: 'none', stroke: C.ink, 'stroke-width': 2 }, s);
  pts.forEach((p) => title(el('circle', { cx: p[0], cy: p[1], r: 4, fill: '#fff', stroke: C.ink, 'stroke-width': 2 }, s), f1(p[2]) + '% acumulado'));
}

export function weibullPlot(host) {
  const W = 420, H = 320, L = 44, R = 14, T = 14, B = 40; const s = svg(host, W, H, 'Recta de Weibull');
  const x = lin(2, 9, L, W - R), y = lin(-3, 1.5, H - B, T);
  yAxis(s, y, [-3, -2, -1, 0, 1], L, W - R); xAxis(s, x, [2, 3, 4, 5, 6, 7, 8, 9], H - B);
  const fy = (v) => WEIBULL.beta * v + WEIBULL.intercepto;
  el('line', { x1: x(2), y1: y(fy(2)), x2: x(8.9), y2: y(fy(8.9)), stroke: C.red, 'stroke-width': 2 }, s);
  WEIBULL.puntos.forEach(([tbf, rm]) => title(el('circle', { cx: x(Math.log(tbf)), cy: y(Math.log(Math.log(1 / (1 - rm)))), r: 5, fill: C.ink }, s), `TBF ${tbf} h · rango mediano ${rm}`));
  el('text', { x: (L + W - R) / 2, y: H - 4, 'text-anchor': 'middle', class: 'tick' }, s, 'X = ln(TBF)');
  el('text', { x: W - R, y: y(-2.6), class: 'val', 'text-anchor': 'end' }, s, 'y = 0.5582x − 3.5619');
}

export function reliabilityCurve(host, tMission) {
  const W = 560, H = 320, L = 48, R = 16, T = 14, B = 40; const s = svg(host, W, H, 'Curva de confiabilidad R(t)');
  const x = lin(0, 1500, L, W - R), y = lin(0, 1, H - B, T);
  const Rt = (t) => Math.exp(-Math.pow(t / WEIBULL.theta, WEIBULL.beta));
  yAxis(s, y, [0, 0.25, 0.5, 0.75, 1], L, W - R, (v) => v * 100 + '%'); xAxis(s, x, [0, 250, 500, 750, 1000, 1250, 1500], H - B, (v) => v + ' h');
  const pts = []; for (let t = 0; t <= 1500; t += 10) pts.push(x(t) + ',' + y(Rt(t)));
  el('polygon', { points: `${x(0)},${y(0)} ${pts.join(' ')} ${x(1500)},${y(0)}`, fill: 'rgba(60,141,217,.10)' }, s);
  el('polyline', { points: pts.join(' '), fill: 'none', stroke: C.cold, 'stroke-width': 2.5 }, s);
  el('line', { x1: x(tMission), x2: x(tMission), y1: y(0), y2: y(Rt(tMission)), stroke: C.red, 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, s);
  el('circle', { cx: x(tMission), cy: y(Rt(tMission)), r: 6, fill: C.red, stroke: '#fff', 'stroke-width': 2 }, s);
  return Rt(tMission);
}

export function r16(host) {
  const data = EQUIPOS.filter((e) => e.r16 != null).sort((a, b) => b.r16 - a.r16);
  const W = 560, rowH = 30, L = 150, R = 60, H = data.length * rowH + 8; const s = svg(host, W, H, 'Confiabilidad a 16 horas por equipo');
  const x = lin(0.85, 1, L, W - R);
  data.forEach((e, i) => {
    const yy = 4 + i * rowH;
    el('text', { x: L - 10, y: yy + 18, 'text-anchor': 'end', class: 'tick' }, s, short(e.nombre));
    el('rect', { x: L, y: yy + 6, width: W - R - L, height: 14, rx: 7, fill: '#eef2f4' }, s);
    title(el('rect', { x: L, y: yy + 6, width: x(e.r16) - L, height: 14, rx: 7, fill: e.r16 < 0.9 ? C.red : C.cold }, s), `${e.nombre}: R(16 h) = ${(e.r16 * 100).toFixed(2)}%, MTBF estimado ${e.mtbf} h`);
    el('text', { x: W - R + 8, y: yy + 18, class: 'val' }, s, (e.r16 * 100).toFixed(1) + '%');
  });
}

export function strata(host) {
  const W = 860, H = 330, L = 40, R = 10, T = 24, B = 40; const s = svg(host, W, H, 'Folios por mes, estratificados por área');
  const y = lin(0, 40, H - B, T); const m = ESTRATOS.meses; const bw = (W - L - R) / m.length; const col = [C.cold, C.warm, C.steel];
  yAxis(s, y, [0, 10, 20, 30, 40], L, W - R);
  m.forEach(([mes, ...v], i) => {
    let base = 0; const x = L + i * bw + bw * 0.22;
    v.forEach((n, k) => { if (!n) return; title(el('rect', { x, y: y(base + n), width: bw * 0.56, height: y(base) - y(base + n), fill: col[k], rx: 3 }, s), `${mes}: ${n} folios de ${ESTRATOS.areas[k][0]}`); base += n; });
    if (base) el('text', { x: x + bw * 0.28, y: y(base) - 7, 'text-anchor': 'middle', class: 'val' }, s, base);
    el('text', { x: x + bw * 0.28, y: H - B + 18, 'text-anchor': 'middle', class: 'tick' }, s, mes);
  });
}

export function scatter(host) {
  const W = 860, H = 380, L = 56, R = 16, T = 14, B = 44; const s = svg(host, W, H, 'Registros contra minutos de mantenimiento por folio');
  const x = lin(0, 140, L, W - R), y = lin(0, 4000, H - B, T);
  yAxis(s, y, [0, 1000, 2000, 3000, 4000], L, W - R, (v) => v.toLocaleString('es-MX')); xAxis(s, x, [0, 20, 40, 60, 80, 100, 120, 140], H - B);
  el('line', { x1: x(0), y1: y(231.07), x2: x(140), y2: y(14.867 * 140 + 231.07), stroke: C.red, 'stroke-width': 2 }, s);
  const names = Object.fromEntries(EQUIPOS.map((e) => [e.id, e.nombre]));
  FOLIOS.forEach((f) => title(el('circle', { cx: x(f.reg), cy: y(f.min), r: 5.5, fill: 'rgba(23,33,43,.55)', stroke: '#fff' }, s), `${f.folio} · ${names[f.eq]}: ${f.reg} registros, ${f.min} min`));
  el('text', { x: (L + W - R) / 2, y: H - 4, 'text-anchor': 'middle', class: 'tick' }, s, 'Registros por folio');
  el('text', { x: x(96), y: y(14.867 * 96 + 231.07) - 14, class: 'val', 'text-anchor': 'end' }, s, 'y = 14.867x + 231.07');
}

export function control(host) {
  const d = FOLIOS.filter((f) => f.eq === 'malaxadora'); const xs = d.map((f) => f.min);
  const mean = xs.reduce((a, b) => a + b, 0) / xs.length; const mr = xs.slice(1).map((v, i) => Math.abs(v - xs[i]));
  const mrm = mr.reduce((a, b) => a + b, 0) / mr.length; const ucl = mean + 2.66 * mrm;
  const W = 860, H = 340, L = 56, R = 70, T = 14, B = 40; const s = svg(host, W, H, 'Gráfica de control de valores individuales, Malaxadora');
  const x = lin(1, 24, L + 10, W - R - 10), y = lin(0, 3000, H - B, T);
  yAxis(s, y, [0, 1000, 2000, 3000], L, W - R, (v) => v.toLocaleString('es-MX'));
  [[ucl, 'LSC ' + Math.round(ucl), C.red], [mean, 'LC ' + Math.round(mean), C.green], [0, 'LIC 0', C.red]].forEach(([v, t, c]) => {
    el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: c, 'stroke-width': 1.5, 'stroke-dasharray': v === mean ? '' : '6 5' }, s);
    el('text', { x: W - R + 8, y: y(v) + 4, class: 'val', fill: c }, s, t);
  });
  el('polyline', { points: xs.map((v, i) => x(i + 1) + ',' + y(v)).join(' '), fill: 'none', stroke: C.ink, 'stroke-width': 2 }, s);
  xs.forEach((v, i) => title(el('circle', { cx: x(i + 1), cy: y(v), r: 4.5, fill: C.ink, stroke: '#fff' }, s), `${d[i].folio}: ${v} min`));
  xAxis(s, x, [1, 4, 8, 12, 16, 20, 24], H - B);
  return { mean, mrm, ucl };
}

export function davies(host) {
  const W = 860, H = 320, L = 48, R = 16, T = 30, B = 40; const s = svg(host, W, H, 'Curva de Davies o curva de la bañera');
  const x = lin(0, 100, L, W - R), y = lin(0, 0.1, H - B, T);
  const lam = (v) => 0.08 * Math.exp(-v / 6) + 0.01 + (6 / 95) * Math.pow(v / 95, 5);
  [[0, 20, 'rgba(216,35,42,.08)', 'I · Fallas tempranas'], [20, 70, 'rgba(46,158,91,.07)', 'II · Vida útil'], [70, 100, 'rgba(226,165,58,.10)', 'III · Desgaste']].forEach(([a, b, c, t]) => {
    el('rect', { x: x(a), y: T - 20, width: x(b) - x(a), height: H - B - T + 20, fill: c }, s);
    el('text', { x: (x(a) + x(b)) / 2, y: T - 5, 'text-anchor': 'middle', class: 'val' }, s, t);
  });
  const pts = []; for (let v = 1; v <= 100; v += 1) pts.push(x(v) + ',' + y(Math.min(0.1, lam(v))));
  el('polyline', { points: pts.join(' '), fill: 'none', stroke: C.ink, 'stroke-width': 2.5 }, s);
  xAxis(s, x, [0, 20, 40, 60, 80, 100], H - B, (v) => v + '%');
  el('circle', { cx: x(8), cy: y(lam(8)), r: 7, fill: C.red, stroke: '#fff', 'stroke-width': 2 }, s);
  el('text', { x: x(8) + 14, y: y(lam(8)) - 4, class: 'val', fill: C.red }, s, 'Planta: β = 0.56');
}

export function gantt(host) {
  const W = 860, rowH = 30, L = 300, R = 16, T = 26, H = T + CPM.length * rowH + 8; const s = svg(host, W, H, 'Diagrama de Gantt con ruta crítica');
  const x = lin(0, 30, L, W - R);
  for (let h = 0; h <= 30; h += 5) { el('line', { x1: x(h), x2: x(h), y1: T - 4, y2: H - 6, stroke: C.line }, s); el('text', { x: x(h), y: 14, 'text-anchor': 'middle', class: 'tick' }, s, h + ' h'); }
  CPM.forEach(([id, name, ini, dur, hol], i) => {
    const yy = T + i * rowH;
    el('text', { x: 0, y: yy + 19, class: 'tick strong' }, s, id); el('text', { x: 22, y: yy + 19, class: 'tick' }, s, name);
    if (hol) el('rect', { x: x(ini + dur), y: yy + 12, width: x(ini + dur + hol) - x(ini + dur), height: 6, rx: 3, fill: '#e3e9ed' }, s);
    title(el('rect', { x: x(ini), y: yy + 6, width: Math.max(6, x(ini + dur) - x(ini)), height: 18, rx: 5, fill: hol ? C.steel : C.red }, s), `${id} · ${name}: ${dur} h, inicia en la hora ${ini}${hol ? `, holgura ${hol} h` : ', ruta crítica'}`);
  });
}

export function phases(host, fase) {
  const W = 860, rowH = 28, L = 330, R = 46, T = 6, H = T + fase.tareas.length * rowH + 6; const s = svg(host, W, H, 'Cronograma de ' + fase.nombre);
  const a = Math.min(...fase.tareas.map((t) => t[2])), b = Math.max(...fase.tareas.map((t) => t[2] + t[3]));
  const x = lin(a, b, L, W - R);
  fase.tareas.forEach(([name, who, ini, dur, pct], i) => {
    const yy = T + i * rowH; const w = x(ini + dur) - x(ini);
    el('text', { x: 0, y: yy + 18, class: 'tick' }, s, name.length > 46 ? name.slice(0, 45) + '…' : name);
    el('rect', { x: x(ini), y: yy + 6, width: w, height: 16, rx: 5, fill: '#e3e9ed' }, s);
    title(el('rect', { x: x(ini), y: yy + 6, width: (w * pct) / 100, height: 16, rx: 5, fill: pct === 100 ? C.green : C.warm }, s), `${name} — ${who}, ${dur} días, avance ${pct}%`);
    el('text', { x: W - R + 8, y: yy + 18, class: 'val' }, s, pct + '%');
  });
}
