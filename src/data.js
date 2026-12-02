// Datos tomados del reporte "Diseño de Programa de Mantenimiento en la Empresa FAMO" (P02).
// Nada de este archivo es estimado por la página: son las tablas del reporte.

export const EQUIPOS = [
  { id: 'malaxadora', nombre: 'Malaxadora doble listón 250', codigo: 'PF-ASA04-ML01', marca: 'S/N', ubicacion: 'Asadero', area: 'Proceso',
    dims: 'Capacidad 5000 L · 1800 × 2800 × 1800', horas: 264.83, folios: 24, r16: 0.8792, mtbf: 124.3,
    que: 'Mezcla y homogeneiza la masa con dos listones helicoidales opuestos: el exterior empuja el producto al centro y el interior lo regresa a los extremos.',
    datos: ['Doble cinta helicoidal opuesta', 'Descarga por compuerta inferior central', 'Motorreductor acoplado directo al eje, con chumaceras sanitarias exteriores'] },
  { id: 'homogeneizador', nombre: 'Homogeneizador de crema', codigo: 'PF-CRE04-HG02', marca: 'GEA', ubicacion: 'Asadero', area: 'Proceso',
    dims: '220 kg · 9800 × 1980 × 850 mm', horas: 116.67, folios: 10, r16: 0.9502, mtbf: 313.1,
    que: 'Rompe los glóbulos de grasa a muy alta presión para que la crema quede uniforme y no se separe.',
    datos: ['Caudal típico de 400 a 1,000 L/h', 'Presión de trabajo de 200 a 600 bar', 'Bloque de compresión con 2 o 3 pistones'] },
  { id: 'emplayadora', nombre: 'Emplayadora', codigo: 'PF-EMP04-VF01', marca: 'AMANDA', ubicacion: 'Empaque', area: 'Empaque',
    dims: '35–45 kg · 1000 × 1900 × 950 mm', horas: 95.25, folios: 8, r16: 0.9602, mtbf: 394.1,
    que: 'Forma el envase: recibe un rollo de película, lo calienta y moldea la charola con la forma del queso antes de sellarlo.',
    datos: ['Ancho máximo de película: 420 mm', 'Avance máximo por ciclo: 360 mm', 'Profundidad máxima de charola: 110 mm', 'Alimentación trifásica 230 / 400 V'] },
  { id: 'envasadora', nombre: 'Envasadora al vacío doble campana', codigo: 'PF-ENV004-VA01', marca: 'HENKELMAN', ubicacion: 'Empaque', area: 'Empaque',
    dims: '425 kg · 9800 × 1950 × 1200 mm', horas: 78.67, folios: 8, r16: 0.9604, mtbf: 396.2,
    que: 'Máquina automatizada con PLC que deja el producto sellado entre la película y los sellos; es uno de los pasos finales de la producción.',
    datos: ['Hasta 2,300–2,500 kg por hora', 'Hasta 450 porciones por minuto', 'Porciones de 5 g a 30 kg desde el panel digital'] },
  { id: 'banda', nombre: 'Banda transportadora asadero', codigo: 'PF-ASA04-BH02', marca: 'AMG', ubicacion: 'Asadero', area: 'Empaque',
    dims: '35–45 kg', horas: 68.0, folios: 8, r16: 0.9605, mtbf: 397.5,
    que: 'Recibe, enfría y transporta el queso entre el hilado y el empaque en la línea de asadero.',
    datos: ['Estructura de acero inoxidable AISI 304 o 316', 'Motorreductor con variador de frecuencia para regular la velocidad'] },
  { id: 'tanque', nombre: 'Tanque vertical de crema', codigo: 'PF-CREM04-TR02', marca: 'S/N', ubicacion: 'Crema', area: 'Proceso',
    dims: 'Capacidad 5000 L · 1800 × 2800 × 1800', horas: 21.33, folios: 6, r16: 0.9707, mtbf: 537.8,
    que: 'Guarda la crema a temperatura estable y la mantiene uniforme con un agitador lento que no rompe la grasa.',
    datos: ['Doble pared con aislamiento de poliuretano', 'Agitador sanitario vertical de bajas revoluciones, tipo ancla'] },
  { id: 'aire', nombre: 'Aire acondicionado (R32)', codigo: 'PF-MEZ04-AA01', marca: 'YORK', ubicacion: 'Mezzanine', area: 'Servicios',
    dims: '8–28 kg · 805 × 285 × 194 mm', horas: 17.0, folios: 2, r16: 0.9901, mtbf: 1615.5,
    que: 'Absorbe el calor del interior y lo expulsa al exterior para controlar el clima del mezzanine.',
    datos: ['Compresor Inverter: eficiencias de 16.5 a 22 SEER', 'Conectividad WiFi para programarlo desde una aplicación'] },
  { id: 'silo', nombre: 'Silo vertical', codigo: 'PF-PATL-BA01', marca: 'Sanchelima', ubicacion: 'Patio lateral derecho', area: 'Proceso',
    dims: '35–45 kg (según ficha)', horas: 11.0, folios: 6, r16: 0.9708, mtbf: 539.5,
    que: 'Recibe y almacena la leche cruda en un tanque vertical de acero inoxidable de gran capacidad.',
    datos: ['Pequeña y mediana industria: 10,000 a 30,000 L', 'Escala industrial estándar: 50,000 L'] },
  { id: 'valvula', nombre: 'Válvula doble asiento', codigo: 'PF-PAS04-V1', marca: 'S/N', ubicacion: 'Pasteurizador', area: 'Proceso',
    dims: '50 kg · 1000 × 1600 × 1500 mm', horas: 6.0, folios: 6, r16: 0.9708, mtbf: 540.3,
    que: 'Mantiene separadas dos líneas de flujo con dos obturadores independientes; si un sello falla, la fuga sale por un drenaje y no se mezcla.',
    datos: ['Diseño a prueba de mezclas (mixproof)', 'Actuador neumático con retorno por resorte', 'Cámara de fuga atmosférica entre los dos asientos'] },
  { id: 'banco', nombre: 'Banco de capacitores', codigo: 'PF-PER1-BA01', marca: 'VEMAC', ubicacion: 'Cuarto eléctrico', area: 'Servicios',
    dims: '35–45 kg · 800 × 600 × 300 mm', horas: null, folios: 0, r16: null, mtbf: null,
    que: 'Corrige el factor de potencia de la planta: evita penalizaciones por energía reactiva y estabiliza el voltaje.',
    datos: ['Banco automático: conecta pasos según las máquinas encendidas', 'Garantía del fabricante de 2 a 7 años'] },
];

