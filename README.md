# Strianese — Sitio web

Rediseño del sitio del concesionario **Strianese** (oficial Ford e Hyundai).
Demo estático aprobado por el cliente, servido por Vercel desde `demo/`.

## Desarrollo bajo SDD (Spec-Driven Development)

Este proyecto se desarrolla **especificación primero**. Las reglas y el flujo
completo están en [`specs/constitution.md`](specs/constitution.md).

```
specs/
  constitution.md          Normas del proyecto (leer antes de tocar código)
  001-sitio-publico/       Spec + plan + tasks del sitio público
  002-admin-usados/        Spec + plan + tasks del panel de usados
  003-integraciones/       Botmaker ✅ · Pilot CRM · GA4/GTM · Mercado Libre
  004-seo-migracion/       URLs/301, SEO técnico, performance
```

Regla de oro: **ningún cambio de comportamiento sin actualizar su spec**, y
ninguna tarea se da por terminada sin verificar en móvil (375), tablet (768)
y desktop (1280) con consola limpia.

## Estructura

```
demo/                  Sitio (lo que sirve Vercel)
  admin/               Panel de usados (login demo: admin / strianese2026)
  css/ js/ img/        Assets; datos en js/*-data.js (única fuente)
FichasTecnicas/        PDFs oficiales (17 Ford + 6 Hyundai), aún sin integrar
specs/                 Especificaciones SDD
web actual/            Referencia del sitio vigente (para el mapa de 301)
```

## Correr localmente

```bash
npx http-server demo -p 8080 -c-1
```

## Deploy

Push a `main` → Vercel publica `demo/` (config en `vercel.json`).
Repo: https://github.com/DrSaturno/strianese.git

## Estado y pendientes

El backlog vivo está en los `tasks.md` de cada spec. Los bloqueos que
dependen del cliente (base de datos de usados, credenciales Pilot/GA4,
Search Console) están listados en `Pendientes del Cliente - Strianese.docx`.
