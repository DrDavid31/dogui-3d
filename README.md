# DOGUI · experiencia 3D

Rediseño del sitio de DOGUI como una experiencia de scroll-storytelling 3D: una sola cámara
recorre un mundo continuo (Three.js) mientras el usuario hace scroll. Conserva todo el
contenido del sitio actual y todo el texto vive en el DOM (SEO, lectores de pantalla y
versión sin WebGL).

**Estado:** recorrido 3D completo: loader, Hero, 01 Detectar, 02 Responder,
03 Automatizar, transición del logo y 04 Contacto. En móvil el contenido va en flujo
vertical con "ventanas" 3D por capítulo; con `prefers-reduced-motion`, sin WebGL o sin
JS se muestra la versión estática completa, con una imagen fija de la escena 3D de cada
capítulo (`public/renders/`).

**Idiomas:** español de México en `/` e inglés de Estados Unidos en `/en/` (mismas
animaciones, mismo contenido traducido). El botón de idioma de la barra superior cambia de
página y conserva el punto del recorrido. Los servicios se ofrecen sin planes ni
suscripciones (siempre por cotización) y CIDSI tiene su módulo completo en el capítulo 03.

Lighthouse sobre el build para servidor (2026-11-17, local): accesibilidad, buenas
prácticas y SEO 100; CLS 0; rendimiento 91–99 en escritorio y 82–95 en móvil, medido con
la máquina ocupada por otros procesos (el 14-11, sin esa carga, fue 95 y 97–98).
Pruebas de punta a punta: `node scripts/qa.mjs <url> [scroll]` (Chrome instalado).

Modelos 3D (todos de ciberseguridad, en `src/scenes/shared/`): radar de detección,
globo de amenazas con arcos, escudo hexagonal, evidencias (correo, documento filtrado,
credencial, llave, base de datos, chip), personas (factor humano), pipeline de datos,
racks de servidores con LEDs, muro de monitores SOC, mapa de México en puntos,
roadmap 30·60·90, nodos SOAR (baliza → engrane → escudo), chip central, anillo PDCA,
letras y números cromados, y el logo extruido del SVG oficial sobre placa negra.

## Requisitos

- Node 20 o superior (probado con Node 24).
- Para `scripts/capture.mjs`: Google Chrome o Microsoft Edge instalados.

## Instalación y desarrollo

```bash
npm install
npm run dev
```

Abre <http://localhost:5178/doguiweb/>.

Parámetros útiles en desarrollo:

| Parámetro | Efecto |
| --- | --- |
| `?nointro` | Salta el loader del logo 3D. |
| `?static` | Fuerza la versión estática (flujo), como en móvil o sin WebGL. |
| `?freeze=1.4` | Congela el loader en ese segundo (solo en `dev`). |
| `#pyme`, `#exposicion`… | Entra directo a esa estación de la cámara. |
| `/en/` | Versión en inglés (`/doguiweb/en/?nointro` en `dev`). |

Capturas de estaciones (con `npm run dev` corriendo):
`node scripts/capture.mjs <carpeta> @c1-intro "@c2-soc|+20"` (`VIEWPORT=1536x864` opcional).

Imágenes fijas del modo estático: `node scripts/renders.mjs` las regenera en
`public/renders/` (WebP 1600 y 800 px) desde la escena 3D real; con
`node scripts/renders.mjs <carpeta> @c1-intro "@h1!"` solo prueba tomas (`!` deja las
tarjetas HTML visibles). Regenéralas si cambia el modelado o la iluminación.

En `dev`, `window.__dogui` expone el escenario, el director de cámara y el scroll
(p. ej. `__dogui.scroll.jumpToTime(585)`).

## Subir a un servidor propio

```bash
npm run build:server                                  # para https://dogui.mx/
SITE_URL=https://www.otro-dominio.mx/ npm run build:server
```

Genera el sitio para la raíz del dominio en `dist/` y un zip listo en
`entregable/dogui-web-<dominio>.zip`. Se sube **el contenido** del zip a la carpeta
pública del dominio (`public_html`, `www` o `htdocs`). Incluye:

