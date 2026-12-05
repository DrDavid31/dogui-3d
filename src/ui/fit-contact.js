// Panel de contacto en modo 3D: se ajusta al espacio libre entre la barra superior y la
// navegación de capítulos. Mide su alto natural (el formulario completo, sin su scroll
// interno) y lo escala lo necesario. Si ni con la escala mínima cabe, el formulario se
// desplaza por dentro como antes (--form-max).
const MIN_FIT = 0.8;
const GAP = 12;

export function initContactFit() {
  const panel = document.querySelector('[data-hud="contact"]');
  if (!panel) return;
  const form = panel.querySelector(".lead-form");
  const copy = panel.querySelector(".contact__copy");
  const bar = document.querySelector("[data-topbar]");
  const nav = document.querySelector("[data-chapters]");
  let raf = 0;

  const fit = () => {
    raf = 0;
    const h = window.innerHeight;
    const top = (bar?.getBoundingClientRect().bottom || 56) + GAP;
    const nr = nav?.getBoundingClientRect();
    const bottom = (nr && nr.height ? nr.top : h - 64) - GAP;
    const avail = Math.max(240, bottom - top);
    // scrollHeight no depende del max-height: es el alto del formulario completo.
    const natural = Math.max(form ? form.scrollHeight : 0, copy ? copy.offsetHeight : 0);
    const s = natural ? Math.min(1, Math.max(MIN_FIT, avail / natural)) : 1;
    panel.style.setProperty("--fit", s.toFixed(3));
    panel.style.setProperty("--cy", `${Math.round((top + bottom) / 2)}px`);
    panel.style.setProperty("--form-max", `${Math.floor(avail / s)}px`);
    panel.dataset.fit = "";
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(fit);
  };

  schedule();
  window.addEventListener("resize", schedule);
  document.fonts?.ready.then(schedule);
}
