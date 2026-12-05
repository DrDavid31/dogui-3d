// Selector de idioma (arriba a la derecha). Las opciones son enlaces normales a la misma
// página en el otro idioma; aquí solo se abre/cierra el menú y, al cambiar, se guarda el
// punto del recorrido para que la otra versión abra exactamente ahí (sin repetir la intro).
const KEY = "dogui_lang_pos";
const MAX_AGE = 30000;

// world.js registra cómo leer el tiempo del recorrido 3D (en modo flujo no hay).
let worldTime = null;
export function setWorldTime(fn) {
  worldTime = fn;
}

/** Sección (con id) que está arriba en pantalla y qué tanto de ella ya pasó (0–1). */
function anchorNow() {
  const line = 90; // bajo la barra superior
  let best = null;
  for (const el of document.querySelectorAll("main [id], footer")) {
    if (el.closest(".is-world-ch")) continue;
    const r = el.getBoundingClientRect();
    if (r.height < 40 || r.top > line) continue;
    if (r.bottom > line) best = { el, r };
  }
  if (!best) return null;
  const { el, r } = best;
  return { id: el.id || null, footer: el.tagName === "FOOTER", ratio: Math.min(1, Math.max(0, (line - r.top) / r.height)) };
}

function save() {
  const w = worldTime?.();
  const data = { at: Date.now(), t: w && !w.after ? w.t : null, anchor: anchorNow() };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* almacenamiento bloqueado: la otra versión abre desde el inicio */
  }
}

/** Punto guardado al cambiar de idioma (una sola vez y solo si es reciente). */
export function takeSavedPosition() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    const data = JSON.parse(raw);
    return Date.now() - data.at < MAX_AGE ? data : null;
  } catch {
    return null;
  }
}

/** Lleva el scroll de la página (modo flujo) a la sección guardada. */
export function restoreFlow(saved, scrollTo = (y) => window.scrollTo(0, y)) {
  const a = saved?.anchor;
  if (!a) return false;
  const el = a.footer ? document.querySelector("footer") : a.id && document.getElementById(a.id);
  if (!el) return false;
  const r = el.getBoundingClientRect();
  scrollTo(window.scrollY + r.top + r.height * a.ratio - 90);
  return true;
}

export function initLang() {
  const root = document.querySelector("[data-lang]");
  if (!root) return;
  const btn = root.querySelector("[data-lang-toggle]");
  const menu = root.querySelector("[data-lang-menu]");
  const links = [...menu.querySelectorAll("a")];
  const open = (state, focus = false) => {
    btn.setAttribute("aria-expanded", String(state));
    menu.hidden = !state;
    root.classList.toggle("is-open", state);
    if (state && focus) (links.find((l) => l.getAttribute("aria-current") !== "true") || links[0])?.focus({ preventScroll: true });
  };
  btn.addEventListener("click", () => open(menu.hidden, true));
  btn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      open(true, true);
    }
  });
  menu.addEventListener("keydown", (e) => {
    const i = links.indexOf(document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      links[(i + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length].focus();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      open(false);
      btn.focus({ preventScroll: true });
    }
  });
  document.addEventListener("click", (e) => {
    if (!menu.hidden && !root.contains(e.target)) open(false);
  });
  for (const a of links) {
    a.addEventListener("click", (e) => {
      if (a.getAttribute("aria-current") === "true") {
        e.preventDefault();
        open(false);
        return;
      }
      // Clic con modificadores: el navegador abre otra pestaña, nada que guardar.
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      save();
    });
  }
}
