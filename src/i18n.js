/*import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en/translation.json";
import es from "./locales/es/translation.json";
import fr from "./locales/fr/translation.json";
import pt from "./locales/pt/translation.json";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
    fr: { translation: fr },
    pt: { translation: pt },
  },
  lng: "en", // lang default
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;*/

// src/i18n.js
/*import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

import en from "./locales/en.json"
import es from "./locales/es.json"
import fr from "./locales/fr.json"
import pt from "./locales/pt.json"

i18n
  .use(LanguageDetector) // detekte lang navigatè
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      es: { translation: es },
      fr: { translation: fr },
      pt: { translation: pt },
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  })

export default i18n*/

// src/i18n.js
import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

import en from "./locales/en/translation.json"
import es from "./locales/es/translation.json"
import fr from "./locales/fr/translation.json"
import pt from "./locales/pt/translation.json"

i18n
  .use(LanguageDetector) // detekte lang navigatè
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      es: { translation: es },
      fr: { translation: fr },
      pt: { translation: pt },
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  })

export default i18n


