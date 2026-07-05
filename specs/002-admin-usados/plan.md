# Plan 002 — Panel de administración de usados

## Arquitectura actual

```
demo/admin/
  login.html            ← auth demo (sessionStorage)
  index.html            ← dashboard
  usados.html           ← listado + acciones
  cargar-usado.html     ← alta/edición (?id= para editar)
  css/admin.css         ← estilos del panel (independiente del público)
  js/admin.js           ← AdminAuth (sesión), Icons (SVG inline), AdminUI (shell)

demo/js/usados-data.js  ← capa de datos compartida con el sitio público
```

- `AdminAuth`: sesión en `sessionStorage` (`strianese_admin_session`).
  **Demo únicamente** — se reemplaza por login real con roles cuando haya
  backend.
- `UsadosData`: módulo IIFE con API estable. La implementación interna usa
  `localStorage` (`strianese_usados_v1`) con seed de 13 unidades.

## Plan de migración a backend real (cuando el cliente defina la BD)

La API pública de `UsadosData` no cambia; solo su implementación:

| Función actual | Reemplazo |
|----------------|-----------|
| `all()` | `GET /api/usados` |
| `published()` | `GET /api/usados?estado=publicado` |
| `get(id)` | `GET /api/usados/:id` |
| `create(data)` | `POST /api/usados` |
| `update(id, patch)` | `PATCH /api/usados/:id` |
| `remove(id)` | `DELETE /api/usados/:id` |

Consideraciones para esa etapa:

1. Las funciones pasan a ser `async` — las páginas que las consumen deberán
   usar `await` (cambio chico y localizado en los scripts inline).
2. Las fotos dejan de ser dataURLs: subida a storage (bucket) y URLs públicas.
3. Auth real (el guard actual es solo UX, no seguridad).
4. Candidatos de stack a evaluar con el cliente: Supabase (Postgres + storage
   + auth, encaja directo con este esquema) o API propia si Pilot CRM impone
   restricciones.

## Riesgos

- Mientras siga localStorage, el stock que carga el cliente en SU navegador
  no lo ve ningún visitante. Hay que dejar esto claro en cada demo.
- El login demo (`admin`/`strianese2026`) está en el repo público de GitHub:
  no proteger nada real con esas credenciales.
