import type { ComponentProps } from "react";

export const Eye = (props: ComponentProps<"svg">) => (
  <svg
    width="24"
    height="25"
    viewBox="0 0 24 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M3.00195 12.0049C3.00284 11.3416 3.15546 10.6873 3.44814 10.0921V10.0921C5.10423 6.90954 8.4186 4.93812 12.0057 5.00199C15.5928 4.93812 18.9072 6.90954 20.5633 10.0921V10.0921C21.1582 11.2979 21.1582 12.7119 20.5633 13.9177V13.9177C18.9072 17.1003 15.5928 19.0717 12.0057 19.0078C8.4186 19.0717 5.10423 17.1003 3.44814 13.9177V13.9177C3.15546 13.3225 3.00284 12.6682 3.00195 12.0049Z"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M15.0069 12.0049C15.0069 13.6625 13.6632 15.0062 12.0056 15.0062C10.3481 15.0062 9.00439 13.6625 9.00439 12.0049C9.00439 10.3474 10.3481 9.00366 12.0056 9.00366"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);
