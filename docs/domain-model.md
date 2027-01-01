# Modelo de dominio conceptual

Este modelo orienta conversaciones futuras; no es un esquema definitivo ni una migración de base de datos.

```mermaid
erDiagram
  Organization ||--o{ Person : includes
  Organization ||--o{ Ministry : owns
  Organization ||--o{ User : grants_accounts
  User o|--o| Person : may_represent
  Person ||--o{ MinistryMembership : joins
  Ministry ||--o{ MinistryMembership : has
  MinistryMembership }o--o{ Role : enables
  Ministry ||--o{ Event : organizes
  Event ||--o{ EventRoleRequirement : requires
  Role ||--o{ EventRoleRequirement : fills
  Person ||--o{ Availability : reports
  Schedule ||--o{ Assignment : contains
  Event ||--o{ Assignment : schedules
  Person ||--o{ Assignment : serves
  Role ||--o{ Assignment : assigns
  Assignment ||--o{ Replacement : changes_by
  User ||--o{ AuditLog : performs
```

## Entidades y responsabilidades

- `Organization`: límite organizativo inicial; primera versión de una sola iglesia.
- `User`: credencial/identidad de acceso, independiente de la persona.
- `Person`: participante; puede no tener cuenta.
- `Ministry`: área con sus líderes y configuración.
- `MinistryMembership`: vínculo de persona y ministerio; estado y habilitaciones deben definirse.
- `Role`: función asignable. Falta decidir si se comparte entre ministerios o se define dentro de cada uno.
- `Event`: reunión o actividad con inicio, fin, lugar y ministerio responsable.
- `EventRoleRequirement`: rol necesario y cantidad para un evento.
- `Availability`: intervalo o patrón de disponibilidad con origen y alcance por definir.
- `Constraint` / `Preference`: regla dura o preferencia, con alcance organizativo, ministerial o personal explícito.
- `Schedule`: propuesta o versión aprobada asociada a un período y estado.
- `Assignment`: persona, evento, rol y estado de asignación.
- `Replacement`: cambio que conserva la asignación previa y registra motivo/actor.
- `AuditLog`: actor, momento, acción y referencias necesarias para rastrear cambios.

## Relaciones y preguntas abiertas

Una persona puede tener membresías múltiples. Un usuario puede vincularse con una persona opcionalmente. La asignación debe poder validarse contra todas las membresías y eventos solapados, aunque cada evento tenga un ministerio responsable.

Pendiente: identidad compartida de roles, zona horaria, límites de vigencia, borrado/retención, estados del cronograma, historial de asignaciones y formato de reglas. No asumir claves, cardinalidades o políticas finales sin validar los flujos.
