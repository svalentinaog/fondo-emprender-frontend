"use client";

import { forwardRef, useId, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { Eye, EyeOff, LockSecure } from "@components/ui/atoms/icons";

export interface InputProps extends Omit<ComponentProps<"input">, "size"> {
  error?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      error = false,
      type = "text",
      iconLeft,
      iconRight,
      className = "",
      disabled,
      id,
      ...props
    },
    ref,
  ) => {
    const uniqueId = useId();
    const inputId = id || uniqueId;

    const isPassword = type === "password";
    const [showPassword, setShowPassword] = useState(false);

    const currentType = isPassword
      ? showPassword
        ? "text"
        : "password"
      : type;

    const renderIconLeft = () => {
      if (iconLeft) return iconLeft;
      if (isPassword) return <LockSecure />;
      return null;
    };

    const renderIconRight = () => {
      if (isPassword) {
        return (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="w-full h-full flex items-center justify-center outline-none transition-colors"
            aria-label={
              showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
            }
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </button>
        );
      }
      if (iconRight) return iconRight;
      return null;
    };

    const actualIconLeft = renderIconLeft();
    const actualIconRight = renderIconRight();

    // --- ESTILOS ---

    const wrapperBaseClasses =
      "group flex items-center w-full gap-12 px-16 py-12 rounded-12 text-base transition-all duration-200 bg-white border";

    const wrapperStateClasses = disabled
      ? "bg-interaction-disabled-light border-interaction-disabled-main text-content-disabled cursor-not-allowed opacity-50"
      : error
        ? "border-semantic-danger-main focus-within:ring-2 focus-within:ring-semantic-danger-light"
        : "border-border-default hover:border-border-hover focus-within:border-border-focus focus-within:ring-2 focus-within:ring-interaction-focus-light";

    // color del texto
    const inputClasses =
      "flex-1 bg-transparent outline-none w-full text-content-primary placeholder:text-content-disabled disabled:cursor-not-allowed";

    // 2. Color del ícono
    const iconColorClasses = disabled
      ? "text-icon-disabled"
      : "text-icon-default group-hover:text-icon-hover group-focus-within:text-icon-focus";

    const iconWrapper = `flex items-center justify-center w-24 h-24 shrink-0 transition-colors duration-200 [&>svg]:w-full [&>svg]:h-full ${iconColorClasses}`;

    return (
      <div
        className={`${wrapperBaseClasses} ${wrapperStateClasses} ${className}`}
      >
        {actualIconLeft && (
          <span className={`${iconWrapper} pointer-events-none`}>
            {actualIconLeft}
          </span>
        )}

        <input
          id={inputId}
          ref={ref}
          type={currentType}
          disabled={disabled}
          className={inputClasses}
          {...props}
        />

        {actualIconRight && (
          <span
            className={`${iconWrapper} ${isPassword ? "pointer-events-auto" : "pointer-events-none"}`}
          >
            {actualIconRight}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
