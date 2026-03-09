import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// importación de los textos
import esCommon from "./locales/es/common.json";

// definiión de los idiomas disponibles
const resources = {
  es: {
    common: esCommon,
  },
};

// configuracion principal
i18n.use(initReactI18next).init({
  resources,
  lng: "es", // idioma base
  fallbackLng: "es", // idioma de respaldo
  ns: ["common"], // archivos de traduccion
  defaultNS: "common", // archivo por defecto
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
