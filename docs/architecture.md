# Arquitectura inicial

## Componentes

- `apps/mobile`: cliente universal Expo; rutas/layouts en `app`, UI reutilizable en `src`.
- `apps/api`: API HTTP FastAPI; routers reciben solicitudes, esquemas validan datos, servicios alojan reglas y repositorios quedan preparados para persistencia futura.
- PostgreSQL y OR-Tools se integrarán en fases posteriores, detrás de límites del backend.

## Límites de responsabilidad

El cliente no decide permisos ni reglas críticas. FastAPI valida las operaciones y expone contratos Pydantic. El optimizador futuro recibe un problema validado y devuelve una propuesta explicable. Un flujo futuro de lenguaje natural solo propondrá intención estructurada; el backend autoriza y confirma.

## Decisiones de esta etapa

- Monorepo sencillo con directorios independientes para móvil/web y API.
- Sin base de datos ni ORM aún: evitar fijar esquema antes de validar el dominio.
- Sin contenedores ni infraestructura de despliegue todavía.
- Expo Router en rutas nativas/web compartidas; los detalles visuales deben responder al ancho disponible.

## Flujo futuro de reemplazo

Solicitar cambio → autorizar líder → validar habilitación, disponibilidad y solapamientos globales → presentar excepciones → confirmar → registrar reemplazo y auditoría. No ejecutar optimización global.
