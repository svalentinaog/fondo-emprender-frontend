# Arquitectura del Frontend

Este documento describe cómo está organizada la aplicación y cómo debe evolucionar para mantener escalabilidad, mantenibilidad y claridad.

## Stack

- Next.js (App Router): routing y renderizado
- React: UI
- Tailwind v4 + tokens: estilos
- i18next: gestión centralizada de textos
- Style Dictionary: build de design tokens

## Principios

- Separación de responsabilidades: UI genérica vs UI de dominio vs lógica de dominio
- Single Source of Truth para estilos: tokens → theme → clases
- Escalabilidad por dominio: feature-first para evitar acoplamiento entre pantallas

## Estructura de carpetas

### app/

Contiene la composición de rutas y layout global.

- `app/layout.tsx`: layout raíz, metadata, providers globales
- `app/(portal)/page.tsx`: portal público (ruta `/`)
- `app/globals.css`: estilos globales mínimos (imports y reglas globales)

Regla: en `app/` se compone, no se implementa lógica de dominio.

Áreas (Portal / Dashboard / CMS):

- Se recomienda reflejar las “grandes áreas” del producto en `app/` usando route groups.
- `app/(portal)/...` contiene páginas públicas.
- `app/(dashboard)/...` agrupa rutas autenticadas de usuario (por ejemplo `dashboard/`).
- `app/(cms)/...` agrupa rutas de administración de contenido si el CMS vive en este frontend.

Los route groups no afectan la URL por sí mismos; se usan para separar layouts, providers y estructura mental del proyecto.

### src/components/

Componentes reutilizables, sin lógica de negocio.

#### src/components/ui/

Design System basado en Atomic Design:

- `atoms/`: componentes base (Button, Input, Typography, icons)
- `molecules/`: combinación de átomos para patrones comunes
- `organisms/`: secciones completas reutilizables

Regla: si un componente se puede usar en múltiples dominios, pertenece aquí.

Íconos:

- Los íconos se implementan como componentes TSX que envuelven SVGs en `src/components/ui/atoms/icons`.
- Se recomienda usar `currentColor` y propagar props del `svg` para mantener flexibilidad y consistencia.

#### src/components/layout/

Primitivas de layout (wrappers y composición):

- `Container`: max-width + padding consistente

Regla: no incluir copy ni lógica de negocio.

### src/features/

Arquitectura feature-first. Aquí vive el código específico de dominio.

Cada feature puede contener:

- `components/`: UI específica del dominio (no genérica)
- `hooks/`: hooks del dominio
- `services/`: integración con APIs/adapters
- `types/`: tipos del dominio

Reglas clave:

- Evitar imports cruzados entre features.
- Si algo se comparte entre dominios, moverlo a `src/features/shared/` o a `src/lib/`.

Criterio para definir features:

- Nombrar por sustantivos del dominio (auth, content, application, users) y no por páginas.
- Un “portal” o un “dashboard” no son features por sí mismos, sino áreas de navegación; las features son capacidades reutilizables que pueden aparecer en múltiples áreas.

### src/i18n/

Centraliza textos estáticos. Objetivo: evitar texto hardcodeado disperso en componentes.

- `src/i18n/locales/es/common.json`: diccionario genérico de UI
- `src/i18n/locales/es/<area>/*.json`: namespaces por área (por ejemplo `portal/home.json`)
- `src/i18n/index.ts`: inicialización

### src/providers/

Providers globales (React context, i18n provider, etc.). Se consumen desde `app/layout.tsx`.

### src/config/tokens/ y src/styles/generated/

- `src/config/tokens/`: fuente de tokens (primitives/semantic/components)
- `src/styles/generated/tailwind-theme.css`: generado por Style Dictionary

Regla: no editar manualmente `src/styles/generated/`.

### src/lib/ y src/utils/

- `src/lib/`: código compartido transversal (clientes, adapters, integración)
- `src/utils/`: helpers puros y pequeños

## Flujo recomendado para agregar funcionalidades

- Crear la route en `app/` (o route group si aplica).
- Implementar UI de dominio dentro de `src/features/<feature>/components`.
- Usar componentes del Design System (`src/components/ui`) para mantener consistencia visual.
- Extraer textos a `src/i18n/locales/es/common.json` o al namespace del área correspondiente.
