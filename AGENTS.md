# Guía para agentes y colaboradores

## Contexto
Aplicación multiplataforma para coordinar voluntarios de una iglesia. Esta etapa establece cimientos técnicos; no implementar lógica de negocio todavía.

## Decisiones confirmadas
- Frontend: React Native, Expo, TypeScript y Expo Router; Android, iOS y web con React Native Web.
- Backend: Python, FastAPI y Pydantic.
- Persistencia futura: PostgreSQL. Optimización futura: OR-Tools CP-SAT.
- La app no es una PWA ni una aplicación Electron.
- Documentación y explicaciones al usuario en español; código, nombres y rutas en inglés.
- Mantener rutas y layouts Expo Router en `apps/mobile/app/`; componentes, pantallas y lógica fuera de esa carpeta.
- Separar cuenta (`User`) de persona (`Person`); una persona puede existir sin cuenta.
- Los cambios manuales de asignación deben validarse localmente y auditarse, sin optimización global automática.
- Las instrucciones de lenguaje natural se validarán y confirmarán antes de cualquier operación. No integrar un LLM en esta etapa.

## Reglas de trabajo
- Inspeccionar antes de modificar y no borrar archivos preexistentes sin necesidad.
- No incorporar dependencias sin motivo concreto ni implementar las funciones excluidas del alcance.
- Mantener módulos pequeños y responsabilidades separadas.
- No almacenar secretos; actualizar `.env.example` solo con nombres y valores ficticios.
- Registrar decisiones de arquitectura en `docs/decisions/`.
- Verificar solo comandos realmente disponibles y describir cualquier limitación del entorno con precisión.

## Estado actual
Base inicial de documentación, Expo y FastAPI. Aún no hay autenticación, base de datos, reglas de negocio ni optimizador.