- `.htaccess` para Apache (cPanel y casi todo el hosting compartido): compresión,
  cabeceras de seguridad, caché (páginas sin caché, archivos con huella un año, el resto
  una semana) y la página 404. Trae comentadas la redirección a HTTPS y HSTS: actívalas
  cuando el certificado SSL ya funcione.
- `404.html` propia, `robots.txt`, `sitemap.xml` y `.well-known/security.txt` con la URL
  del dominio, y sin mapas de código fuente (pesa menos).

Con **Nginx**, el equivalente del `.htaccess`:

```nginx
root /var/www/dogui;
index index.html;
error_page 404 /404.html;
gzip on;
gzip_types text/css text/javascript application/javascript application/json image/svg+xml application/manifest+json;
add_header X-Content-Type-Options nosniff always;
add_header Referrer-Policy strict-origin-when-cross-origin always;
add_header X-Frame-Options SAMEORIGIN always;
location ~* "-[A-Za-z0-9_-]{8}\.(js|css|woff2?)$" { add_header Cache-Control "public, max-age=31536000, immutable"; }
location ~* \.(svg|png|ico|webp|json|webmanifest)$ { add_header Cache-Control "public, max-age=604800"; }
location / { try_files $uri $uri/ =404; add_header Cache-Control "no-cache"; }
```

**Formulario de contacto.** Sin API, el botón *Enviar* abre el correo del visitante con
todos los datos listos para `site.email`. Para recibir las solicitudes directo, publica la
API del repositorio `doguiweb` (`api/leads.js`: Supabase + aviso por Resend) y pon su
dirección en `site.api` (`src/content/content.js`): `"/"` si vive en el mismo dominio, o
`"https://api.ejemplo.mx"` (agrega el dominio del sitio a `ALLOWED_ORIGINS` de esa API).
Esa API guarda nombre, empresa, correo, servicio y mensaje; el teléfono, el tamaño, la
urgencia y el permiso de comunicaciones viajan dentro del mensaje para no perderse. Sin
`site.api` el sitio no hace ninguna llamada a `/api/*`.

## Build y despliegue en GitHub Pages

```bash
npm run build      # genera dist/ con base /doguiweb/
npm run preview    # sirve dist/ localmente
```

La ruta base es `/doguiweb/`. Para otra ruta: `BASE=/otra/ npm run build`.

`.github/workflows/deploy.yml` publica `dist/` en GitHub Pages en cada push a `main`
(en el repositorio: *Settings → Pages → Source: GitHub Actions*). En Actions la ruta base
se toma del nombre del repositorio (`/<repo>/`).

La URL pública (canonical, Open Graph, JSON-LD, `robots.txt` y `sitemap.xml`, que se
generan en el build) sigue a la ruta base: `https://drdavid31.github.io/<base>/`. Hoy el
repositorio `dogui-3d` se publica como `https://drdavid31.github.io/dogui-3d/`; si esta
versión reemplaza al repositorio `doguiweb`, vuelve sola a la URL original. Para un
dominio propio: `SITE_URL=https://dominio/ npm run build`.

## Estructura

