# Start Here (Onboarding)

Este documento es la entrada del proyecto. La meta es responder rápido:

- qué hace cada parte
- dónde agregar cosas
- cómo mantener consistencia

## Modelo mental

El frontend se separa en 2 ejes:

- `app/` = rutas y composición (Next App Router). Aquí se decide “dónde vive” una pantalla.
- `src/` = implementación reusable y lógica.
  - `src/components/` = UI reusable (Design System + Layout).
  - `src/features/` = dominios del negocio (feature-first).

Regla práctica: `app/` compone; `src/` implementa.

## Áreas del producto (Portal / Dashboard / CMS)

Las áreas grandes se organizan en `app/` usando route groups:

- `app/(portal)/...` para rutas públicas
- `app/(dashboard)/...` para rutas autenticadas de usuario
- `app/(cms)/...` para rutas de administración si el CMS vive aquí

Los route groups no cambian la URL por sí mismos; sirven para separar layouts y estructura del proyecto.

## ¿Dónde pongo mi código?

### Quiero agregar una pantalla nueva

- Crear la ruta en `app/(portal|dashboard|cms)/...`.
- Mantener la pantalla delgada (layout/composición).
- Extraer UI y lógica a `src/features/<feature>/...` y/o `src/components/...`.

### Quiero crear un componente reusable

Si es reusable entre dominios:

- UI base → `src/components/ui/` (atoms/molecules/organisms)
- composición de layout → `src/components/layout/`

Si depende del dominio (reglas, copy, flujo):

- `src/features/<feature>/components/`

### Quiero crear lógica de dominio

- Hooks del dominio → `src/features/<feature>/hooks/`
- Integración/API → `src/features/<feature>/services/`
- Tipos del dominio → `src/features/<feature>/types/`

Si se comparte transversalmente y no es UI:

- `src/lib/` o `src/utils/` (ver sus README)

## Definición de features (dominios)

Una feature es una capacidad del negocio, no una ruta.

- Buenas features: `auth`, `content`, `application`, `profile`, `users`, `media`
- Evitar features por “pantalla”: `home`, `settings-page`, `profile-screen`

## Textos (i18n)

Los textos de UI viven en `src/i18n/locales/es/` y se consumen con `useTranslation`.

Objetivo: evitar texto hardcodeado disperso y facilitar mantenimiento.

Regla práctica:

- `common.json` contiene textos genéricos reutilizables.
- Los textos específicos se dividen por área/dominio en carpetas (ej. `portal/home.json`) y se consumen con `useTranslation("portal/home")` usando keys como `hero.title`.

## Imports (aliases)

Usar aliases para evitar rutas largas:

- `@components/*` → `src/components/*`
- `@features/*` → `src/features/*`
- `@providers/*` → `src/providers/*`
- `@i18n` → `src/i18n/index.ts`
- `@lib/*`, `@utils/*`, `@styles/*`, `@tokens/*`

## Componentes (estilo de declaración)

Convención: declarar componentes con arrow functions.

- Componentes reusable/domain → `export const Component = (...) => { ... }`
- `forwardRef` → `export const Component = forwardRef(...)`
- Rutas en `app/*` → declarar `const Page = () => ...` y luego `export default Page`

## Íconos (SVG como componentes TSX)

Los íconos viven en `src/components/ui/atoms/icons`.

Reglas:

- Reemplazar colores fijos de Figma por `currentColor` para heredar color desde CSS.
- Propagar props del `svg` con `{...props}` para permitir `className`, `width`, `height`, etc.

## Design Tokens

Fuente de tokens: `src/config/tokens/`.

Build de tokens:

```bash
npm run tokens:build
```

No editar manualmente `src/styles/generated/` (es output generado).

## Documentos clave

- `docs/ARCHITECTURE.md`: visión general, responsabilidades por carpeta
- `docs/CONVENTIONS.md`: reglas de estilo, imports, componentes, íconos
- `src/features/README.md`: reglas específicas del enfoque feature-first
