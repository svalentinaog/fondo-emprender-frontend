export const I18N_NAMESPACES = [
  "common",
  "portal/home",
] as const;

export type I18nNamespace = (typeof I18N_NAMESPACES)[number];
