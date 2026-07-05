# Spec 003 — Integraciones

**Estado:** Parcial (Botmaker hecho; el resto pendiente).
**Última revisión:** 2026-07-04

## Objetivo

Conectar el sitio con las herramientas comerciales y de marketing de
Strianese: webchat, CRM, analítica y Mercado Libre.

## 3.1 Botmaker (webchat) — ✅ HECHO

- Snippet oficial en `demo/js/main.js`, proyecto `LZY11SZ0LG` (el mismo de la
  web actual del cliente).
- Carga asíncrona en todas las páginas públicas; excluido del panel admin.
- Manejo de fallas: `onerror` y timeout de 10 s logueados a consola.

## 3.2 Pilot CRM (leads) — ⏳ PENDIENTE

Requisito del cliente: todo lead debe entrar a Pilot con **origen y
suborigen** correctos.

Preparación ya hecha en el sitio:
- Cada formulario lleva `data-origin` (ej.: cotización Ford, consulta usado,
  contacto general, posventa).
- El submit actual es demo (feedback visual sin envío real).

Para implementar cuando el cliente entregue credenciales/documentación:
1. Mapear cada `data-origin` a los pares origen/suborigen de Pilot.
2. Endpoint de envío (API Pilot o intermediario) + manejo de errores y
   reintento.
3. Campos mínimos por lead: nombre, teléfono, email, vehículo de interés,
   sucursal preferida, mensaje.

## 3.3 GA4 + Google Tag Manager — ⏳ PENDIENTE

- Instalar contenedor GTM en todas las páginas públicas.
- Eventos mínimos: envío de cada formulario (por origen), click en "Cotizar",
  click en ficha de usado, apertura del webchat.
- Bloqueado hasta que el cliente pase los IDs de GA4/GTM.

## 3.4 Mercado Libre (usados) — ⏳ SIN DEFINIR

El cliente publica usados en ML. Hoy el panel guarda `mlLink` manual por
unidad. Queda por decidir con el cliente si se hace:
- (a) link manual como ahora,
- (b) importación desde ML al sitio, o
- (c) publicación desde el panel hacia ML (requiere app ML + OAuth).

## Criterios de aceptación (cuando se implementen)

1. Un envío de formulario crea el lead en Pilot con origen/suborigen correcto.
2. GA4 registra los eventos definidos con sus parámetros.
3. Nada de lo anterior rompe la carga de página si el servicio externo falla
   (mismo patrón defensivo que Botmaker).
