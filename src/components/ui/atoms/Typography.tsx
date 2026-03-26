import type { ElementType, ReactNode } from "react";

export type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "body1"
  | "body2"
  | "small"
  | "caption"
  | "overline"
  | "label";

export type TypographyWeight =
  | "light"
  | "regular"
  | "medium"
  | "semibold"
  | "bold";

export interface TypographyProps {
  variant?: TypographyVariant;
  weight?: TypographyWeight;
  children: ReactNode;
  className?: string;
  as?: ElementType;
  muted?: boolean;
  truncate?: boolean;
}

// 1. Tamaños y Line Heights
const variantStyles: Record<TypographyVariant, string> = {
  h1: "lg:text-4xl md:text-3xl text-2xl leading-heading-48 tracking-tight",
  h2: "lg:text-3xl md:text-2xl text-1xl leading-heading-40 tracking-tight",
  h3: "lg:text-2xl md:text-xl text-xl leading-heading-24",
  h4: "text-xl leading-heading-20",
  h5: "text-lg leading-body-16",
  h6: "text-base leading-body-16",
  body1: "lg:text-lg md:text-base leading-body-16",
  body2: "lg:text-lg md:text-base leading-body-14",
  small: "text-xs leading-body-12",
  caption: "text-sm leading-body-14",
  overline: "text-xs leading-body-12 uppercase tracking-wide",
  label: "lg:text-lg md:text-base leading-body-16",
};

// 2. Colores de Texto (Primary y Secondary)
const colorStyles: Record<TypographyVariant, string> = {
  h1: "text-content-primary",
  h2: "text-content-primary",
  h3: "text-content-primary",
  h4: "text-content-primary",
  h5: "text-content-primary",
  h6: "text-content-primary",
  label: "text-content-primary",
  body1: "text-content-secondary",
  body2: "text-content-secondary",
  small: "text-content-secondary",
  caption: "text-content-secondary",
  overline: "text-content-secondary",
};

// 3. Pesos de Fuente
const weightStyles: Record<TypographyWeight, string> = {
  light: "font-light",
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

// 4. Pesos por Defecto
const defaultWeights: Record<TypographyVariant, TypographyWeight> = {
  h1: "bold",
  h2: "bold",
  h3: "semibold",
  h4: "semibold",
  h5: "semibold",
  h6: "medium",
  body1: "regular",
  body2: "medium",
  small: "regular",
  caption: "semibold",
  overline: "medium",
  label: "bold",
};

// 5. Etiquetas HTML por Defecto
const defaultTags: Record<TypographyVariant, ElementType> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  body1: "p",
  body2: "p",
  small: "small",
  caption: "span",
  overline: "span",
  label: "label",
};

export const Typography = ({
  variant = "body1",
  weight,
  children,
  className = "",
  as,
  muted = false,
  truncate = false,
}: TypographyProps) => {
  const Tag = as ?? defaultTags[variant];
  const resolvedWeight = weight ?? defaultWeights[variant];

  const classes = [
    variantStyles[variant],
    weightStyles[resolvedWeight],
    colorStyles[variant], // Color de texto Primary o Secondary.
    muted ? "!text-content-disabled" : "", // El signo "!" asegura que se sobreescriba el color principal si está silenciado
    truncate ? "truncate overflow-hidden whitespace-nowrap" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <Tag className={classes}>{children}</Tag>;
};