```text
index.html                 Plantilla: meta/OG/JSON-LD; el contenido se inserta en build.
vite.config.js             Base /doguiweb/ + plugin que genera el HTML desde src/content.
src/
  content/content.js       TODO el texto del sitio en español (editar aquí).
  content/content.en.js    El mismo contenido en inglés (EE. UU.), con la misma estructura.
  content/legal(.en).js    Aviso de privacidad y términos (español / inglés).
  content/i18n.js          Idiomas, contenido del idioma de la página (<html lang>) y fill().
  content/render.js        HTML semántico a partir del contenido (corre en Node), por idioma.
  main.js                  Decide modo: mundo 3D (escritorio + WebGL2) o flujo estático.
  world.js                 Arranque del mundo 3D, bucle, navegación, foco con teclado.
  core/
    renderer.js            Renderer, escena, cámara, entorno PMREM.
    camera.js              Ruta CatmullRom + parallax + colocación en encuadre.
    director.js            Estaciones de cámara (hold/travel) → tiempos y encuadres.
    scroll.js              Lenis + GSAP ScrollTrigger (scrub 0.45 s) + paradas de lectura.
    post.js                Bloom selectivo (solo capa naranja), FXAA, viñeta y grano.
    dom3d.js               Proyecta tarjetas HTML en el mundo (matemática CSS3D).
    hud.js                 Textos en pantalla con revelado por líneas (SplitText).
    env.js                 Fondo/niebla claro ↔ oscuro por tiempo y tono de la UI.
    loader.js              Logo 3D (extruido del SVG oficial) que se ensambla.
    assets.js              SVG → ExtrudeGeometry, fuente 3D, sombras de contacto.
    timeline.js            Rampas, ventanas, interpolación monótona y ritmo del scroll (Pace).
  mobile-windows.js        Móvil: reserva las ventanas 3D en el DOM (sin three.js).
  mobile.js                Móvil: llena las ventanas con los modelos (carga diferida).
  scenes/
    hero/                  Mesa + laptop + consola SOC + portal/túnel neón.
    detectar/              Capítulo 01 (index = guion y contenido, build = geometría).
    responder/             Capítulo 02: letras cromadas, racks, SOC, 24/7·360·90, vCISO, SPEI.
    automatizar/           Capítulo 03: hiperespacio, SOAR, catálogo, CIDSI (consola, 16 áreas,
                           diferenciadores), software, logo.
    contacto/              Capítulo 04: por dónde empezar, cierre con logo y formulario.
    shared/                Materiales, luces por capítulo y modelos (cyber.js, ops.js).
  ui/                      Menú, idioma (lang.js), formulario (API + mailto), ajuste del panel de
                           contacto (fit-contact.js), cursor, magnéticos, tarjetas que se acercan.
en/                        Plantillas de las páginas en inglés (inicio, privacidad, términos, checklist).
  styles/                  tokens, base, flow (estático), world (3D), ui.
public/
  assets/                  Logos oficiales, favicons, og-dogui.png, icons.svg.
  fonts/jakarta-800.typeface.json   Plus Jakarta Sans ExtraBold para TextGeometry.
  renders/                 Imágenes fijas por capítulo para el modo estático.
scripts/
  make-typeface.mjs        Regenera la fuente 3D (npm run fonts).
  capture.mjs              Captura cuadros de la experiencia (requiere npm run dev).
  renders.mjs              Genera public/renders/ desde la escena 3D (requiere npm run dev).
  i18n-check.mjs           Revisa que content.en.js tenga la misma estructura que content.js
                           (corre antes de cada build).
```

## Cómo funciona

- **Un solo tiempo maestro.** El scroll (Lenis) mueve un valor `time` con ScrollTrigger
  (`scrub: 0.45`). Cámara, fondo, niebla, tarjetas y textos se derivan de él.
- **Ritmo.** Para que el recorrido sea más rápido o más lento no se toca la coreografía:
  `Pace` (`core/timeline.js`) decide cuánto scroll cuesta cada unidad de tiempo. Por defecto,
  `hold = 0.6` vh donde se lee y `travel = 0.16` vh en los viajes de cámara (≈2 680 vh; con
  rueda continua, unos 74 s de principio a fin, medido a 1450 × 652). Ese ritmo solo funciona junto con las
  paradas: sin ellas, un gesto fuerte de touchpad se lleva dos o tres textos de corrido.
- **Paradas.** Un gesto de rueda o touchpad no puede saltarse un punto de lectura: se detiene
  ahí al menos `STOP_DWELL` (600 ms, `core/scroll.js`), de bajada y de subida, y la cola de
  inercia del mismo gesto (eventos seguidos, `INERTIA_GAP`) también se absorbe; si el movimiento
  termina en un viaje de cámara, sigue hasta la parada próxima. `readingPoints` (`world.js`)
  saca las paradas de las estaciones y de los textos que solo se ven durante un viaje.
- **Atajos.** `PageDown`, `PageUp` y `Espacio` van de parada en parada. El botón «Ver todo
  lo que ofrecemos» abre el mapa de servicios del menú, desde donde se salta a cualquiera.
- **Estaciones.** Cada escena declara estaciones de cámara (dónde se lee y cuánto dura el
  viaje). El director arma la `CatmullRomCurve3` y reparte los tiempos.
