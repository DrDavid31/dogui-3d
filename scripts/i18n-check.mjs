// Compara content.js (español) con content.en.js (inglés): mismas claves, mismos largos de
// listas y mismos valores no traducibles (ids, enlaces, íconos, números). También revisa
// que cada servicio que preselecciona el formulario exista entre sus opciones.
// Uso: npm run i18n:check
import * as es from "../src/content/content.js";
import * as en from "../src/content/content.en.js";

const errors = [];
// Campos que no se traducen: deben ser idénticos en los dos idiomas.
const SAME = new Set(["id", "href", "icon", "path", "ref", "level", "points", "min", "external", "highlight"]);
// Números y cifras ("01", "24/7", "30+") tampoco cambian; "Curso 1" sí.
const NUMERIC = new Set(["n", "value"]);
const isFigure = (v) => typeof v === "string" && !/\p{L}/u.test(v);

function walk(a, b, path) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) return errors.push(`${path}: en inglés no es lista`);
    if (a.length !== b.length) errors.push(`${path}: ${a.length} elementos en español, ${b.length} en inglés`);
    a.forEach((v, i) => walk(v, b[i], `${path}[${i}]`));
    return;
  }
  if (a && typeof a === "object") {
    if (!b || typeof b !== "object") return errors.push(`${path}: falta en inglés`);
    for (const k of Object.keys(a)) if (!(k in b)) errors.push(`${path}.${k}: falta en inglés`);
    for (const k of Object.keys(b)) if (!(k in a)) errors.push(`${path}.${k}: sobra en inglés`);
    for (const k of Object.keys(a)) if (k in b) walk(a[k], b[k], `${path}.${k}`);
    return;
  }
  if (typeof a !== typeof b) return errors.push(`${path}: tipo distinto (${typeof a} / ${typeof b})`);
  const key = path.split(".").pop().replace(/\[\d+\]$/, "");
  const same = SAME.has(key) || /^site\.(email|phone|whatsapp|bookingUrl|api)$/.test(path) || (NUMERIC.has(key) && isFigure(a));
  if (same && a !== b) errors.push(`${path}: debe ser igual en los dos idiomas ("${a}" / "${b}")`);
}

const skip = new Set(["lang"]);
for (const k of Object.keys(es)) {
  if (skip.has(k)) continue;
  if (!(k in en)) errors.push(`${k}: falta la exportación en inglés`);
  else walk(es[k], en[k], k);
}
for (const k of Object.keys(en)) if (!(k in es)) errors.push(`${k}: sobra la exportación en inglés`);

// Servicios que llenan el formulario: deben existir como opción en cada idioma.
for (const [name, C] of [["español", es], ["inglés", en]]) {
  const F = C.contacto.form;
  const options = new Set(F.groups.flatMap((g) => g.options));
  const wanted = [
    ["form.incidentService", F.incidentService],
    ["email.ctaService", C.recursos.email.ctaService],
    ...C.recursos.quiz.questions.map((q, i) => [`quiz.questions[${i}].option`, q.option]),
    ...Object.entries(C.recursos.selector.picks).map(([k, p]) => [`selector.picks.${k}.option`, p.option]),
  ];
  for (const [where, v] of wanted) if (v && !options.has(v)) errors.push(`${name} · ${where}: "${v}" no es una opción del formulario`);
}

if (errors.length) {
  console.error(`i18n: ${errors.length} diferencia(s)\n- ` + errors.join("\n- "));
  process.exit(1);
}
console.log("i18n: español e inglés tienen la misma estructura.");
