# Fondo Emprender Frontend

## Inicio rápido

```bash
npm install
npm run dev
```

Otros scripts:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Documentación de arquitectura

- `docs/START_HERE.md`: guía rápida para colaboradores (dónde va cada cosa)
- `docs/ARCHITECTURE.md`: visión general de la arquitectura y responsabilidades por carpeta
- `docs/CONVENTIONS.md`: convenciones de componentes, imports y estilos
- `src/features/README.md`: reglas específicas para el enfoque feature-first

## Estructura del proyecto (resumen)

Carpetas principales:

- `app/`: routing y composición de páginas (Next App Router)
- `public/`: estáticos (por ejemplo `favicon.svg`)
- `src/components/`: componentes reutilizables (Design System + Layout)
- `src/features/`: dominios/funcionalidades (feature-first)
- `src/i18n/`: textos estáticos centralizados (i18next)
- `src/providers/`: providers de React (contextos globales)
- `src/config/tokens/`: design tokens (fuente)
- `src/styles/generated/`: output generado (no editar manualmente)
- `src/lib/` y `src/utils/`: compartidos transversales (no UI)

## Design Tokens (Style Dictionary + Tailwind)

El proyecto usa Design Tokens como fuente de verdad para estilos:

- Tokens fuente: `src/config/tokens/`
- Build de tokens: `npm run tokens:build`
- Tema generado para Tailwind: `src/styles/generated/tailwind-theme.css`

Los tokens se recompilan automáticamente al ejecutar `npm run dev` y `npm run build` (ver `predev` y `prebuild` en `package.json`).

## Sistema de componentes (Design System)

El Design System vive en `src/components/ui/` y sigue una aproximación de Atomic Design:

- `atoms/`: piezas base (Button, Input, Typography, icons, etc.)
- `molecules/`: composición de átomos para resolver un caso común
- `organisms/`: secciones completas reutilizables

Regla práctica:

- si el componente es reusable entre múltiples dominios, va en `ui/`
- si depende de reglas de negocio, flujos o copy de un dominio, va en `features/`

## Layouts

Los “layout primitives” viven en `src/components/layout/` (ej. `Container`) y se usan para composición y responsividad (grid, spacing, wrappers). No deben contener reglas de negocio.

## Arquitectura por features (feature-first)

La lógica de negocio y UI específica de dominio vive en `src/features/`.

Ejemplos de dominios:

- `src/features/auth/`
- `src/features/profile/`
- `src/features/application/`

## Áreas (Portal / Dashboard / CMS)

Las grandes áreas de navegación se reflejan principalmente en `app/` (routing), usando route groups:

- `app/(portal)/...` para portal público
- `app/(dashboard)/...` para dashboard de usuario (rutas autenticadas)
- `app/(cms)/...` para CMS si vive en este mismo frontend

## Convenciones de imports (aliases)

Se definieron aliases para mejorar consistencia:

- `@components/*` → `src/components/*`
- `@features/*` → `src/features/*`
- `@providers/*` → `src/providers/*`
- `@i18n` → `src/i18n/index.ts`
- `@lib/*`, `@utils/*`, `@styles/*`, `@tokens/*`
