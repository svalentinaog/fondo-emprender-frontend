import { forwardRef } from "react";
import type { ComponentProps, ReactNode } from "react";
import { ChevronDown } from "@components/ui/atoms/icons";

export interface SelectProps extends Omit<ComponentProps<"button">, "value"> {
  error?: boolean;
  iconLeft?: ReactNode;
  value?: string;
  placeholder?: string;
}

export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      error = false,
      iconLeft,
      value,
      placeholder,
      className = "",
      disabled,
      ...props
    },
    ref,
  ) => {
    const wrapperBaseClasses =
      "group flex items-center w-full gap-12 px-16 py-12 rounded-12 text-base transition-all duration-200 bg-white border text-left outline-none";

    const wrapperStateClasses = disabled
      ? "bg-interaction-disabled-light border-interaction-disabled-main text-content-disabled cursor-not-allowed opacity-50"
      : error
        ? "border-semantic-danger-main focus:ring-2 focus:ring-semantic-danger-light"
        : "border-border-default hover:border-border-hover focus:border-border-focus focus:ring-2 focus:ring-interaction-focus-light";

    // color del texto
    const textClasses = `flex-1 truncate ${
      value ? "text-content-primary" : "text-content-disabled"
    }`;

    //  color del ícono
    const iconColorClasses = disabled
      ? "text-icon-disabled"
      : "text-icon-default group-hover:text-icon-hover group-focus:text-icon-focus";

    const iconWrapper = `flex items-center justify-center w-24 h-24 shrink-0 transition-colors duration-200 [&>svg]:w-full [&>svg]:h-full ${iconColorClasses}`;

    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        className={`${wrapperBaseClasses} ${wrapperStateClasses} ${className}`}
        {...props}
      >
        {iconLeft && <span className={iconWrapper}>{iconLeft}</span>}

        <span className={textClasses}>{value || placeholder}</span>

        <span className={iconWrapper}>
          <ChevronDown />
        </span>
      </button>
    );
  },
);

Select.displayName = "Select";
