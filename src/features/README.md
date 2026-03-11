# Features (Dominios)

Esta carpeta organiza el código por dominio funcional (feature-first). La idea es que el design system permanezca en `src/components/ui` y que la lógica específica de cada dominio viva aquí.

## Dominios vs áreas

- Las áreas grandes del producto (Portal público, Dashboard de usuario, CMS) se reflejan principalmente en `app/` (routing).
- Las features aquí son capacidades del negocio que pueden usarse en una o varias áreas.

Ejemplo de mapeo típico:

- Portal público: `content`, `auth` (login), `search`
- Dashboard de usuario: `auth`, `profile`, `application`, `notifications`
- CMS: `content`, `media`, `users` (roles/permisos)

## Estructura sugerida por feature

Cada feature puede tener las siguientes carpetas (según necesidad):

- `components/`: componentes UI propios del dominio (no genéricos).
- `hooks/`: hooks específicos del dominio.
- `services/`: llamadas a APIs, adapters, integración externa.
- `types/`: tipos y contratos del dominio.

## Reglas

- Si un componente puede ser reutilizado en múltiples dominios, va al design system (`src/components/ui`), no a una feature.
- Si un componente depende de reglas de negocio, copy o flujos del dominio, va dentro de la feature correspondiente.
- Evitar imports cruzados entre features. Si algo se comparte, moverlo a `src/features/shared` o a `src/lib`.
