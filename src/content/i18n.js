// Idioma del sitio. Cada página declara el suyo en <html lang> (es-MX en /, en-US en /en/)
// y todo el JS toma el texto de aquí: mismo código, mismas animaciones, solo cambia el texto.
import * as es from "./content.js";
import * as en from "./content.en.js";

export const LANGS = {
  es: { code: "es-MX", short: "ES", name: "Español (México)", dir: "" },
  en: { code: "en-US", short: "EN", name: "English (US)", dir: "en/" },
};

export const langOf = (code) => (String(code || "").toLowerCase().startsWith("en") ? "en" : "es");
export const contentFor = (lang) => (lang === "en" ? en : es);

export const lang = typeof document === "undefined" ? "es" : langOf(document.documentElement.lang);
export const C = contentFor(lang);

/** Rellena {claves} de una plantilla de texto. */
export const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""));
