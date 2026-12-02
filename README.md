# FAMO y la pasteurizadora

Sitio de presentación del proyecto de asignatura **"Diseño de Programa de Mantenimiento en la Empresa FAMO"** (Ingeniería Electromecánica, Instituto Tecnológico Superior de Purísima del Rincón, 2026).

- `index.html` — el proyecto: recorrido 3D de la pasteurizadora HTST, calculadora térmica, los 10 equipos con modelo 3D y ficha técnica, análisis de los 78 folios (Pareto, Weibull, estratificación, dispersión, control, Davies, Ishikawa y ruta crítica) y plan de trabajo.
- `teoria.html` — el marco teórico completo, ordenado por tema.
- `simulador.html` — el simulador de la pasteurizadora HTST, que también va incrustado en la sección de cálculos.

## Verlo en línea (GitHub Pages)

1. En el repositorio: **Settings → Pages**.
2. En *Build and deployment*: **Deploy from a branch**, rama `main`, carpeta `/ (root)` y **Save**.
3. En un par de minutos queda en `https://diegotristan101-a.github.io/famopasteurizadora/`.

## Verlo en la computadora

El sitio no necesita internet ni CDN, pero sí un servidor local (el 3D no carga con doble clic en algunos navegadores):

```
python -m http.server 8000
```

y abrir `http://localhost:8000`.

## Cambiar algo

- **Textos:** directo en `index.html` y `teoria.html`.
- **Datos** (equipos, folios, Weibull, cronograma): `src/data.js`.
- **Modelos 3D:** `src/pasteurizer.js` (pasteurizadora) y `src/machines.js` (los 10 equipos).
- **Gráficas:** `src/charts.js`. **Estilos:** `assets/site.css`.

Después de tocar algo dentro de `src/` hay que recompilar:

```
npm install
./build.sh
```

## De dónde sale cada dato

Todo el contenido viene del reporte del proyecto. Los modelos 3D son representaciones simplificadas para explicar el funcionamiento, no planos del fabricante. Las temperaturas, el flujo y el tiempo de retención provienen del simulador educativo de la pasteurizadora HTST que la empresa facilitó al equipo.
