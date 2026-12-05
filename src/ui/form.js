import { C } from "../content/i18n.js";

const { contacto, site } = C;

// POST <site.api>/api/leads (la API del repositorio doguiweb) y, si no hay API
// configurada o no responde, abre el correo con los datos como respaldo.
export function initLeadForm() {
  const form = document.querySelector("[data-lead-form]");
  const note = document.querySelector("[data-form-note]");
  if (!form) return;
  const T = contacto.form;
  const field = (name) => form.elements.namedItem(name);

  const payload = (fd) => ({
    name: String(fd.get("name") || "").trim(),
    company: String(fd.get("company") || "").trim(),
    email: String(fd.get("email") || "").trim(),
    phone: String(fd.get("phone") || "").trim(),
    size: String(fd.get("size") || "").trim(),
    urgency: String(fd.get("urgency") || "").trim(),
    service: String(fd.get("service") || "").trim(),
    message: String(fd.get("message") || "").trim(),
    // Consentimiento (aviso de privacidad) y permiso opcional para comunicaciones.
    consent: fd.get("consent") === "on",
    marketing: fd.get("marketing") === "on",
    website: String(fd.get("website") || "").trim(),
    source: "doguiweb",
  });

  const L = T.mail;
  const mailFallback = (lead) => {
    const subject = `${lead.urgency === T.urgencies.at(-1) ? L.incident : ""}${L.subject}${lead.service || L.defaultService}`;
    const lines = [`${L.name}: ${lead.name}`, `${L.company}: ${lead.company}`, `${L.email}: ${lead.email}`];
    if (lead.phone) lines.push(`${L.phone}: ${lead.phone}`);
    if (lead.size) lines.push(`${L.size}: ${lead.size}`);
    lines.push(
      `${L.urgency}: ${lead.urgency}`,
      `${L.service}: ${lead.service}`,
      `${L.marketing}: ${lead.marketing ? L.yes : L.no}`,
      "",
      `${L.message}:`,
      lead.message || L.defaultMessage,
    );
    const body = lines.join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  // Botones de otras secciones (incidente, herramientas) que llenan el formulario.
  const prefill = ({ service, message, urgency }) => {
    if (service) {
      const opt = [...field("service").options].find((o) => o.value === service || o.text === service);
      if (opt) field("service").value = opt.value;
    }
    if (urgency) field("urgency").value = urgency;
    if (message) field("message").value = message;
    // Tras el desplazamiento hasta el formulario, el foco va al primer campo vacío.
    setTimeout(() => {
      const first = ["name", "company", "email"].map(field).find((el) => !el.value) || field("message");
      first?.focus({ preventScroll: true });
    }, 900);
  };
  document.addEventListener("click", (e) => {
    const el = e.target instanceof Element ? e.target.closest("[data-incident], [data-prefill]") : null;
    if (!el) return;
    if (el.hasAttribute("data-incident")) {
      prefill({ urgency: T.urgencies.at(-1), service: T.incidentService });
    } else {
      prefill({ service: el.dataset.service, message: el.dataset.message });
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    const lead = payload(new FormData(form));
    if (note) note.textContent = T.sending;
    button?.setAttribute("disabled", "true");
    try {
      if (window.DOGUIApiAvailable !== true) throw new Error("lead_api_unavailable");
      // La API guarda nombre, empresa, correo, servicio y mensaje: el resto de los datos
      // (teléfono, tamaño, urgencia, permiso de comunicaciones) viaja también en el mensaje
      // para que no se pierda.
      const extra = [
        lead.phone && `${L.phone}: ${lead.phone}`,
        lead.size && `${L.size}: ${lead.size}`,
        lead.urgency && `${L.urgency}: ${lead.urgency}`,
        `${L.marketing}: ${lead.marketing ? L.yes : L.no}`,
      ].filter(Boolean);
      const body = { ...lead, message: [lead.message, "", ...extra].join("\n").trim() };
      const res = await fetch(`${window.DOGUIApiBase || ""}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("lead_api_unavailable");
      if (note) note.textContent = T.success;
      form.reset();
    } catch {
      if (note) note.textContent = T.fallback;
      mailFallback(lead);
    } finally {
      button?.removeAttribute("disabled");
    }
  });
}
