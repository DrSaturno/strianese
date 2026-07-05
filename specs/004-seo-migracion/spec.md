# Spec 004 — SEO y migración

**Estado:** Pendiente (requisito formal del cliente para el go-live).
**Última revisión:** 2026-07-04

## Objetivo

Que el reemplazo del sitio actual no pierda posicionamiento: conservar URLs
o redirigir con 301, y dejar la base técnica de SEO correcta.

## Requisitos

### 4.1 Mapa de redirecciones 301

1. Relevar las URLs indexadas del sitio actual (Search Console del cliente +
   crawl de la web vigente en `web actual/`).
2. Mapear cada URL vieja → nueva. Donde coincida el path, conservarlo.
3. Implementar 301 en Vercel (`vercel.json → redirects`).

### 4.2 SEO técnico on-page

- `<title>` y `meta description` únicos por página (hoy: solo algunas).
- Open Graph completo con imagen por página.
- Datos estructurados schema.org: `AutoDealer` (sucursales, teléfonos,
  horarios) y `Vehicle`/`Product` en fichas de usados.
- `sitemap.xml` y `robots.txt` (admin excluido — ya tiene `noindex`).
- `alt` descriptivo en todas las imágenes de modelos y usados.
- `lang="es-AR"`.

### 4.3 Performance

- Convertir imágenes pesadas a WebP con fallback (las de Ford vienen JPG).
- `loading="lazy"` en imágenes bajo el fold y en iframes de mapas.
- Objetivo: Lighthouse ≥ 90 en Performance y SEO en móvil.

## Criterios de aceptación

1. Ninguna URL indexada del sitio viejo devuelve 404 tras el go-live.
2. Lighthouse móvil ≥ 90 en Performance y SEO en home, gama y ficha de usado.
3. Rich results de sucursales validan en el test de Google.

## Bloqueos

- Acceso a Search Console del cliente (está pedido en
  `Pendientes del Cliente - Strianese.docx`).
