import type { ComponentProps } from "react";

export const Notification = (props: ComponentProps<"svg">) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9.48828 18.9486V19.3484C9.48828 20.734 10.6121 21.8578 11.9987 21.8578V21.8578C13.3854 21.8578 14.5092 20.734 14.5092 19.3473V18.9475"
      stroke="currentColor"
      strokeWidth="1.97157"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.0071 5.15555V4.15005C14.0071 3.04159 13.109 2.14233 11.9994 2.14233V2.14233C10.8899 2.14233 9.9917 3.04159 9.9917 4.15005V5.15555"
      stroke="currentColor"
      strokeWidth="1.97157"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.0444 10.0157V10.0157C6.0444 7.27416 8.26679 5.05286 11.0073 5.05286H12.9931C15.7347 5.05286 17.9559 7.27525 17.9559 10.0157V10.0157V13.0793C17.9559 13.6598 18.1871 14.2174 18.5978 14.6281L19.2999 15.3302C19.7106 15.7409 19.9418 16.2985 19.9418 16.879V16.879C19.9418 18.0225 19.0151 18.9491 17.8716 18.9491H6.12874C4.98523 18.9491 4.05859 18.0225 4.05859 16.879V16.879C4.05859 16.2985 4.28971 15.7409 4.70045 15.3302L5.40255 14.6281C5.81329 14.2174 6.0444 13.6598 6.0444 13.0793V10.0157Z"
      stroke="currentColor"
      strokeWidth="1.97157"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