// [folio, id de equipo, registros, minutos]
export const FOLIOS = `0387 tanque 7 140|0389 tanque 7 140|0394 tanque 3 60|0395 tanque 22 440|0396 tanque 3 60|0397 tanque 22 440|
0418 valvula 1 20|0419 valvula 1 20|0420 valvula 1 20|0426 valvula 5 100|0427 valvula 5 100|0428 valvula 5 100|
0219 envasadora 42 630|0220 envasadora 7 420|0221 envasadora 2 60|0223 envasadora 1 60|0227 envasadora 132 1950|0228 envasadora 22 1320|0229 envasadora 6 180|0230 envasadora 1 100|
0233 homogeneizador 42 1140|0234 homogeneizador 2 120|0239 homogeneizador 7 140|0241 homogeneizador 132 3960|0242 homogeneizador 5 300|0243 homogeneizador 1 180|0244 homogeneizador 1 240|0245 homogeneizador 2 240|0246 homogeneizador 1 240|0247 homogeneizador 22 440|
0215 emplayadora 7 350|0216 emplayadora 7 350|0217 emplayadora 7 350|0218 emplayadora 7 315|0223 emplayadora 22 1100|0224 emplayadora 22 1100|0225 emplayadora 22 1100|0226 emplayadora 21 1050|
0346 silo 2 60|0347 silo 2 60|0348 silo 2 60|0354 silo 5 150|0355 silo 5 150|0356 silo 6 180|
0006 banda 29 870|0007 banda 5 150|0008 banda 29 870|0009 banda 5 150|0010 banda 29 870|0011 banda 5 150|0012 banda 29 870|0013 banda 5 150|
0002 aire 11 660|0003 aire 6 360|
0270 malaxadora 7 280|0271 malaxadora 42 420|0272 malaxadora 1 60|0273 malaxadora 3 180|0274 malaxadora 7 70|0275 malaxadora 7 420|0277 malaxadora 3 180|0278 malaxadora 26 1120|0279 malaxadora 132 1370|0280 malaxadora 7 420|0281 malaxadora 52 1020|0282 malaxadora 22 220|0283 malaxadora 58 1680|0284 malaxadora 7 280|0285 malaxadora 15 1120|0286 malaxadora 12 720|0287 malaxadora 1 60|0288 malaxadora 22 1320|0289 malaxadora 131 1310|0290 malaxadora 1 10|0291 malaxadora 131 1310|0292 malaxadora 22 880|0293 malaxadora 12 1380|283 malaxadora 6 60`
  .replace(/\n/g, '').split('|').map((r) => { const [f, e, n, m] = r.split(' '); return { folio: '#' + f, eq: e, reg: +n, min: +m }; });

export const WEIBULL = {
  beta: 0.5582, intercepto: -3.5619, theta: 590.8, r2: 0.8968, mtbf: 983.5,
  puntos: [[15, 0.0673], [26, 0.1635], [80, 0.2596], [100, 0.3558], [240, 0.4519], [259, 0.5481], [265, 0.6442], [429, 0.7404], [3360, 0.8365], [5950, 0.9327]],
};

export const ESTRATOS = {
  areas: [['Proceso', 52, 419.83, 8.07], ['Empaque', 24, 241.92, 10.08], ['Servicios', 2, 17.0, 8.5]],
  meses: [['Mar', 22, 14, 2], ['Abr', 13, 8, 0], ['May', 8, 0, 0], ['Jun', 0, 0, 0], ['Jul', 3, 0, 0], ['Ago', 2, 1, 0], ['Sep', 0, 0, 0], ['Por revisar', 4, 1, 0]],
};

