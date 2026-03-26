import type { ComponentProps } from "react";

export interface AvatarProps extends ComponentProps<"img"> {
  src?: string;
  alt?: string;
}

export const Avatar = ({ src, alt, ...props }: AvatarProps) => {
  // 1. Clases estructurales
  const baseClasses = "";

  return (
    <img
      {...props}
      className={`w-[50px] h-[50px] rounded-full ${baseClasses}`}
      src={src}
      alt={alt}
    />
  );
};
