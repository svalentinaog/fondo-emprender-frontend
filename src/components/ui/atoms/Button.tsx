import type { ComponentProps, ReactNode } from "react";

type ButtonVariant =
  | "Primary"
  | "Secondary"
  | "Tertiary"
  | "Quaternary"
  | "Success"
  | "Warning"
  | "Danger"
  | "Info";

type ButtonInteraction = "Default" | "Hover" | "Focus" | "Active" | "Disabled";

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  interaction?: ButtonInteraction;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
}

export const Button = ({
  variant = "Primary",
  interaction = "Default",
  iconLeft,
  iconRight,
  className = "",
  disabled,
  children,
  ...props
}: ButtonProps) => {
  // 1. Clases estructurales
  const baseClasses =
    "inline-flex items-center justify-center font-semibold transition-colors duration-200 outline-none shrink-0 focus-visible:ring-2 focus-visible:ring-offset-2";

  // 2. Tamaños responsivos
  const sizeClasses = `
    px-12 py-8 rounded-8 gap-4 text-sm
    md:px-16 md:py-12 md:rounded-12 md:gap-8 md:text-base
    lg:px-24 lg:py-16 lg:rounded-12 lg:gap-8 lg:text-lg
  `;

  // 3. Variantes visuales
  const variantStyles: Record<ButtonVariant, string> = {
    Primary:
      // 1. Fondo Normal y Texto
      "bg-button-primary-default text-content-inverse " +
      // 2. Borde Transparente
      "border-2 border-transparent " +
      // 3. Fondos Hover, Focus y Active
      "hover:bg-button-primary-hover focus:bg-button-primary-focus active:bg-button-primary-active " +
      // 4. Extras
      "cursor-pointer transition-all duration-200",

    Secondary:
      "bg-button-secondary-default text-content-inverse " +
      "border-2 border-transparent " +
      "hover:bg-button-secondary-hover focus:bg-button-secondary-focus active:bg-button-secondary-active " +
      "cursor-pointer transition-all duration-200",

    Tertiary:
      "bg-button-tertiary-default text-content-primary " +
      "border-2 border-transparent " +
      "hover:bg-button-tertiary-hover focus:bg-button-tertiary-focus active:bg-button-tertiary-active " +
      "cursor-pointer transition-all duration-200",

    Quaternary:
      "bg-button-quaternary-default text-content-primary " +
      "border-2 border-transparent " +
      "hover:bg-button-quaternary-hover focus:bg-button-quaternary-focus active:bg-button-quaternary-active " +
      "cursor-pointer transition-all duration-200",

    Success:
      // 1. Fondo y Texto
      "bg-semantic-success-light text-content-success " +
      // 2. Borde Normal
      "border-2 border-semantic-success-light " +
      // 3. Borde Hover, Focus y Active
      "hover:border-border-success focus:border-border-success active:border-border-success " +
      "cursor-pointer transition-all duration-200",

    Warning:
      "bg-semantic-warning-light text-content-warning " +
      "border-2 border-semantic-warning-light " +
      "hover:border-border-warning focus:border-border-warning active:border-border-warning " +
      "cursor-pointer transition-all duration-200",

    Danger:
      "bg-semantic-danger-light text-content-danger " +
      "border-2 border-semantic-danger-light " +
      "hover:border-border-danger focus:border-border-danger active:border-border-danger " +
      "cursor-pointer transition-all duration-200",

    Info:
      "bg-semantic-info-light text-content-info " +
      "border-2 border-semantic-info-light " +
      "hover:border-border-info focus:border-border-info active:border-border-info " +
      "cursor-pointer transition-all duration-200",
  };

  // 4. Disabled
  const disabledStyles =
    "bg-interaction-disabled-light text-content-disabled cursor-not-allowed opacity-50";
  const isDisabled = interaction === "Disabled" || disabled;

  const currentStyles = isDisabled ? disabledStyles : variantStyles[variant];

  const iconWrapper =
    "w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:transition-colors";

  return (
    <button
      className={`${baseClasses} ${sizeClasses} ${currentStyles} ${className}`}
      disabled={isDisabled}
      {...props}
    >
      {iconLeft && <span className={iconWrapper}>{iconLeft}</span>}

      {children && <span>{children}</span>}

      {iconRight && <span className={iconWrapper}>{iconRight}</span>}
    </button>
  );
};
