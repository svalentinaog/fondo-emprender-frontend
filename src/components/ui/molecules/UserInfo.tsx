import type { ComponentProps, ReactNode } from "react";
import { Typography } from "../atoms/Typography";
import { Avatar } from "../atoms/Avatar";

export interface UserInfoProps extends ComponentProps<"div"> {
  size?: "large" | "small";
  title?: string;
  description?: string;
  src?: string;
  alt?: string;
}

export const UserInfo = ({
  size = "large",
  title,
  description,
  src,
  alt,
  className = "",
  ...props
}: UserInfoProps) => {
  const sizeLarge = {
    h4: "lg:text-xl",
    body1: "lg:text-lg",
  };

  const sizeSmall = {
    h4: "md:text-lg",
    body1: "md:text-sm",
  };

  return (
    <div {...props} className={`flex items-center gap-8 ${className}`}>
      <Avatar src={src} alt={alt} />

      <div className="flex flex-col text-left">
        <Typography
          variant="h4"
          className={`mb-4 text-left ${size === "large" ? sizeLarge.h4 : sizeSmall.h4}`}
        >
          {title}
        </Typography>
        <Typography
          variant="body1"
          className={`text-left ${size === "large" ? sizeLarge.body1 : sizeSmall.body1}`}
        >
          {description}
        </Typography>
      </div>
    </div>
  );
};