- **Tarjetas HTML en 3D.** Las tarjetas son el mismo HTML del sitio; `dom3d.js` las
  proyecta con la cámara de Three.js y siguen siendo seleccionables, indexables y navegables
  con teclado (al enfocar una, la cámara viaja a ella).
- **Texto nítido.** Con `perspective() matrix3d()` Chrome rasteriza el elemento a escala 1 y
  luego lo estira: el texto sale borroso (sobre todo en monitores 1080p al 100 %). Por eso
  `dom3d.js` usa una transformación 2D equivalente (`matrix()`) cuando el plano está de frente
  a la cámara, y perspectiva solo mientras gira (entradas, salidas, viajes). Reglas al agregar
  tarjetas: la `pose` de lectura no lleva `rx`/`ry`/`rz` (el giro va en `from`/`to`), y los
  efectos al pasar el mouse no inclinan la tarjeta (los paquetes se acercan, `data-lift`). El
  parallax del mouse les llega como desplazamiento, no como giro. Solo el chat del teléfono y
  la consola en la toma inicial de la laptop van en perspectiva al leerse: están pegados a un
  modelo 3D inclinado.
- **Tipografía de títulos.** En Plus Jakarta Sans ExtraBold el punto, la coma y los dos puntos
  traen aire a la izquierda («ataque .»): `typeset()` (`render.js`) los envuelve en `.pt` al
  generar el HTML y `base.css` los acerca; los títulos llevan además un poco de
  `word-spacing`.
- **Canvas en monitores 1080p.** Con GPU dedicada, el canvas se dibuja a 1.5× aunque la
  pantalla sea de densidad 1 (bordes 3D más limpios), con tope de 1080p × 1.5 en píxeles por
  cuadro; con gráficos integrados se queda en 1×.
- **Marca.** Naranja único `--dogui-orange: #FF6B00`, tomado del `fill` del SVG del logo.
  El logo 2D usa `logo-lockup-dark.svg` y `logo-mark-small-dark.svg` sin cambios; el logo
  3D se genera de ese mismo SVG (cada trazo con su color original, solo profundidad y
  bisel).
- **Modos.** Escritorio con WebGL2 → mundo 3D. Móvil (≤ 900 px o puntero táctil) →
  flujo con ventanas 3D. `prefers-reduced-motion`, sin WebGL o sin JS → versión
  estática completa con imágenes fijas.
- **Sin tirones de shaders.** Todos los capítulos comparten un solo juego de luces
  (`Stage.lights`; cada capítulo aporta un preset en `shared/lights.js` y se mezclan en
  el cambio): si cambiara el número de luces, three.js recompilaría todos los shaders
  visibles. Cada capítulo se construye oculto y se precompila con
  `KHR_parallel_shader_compile` (`Stage.precompile`) antes de mostrarse; el entorno PMREM
  y el posproceso también. Al agregar un objeto: no cambies `transparent`, `fog` ni los
  colores por instancia después de construirlo (es otra variante del shader).
- **Sin trabajo repetido por cuadro.** La pasada de bloom conserva las luces con intensidad
  0 en vez de quitarlas: si cambiara el estado de luces entre pasadas, three.js volvería a
  evaluar el programa de cada material iluminado en cada cuadro.
- **Sin pausas al avanzar.** Al terminar el logo inicial se precarga el capítulo siguiente,
  y el resto a la primera interacción (mouse, rueda, tecla o toque); antes del logo
  retrasarían el arranque. Se construyen por partes: en un `build.js` nuevo, pon
  `await yieldTask()` entre modelos pesados. El contexto WebGL de escritorio es uno solo,
  sin prueba previa: si `new Stage` falla, `startWorld` devuelve `false` y `main.js` usa el
  modo estático.
- **Panel de contacto en pantallas bajas.** En 3D, `ui/fit-contact.js` mide el panel y lo
  escala (mínimo 0.8) para que quepa entre la barra superior y la navegación de capítulos
  (laptops al 125 %, 1366 × 657…); `world.css` trae además una versión compacta para
  `max-height: 800px`. Si aun así no cabe, el formulario se desplaza por dentro.
