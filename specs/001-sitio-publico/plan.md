# Plan 001 — Sitio público

## Arquitectura

Sitio estático sin build. Cada página HTML carga:

```
css/styles.css            ← tokens visuales + layout + media queries
js/<dominio>-data.js      ← datos (solo la página que los necesita)
js/main.js                ← Botmaker, nav móvil, animaciones, filtros, forms demo
<script inline>           ← render específico de la página desde los datos
```

## Módulos de datos

| Módulo | Contenido | Notas |
|--------|-----------|-------|
| `ford-data.js` | 17 modelos, 5 categorías | Specs indicativas gama AR 2026; precios de referencia demo (no se publican) |
| `hyundai-data.js` | 7 modelos | HB20, HB20s, Nueva Creta, Nueva Tucson, Santa Fe HEV, Staria, HD-78 |
| `usados-data.js` | CRUD sobre localStorage | API reemplazable por backend (ver plan 002) |

Campos de modelo 0 km: `id, nombre, categoria, cats[], badge, desc, descLarga,
motor, potencia, transmision, traccion, combustible, plazas, versiones[],
destacados[], precio (interno), img, urlFord/urlHyundai (referencia, no se linkea)`.

## Integraciones activas

- **Botmaker**: snippet en `main.js` (proyecto `LZY11SZ0LG`), carga async con
  `onload`/`onerror` y timeout de 10 s logueado a consola.
- **Google Maps**: iframes `maps.google.com?q=<dirección>&output=embed` por
  sucursal (sin API key).
- **Google Fonts**: Outfit (única familia del sitio público).

## Assets

- Imágenes Ford en `demo/img/ford/` — descargadas vía Chrome real porque
  Akamai bloquea curl/proxies. Para PDFs de Ford aplica el mismo truco
  (fetch + blob desde el navegador).
- Fichas técnicas PDF (17 Ford + 6 Hyundai) en `FichasTecnicas/` — **aún no
  integradas al sitio** (tarea pendiente; Santa Fe no tiene PDF publicado).

## Hosting

Vercel sirve `demo/` como raíz (`vercel.json`). Repo:
https://github.com/DrSaturno/strianese.git (rama `main`).

## Riesgos conocidos

- Los precios de usados quedan en localStorage del visitante: cada navegador
  ve el seed inicial hasta que exista backend (limitación aceptada del demo).
- Akamai puede bloquear la descarga automatizada de nuevos assets de Ford.