export const CPM = [
  ['A', 'Planear el paro y avisar a producción', 0, 2, 0],
  ['B', 'Pedir refacciones (rodamientos y sellos)', 2, 16, 0],
  ['C', 'Bloqueo y etiquetado (LOTO) y vaciado', 2, 1, 8],
  ['D', 'Limpieza y sanitizado del equipo', 3, 2, 8],
  ['E', 'Desarmado de listones y flechas', 5, 3, 8],
  ['F', 'Inspección y diagnóstico de piezas', 8, 2, 8],
  ['G', 'Cambio de rodamientos y sellos', 18, 4, 0],
  ['H', 'Ajuste de listones', 10, 3, 9],
  ['I', 'Armado y alineación', 22, 3, 0],
  ['J', 'Lubricación y apriete final', 25, 1, 0],
  ['K', 'Pruebas en vacío y con carga', 26, 2, 0],
  ['L', 'Limpieza final y liberación de calidad', 28, 1, 0],
];

export const ISHIKAWA = [
  ['Máquina', 'Desgaste en sellos mecánicos de las bombas, incrustaciones en las placas térmicas o fallas en válvulas de control.'],
  ['Método', 'Rutinas de mantenimiento preventivo sin seguimiento o errores en la limpieza en sitio (CIP).'],
  ['Mano de obra', 'Ajustes incorrectos de parámetros en la HMI por falta de capacitación o descuidos en la operación.'],
  ['Materiales', 'Empaques de repuesto no homologados o agua de enfriamiento sin el tratamiento adecuado.'],
  ['Medición', 'Sensores de temperatura (RTD/PT100) o transmisores de presión descalibrados que mandan datos falsos a la HMI.'],
  ['Medio ambiente', 'Exceso de temperatura dentro del gabinete eléctrico por fallas en los extractores de aire.'],
];

// Cronograma del proyecto: [actividad, responsable, inicio (día desde 28-ago), días, avance %]
export const FASES = [
  { nombre: 'Fase 1 · Diagnóstico', rango: '28 ago – 27 sep', tareas: [
    ['Selección de la empresa, área y equipos', 'Joel Guzmán', 0, 3, 100],
    ['Definición del problema y título', 'Gustavo Tavares', 3, 2, 100],
    ['Ficha del proyecto', 'Richard Guzmán', 5, 4, 100],
    ['Verificación del funcionamiento del proyecto', 'Eduardo Rizo', 9, 2, 100],
    ['Inventario técnico de equipos', 'Miguel Arriaga', 11, 2, 100],
    ['Historial de fallas', 'Gustavo Tavares', 13, 3, 100],
    ['Depuración de la base de fallas', 'Miguel Chávez', 16, 2, 100],
    ['Tiempos de operación, paro y reparación', 'Miguel Chávez', 18, 4, 100],
    ['Cálculo de MTBF, MTTR y disponibilidad', 'Eduardo Rizo', 22, 4, 100],
    ['Diagnóstico inicial y planteamiento formal', 'Joel Guzmán', 26, 4, 100]] },
  { nombre: 'Fase 2 · Análisis', rango: '27 sep – 27 oct', tareas: [
    ['Fundamentos de mantenimiento', 'Joel Guzmán', 30, 5, 100],
    ['Confiabilidad, mantenibilidad y disponibilidad', 'Gustavo Tavares', 35, 5, 100],
    ['Análisis de MTBF, MTTR, tasa de fallas y OEE', 'Gustavo Tavares', 40, 5, 100],
    ['Distribución de Weibull', 'Miguel Chávez', 45, 5, 80],
    ['Criticidad de los equipos', 'Miguel Arriaga', 50, 4, 100],
    ['Diagrama de Pareto', 'Miguel Chávez', 54, 2, 100],
    ['Fallas prioritarias', 'Eduardo Rizo', 56, 1, 100],
    ['Diagrama de Ishikawa', 'Miguel Chávez', 57, 1, 100],
    ['Validación de causas', 'Eduardo Rizo', 58, 1, 100],
    ['Programa preventivo y rutinas de inspección', 'Joel Guzmán', 59, 10, 75]] },
  { nombre: 'Fase 3 · Predictivo', rango: '27 oct – 26 nov', tareas: [
    ['Selección del equipo crítico', 'Joel Guzmán', 60, 4, 100],
    ['Cinco variables de medición', 'Gustavo Tavares', 64, 4, 50],
    ['Instrumentos y puntos de medición', 'Richard Guzmán', 68, 5, 50],
    ['Frecuencia y formato de registro', 'Eduardo Rizo', 73, 5, 50],
    ['Primera campaña de mediciones reales', 'Miguel Arriaga', 78, 5, 50],
    ['Mínimo 50 registros de medición', 'Gustavo Tavares', 83, 2, 50],
    ['Procesamiento de los datos', 'Miguel Chávez', 85, 2, 50],
    ['Indicadores y gráficas de comportamiento', 'Miguel Chávez', 87, 1, 50],
    ['Evaluación de condición y diagnóstico', 'Eduardo Rizo', 88, 1, 50],
    ['Reporte final y presentación', 'Joel Guzmán', 89, 1, 50]] },
];