- **Idiomas.** `vite.config.js` genera cada página en español y en inglés (`/en/…`, mismos
  nombres de carpeta) con `hreflang` y el sitemap con sus alternas. El bundle de JS es el
  mismo: toma el idioma de `<html lang>`. El botón de idioma son enlaces normales (funcionan
  sin JS); con JS, `ui/lang.js` guarda el punto del recorrido 30 s y la otra página regresa
  ahí. Las letras 3D se traducen (DETECT, RESPOND, AUTOMATE) y la cámara pasa por el hueco
  central de cada palabra.
- **El formulario no atrapa el scroll.** Con `data-inner-scroll` se desplaza por dentro y en
  su borde sigue la página con Lenis. No uses ahí `data-lenis-prevent`: el scroll nativo se
  pelea con Lenis y la página brinca. Tampoco `overscroll-behavior: contain`: la rueda se
  queda atorada con el cursor encima.
- **El foco solo mueve la cámara con Tab.** Un clic en un campo o volver a la pestaña también
  disparan `focusin` y no deben mover la página.

## Editar textos

Todo el copy está en `src/content/content.js` (español) y `src/content/content.en.js`
(inglés). Al cambiar un texto, cambia los dos: `npm run i18n:check` (también corre antes de
cada build) avisa si falta una clave o si un valor que debe ser igual (enlaces, ids, datos de
contacto) no coincide. En `dev`, guardar esos archivos reinicia el servidor y recarga el HTML.

Precios: ningún servicio lleva planes, paquetes ni suscripciones; todo es por cotización.

### Datos de contacto y legales (pendientes de llenar)

| Dato | Dónde | Qué aparece al llenarlo |
| --- | --- | --- |
| Teléfono | `site.phone` en `src/content/content.js` y `content.en.js` | Contacto, botón «Llamar ahora» del incidente, aviso de privacidad y JSON-LD |
| WhatsApp | `site.whatsapp` (solo dígitos, con lada: `52…`) | Botón flotante, contacto y botón de WhatsApp del incidente |
| Agenda en línea | `site.bookingUrl` | Botón «Agendar llamada de 30 min» en contacto |
| Razón social y domicilio | `legal.owner` y `legal.address` en `src/content/legal.js` (el inglés los reutiliza) | Responsable en el aviso de privacidad (art. 15, fr. I LFPDPPP), aviso corto del formulario, términos y pie |
| Correo de privacidad | `legal.privacyEmail` | Derechos ARCO, revocación y reporte de vulnerabilidades |
| API del formulario | `site.api` | El formulario envía directo a la API en vez de abrir el correo (ver *Subir a un servidor propio*) |
| Página del proyecto CIDSI | `sgsi.secondary.href` | Botón «Ver proyecto CIDSI» (se quitó porque `dogui.net` no existe en DNS) |

Mientras un dato esté vacío no se muestra (no hay números de ejemplo en el sitio).

## Páginas legales y herramientas

- `privacidad/`: aviso de privacidad integral conforme a la LFPDPPP vigente (DOF 20-03-2025,
  última reforma 14-11-2025; autoridad: Secretaría Anticorrupción y Buen Gobierno), con
  secciones para RGPD, CCPA/CPRA y leyes de Latinoamérica. El formulario muestra el aviso
  simplificado (art. 16) y pide consentimiento; las comunicaciones son opcionales.
- `terminos/`: términos de uso del sitio y de las herramientas gratuitas.
- `checklist/`: checklist imprimible para PyMEs.
- En la página principal, después del contacto: autodiagnóstico, selector «¿Por dónde
  empiezo?» y revisión de SPF/DMARC (DNS público de Cloudflare, con Google de respaldo),
  reporte de ejemplo, preguntas frecuentes y glosario. Se calculan en el navegador.
- Las cuatro páginas existen también en inglés: `en/`, `en/privacidad/`, `en/terminos/` y
  `en/checklist/`.
- El build genera `robots.txt`, `sitemap.xml` (las 8 páginas, con sus alternas de idioma) y
  `.well-known/security.txt`.
- La medición propia (`client-integrations.js`) se puede desactivar desde el aviso y respeta
  Global Privacy Control y Do Not Track.

Al actualizar el aviso, cambia `legal.updated` / `legal.updatedISO`.
