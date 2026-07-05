# Tasks 002 — Panel de administración de usados

## Hechas

- [x] Login demo con guard de sesión
- [x] Dashboard con métricas y últimos cargados
- [x] Listado con búsqueda y acciones (editar, pausar/publicar, eliminar)
- [x] Formulario de carga/edición con vista previa y checklist
- [x] Capa de datos con API reemplazable (`UsadosData`)

## Bloqueadas por decisión del cliente

- [ ] **Definir base de datos** (bloquea todo lo siguiente)
- [ ] Migrar `UsadosData` a API real (funciones async + fetch)
- [ ] Subida de fotos a storage (hoy: dataURLs en localStorage)
- [ ] Login real con usuarios y roles
- [ ] Integración con Mercado Libre (hoy: solo campo `mlLink` manual)

## Mejoras no bloqueadas

- [ ] Validación de campos obligatorios más estricta en el formulario
- [ ] Confirmación antes de eliminar (hoy la baja es directa)
