import "i18next";
import type common from "./locales/es/common.json";
import type portal from "./locales/es/portal/home.json";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";
    resources: {
      common: typeof common;
      "portal/home": typeof portal;
    };
  }
}
