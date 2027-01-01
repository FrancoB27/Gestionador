# 0001 — Stack tecnológico inicial

- Estado: aceptada para los cimientos.
- Fecha: 2027-01-01.

## Contexto

Se requiere una app Android/iOS y una experiencia de escritorio en navegador con un frontend compartido, además de una API Python y un optimizador CP-SAT futuro.

## Decisión

Expo + React Native + TypeScript + Expo Router + React Native Web para cliente. FastAPI + Pydantic para backend. PostgreSQL y OR-Tools se reservan para fases posteriores.

## Razones

Expo comparte rutas y UI entre plataformas y mantiene acceso a capacidades nativas. FastAPI encaja con el ecosistema Python previsto para CP-SAT. Separar backend y cliente evita acoplar reglas críticas a la UI.

## Consecuencias

El diseño web debe contemplar layouts de escritorio propios. La compilación local de iOS requiere macOS; Windows puede desarrollar y ejecutar Android/web. Versiones compatibles de Expo se deben instalar usando el instalador de Expo cuando haya conectividad.

## Incertidumbres

Hospedaje, autenticación, ORM, estrategia de migraciones, CI y proveedor de LLM quedan fuera de esta decisión.
