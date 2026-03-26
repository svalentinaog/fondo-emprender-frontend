import type { ComponentProps } from "react";
import { Typography } from "@components/ui/atoms/Typography";

type Variant =
  | "Primary"
  | "Secondary"
  | "Success"
  | "Danger"
  | "Warning"
  | "Info";

type State = "Active" | "Disabled" | "Default";

export interface StepIndicatorProps extends ComponentProps<"div"> {
  variant?: Variant;
  type?: "text" | "icon";
  state?: State;
  text?: string;
  icon?: React.ReactNode;
  className?: string;
}

export const StepIndicator = ({
  variant,
  type,
  state,
  text,
  icon,
  className,
  ...props
}: StepIndicatorProps) => {
  // 1. Clases estructurales
  const variantSyles = {
    Primary:
      "bg-interaction-active-light text-icon-active border-2 border-active",
    Secondary:
      "bg-interaction-default-light text-icon-default border-2 border-interaction-default-main",
    Success: "bg-lime-100 text-icon-success border-2 border-success",
    Warning: "bg-yellowrange-100 text-icon-warning border-2 border-warning",
    Danger: "bg-red-100 text-icon-danger border-2 border-danger",
    Info: "bg-celeste-100 text-icon-info border-2 border-info",
  };

  //  Active
  const activeStyles: Record<Variant, string> = {
    Primary:
      "bg-interaction-active-main text-icon-inverse border-2 border-active",
    Secondary:
      "bg-interaction-default-main text-icon-inverse border-2 border-interaction-default-main",
    Success: "bg-lime-100 text-icon-success border-2 border-success",
    Warning: "bg-yellowrange-100 text-icon-warning border-2 border-warning",
    Danger: "bg-red-100 text-icon-danger border-2 border-danger",
    Info: "bg-celeste-100 text-icon-info border-2 border-info",
  };
  const isActive = state === "Active";

  //  Disabled
  const disabledStyles =
    "bg-interaction-disabled-light text-icon-disabled cursor-not-allowed border-2 border-interaction-disabled-light";
  const isDisabled = state === "Disabled";

  return (
    <div
      {...props}
      className={`w-[50px] h-[50px] flex items-center justify-center rounded-12 ${
        isDisabled
          ? disabledStyles
          : isActive
            ? activeStyles[variant || "Primary"]
            : variantSyles[variant || "Primary"]
      } ${className || ""}`}
    >
      {type === "icon" ? (
        <div>{icon}</div>
      ) : (
        <Typography variant="body2" className="text-center">
          {text}
        </Typography>
      )}
    </div>
  );
};
