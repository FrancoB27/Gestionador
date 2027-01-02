# Hoja de ruta

## 1. Relevamiento

Entender los procesos actuales, usuarios, calendario y necesidades de coordinación sin inventar cantidades ni reglas.

## 2. Dominio y arquitectura

Validar relaciones, roles, alcance de reglas, calendario, permisos y flujos. Mantener las preguntas abiertas del modelo sin resolverlas por anticipado.

## 3. Optimizador CP-SAT con datos ficticios

Construir y probar el modelo matemático de forma independiente con escenarios sintéticos. Explicar factibilidad, restricciones duras y penalizaciones; todavía sin persistencia, API de negocio ni UI funcional.

## 4. Aplicación

Implementar persistencia, API de negocio y pantallas de manera incremental a partir del dominio validado. Integrar las propuestas del optimizador. Gestionar reemplazos con validación local, sin reoptimizar las asignaciones de otras personas; registrar las excepciones autorizadas con su motivo y auditar los cambios.

## 5. IA e integraciones

Incorporar interpretación de lenguaje natural con validación y confirmación humana; evaluar integraciones externas con requisitos concretos.

## 6. Validación real

Validar con usuarios y datos reales autorizados, revisar resultados, accesibilidad, privacidad y operación antes de ampliar el uso.
