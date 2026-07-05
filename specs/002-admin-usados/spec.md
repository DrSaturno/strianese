# Spec 002 — Panel de administración de usados

**Estado:** Implementado con persistencia provisoria (localStorage).
**Última revisión:** 2026-07-04

## Objetivo

Que el equipo de usados de Strianese pueda cargar, editar, pausar, publicar y
dar de baja unidades sin intervención técnica, y que el catálogo público se
actualice automáticamente.

## Alcance funcional

| Pantalla | Archivo | Función |
|----------|---------|---------|
| Login | `demo/admin/login.html` | Acceso demo (`admin` / `strianese2026`) |
| Dashboard | `demo/admin/index.html` | Métricas (total, publicados, borradores, pausados) + últimos 5 cargados |
| Listado | `demo/admin/usados.html` | Tabla completa con búsqueda y acciones (editar, pausar/publicar, eliminar) |
| Carga/edición | `demo/admin/cargar-usado.html` | Formulario con vista previa en vivo y checklist (según mockup `IMG002PosibleCargadeUsados.png`) |

## Modelo de datos (vehículo usado)

```
id            string  'u-<base36>' generado
marca         string
modelo        string
version       string
anio          number
km            number
precio        number
moneda        'ARS' | 'USD'
color         string
tipo          'SUV' | 'Pick up' | 'Sedán' | 'Hatchback' | ...
combustible   'Nafta' | 'Diésel' | ...
transmision   'Manual' | 'Automática'
descripcion   string
equipamiento  string[]
fotos         string[]   (rutas relativas del seed o dataURLs subidas)
financiacion  boolean
tomaUsado     boolean
destacado     boolean    (aparece en la home)
mlLink        string     (URL de la publicación en Mercado Libre)
estado        'borrador' | 'publicado' | 'pausado'
creado        ISO datetime
actualizado   ISO datetime
```

## Reglas

- Solo los usados con `estado: 'publicado'` aparecen en el sitio público.
- El alta nueva nace como `borrador`.
- Toda modificación actualiza `actualizado` (ordena listados).
- Las rutas del admin llevan `noindex, nofollow` y guard de sesión
  (`AdminAuth.guard()` redirige a login si no hay sesión).

## Criterios de aceptación

1. Alta, edición, pausa, publicación y baja se reflejan de inmediato en
   `usados.html` y en los destacados de la home (mismo navegador).
2. La vista previa del formulario replica la tarjeta pública.
3. El panel es usable en tablet (768 px) — la carga se hace muchas veces
   desde el local con tablet.

## Limitación conocida (decisión del cliente pendiente)

La persistencia es `localStorage` del navegador: los datos NO se comparten
entre dispositivos ni usuarios. Es una simulación funcional hasta que el
cliente defina la base de datos (ver `plan.md`).
