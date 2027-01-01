# Requisitos funcionales iniciales

Los siguientes requisitos expresan objetivos; no implican que estén implementados.

## Miembro

- Iniciar sesión cuando exista autenticación.
- Consultar sus ministerios y cronograma consolidado.
- Consultar fecha, horario, lugar y rol de cada servicio.
- Informar disponibilidad e indisponibilidad.

## Líder

- Administrar ministerios a su cargo, miembros y habilitaciones de roles.
- Definir eventos y cantidades requeridas por rol.
- Configurar restricciones y preferencias con alcance explícito.
- Generar propuestas, revisarlas, modificarlas y aprobarlas.
- Gestionar reemplazos y cambios con validación local y auditoría.

## Administrador

- Administrar la organización, cuentas y permisos.
- Crear ministerios y reglas de alcance general.
- Supervisar cronogramas generales.

## Optimizador futuro

Considerar compromisos de todos los ministerios. Tratar simultaneidad, habilitación y disponibilidad como restricciones duras. Tratar consecutividad y equidad como preferencias ponderadas. Si no hay solución, informar inviabilidad y sus causas de forma útil.

## Interfaz de lenguaje natural futura

Interpretar instrucciones en una representación estructurada; el backend valida datos y permisos, presenta el entendimiento al líder y requiere confirmación. La IA no modifica la base ni el modelo matemático directamente.
