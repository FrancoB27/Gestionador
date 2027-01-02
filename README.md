# Coordinación de voluntarios

Base inicial para una aplicación que ayude a coordinar voluntarios y cronogramas entre ministerios. En esta etapa se prepara documentación y una pantalla de demostración; aún no hay datos reales ni funciones de negocio.

## Estructura

- `apps/mobile`: app universal Expo para Android, iOS y web.
- `apps/api`: API FastAPI con un health check y pruebas iniciales.
- `docs`: alcance, requisitos, modelo conceptual, reglas y decisiones.
- `scripts`: reservado para utilidades reproducibles del proyecto.

## Requisitos

- Node.js 22.13 o posterior, requerido por Expo SDK 58.1.5.
- npm.
- Python 3.11 o posterior y `uv`.
- Git.

## Frontend

```powershell
cd apps/mobile
npm install
npm run start
```

En la terminal de Expo, pulsa `a` para abrir Android (requiere emulador Android configurado o Expo Go) o `w` para abrir la web. Para iOS, usa `i` en macOS con el simulador disponible, o Expo Go en un dispositivo iOS. La compilación iOS local no se admite desde Windows.

Comandos directos: `npm run android`, `npm run ios`, `npm run web`. Comprueba tipos con `npm run typecheck` y lint con `npm run lint`.

## Backend

Se utiliza `uv` para resolver, sincronizar y ejecutar el entorno del backend.

Windows PowerShell:

```powershell
cd apps/api
uv sync --extra dev
uv run --extra dev uvicorn app.main:app --reload
```

Ubuntu:

```bash
cd apps/api
uv sync --extra dev
uv run --extra dev uvicorn app.main:app --reload
```

Health check: `GET http://127.0.0.1:8000/health`. Documentación interactiva: `/docs`.
Pruebas, lint y tipos (desde `apps/api`): `uv run --extra dev pytest`, `uv run --extra dev ruff check .` y `uv run --extra dev mypy app`.

## Configuración

Duplica `.env.example` según la herramienta local que uses. No agregues secretos al repositorio. La demo actual no necesita variables de entorno.

## Estado y siguiente etapa

El modelo de dominio y el alcance están documentados en español. La pantalla inicial usa datos de demostración explícitos. Próximo paso sugerido: revisar el modelo conceptual y validar roles, alcance temporal de reglas, disponibilidad y reemplazos antes de persistirlos.
