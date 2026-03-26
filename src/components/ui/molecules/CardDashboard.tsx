import { ComponentProps, forwardRef } from "react";

// 1. Contenedor Principal de TODA la Tarjeta
export const CardDashboard = forwardRef<HTMLDivElement, ComponentProps<"div">>(
  ({ className = "", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`w-full h-auto bg-white border border-border-default rounded-12 flex flex-col overflow-hidden shadow-md ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);
CardDashboard.displayName = "CardDashboard";

// 2. Header
export const CardDashHeader = forwardRef<HTMLDivElement, ComponentProps<"div">>(
  ({ className = "", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`px-24 py-16 border-b border-border-default flex items-center justify-between ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);
CardDashHeader.displayName = "CardDashHeader";

// 3. Body
export const CardDashBody = forwardRef<HTMLDivElement, ComponentProps<"div">>(
  ({ className = "", children, ...props }, ref) => {
    return (
      <div ref={ref} className={`px-24 py-16 flex-1 ${className}`} {...props}>
        {children}
      </div>
    );
  },
);
CardDashBody.displayName = "CardDashBody";

// 4. Footer
export const CardDashFooter = forwardRef<HTMLDivElement, ComponentProps<"div">>(
  ({ className = "", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`px-24 py-16 flex items-center justify-between border-t border-border-default${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);
CardDashFooter.displayName = "CardDashFooter";
