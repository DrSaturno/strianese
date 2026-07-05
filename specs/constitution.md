# Constitución del proyecto — Sitio web Strianese

> Documento rector del desarrollo bajo Spec-Driven Development (SDD).
> Ningún cambio de código se implementa sin que exista (o se actualice) la
> especificación correspondiente en `specs/`.

## 1. Identidad del proyecto

Rediseño del sitio web del concesionario **Strianese** (oficial Ford e Hyundai,
zona sur del GBA). El demo estático aprobado por el cliente vive en `demo/` y
es lo que sirve Vercel en producción (`vercel.json → outputDirectory: demo`).

## 2. Principios técnicos (no negociables)

1. **Especificación primero.** Toda feature nueva o cambio de comportamiento
   se documenta primero en `specs/NNN-<feature>/spec.md` (qué) y `plan.md`
   (cómo), y se desglosa en `tasks.md` antes de tocar código.
2. **Sitio estático sin build.** HTML + CSS + JS vanilla. Sin frameworks,
   bundlers ni dependencias de npm en runtime, hasta que se defina el backend.
3. **Única fuente de datos por dominio.** Los datos viven en un solo módulo JS
   cada uno: `demo/js/ford-data.js`, `demo/js/hyundai-data.js`,
   `demo/js/usados-data.js`. Las páginas renderizan desde ahí; nunca se
   duplican datos en el HTML.
4. **Capa de datos reemplazable.** `UsadosData` expone una API estable
   (`all/get/create/update/remove/published`). Cuando el cliente defina la
   base de datos, se reemplaza la implementación interna por llamadas HTTP
   sin tocar las páginas que la consumen.
5. **Responsive obligatorio.** Todo cambio de UI se verifica en tres
   viewports antes de darse por terminado: móvil (375 px), tablet (768 px) y
   desktop (1280 px). Sin scroll horizontal en ninguno.
6. **Consola limpia.** Ninguna página puede quedar con errores de consola ni
   requests 404 propios.

## 3. Reglas de negocio (impuestas por el cliente)

1. **Los 0 km NO publican precio.** Los precios se actualizan mensualmente y
   no se muestran; los CTA son "Ver modelo" y "Cotizar". Solo los **usados**
   muestran precio.
2. **Sin links salientes** a ford.com.ar ni hyundai.com.ar.
3. **Leads con origen/suborigen.** Todo formulario declara su origen
   (`data-origin`) pensando en la futura integración con Pilot CRM.
4. **SEO en la migración:** conservar URLs actuales o definir redirecciones
   301 (requisito formal del cliente).
5. **Sucursales reales** (4): Ford Canning (M. Castex 1277, 5075-0600),
   Ford Lomas (H. Yrigoyen 8679, 4239-3700), Ford Lanús (H. Yrigoyen 3498,
   4239-3750) y Strianese Hyundai (H. Yrigoyen 8237, Lomas, 4980-0619).

## 4. Convenciones

- Idioma de UI, código comentado y documentación: **español rioplatense**.
- Nombres de archivo en kebab-case; IDs de datos con prefijo de dominio
  (`u-` para usados).
- Imágenes en `demo/img/` (subcarpetas por marca); fichas técnicas PDF en
  `FichasTecnicas/` (fuera de `demo/`, pendiente de integrarse al sitio).
- Tokens visuales (colores, tipografía Outfit, espaciados) centralizados en
  `demo/css/styles.css` (público) y `demo/admin/css/admin.css` (panel).

## 5. Flujo de trabajo SDD

```
Requerimiento del cliente
        │
        ▼
 specs/NNN-feature/spec.md      ← QUÉ se necesita (funcional, criterios de aceptación)
        │
        ▼
 specs/NNN-feature/plan.md      ← CÓMO se construye (arquitectura, archivos, riesgos)
        │
        ▼
 specs/NNN-feature/tasks.md     ← Desglose en tareas chicas y verificables
        │
        ▼
 Implementación en demo/        ← Recién acá se toca código
        │
        ▼
 Verificación                   ← 3 viewports + consola limpia + criterios del spec
```

## 6. Índice de especificaciones

| Nº  | Feature | Estado |
|-----|---------|--------|
| 001 | Sitio público (home, marcas, usados, institucionales) | Implementado |
| 002 | Panel de administración de usados | Implementado (persistencia provisoria) |
| 003 | Integraciones (Botmaker, Pilot CRM, GA4/GTM, Mercado Libre) | Parcial |
| 004 | SEO y migración (URLs, 301, metadatos) | Pendiente |
