# Spec 001 — Sitio público

**Estado:** Implementado (demo aprobado por el cliente).
**Última revisión:** 2026-07-04

## Objetivo

Sitio institucional y comercial de Strianese que presente las gamas 0 km de
Ford e Hyundai, el stock de usados, los servicios (Plan Óvalo, ventas
corporativas, posventa) y las 4 sucursales, captando leads por formulario y
webchat.

## Alcance funcional

### Páginas

| Página | Archivo | Contenido |
|--------|---------|-----------|
| Home | `index.html` | Hero, accesos por unidad de negocio, modelos destacados con tabs por marca, usados destacados (dinámico), sucursales |
| Gama Ford | `ford.html` | Grilla de 17 modelos con filtros por categoría (SUV, pick-up, utilitario, deportivo, electrificado) |
| Ficha Ford | `ford-modelo.html?id=` | Franja de specs, título centrado, imagen + bullets, form de cotización a lo ancho |
| Gama Hyundai | `hyundai.html` | Grilla de 7 modelos, mismo patrón que Ford |
| Ficha Hyundai | `hyundai-modelo.html?id=` | Mismo layout que ficha Ford |
| Usados | `usados.html` | Catálogo dinámico desde `UsadosData.published()`, filtros por marca/año/precio |
| Ficha usado | `usado.html?id=` | Galería, specs, equipamiento, form de consulta |
| Plan Óvalo | `plan-ovalo.html` | Info de planes de ahorro Ford |
| Ventas corporativas | `flotas.html` | Flotas y ventas especiales |
| Posventa | `posventa.html` | Turnos de service, repuestos |
| Contacto | `contacto.html` | Formulario general + 4 sucursales con mapa embebido |

### Reglas de negocio aplicadas

- Los 0 km **no muestran precio** (los datos lo tienen como referencia
  interna, pero la UI no lo publica). CTA: "Ver modelo" + "Cotizar".
- Los usados **sí** muestran precio (formato `$ es-AR` o `U$S`).
- Sin enlaces salientes a los sitios oficiales de las marcas.
- Cada formulario lleva `data-origin` con el origen del lead (para Pilot CRM).
- Webchat Botmaker presente en todas las páginas públicas (no en admin).

### Criterios de aceptación

1. Todas las páginas renderizan sin errores de consola.
2. Grillas de modelos y usados se generan desde los módulos de datos (sin
   datos duplicados en HTML).
3. Filtros de gama y de usados funcionan sin recargar la página.
4. Formularios muestran feedback de envío (demo) y declaran su origen.
5. Responsive correcto en 375 / 768 / 1280 px, sin scroll horizontal.
6. Mapas de sucursales cargan con la dirección correcta de cada local.

## Fuera de alcance (ver specs 003 y 004)

Envío real de formularios, analítica, carrusel de galería por modelo,
descarga de ficha técnica PDF desde el sitio, banner dinámico por unidad de
negocio y sección "Oportunidades".
