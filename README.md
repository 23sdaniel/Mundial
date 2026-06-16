# Mundial 2026 · Tablero

App web instalable (PWA) para seguir la Copa del Mundo 2026. Registras los marcadores de los 104 partidos y la app calcula sola la clasificación y el cuadro de eliminación según las reglas oficiales de la FIFA. Todos los horarios están en **GMT-5 (hora de Colombia)**.

No necesita servidor, ni build, ni dependencias: es un solo `index.html` con sus íconos.

## Qué incluye

- **48 equipos reales** del sorteo del 5-dic-2025 y de las repescas de marzo 2026.
- **Marcadores persistentes**: lo que registras se guarda en el dispositivo y sigue ahí al volver a abrir.
- **Clasificación automática** con los desempates FIFA: puntos → diferencia de goles → goles a favor → resultados entre los equipos empatados.
- **8 mejores terceros** calculados al cerrar la fase de grupos.
- **Cuadro de eliminación** (dieciseisavos → octavos → cuartos → semis → 3.º puesto → final) que se llena solo a medida que cargas resultados. El cruce de cada tercero contra un primero respeta la matriz oficial del Anexo C de la FIFA.
- **Penales**: si una llave queda empatada, eliges quién avanza.
- **Sede, fecha y hora (GMT-5)** de cada uno de los 104 partidos.
- **Instalable** en el celular y **funciona sin conexión** una vez instalada.

## Publicar en GitHub Pages

### Opción A — desde la web de GitHub (sin instalar nada)

1. Crea un repositorio nuevo (por ejemplo `mundial-2026`).
2. Sube **todos** estos archivos respetando la estructura (incluida la carpeta `icons/` y el archivo `.nojekyll`).
3. Ve a **Settings → Pages**.
4. En **Source** elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
5. Espera ~1 minuto. Tu app queda en:
   `https://TU-USUARIO.github.io/mundial-2026/`

### Opción B — desde la terminal (Git)

```bash
cd mundial-2026
git init
git add .
git commit -m "Mundial 2026 · tablero PWA"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/mundial-2026.git
git push -u origin main
```

Luego activa Pages en **Settings → Pages** igual que en la Opción A.

> El archivo `.nojekyll` evita que GitHub procese el sitio con Jekyll. No lo borres.

## Instalar en el celular

Abre la URL de GitHub Pages en el navegador del teléfono.

- **Android (Chrome):** aparecerá el botón verde **Instalar** dentro de la app, o usa el menú **⋮ → Instalar app**.
- **iPhone/iPad (Safari):** toca **Compartir** → **Agregar a pantalla de inicio**.

Queda como un ícono, a pantalla completa y sin barra del navegador. Como está servida por `https`, también funciona **sin conexión**.

## Estructura

```
mundial-2026/
├── index.html        · la app completa (HTML + CSS + JS en un archivo) con banner de cabecera
├── manifest.json     · metadatos de la PWA (nombre, íconos, colores)
├── sw.js             · service worker (cachea la app y las banderas para uso offline)
├── .nojekyll         · evita el procesamiento Jekyll de GitHub Pages
├── icons/            · íconos de la app (192, 512, maskable, apple-touch, favicon)
├── flags/            · 48 banderas SVG de las selecciones (se ven igual en todos los dispositivos)
└── README.md
```

## Uso

- **Grupos:** escribe el marcador de cada partido. La tabla se reordena al instante.
- **Eliminación:** la pestaña se va llenando automáticamente con los clasificados; si hay empate, define el ganador por penales.
- **Reiniciar:** el botón **↺** borra todos los marcadores y empieza de cero.

## Actualizar el contenido

Si cambias `index.html`, `sw.js` u otro archivo, sube la nueva versión al repo y **incrementa la versión del cache** en `sw.js` (por ejemplo `mundial2026-v2` → `mundial2026-v3`) para que los celulares ya instalados reciban la actualización.

## Notas técnicas

- Persistencia con `localStorage` (no usa cookies ni servidor).
- Horarios convertidos a `America/Bogota` (UTC-5) con la API `Intl` del navegador.
- La asignación de terceros se resuelve por *matching* respetando los grupos elegibles de cada llave (probado en las 495 combinaciones posibles del Anexo C).

---

Datos del sorteo y calendario tomados de fuentes públicas (FIFA y medios deportivos). Proyecto personal sin afiliación con la FIFA.
