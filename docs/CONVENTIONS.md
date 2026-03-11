# Convenciones

Este documento define reglas prácticas para mantener consistencia y escalabilidad.

## Imports y aliases

Usar aliases en vez de rutas largas:

- `@components/*` → `src/components/*`
- `@features/*` → `src/features/*`
- `@providers/*` → `src/providers/*`
- `@i18n` → `src/i18n/index.ts`
- `@lib/*`, `@utils/*`, `@styles/*`, `@tokens/*`

Evitar imports del tipo `../../..` en componentes y features.

## Organización de componentes

### Design System (src/components/ui)

- `atoms/`: componentes pequeños y reusables, sin dependencias de dominio.
- `molecules/`: composición de átomos para resolver un patrón común (ej. FormField).
- `organisms/`: secciones completas reutilizables.

Reglas:

- Un átomo no conoce reglas de negocio.
- Un átomo expone props predecibles y tipadas.
- Si una UI depende del copy del dominio o del flujo del dominio, no va en `ui/`.

### Layouts (src/components/layout)

Layouts son primitivas de composición (container, wrappers). No deben contener lógica de negocio ni textos propios del dominio.

### Features (src/features)

En features vive:

- UI específica del dominio
- lógica de dominio (hooks y services)
- tipos y contratos del dominio

Evitar que una feature importe directo de otra. Si algo se comparte, moverlo a `features/shared` o a `lib`.

## Textos (i18n)

- Los textos de UI viven en `src/i18n/locales/es/` (idioma base).
- `src/i18n/index.ts` inicializa i18next con los namespaces y recursos.
- El provider se monta en `app/layout.tsx` vía `src/providers/I18nProvider.tsx`.

### Organización (namespaces)

Un namespace es “un diccionario” de traducciones. En este proyecto, el namespace es el área:

- `common.json`: textos genéricos reutilizables (botones, labels, placeholders).
- `portal/`: archivos por secciones. Por ahora se usa `portal/home.json` como namespace `portal/home`.

### Consumo en componentes

Usar `useTranslation` con namespace:

```tsx
import { useTranslation } from "react-i18next";

export const Example = () => {
  const { t } = useTranslation("portal/home");
  return <h1>{t("hero.title")}</h1>;
};
```

Regla: evitar texto hardcodeado salvo ejemplos didácticos explícitos.

## Estilos

### Estrategia principal

Mantener estilos en el componente usando Tailwind, consumiendo tokens del theme.

Motivos:

- consistencia global con tokens
- menos archivos y menos “drift” entre CSS y utilidades
- refactor más simple (UI + estilos se mueven juntos)

### Reglas prácticas

- Evitar valores “crudos” (hex, px arbitrarios) si existe token/clase equivalente.
- Si una cadena de `className` se repite 2–3 veces, extraer a:
  - un componente del Design System (si es genérico), o
  - un componente dentro de la feature (si es específico).
- Reservar `app/globals.css` para estilos globales mínimos.

## Declaración de componentes

Regla general: declarar componentes con arrow functions para mantener consistencia.

- Componentes reutilizables (Design System, Layouts, Features): exportar como `const`:

  ```tsx
  export type ExampleProps = { title: string };

  export const Example = ({ title }: ExampleProps) => {
    return <div>{title}</div>;
  };
  ```

- Componentes con `forwardRef`: mantener el mismo patrón de `export const`:

  ```tsx
  import { forwardRef } from "react";
  import type { ComponentPropsWithoutRef } from "react";

  export type ExampleInputProps = ComponentPropsWithoutRef<"input">;

  export const ExampleInput = forwardRef<HTMLInputElement, ExampleInputProps>(
    (props, ref) => {
      return <input ref={ref} {...props} />;
    },
  );
  ```

- Rutas de Next (`app/*`): permitir `default export`, pero preferir declarar primero una `const` (arrow) y luego exportar:

  ```tsx
  const Page = () => {
    return <main />;
  };

  export default Page;
  ```

## Nombres y archivos

- Componentes: `PascalCase.tsx`
- Hooks: `useX.ts`
- Tipos: exportar tipos explícitos; evitar `any`

## Íconos (SVG como componentes TSX)

Los íconos viven en `src/components/ui/atoms/icons` y se implementan como componentes React que envuelven SVGs.

Reglas:

- Al pegar un SVG desde Figma:
  - reemplazar colores fijos (`fill`, `stroke`) por `currentColor`
  - convertir atributos a camelCase (`strokeWidth`, `fillRule`, etc.)
- El componente debe recibir `ComponentProps<"svg">` y propagar todas las props:

  ```tsx
  import type { ComponentProps } from "react";

  export const ExampleIcon = (props: ComponentProps<"svg">) => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="..." stroke="currentColor" />
    </svg>
  );
  ```

- El color del ícono siempre viene de CSS/clases (`text-icon-*`, `text-content-*`) a través de `currentColor`.
- No hardcodear colores de Figma en el SVG; deben mapearse a tokens/clases en CSS/Tailwind.
