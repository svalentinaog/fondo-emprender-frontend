import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

export interface ContainerProps extends ComponentPropsWithoutRef<"div"> {
  padded?: boolean;
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ padded = true, className = "", ...props }, ref) => {
    const baseClasses = "w-full mx-auto max-w-360";
    const paddingClasses = padded ? "px-16" : "";

    return (
      <div
        ref={ref}
        className={`${baseClasses} ${paddingClasses} ${className}`}
        {...props}
      />
    );
  },
);

Container.displayName = "Container";
