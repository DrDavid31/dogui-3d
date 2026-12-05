import { defineConfig } from "vite";
import { resolve, relative } from "node:path";
import { renderApp, renderChrome, renderLegal, renderChecklist, typeset } from "./src/content/render.js";
import { site } from "./src/content/content.js";
import { LANGS } from "./src/content/i18n.js";
import { notFoundPage, htaccess } from "./scripts/server-files.mjs";

// Páginas además del inicio (cada una con su index.html), en español (raíz) y en inglés (en/).
const PAGES = { privacidad: "privacy", terminos: "terms", checklist: "checklist" };
// Cada idioma vive en su carpeta (LANGS[lang].dir): "" español, "en/" inglés.
const LANG_KEYS = Object.keys(LANGS);
const htmlFiles = LANG_KEYS.flatMap((lang) => ["", ...Object.keys(PAGES).map((p) => `${p}/`)].map((page) => ({ lang, page, file: `${LANGS[lang].dir}${page}index.html` })));

// GitHub Pages sirve el sitio bajo /doguiweb/. Para otra ruta: BASE=/otra/ npm run build
const base = process.env.BASE || "/doguiweb/";
// URL pública (canonical, Open Graph, JSON-LD, sitemap): sigue a la ruta base, así cada
// despliegue se identifica con su propia dirección. Otra: SITE_URL=https://… npm run build
const siteUrl = process.env.SITE_URL || `https://drdavid31.github.io${base}`;

// Inserta el HTML generado desde src/content en index.html (dev y build):
// todo el texto llega en el HTML inicial, sin depender de JS.
function contentHtml() {
  return {
    name: "dogui-content-html",
    enforce: "pre",
    transformIndexHtml(html, ctx) {
      // Teléfono en los datos para buscadores solo cuando está configurado.
      html = html
        .replaceAll("__SITE_URL__", siteUrl)
        .replace("__API__", site.api || "")
        .replace("__TELEPHONE__", site.phone ? `"telephone": ${JSON.stringify(site.phone)},` : "");
      // Idioma y página según la ruta del archivo (en/privacidad/index.html → inglés, privacidad).
      const rel = relative(import.meta.dirname, ctx.filename).replace(/\\/g, "/");
      const lang = rel.startsWith("en/") ? "en" : "es";
      const inner = lang === "es" ? rel : rel.slice(LANGS[lang].dir.length);
      const page = Object.keys(PAGES).find((p) => inner === `${p}/index.html`);
      const pagePath = page ? `${page}/` : "";
      // Versiones en otros idiomas para buscadores (hreflang); x-default: español.
      const alternates = [
        ...LANG_KEYS.map((k) => `<link rel="alternate" hreflang="${LANGS[k].code}" href="${siteUrl}${LANGS[k].dir}${pagePath}" />`),
        `<link rel="alternate" hreflang="x-default" href="${siteUrl}${pagePath}" />`,
      ].join("\n    ");
      html = html.replace("</head>", `  ${alternates}\n  </head>`);
      if (page) {
        const kind = PAGES[page];
        const chrome = renderChrome({ base, home: base + LANGS[lang].dir, lang, page: pagePath });
        const main = kind === "checklist" ? renderChecklist({ base, lang }) : renderLegal({ base, kind, lang });
        return html.replace("<!--app-chrome-->", chrome.header).replace("<!--legal-main-->", typeset(main)).replace("<!--app-footer-->", chrome.footer);
      }
      const app = renderApp({ base, lang });
      const chrome = renderChrome({ base, lang });
      return html
        .replace("<!--app-chrome-->", chrome.header + chrome.chapters)
        .replace("<!--app-main-->", typeset(app.hero + app.detectar + app.responder + app.automatizar + app.contacto + app.recursos))
        .replace("<!--app-footer-->", chrome.footer);
    },
    // robots.txt, sitemap.xml y security.txt con la URL de este despliegue.
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const nextYear = new Date(Date.now() + 365 * 864e5).toISOString().replace(/\.\d+Z$/, ".000Z");
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *
Allow: /

Sitemap: ${siteUrl}sitemap.xml
`,
      });
      // Cada página en cada idioma, con sus versiones alternas (hreflang).
      const pages = ["", ...Object.keys(PAGES).map((p) => `${p}/`)];
      const alt = (p) => LANG_KEYS.map((k) => `    <xhtml:link rel="alternate" hreflang="${LANGS[k].code}" href="${siteUrl}${LANGS[k].dir}${p}" />`).join("\n");
      const urls = LANG_KEYS.flatMap((k) => pages.map((p) => ({ loc: `${siteUrl}${LANGS[k].dir}${p}`, p, main: !p })));
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n${alt(u.p)}\n    <lastmod>${today}</lastmod>\n    <priority>${u.main ? "1.0" : "0.5"}</priority>\n  </url>`).join("\n")}
</urlset>
`,
      });
      // Página 404 propia (GitHub Pages y Apache la usan solas).
      this.emitFile({ type: "asset", fileName: "404.html", source: notFoundPage({ base, siteUrl, email: site.email }) });
      // Servidor Apache (hosting compartido): caché, compresión y cabeceras de seguridad.
      if (process.env.SERVER === "1") this.emitFile({ type: "asset", fileName: ".htaccess", source: htaccess({ base }) });
      // Contacto para reportar vulnerabilidades (RFC 9116).
      this.emitFile({
        type: "asset",
        fileName: ".well-known/security.txt",
        source: `Contact: mailto:${site.email}
Expires: ${nextYear}
Preferred-Languages: es, en
Canonical: ${siteUrl}.well-known/security.txt
Policy: ${siteUrl}terminos/#uso
`,
      });
    },
    configureServer(server) {
      // Vite empaqueta la config (y el contenido que importa): reiniciar recarga los textos.
      server.watcher.on("change", (file) => {
        if (/[\\/]src[\\/]content[\\/]/.test(file)) server.restart();
      });
    },
  };
}

// Precarga las fuentes visibles en el primer cuadro (título, texto, etiquetas): sin
// esto, el cambio de fuente de respaldo a la real desplaza el hero en móvil (CLS).
const PRELOAD_FONTS = /(plus-jakarta-sans-latin-800|inter-latin-400|inter-latin-600|jetbrains-mono-latin-500)-normal-[\w-]+\.woff2$/;

function fontPreload() {
  return {
    name: "dogui-font-preload",
    transformIndexHtml: {
      order: "post",
      handler(html, { bundle }) {
        if (!bundle) return html;
        return Object.keys(bundle)
          .filter((f) => PRELOAD_FONTS.test(f))
          .map((f) => ({
            tag: "link",
            attrs: { rel: "preload", href: base + f, as: "font", type: "font/woff2", crossorigin: "" },
            injectTo: "head",
          }));
      },
    },
  };
}

export default defineConfig({
  base,
  plugins: [contentHtml(), fontPreload()],
  build: {
    target: "es2020",
    rollupOptions: {
      input: {
        ...Object.fromEntries(htmlFiles.map(({ lang, page, file }) => [`${lang}-${page.replace(/\/$/, "") || "main"}`, resolve(import.meta.dirname, file)])),
      },
    },
    // Mapas de fuente publicados (el repositorio es público): depuración en producción.
    // El paquete para servidor propio va sin ellos (SOURCEMAP=0): pesa menos.
    sourcemap: process.env.SOURCEMAP !== "0",
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 900,
  },
  server: { port: 5178, strictPort: true },
});
