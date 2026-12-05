// Todo el texto del sitio vive aquí. Edita este archivo para cambiar copy;
// el HTML se genera en build (SEO / sin JS) y la experiencia 3D lo reutiliza.

export const site = {
  lang: "es-MX",
  title: "DOGUI | Ciberseguridad, automatización y consultoría SPEI/SPID",
  description:
    "DOGUI protege empresas con SOC/MDR, monitoreo de exposición digital, vCISO, forense digital, SGSI con software propio CIDSI, awareness, automatización y consultoría SPEI/SPID.",
  ogTitle: "DOGUI | Ciberseguridad y consultoría SPEI/SPID",
  ogDescription:
    "Servicios gestionados, monitoreo de exposición digital, SGSI con software propio CIDSI, automatización y consultoría especializada para operaciones críticas.",
  ogImageAlt: "DOGUI · Ciberseguridad ofensiva, defensiva y financiera",
  twitterDescription:
    "SOC/MDR, monitoreo de exposición digital, vCISO, forense digital, awareness, SGSI CIDSI y consultoría SPEI/SPID para empresas.",
  email: "ventas@dogui.mx",
  // Teléfono, WhatsApp y agenda: al llenarlos aparecen solos en contacto, el botón flotante
  // de WhatsApp, la línea de incidentes y los datos para buscadores. Vacíos no se muestran.
  phone: "", // Como se muestra, p. ej. "+52 55 1234 5678"
  whatsapp: "", // Solo dígitos con lada internacional, p. ej. "525512345678"
  bookingUrl: "", // Agenda en línea para la llamada de 30 min (Calendly, Cal.com…)
  // API que recibe el formulario (POST /api/leads, la del repositorio doguiweb).
  // "/" = el mismo servidor del sitio; "https://api.ejemplo.mx" = otro servidor (debe
  // permitir este origen en ALLOWED_ORIGINS). Vacío = el formulario abre el correo del
  // visitante con los datos listos, sin llamar a ninguna API.
  api: "",
};

// Menú: mapa de todo lo que ofrece DOGUI, para verlo de un vistazo e ir directo.
export const nav = {
  title: "Todo lo que ofrece DOGUI",
  groups: [
    {
      label: "Detectar",
      items: [
        { href: "#exposicion", label: "Exposición digital", text: "Filtraciones, correos y marca en dark web y Telegram." },
        { href: "#pyme", label: "Servicios PyME", text: "Protección lista para operar, con canal de WhatsApp." },
        { href: "#awareness", label: "Awareness", text: "Cursos y simulaciones de phishing para tu equipo." },
      ],
    },
    {
      label: "Responder",
      items: [
        { href: "#servicios", label: "Servicios", text: "SOC/MDR, pentesting, respuesta a incidentes y cumplimiento." },
        { href: "#metodo", label: "Método", text: "De diagnóstico a operación continua, en 4 pasos." },
        { href: "#vciso", label: "vCISO", text: "Dirección de seguridad sin contratar un CISO." },
        { href: "#spei-spid", label: "SPEI/SPID", text: "Consultoría para flujos de pagos y operación financiera." },
        { href: "#forense", label: "Forense y fraude", text: "Evidencia e investigación cuando algo ya pasó." },
      ],
    },
    {
      label: "Automatizar",
      items: [
        { href: "#automatizacion", label: "Automatizaciones", text: "Alertas, bloqueos y tickets sin trabajo repetitivo." },
        { href: "#productos", label: "Productos", text: "Inteligencia, endpoints, correlación y riesgos." },
        { href: "#sgsi", label: "CIDSI", text: "Plataforma propia de seguridad, riesgo y cumplimiento." },
        { href: "#saas", label: "Software DOGUI", text: "14 productos propios en tu infraestructura." },
      ],
    },
    {
      label: "Empezar",
      items: [
        { href: "#como-empezar", label: "Por dónde empezar", text: "Elige el servicio y lo adaptamos a tu empresa." },
        { href: "#herramientas", label: "Diagnóstico gratis", text: "Autodiagnóstico, selector y revisión de correo." },
        { href: "#preguntas", label: "Preguntas", text: "Costos, antivirus, WhatsApp y más." },
        { href: "#contacto", label: "Contacto", text: "Cuéntanos qué quieres proteger." },
      ],
    },
  ],
};

export const cta = { label: "Agendar diagnóstico", href: "#contacto" };

// Capítulos de la narrativa (indicador inferior).
export const chapters = [
  { id: "detectar", n: "01", label: "Detectar", title: "Detectar", subtitle: "Todo incidente empieza con una señal." },
  { id: "responder", n: "02", label: "Responder", title: "Responder", subtitle: "Bienvenido al centro de operaciones." },
  { id: "automatizar", n: "03", label: "Automatizar", title: "Automatizar", subtitle: "Ahora responde solo." },
  { id: "contacto", n: "04", label: "Contacto", title: "Contacto", subtitle: "Elige el punto de entrada y crecemos desde ahí." },
];

// Frases de transición de la narrativa.
export const story = {
  perimeter: "Entra al perímetro.",
  riskA: "El mayor riesgo no es el ataque.",
  riskB: "Es no enterarte a tiempo.",
  closeA: "Detecta antes.",
  closeB: "Responde más rápido.",
  finalA: "Deja de perseguir alertas.",
  finalB: "Empieza a defender.",
};

export const hero = {
  kicker: "Ciberseguridad ofensiva, defensiva y financiera",
  title: "DOGUI protege tu operación antes, durante y después de un ataque.",
  copy:
    "Servicios gestionados, consultoría especializada y automatizaciones para detectar amenazas, responder a incidentes y fortalecer entornos críticos, incluidos los flujos SPEI y SPID.",
  primary: { label: "Agendar diagnóstico", href: "#contacto", icon: "calendar-check" },
  secondary: { label: "Ver todo lo que ofrecemos", href: "#como-empezar", icon: "packages" },
  panel: {
    label: "Vista ejecutiva de DOGUI",
    status: "Defensa coordinada",
    pill: "MX",
    title: "Defensa integral para entornos críticos",
    metrics: [
      { icon: "radar", n: "01", label: "Detectar" },
      { icon: "siren", n: "02", label: "Responder" },
      { icon: "workflow", n: "03", label: "Automatizar" },
    ],
    stack: [
      { icon: "eye", label: "Exposición digital", value: "Dark web, Telegram y filtraciones" },
      { icon: "shield-check", label: "Operación", value: "SOC/MDR, respuesta y automatización" },
      { icon: "building", label: "Dirección", value: "vCISO, SGSI y cumplimiento" },
    ],
    note: "SOC, inteligencia, pruebas ofensivas y consultoría financiera coordinadas en un mismo plan.",
  },
};

export const socConsole = {
  title: "Consola SOC",
  live: "En vivo",
  alerts: [
    { sev: "Alta", level: "high", event: "Inicio de sesión anómalo en VPN", state: "Contenido" },
    { sev: "Media", level: "mid", event: "Phishing reportado por un empleado", state: "Analizando" },
    { sev: "Baja", level: "low", event: "Escaneo de puertos desde IP externa", state: "Bloqueado" },
  ],
  satellites: ["Contención", "Evidencia", "Reporte"],
};

export const capabilities = {
  label: "Capacidades principales DOGUI",
  lede: "Detectamos exposición de credenciales, menciones de marca y señales de fraude en fuentes abiertas, Telegram, deep web y dark web.",
  items: [
    { icon: "radar", label: "CTI" },
    { icon: "eye", label: "Dark Web" },
    { icon: "database-zap", label: "Filtraciones" },
    { icon: "message-warning", label: "WhatsApp Security" },
    { icon: "shield-check", label: "SOC/MDR" },
    { icon: "bug", label: "Pentest" },
    { icon: "workflow", label: "SOAR" },
    { icon: "user-check", label: "vCISO" },
  ],
};

export const trust = [
  { icon: "shield-check", value: "24/7", label: "Monitoreo y respuesta" },
  { icon: "radar", value: "360", label: "Visión de riesgo técnico y operativo" },
  { icon: "building", value: "MX", label: "Enfoque para operación financiera mexicana" },
  { icon: "chart", value: "90", label: "Roadmap priorizado en días" },
];

export const intro = {
  title: "Deja de perseguir alertas sueltas. Construye una defensa que genere confianza.",
  text: "DOGUI combina especialistas, tecnología y automatización para que tu empresa gane visibilidad, responda más rápido y pueda demostrar sus controles ante clientes, auditores y socios de negocio.",
};

// ─── Capítulo 01 · Detectar ────────────────────────────────────────────────

export const detectGraph = {
  nodes: ["Dominio", "Correos", "Telegram", "Dark web", "Repositorios", "Sitios de ransomware"],
  findings: ["Credencial filtrada", "Dominio parecido detectado", "Documento expuesto"],
  findingLabel: "Hallazgo",
};

export const exposicion = {
  id: "exposicion",
  kicker: "Monitoreo de exposición digital",
  title: "Detecta filtraciones, menciones y señales de riesgo antes de que afecten a tu empresa.",
  text: [
    "DOGUI Threat Exposure Monitoring identifica si la información de tu empresa, tus empleados, dominios, sistemas o marca aparece expuesta en fuentes abiertas, repositorios públicos, canales de Telegram, deep web, dark web y sitios de filtraciones.",
    "Está pensado para empresas que necesitan saber qué se ve de ellas desde fuera, sin operar un equipo interno de inteligencia de amenazas.",
  ],
  aside: {
    label: "Lo que recibes",
    title: "Monitoreo, evidencia y acciones concretas.",
    text: "Convertimos cada hallazgo en una alerta clara, con su nivel de riesgo, recomendaciones de mitigación y seguimiento hasta el cierre.",
  },
  // Texto del producto TEM (catálogo de productos del sitio actual).
  product: {
    tag: "TEM",
    title: "DOGUI Threat Exposure Monitoring",
    text: [
      "Monitoreo de filtraciones, dark web, deep web, Telegram y exposición digital.",
      "Identificamos menciones, credenciales expuestas, documentos filtrados, dominios sospechosos y señales de riesgo relacionadas con tu empresa.",
    ],
    items: [
      "Correos corporativos filtrados",
      "Menciones de marca y documentos expuestos",
      "Dominios similares, Telegram público y fuentes de filtraciones",
      "Alertas relevantes y reporte ejecutivo mensual",
    ],
    strong: "Detectamos exposición digital antes de que se convierta en fraude, phishing o incidente.",
  },
  monitor: {
    title: "Qué monitoreamos",
    items: [
      "Dominios corporativos",
      "Correos de empleados",
      "Nombres de marca",
      "Ejecutivos clave",
      "Sistemas internos",
      "Documentos expuestos",
      "Credenciales filtradas",
      "Canales públicos de Telegram",
      "Repositorios públicos",
      "Sitios de filtración de ransomware",
      "Foros y fuentes de filtraciones",
    ],
  },
  deliver: {
    title: "Qué entregamos",
    items: [
      "Alertas de hallazgos críticos",
      "Evidencia controlada",
      "Nivel de riesgo por hallazgo",
      "Recomendaciones de mitigación",
      "Reporte mensual ejecutivo",
      "Seguimiento de hallazgos hasta el cierre",
    ],
  },
  flowLabel: "Cómo funciona DOGUI Threat Exposure Monitoring",
  flow: [
    { n: "01", title: "Definimos qué vigilar", text: "Dominio, marca, correos, ejecutivos, sistemas y términos sensibles." },
    { n: "02", title: "Monitoreamos fuentes de riesgo", text: "Automatizaciones propias buscan señales relevantes de forma continua." },
    { n: "03", title: "Validamos hallazgos", text: "Descartamos falsos positivos y priorizamos por impacto en tu operación." },
    { n: "04", title: "Alertamos y recomendamos", text: "Recibes evidencia clara, nivel de riesgo y acciones sugeridas." },
    { n: "05", title: "Reportamos cada mes", text: "Resumen ejecutivo con tendencias, hallazgos y pendientes." },
  ],
};

export const pyme = {
  id: "pyme",
  kicker: "PyME | Servicios de seguridad accionables",
  title: "Ciberseguridad entendible, medible y lista para operar sin un SOC interno.",
  text: "DOGUI ofrece servicios ligeros para pequeñas y medianas empresas: reportes por WhatsApp, análisis de links y archivos, simulaciones de phishing, monitoreo de credenciales, exposición externa, protección de marca, correo seguro, preparación ante ransomware, cumplimiento y defensa contra fraudes hechos con IA.",
  heroCard: {
    label: "Producto estrella",
    title: "DOGUI WhatsApp Security Assistant",
    text: "Tus empleados ya usan WhatsApp. DOGUI lo convierte en tu primera línea de defensa: ahí reportan links, correos falsos, archivos raros e intentos de fraude, y reciben alertas internas.",
    items: [
      "Creación automática de tickets",
      "Respuestas automáticas de contención",
      "Canal oficial para empleados",
      "Ideal para PyMEs sin SOC ni mesa de ayuda de seguridad",
    ],
  },
  clusters: [
    {
      title: "Detección y respuesta",
      count: "4 productos",
      label: "Productos DOGUI de detección y respuesta",
      items: [
        { icon: "message-warning", title: "WhatsApp Security Assistant", text: "Canal oficial para reportar links, correos, archivos, fraude, alertas internas y tickets.", strong: "Tus empleados ya usan WhatsApp. DOGUI lo convierte en tu primera línea de defensa." },
        { icon: "link", title: "Link & File Checker", text: "Analiza links, PDFs, Excel, Word, ZIPs o imágenes antes de abrirlos, por WhatsApp o panel web.", strong: "Antes de abrir un archivo raro, mándalo a DOGUI." },
        { icon: "bug", title: "Phishing Simulator", text: "Campañas por correo, WhatsApp o SMS con métricas de clics, reportes, puntaje y capacitación.", strong: "Medimos y reducimos el riesgo humano antes de que un fraude real ocurra." },
        { icon: "fingerprint", title: "Credential Exposure Monitor", text: "Detecta cuentas corporativas filtradas y prioriza usuarios críticos de dirección, finanzas, RH y TI.", strong: "Te avisamos cuando las cuentas de tu empresa aparecen expuestas." },
      ],
    },
    {
      title: "Protección de marca y superficie",
      count: "4 productos",
      label: "Productos DOGUI de protección de marca y superficie",
      items: [
        { icon: "shield-check", title: "Brand Protection", text: "Monitorea dominios parecidos, perfiles falsos, páginas clonadas, ofertas falsas y menciones sospechosas.", strong: "Detectamos cuando alguien intenta usar tu nombre para engañar a tus clientes." },
        { icon: "scan", title: "Exposure Scan", text: "Revisa subdominios, puertos, logins expuestos, certificados, headers y servicios vulnerables.", strong: "Te mostramos qué ve un atacante cuando busca tu empresa en internet." },
        { icon: "chart", title: "Executive Cyber Report", text: "Reporte mensual con riesgo general, hallazgos, empleados de mayor riesgo, incidentes y recomendaciones.", strong: "Ciberseguridad traducida a reportes claros para dirección." },
        { icon: "building", title: "Vendor Risk Lite", text: "Evalúa proveedores con checklist, dominio, correos filtrados, exposición, HTTPS, DNS, SPF, DKIM y DMARC.", strong: "Antes de confiar datos o accesos, DOGUI revisa su riesgo básico." },
      ],
    },
    {
      title: "Cumplimiento y continuidad",
      count: "4 productos",
      label: "Productos DOGUI de cumplimiento y continuidad",
      items: [
        { icon: "mail-warning", title: "Email Security Check", text: "Revisa SPF, DKIM, DMARC, MX, spoofing posible, seguridad del dominio y verificación mensual.", strong: "Evita que manden correos falsos usando el nombre de tu empresa." },
        { icon: "siren", title: "Ransomware Readiness", text: "Evalúa backups, MFA, usuarios administradores, servicios expuestos, parches, segmentación y respuesta.", strong: "Revisamos si puedes recuperarte sin detener la operación." },
        { icon: "file-lock", title: "Compliance Lite", text: "Ordena ISO 27001 básico, matriz de riesgos, políticas, activos, responsables, evidencias y avance.", strong: "Prepara tu empresa para auditorías, clientes corporativos y mejores prácticas." },
        { icon: "bot", title: "AI Fraud Defense", text: "Detecta mensajes sospechosos, solicitudes urgentes de pago, estafas con deepfakes y fraude multicanal.", strong: "Protege a finanzas y dirección contra fraudes generados con IA." },
      ],
    },
  ],
};

export const whatsappChat = {
  name: "DOGUI Awareness",
  account: "Cuenta de empresa",
  label: "Ejemplos de mensajes DOGUI Awareness",
  bubbles: [
    "Curso nuevo disponible: cómo detectar phishing.",
    "Responde esta pregunta de seguridad.",
    "¿Este link parece seguro o sospechoso?",
    "Reporta aquí cualquier mensaje extraño.",
    "Tu simulación de phishing fue completada.",
  ],
};

export const awareness = {
  id: "awareness",
  kicker: "DOGUI Awareness",
  title: "Programa de concientización en ciberseguridad para empresas.",
  text: [
    "El factor humano sigue siendo una de las principales puertas de entrada de los incidentes de seguridad. DOGUI Awareness capacita a tus colaboradores con cursos prácticos, microcapacitaciones, simulaciones de phishing, evaluaciones, constancias y reportes ejecutivos.",
    "Capacita a tu equipo para detectar amenazas antes de que se conviertan en incidentes.",
  ],
  summary: [
    {
      title: "Qué incluye",
      items: [
        "Cursos de ciberseguridad para empleados",
        "Microcapacitaciones mensuales",
        "Evaluaciones por usuario",
        "Constancias de participación",
        "Simulaciones de phishing",
        "Campañas por correo y WhatsApp",
        "Reportes ejecutivos",
        "Recomendaciones por área",
        "Seguimiento de avance y nivel de riesgo",
      ],
    },
    {
      title: "Modalidades",
      items: [
        "Curso inicial para todo el personal",
        "Programa mensual con microcursos y reportes recurrentes",
        "Capacitación por área para Finanzas, RH, Dirección, TI y Operaciones",
      ],
    },
    {
      title: "Beneficios",
      items: [
        "Reduce el riesgo de phishing y fraudes digitales",
        "Mejora la capacidad de respuesta de los empleados",
        "Fortalece la cultura de seguridad",
        "Genera evidencia de capacitación",
        "Entrega métricas claras para dirección",
        "Facilita buenas prácticas y auditorías",
      ],
    },
  ],
  whatsapp: {
    title: "Awareness conectado al canal que tus empleados ya usan.",
    text: "DOGUI Awareness se integra con WhatsApp para reforzar la capacitación, enviar recordatorios, aplicar minievaluaciones y permitir que los empleados reporten amenazas desde el mismo canal. Eso lo distingue de un curso común.",
  },
  coursesLabel: "Catálogo de cursos DOGUI Awareness",
  coursesTitle: "Cursos prácticos para reducir riesgo humano por rol y por amenaza.",
  courses: [
    { n: "Curso 1", title: "Ciberseguridad básica para empleados", text: "Para todo el personal." },
    { n: "Curso 2", title: "Phishing e ingeniería social", text: "Correos falsos, WhatsApp, llamadas y SMS." },
    { n: "Curso 3", title: "Seguridad en contraseñas y MFA", text: "Buenas prácticas de acceso." },
    { n: "Curso 4", title: "Protección de información confidencial", text: "Datos personales, documentos internos y clientes." },
    { n: "Curso 5", title: "Fraudes digitales para Finanzas y Administración", text: "Transferencias, proveedores y facturas falsas." },
    { n: "Curso 6", title: "Seguridad para Recursos Humanos", text: "CVs maliciosos, datos personales y ofertas falsas." },
    { n: "Curso 7", title: "Ransomware para usuarios no técnicos", text: "Cómo prevenir y qué hacer." },
    { n: "Curso 8", title: "Uso seguro de herramientas de IA", text: "ChatGPT, datos sensibles, prompts y documentos internos." },
    { n: "Curso 9", title: "Seguridad en home office", text: "Wi-Fi, dispositivos personales y acceso remoto." },
    { n: "Curso 10", title: "Respuesta inicial ante incidentes", text: "Qué reportar, a quién avisar y qué no hacer." },
  ],
  mapLabel: "Relación de productos DOGUI",
  map: [
    { title: "DOGUI WhatsApp Security Assistant", text: "Reporte de incidentes por WhatsApp" },
    { title: "DOGUI Link & File Checker", text: "Análisis de links y archivos" },
    { title: "DOGUI Phishing Simulator", text: "Simulaciones de phishing" },
    { title: "DOGUI Awareness", text: "Cursos y concientización" },
    { title: "DOGUI Exposure Scan", text: "Exposición externa" },
    { title: "DOGUI Compliance Lite", text: "Evidencia y controles" },
  ],
};

// ─── Capítulo 02 · Responder ───────────────────────────────────────────────

export const servicios = {
  id: "servicios",
  kicker: "Servicios",
  title: "Ciberseguridad lista para operar, no solo para presentarse.",
  items: [
    {
      icon: "shield-check",
      kicker: "Defensa gestionada",
      title: "SOC / MDR administrado",
      text: "Monitoreo, clasificación, investigación y respuesta coordinada para equipos, nube, correo, identidad y red.",
      items: ["Detección y contención de amenazas", "Playbooks de respuesta a incidentes", "Reportes ejecutivos y técnicos"],
    },
    {
      icon: "bug",
      kicker: "Ofensiva",
      title: "Pentesting y Red Team",
      text: "Pruebas controladas para encontrar rutas reales de ataque antes de que alguien más las use.",
      items: ["Web, API, apps móviles, nube y red interna", "Ingeniería social y phishing controlado", "Explotación, evidencia y remediación"],
    },
    {
      icon: "hard-drive",
      kicker: "Defensiva",
      title: "Blue Team y hardening",
      text: "Mejora de configuraciones, telemetría, líneas base y reglas de detección para ambientes críticos.",
      items: ["Windows, Linux, Active Directory y nube", "Fortalecimiento de identidad y correo", "Validación con ejercicios Purple Team"],
    },
    {
      icon: "siren",
      kicker: "Crisis",
      title: "Respuesta a incidentes y forense",
      text: "Atención estructurada para ransomware, robo de credenciales, fugas de información y compromiso de cuentas.",
      items: ["Contención y erradicación", "Análisis de causa raíz", "Lecciones aprendidas y plan de mejora"],
    },
    {
      icon: "file-lock",
      kicker: "Cumplimiento",
      title: "GRC, PCI DSS e ISO 27001",
      text: "Mapeo de controles, evidencias y planes de acción para mejorar tu postura de seguridad sin frenar la operación.",
      items: ["Diagnóstico de madurez", "Políticas y procedimientos", "Acompañamiento a auditorías"],
    },
    {
      icon: "graduation-cap",
      kicker: "Capacitación",
      title: "Awareness y simulaciones",
      text: "Programas para convertir usuarios, soporte y equipos técnicos en una capa real de defensa.",
      items: ["Campañas de phishing", "Entrenamiento por rol", "Métricas de mejora continua"],
    },
    {
      icon: "database-zap",
      kicker: "Software propio",
      title: "SGSI con plataforma CIDSI",
      text: "Implementación de un sistema de gestión de seguridad de la información con software desarrollado por DOGUI.",
      items: ["Marco normativo, evidencias y hallazgos", "Indicadores KPI, KRI y KCI", "Gestión de incidentes, accesos y vulnerabilidades"],
    },
    {
      icon: "building",
      kicker: "Dirección externa",
      title: "DOGUI vCISO",
      text: "Liderazgo estratégico de ciberseguridad para empresas que necesitan dirección, control y cumplimiento sin contratar un CISO interno.",
      items: ["Diagnóstico, roadmap y matriz de riesgos", "Políticas, comité y reportes ejecutivos", "Supervisión de proveedores e incidentes"],
    },
  ],
};

export const metodo = {
  id: "metodo",
  kicker: "Método",
  title: "Un camino claro, del diagnóstico a la operación continua.",
  steps: [
    { n: "01", title: "Evaluamos", text: "Revisamos superficie de ataque, controles, procesos, herramientas y riesgos prioritarios." },
    { n: "02", title: "Priorizamos", text: "Separamos lo urgente de lo importante con un plan por impacto, costo y esfuerzo." },
    { n: "03", title: "Implementamos", text: "Configuramos controles, automatizaciones, monitoreo y documentación operativa." },
    { n: "04", title: "Operamos", text: "Mantenemos visibilidad, respuesta, reportes y mejora continua con indicadores claros." },
  ],
};

export const vciso = {
  id: "vciso",
  kicker: "DOGUI vCISO",
  title: "Dirección de ciberseguridad externa para empresas.",
  text: [
    "DOGUI vCISO brinda liderazgo estratégico de ciberseguridad para empresas que necesitan proteger su operación, cumplir requisitos de clientes, reducir riesgos y tomar mejores decisiones sin contratar un CISO de tiempo completo.",
    "Actuamos como tu responsable externo de seguridad: evaluamos riesgos, definimos prioridades, creamos políticas, damos seguimiento a controles, coordinamos proveedores y presentamos reportes ejecutivos para dirección.",
  ],
  aside: {
    label: "Liderazgo bajo demanda",
    title: "Tu CISO externo, sin contratar uno de tiempo completo.",
    text: "Un responsable externo de ciberseguridad que te dice qué hacer, qué priorizar y cómo reducir riesgos mes a mes.",
  },
  problem: {
    title: "Muchas empresas tienen herramientas, pero no una estrategia clara de seguridad.",
    items: [
      "No tienen CISO interno.",
      "No saben por dónde empezar en ciberseguridad.",
      "Necesitan responder cuestionarios de seguridad de clientes.",
      "Quieren prepararse para ISO 27001.",
      "Han tenido incidentes o fraudes.",
      "Tienen proveedores tecnológicos, pero nadie los supervisa.",
      "Necesitan reportes claros para dirección.",
      "Quieren reducir riesgos sin crear un área completa de seguridad.",
    ],
  },
  deliverablesLabel: "Entregables DOGUI vCISO",
  deliverables: [
    { n: "01", title: "Diagnóstico inicial de madurez", text: "Revisión de activos críticos, accesos, correo, respaldos, nube, proveedores, políticas, incidentes, controles, exposición externa y cumplimiento requerido.", strong: "Entregable: reporte de madurez, mapa de riesgos y plan de 90 días." },
    { n: "02", title: "Roadmap de ciberseguridad", text: "Plan de 30, 60 y 90 días con acciones como MFA, cuentas críticas, SPF/DKIM/DMARC, backups, awareness, matriz de riesgos y respuesta a incidentes.", strong: "Entregable: roadmap mensual priorizado por riesgo, costo e impacto." },
    { n: "03", title: "Gobierno y políticas", text: "Políticas de seguridad, contraseñas, uso aceptable, correo, clasificación, accesos, respaldo, incidentes, altas/bajas/cambios y proveedores.", strong: "Entregable: kit documental DOGUI adaptado al cliente." },
    { n: "04", title: "Gestión de riesgos", text: "Matriz con impacto, probabilidad, nivel de riesgo, responsable, plan de tratamiento, fecha compromiso y seguimiento mensual.", strong: "Entregable: registro de riesgos actualizado mensualmente." },
    { n: "05", title: "Comité mensual de seguridad", text: "Resumen del mes, riesgos abiertos, incidentes, avances del roadmap, decisiones pendientes, prioridades y recomendaciones de inversión.", strong: "Entregable: minuta ejecutiva, acuerdos y responsables." },
    { n: "06", title: "Supervisión de proveedores", text: "Checklist de seguridad, accesos, contratos básicos, respaldos, MFA, parches y seguimiento a pendientes de proveedores críticos.", strong: "Entregable: score de riesgo por proveedor." },
    { n: "07", title: "Auditorías y clientes", text: "Apoyo para cuestionarios de seguridad, solicitudes de evidencia, requerimientos de clientes, auditorías internas y controles ISO 27001.", strong: "Entregable: carpeta de evidencias de seguridad." },
    { n: "08", title: "Respuesta ejecutiva ante incidentes", text: "Definición de severidad, recomendación de contención, coordinación con TI/proveedores, evidencia, comunicación y lecciones aprendidas.", strong: "Entregable: reporte post-incidente y plan de mejora." },
  ],
  ecosystem: {
    title: "El vCISO ordena y activa el ecosistema de servicios DOGUI.",
    text: "DOGUI protege a tu empresa desde tres frentes: empleados, exposición digital y dirección estratégica de ciberseguridad.",
    label: "Servicios activados por vCISO",
    items: [
      { problem: "Empleados caen en phishing", service: "DOGUI Awareness" },
      { problem: "No hay canal de reporte", service: "WhatsApp Security Assistant" },
      { problem: "Links y archivos sospechosos", service: "Link & File Checker" },
      { problem: "Correos expuestos", service: "Credential Exposure Monitor" },
      { problem: "Empresa expuesta en internet", service: "Exposure Scan" },
      { problem: "Riesgo de marca", service: "Brand Protection" },
      { problem: "Falta de controles", service: "Compliance Lite" },
      { problem: "Riesgo de ransomware", service: "Ransomware Readiness" },
      { problem: "Necesita monitoreo avanzado", service: "SOC/MDR" },
    ],
  },
};

export const impacto = {
  id: "impacto",
  title: "Una propuesta clara para dirección, tecnología y cumplimiento.",
  items: [
    { n: "01", title: "Menos superficie expuesta", text: "Priorizamos vulnerabilidades, accesos y configuraciones que realmente elevan el riesgo." },
    { n: "02", title: "Respuesta más rápida", text: "Convertimos alertas en decisiones, tickets, bloqueos y evidencias con playbooks medibles." },
    { n: "03", title: "Mayor confianza comercial", text: "Entregables ejecutivos para demostrar controles ante clientes, aliados, auditorías y comités." },
    { n: "04", title: "Operación financiera cuidada", text: "Enfoque especializado para procesos sensibles, trazabilidad, continuidad y flujos SPEI/SPID." },
  ],
  audienceLabel: "Audiencias objetivo",
  audience: ["Bancos", "Fintech", "Sofomes", "Retail", "Gobierno", "Empresas críticas"],
};

export const spei = {
  id: "spei-spid",
  kicker: "SPEI/SPID",
  title: "SPEI/SPID con controles, trazabilidad y respuesta operativa.",
  text: "Ayudamos a instituciones y proveedores que participan en flujos de pagos a fortalecer su seguridad, evidencia, continuidad y monitoreo. El objetivo: operar con menor riesgo y mejor capacidad de reacción.",
  label: "Servicios SPEI y SPID",
  items: [
    { icon: "scan", title: "Diagnóstico de controles", text: "Revisión de arquitectura, accesos, bitácoras, segregación de funciones y procesos sensibles." },
    { icon: "chart", title: "Monitoreo y alertamiento", text: "Casos de uso para SIEM/SOAR, trazabilidad de eventos y alertas operativas priorizadas." },
    { icon: "workflow", title: "Continuidad e incidentes", text: "Playbooks, pruebas de mesa, evidencia y coordinación de respuesta para escenarios de alto impacto." },
  ],
};

export const forense = {
  id: "forense",
  kicker: "Forense digital e investigación de fraude",
  title: "Cuando algo ya pasó, reconstruimos qué ocurrió y lo respaldamos con evidencia.",
  text: "Fraude interno, correo comprometido, pagos desviados o información que salió de la empresa. Preservamos la evidencia antes de que se pierda, reconstruimos los hechos y te entregamos un informe claro para dirección y tus abogados.",
  itemsLabel: "Servicios de forense digital e investigación de fraude",
  items: [
    {
      icon: "hard-drive",
      kicker: "Evidencia",
      title: "Preservación de evidencia",
      text: "Copia forense de equipos, celulares, correo y nube, sin alterar el original.",
      items: ["Imagen forense verificada con hash", "Cadena de custodia documentada", "Bitácoras antes de que se sobrescriban"],
    },
    {
      icon: "scan",
      kicker: "Análisis",
      title: "Análisis forense digital",
      text: "Qué pasó en cada sistema, cuándo y desde qué cuenta, aunque los datos estén incompletos o borrados.",
      items: ["Archivos borrados o alterados", "Actividad de usuarios y bitácoras", "Línea de tiempo de los hechos"],
    },
    {
      icon: "fingerprint",
      kicker: "Fraude interno",
      title: "Investigación de fraude interno",
      text: "Investigaciones confidenciales de desvíos, corrupción y conductas indebidas.",
      items: ["Desvío de recursos y conflicto de interés", "Revisión de correo y equipos de la empresa", "Hallazgos separados de opiniones"],
    },
    {
      icon: "mail-warning",
      kicker: "Fraude externo",
      title: "Correo comprometido y fraude en pagos",
      text: "Cómo suplantaron o entraron a una cuenta, qué mensajes cambiaron y a dónde se fue el pago.",
      items: ["Compromiso de correo (BEC)", "Facturas y cuentas bancarias alteradas", "Cronología para el banco y la autoridad"],
    },
    {
      icon: "file-lock",
      kicker: "Información",
      title: "Robo de información",
      text: "Qué salió de la empresa, desde qué cuenta o equipo y por qué medio.",
      items: ["Copias a USB, nube y correo personal", "Salida de empleados y proveedores", "Secretos comerciales y bases de clientes"],
    },
    {
      icon: "chart",
      kicker: "Datos",
      title: "Análisis de datos y rastreo de fondos",
      text: "Cruzamos pagos, proveedores y nómina para encontrar patrones y seguir el dinero.",
      items: ["Proveedores y pagos atípicos", "Vínculos entre personas y cuentas", "Cuantificación de la pérdida"],
    },
    {
      icon: "building",
      kicker: "Legal",
      title: "Apoyo a litigio",
      text: "Trabajamos con tus abogados y peritos, y ordenamos la información digital del caso.",
      items: ["Informe técnico por escrito", "Búsqueda y revisión de documentos (eDiscovery)", "Apoyo técnico en denuncias y juicios"],
    },
    {
      icon: "shield-check",
      kicker: "Prevención",
      title: "Controles antifraude",
      text: "Cerramos el hueco por el que pasó, para que no se repita.",
      items: ["Evaluación de riesgos de fraude", "Canal de denuncia", "Capacitación a tu equipo"],
    },
  ],
  cases: {
    kicker: "Cuándo llamarnos",
    title: "Seguimos el rastro hasta donde llevan los datos.",
    label: "Casos frecuentes",
    items: [
      "Un pago se fue a una cuenta que no era",
      "Alguien cambió una factura o los datos bancarios de un proveedor",
      "Quien dejó la empresa se llevó información",
      "Hay dinero o inventario que no cuadra",
      "Recibiste una denuncia interna o un requerimiento",
      "Hubo un ataque y necesitas saber qué tocaron",
    ],
  },
  aside: {
    label: "Si sospechas algo hoy",
    title: "No borres, no apagues, no confrontes.",
    text: "Deja los equipos como están, guarda los correos y no avises a la persona involucrada. Cada cambio puede destruir evidencia: contáctanos antes de mover nada.",
  },
  steps: {
    kicker: "Cómo trabajamos",
    title: "De la primera sospecha al informe final.",
    items: [
      { n: "01", title: "Preservamos", text: "Aseguramos equipos, cuentas y bitácoras, con registro de quién tocó qué y cuándo." },
      { n: "02", title: "Analizamos", text: "Trabajamos sobre copias verificadas y cruzamos la evidencia digital con datos de la operación." },
      { n: "03", title: "Reconstruimos", text: "Armamos la línea de tiempo: qué pasó, cómo y qué cuentas o equipos intervinieron." },
      { n: "04", title: "Reportamos", text: "Informe para dirección y abogados, con hallazgos, evidencia y qué corregir." },
    ],
  },
  note: "Investigamos sistemas y datos de tu empresa con la autorización de quien corresponde. Si el caso llega a una autoridad, ella decide qué evidencia admite y qué valor le da: por eso trabajamos con tus abogados desde el inicio.",
};

// ─── Capítulo 03 · Automatizar ─────────────────────────────────────────────

export const automation = {
  id: "automatizacion",
  kicker: "SOAR",
  title: "Menos trabajo repetitivo. Más respuesta medible.",
  text: "DOGUI crea automatizaciones que enriquecen alertas, bloquean indicadores, generan tickets, avisan a los responsables y documentan la evidencia, sin depender de procesos manuales frágiles.",
  steps: [
    { title: "Entrada", text: "Alerta, IOC, ticket o evento crítico" },
    { title: "Playbook", text: "Enriquecimiento, validación y decisión" },
    { title: "Salida", text: "Contención, evidencia y reporte" },
  ],
};

export const productos = {
  id: "productos",
  kicker: "Productos",
  title: "Tecnología para visibilidad, control y velocidad.",
  items: [
    { icon: "radar", tag: "CTI", title: "Inteligencia de amenazas", text: "Vigilancia de actores, dominios, credenciales expuestas, infraestructura sospechosa y campañas activas." },
    { icon: "hard-drive", tag: "EDR", title: "Endpoint y antimalware", text: "Protección, telemetría y contención de equipos, con seguimiento operativo y recomendaciones concretas." },
    { icon: "chart", tag: "SIEM", title: "Correlación y monitoreo", text: "Centralización de registros, reglas de detección, tableros y alertas para equipos de seguridad." },
    { icon: "eye", tag: "TEM", title: "DOGUI Threat Exposure Monitoring", text: "Monitoreo de filtraciones, dark web, deep web, Telegram y exposición digital.", ref: "#exposicion" },
    { icon: "file-lock", tag: "GRC", title: "Gestión de riesgos", text: "Inventario de controles, matriz de riesgos, evidencias, hallazgos y seguimiento de remediación." },
    { icon: "workflow", tag: "SOAR", title: "Automatización de seguridad", text: "Playbooks, integraciones y asistentes para bajar tiempos de respuesta y reducir tareas manuales repetitivas." },
  ],
};

// CIDSI: módulo completo. Las capacidades salen de la guía de usuario y de administración
// de la versión actual (sin datos de clientes ni hallazgos internos).
export const sgsi = {
  id: "sgsi",
  kicker: "CIDSI · Software propio",
  title: "CIDSI: seguridad, riesgo y cumplimiento en una sola plataforma.",
  text: "CIDSI es el software propio de DOGUI para operar el Sistema de Gestión de Seguridad de la Información de punta a punta: gobierno, cumplimiento, riesgos, vulnerabilidades, incidentes, forense, inteligencia de amenazas, evidencias, automatización, reportes e inteligencia artificial. Se instala en tu servidor y cada persona ve solo lo que le corresponde.",
  primary: { label: "Solicitar demo de CIDSI", href: "#contacto" },
  // Página del proyecto CIDSI: al poner su URL aparece el botón «Ver proyecto CIDSI».
  secondary: { label: "Ver proyecto CIDSI", href: "", external: true },
  console: {
    tag: "CIDSI",
    title: "Centro de control",
    label: "Resumen de CIDSI",
    blocks: [
      { title: "Marcos", text: "ISO 27001:2022 y NIST CSF 2.0, con declaración de aplicabilidad y mapeos." },
      { title: "Indicadores", text: "20 indicadores con su fórmula, la fuente de sus datos y la fecha de cálculo." },
      { title: "Evidencia", text: "Versiones, vigencia, integridad y vínculos a controles, riesgos y auditorías." },
      { title: "Reportes", text: "Word, PDF, Excel o impresión, armados con los datos de la plataforma." },
    ],
    pdca: ["Planeación", "Ejecución", "Supervisión", "Mejora continua"],
  },
  capabilities: [
    { title: "Gobierno, riesgo y cumplimiento", text: "Objetivos, requisitos legales, controles, políticas con acuse de lectura, excepciones y auditorías, con un enlace temporal para auditores externos." },
    { title: "Operación de seguridad", text: "Activos con criticidad y exposición, vulnerabilidades priorizadas, incidentes con guías de respuesta e inteligencia de amenazas en el mismo lugar." },
    { title: "Privacidad, terceros y continuidad", text: "Datos personales y solicitudes de titulares con plazos, proveedores con contratos y cuestionario por enlace, continuidad y recuperación ante desastres." },
    { title: "Acceso y administración", text: "Roles y perfiles con cuatro niveles de permiso por área, verificación en dos pasos, claves de API y varias organizaciones con base de datos propia." },
  ],
  areas: {
    kicker: "16 áreas",
    title: "Todo el sistema de gestión, área por área.",
    label: "Áreas de CIDSI",
    items: [
      { title: "Gobierno", text: "Objetivos e indicadores propios, partes interesadas, requisitos legales, documentos, minutas y cambios." },
      { title: "Cumplimiento", text: "Declaración de aplicabilidad, controles, revisiones periódicas, marcos y mapeos, políticas y excepciones." },
      { title: "Planes de acción", text: "Tablero de acciones; muchas nacen solas de hallazgos, revisiones no conformes o reglas." },
      { title: "Riesgos", text: "Nivel inherente y residual, tratamiento, mapa de calor, pérdida en dinero y biblioteca de amenazas." },
      { title: "Continuidad", text: "Impacto al negocio, planes, simulacros, escenarios de interrupción y recuperación ante desastres." },
      { title: "Activos", text: "Inventario con criticidad, exposición, dependencias y mapa; importación desde CSV o Excel." },
      { title: "Vulnerabilidades", text: "Prioridad P1 a P4 con su porqué, importación de escáneres, catálogos KEV y EPSS, y CVSS." },
      { title: "Incidentes", text: "Línea de tiempo, guías de respuesta, técnicas de ATT&CK, métricas y matriz de escalamiento." },
      { title: "Investigación forense", text: "Expedientes con folio, hash de adquisición, cadena de custodia, cronología e informe." },
      { title: "Evidencias", text: "Repositorio con versiones, vigencia, integridad y vínculos a controles, riesgos y auditorías." },
      { title: "Inteligencia de amenazas", text: "Indicadores con fuente, confianza, TLP y caducidad; actores, ATT&CK, STIX y MISP." },
      { title: "Auditoría", text: "Auditorías, hallazgos y solicitudes de evidencia, con enlace temporal para auditores externos." },
      { title: "Datos personales", text: "Tratamientos, solicitudes de titulares con plazos en días hábiles y evaluaciones de impacto." },
      { title: "Proveedores", text: "Riesgo inherente y residual, contratos con cláusulas de seguridad y cuestionario por enlace." },
      { title: "Capacitación", text: "Cursos con examen, constancias y simulaciones de phishing." },
      { title: "Automatización", text: "Reglas con historial, reintentos y aprobación humana, y envíos firmados a otros sistemas." },
    ],
  },
  features: {
    kicker: "Lo que distingue a CIDSI",
    title: "Hecho para demostrar, no solo para registrar.",
    label: "Diferenciadores de CIDSI",
    items: [
      { n: "01", title: "Centro de control", text: "20 indicadores agrupados por tema, cada uno con su tendencia, su fórmula, la fuente de los datos y la fecha de cálculo; arriba, las alertas para la dirección y las decisiones pendientes.", strong: "La dirección ve de dónde sale cada número." },
      { n: "02", title: "Reportes listos para entregar", text: "Eliges tipo, periodo, versión y clasificación; el reporte sale de los datos en Word, PDF, Excel o para imprimir, y tú agregas recomendaciones y conclusiones.", strong: "Menos horas armando presentaciones." },
      { n: "03", title: "Integridad verificable", text: "Cada movimiento queda en una bitácora con sello consecutivo y huella encadenada; cada archivo guarda su huella SHA-256 y se verifica en el servidor.", strong: "Puedes demostrar que nadie alteró registros ni evidencias." },
      { n: "04", title: "Automatización con control", text: "Reglas que crean planes de acción, avisan al responsable, escalan a la dirección o envían a otros sistemas con envíos firmados. Un cambio de datos espera la aprobación de un administrador.", strong: "El seguimiento avanza solo; las decisiones siguen siendo tuyas." },
      { n: "05", title: "Asistente de IA con fuentes", text: "Especialistas en riesgos, vulnerabilidades, auditoría o dirección que separan hechos con su fuente, inferencias y recomendaciones. Solo lee lo que la persona puede ver y nunca cambia registros.", strong: "Puede correr dentro de tu red, sin enviar tus datos a la nube." },
      { n: "06", title: "Estándares e intercambio", text: "ISO 27001:2022 y NIST CSF 2.0; catálogos KEV y EPSS, consulta a la NVD, MITRE ATT&CK e intercambio de inteligencia con STIX 2.1, TAXII y MISP.", strong: "Habla el mismo idioma que tus auditores y tus herramientas." },
      { n: "07", title: "Permisos por área", text: "Administrador, editor, lector y perfiles a medida con cuatro niveles de acceso en cada una de las 16 áreas, verificación en dos pasos y claves de API por persona.", strong: "Cada quien ve y edita solo lo que le corresponde." },
      { n: "08", title: "En tu propio servidor", text: "Se instala en tu infraestructura y puede atender a varias organizaciones, cada una con su propia base de datos aislada.", strong: "Tu información de seguridad se queda contigo." },
    ],
  },
};

export const saas = {
  id: "saas",
  kicker: "Software DOGUI",
  title: "Un stack completo de software propio, autoalojado.",
  text: "Catorce productos propios que cubren seguridad, comunicación, inteligencia artificial y continuidad operativa. Corren en tu infraestructura o en la nuestra, con tus datos bajo tu control.",
  counters: [
    { value: "14", label: "productos propios" },
    { value: "30+", label: "módulos OSINT" },
  ],
  clusters: [
    {
      title: "Seguridad y monitoreo",
      count: "4 productos",
      label: "Software DOGUI de seguridad y monitoreo",
      items: [
        { icon: "radar", title: "Ciberpatrullaje", text: "Más de 30 módulos de inteligencia OSINT que vigilan GitHub, buckets en la nube, Pastebin y dark web indexada en busca de datos expuestos de tu empresa.", strong: "Detecta secretos filtrados antes de que alguien más los encuentre." },
        { icon: "onion", title: "DarkWeb IA", text: "Investigación OSINT en la dark web: la IA afina tu búsqueda, consulta buscadores .onion a través de Tor, filtra los resultados y lee las páginas por ti.", strong: "Informe de hallazgos con pivotes sugeridos. La IA puede correr en tu equipo, sin enviar la investigación a la nube." },
        { icon: "bug", title: "Pentest autónomo", text: "Un agente de IA planea y ejecuta pruebas de seguridad dentro de contenedores aislados, con más de 20 herramientas profesionales integradas.", strong: "Memoria de hallazgos reutilizable y reportes de vulnerabilidades automáticos." },
        { icon: "graduation-cap", title: "Awareness", text: "Plataforma de concientización con cursos en video, avance verificado por lección y simulaciones de phishing.", strong: "Reporte ejecutivo mensual y creador de cursos propios sin tocar código." },
      ],
    },
    {
      title: "Comunicación e IA",
      count: "4 productos",
      label: "Software DOGUI de comunicación e inteligencia artificial",
      items: [
        { icon: "message-warning", title: "WhatsApp Suite", text: "Reporta links y archivos sospechosos, simula campañas de phishing y resuelve dudas con Joule, el copiloto de IA, todo dentro de WhatsApp.", strong: "Crea tickets y alertas automáticas sin que el empleado salga del chat." },
        { icon: "workflow", title: "Houston", text: "Agentes de IA con misiones en paralelo que navegan la web, usan Gmail y ejecutan tareas reales, siempre con tu aprobación antes de actuar.", strong: "Aprenden de cada misión y aplican lo aprendido a las futuras." },
        { icon: "database-zap", title: "Dogui IA", text: "Interfaz unificada para chatear con cualquier modelo, local o en la nube, con búsqueda RAG sobre tus propios documentos.", strong: "Multiusuario con roles y permisos, listo para todo un equipo." },
        { icon: "bot", title: "Cronos", text: "Asistente de ciberseguridad por voz que ejecuta escaneos de red reales y narra en vivo lo que va encontrando.", strong: "Alcance auditado: bloquea comandos fuera del alcance autorizado." },
      ],
    },
    {
      title: "Productividad",
      count: "3 productos",
      label: "Software DOGUI de productividad",
      items: [
        { icon: "user-check", title: "CRM", text: "Contactos, empresas, oportunidades y flujos de trabajo en un solo lugar, con API GraphQL y REST abiertas para integrarlo con el resto de tu operación.", strong: "Listo para conectarse con EVA, el asistente propio de DOGUI." },
        { icon: "file-lock", title: "PDF Toolkit", text: "Más de 50 herramientas para fusionar, firmar, convertir y hacer OCR a tus documentos, sin que un solo archivo salga de tu infraestructura.", strong: "API REST documentada para automatizar flujos completos." },
        { icon: "scan", title: "Whisper", text: "Dictado de voz a texto y transcripción de reuniones con privacidad total: el audio puede procesarse localmente y nunca salir del equipo.", strong: "Diarización de hablantes y agente de IA controlable por voz." },
      ],
    },
    {
      title: "Datos y continuidad",
      count: "3 productos",
      label: "Software DOGUI de datos y continuidad",
      items: [
        { icon: "hard-drive", title: "Storage", text: "Tu propia nube de fotos y videos, con respaldo automático desde el celular, reconocimiento facial y búsqueda semántica.", strong: "Alternativa privada a Google Fotos, en tu propia infraestructura." },
        { icon: "fingerprint", title: "Vault", text: "Gestor de contraseñas autoalojado, compatible con las apps oficiales de Bitwarden en navegador, escritorio y móvil.", strong: "Sincronización en tiempo real y panel de administración protegido." },
        { icon: "link", title: "Remote", text: "Escritorio remoto propio, cifrado extremo a extremo, para dar soporte o acceder a un equipo sin depender de TeamViewer ni AnyDesk.", strong: "Emparejamiento por código rotativo, como las herramientas comerciales." },
      ],
    },
  ],
};

// ─── Capítulo 04 · Contacto ────────────────────────────────────────────────

// Puntos de entrada: servicios, sin niveles ni suscripciones.
export const paquetes = {
  id: "como-empezar",
  kicker: "Por dónde empezar",
  title: "Elige el servicio que necesitas y lo adaptamos a tu empresa.",
  items: [
    {
      icon: "scan",
      title: "Diagnóstico",
      text: "Para saber dónde estás parado y qué resolver primero.",
      items: ["Revisión ejecutiva de postura", "Mapa de riesgos prioritarios", "Plan de 30, 60 y 90 días"],
      cta: "Solicitar alcance",
    },
    {
      icon: "shield-check",
      title: "Operación protegida",
      text: "Para empresas que necesitan monitoreo, respuesta y reportes continuos.",
      items: ["SOC/MDR y casos de uso", "Inteligencia y monitoreo de dark web", "Automatizaciones de respuesta"],
      cta: "Cotizar servicio",
    },
    {
      icon: "eye",
      title: "Exposición digital",
      text: "Para saber si información, marca o empleados aparecen expuestos en internet, dark web o fuentes de filtraciones.",
      items: [
        "Monitoreo de 1 o más dominios",
        "Correos filtrados y menciones de marca",
        "Telegram público, OSINT y dominios parecidos",
        "Documentos expuestos, alertas críticas y reporte mensual",
      ],
      cta: "Solicitar monitoreo",
    },
    {
      icon: "globe-lock",
      title: "Financiero crítico",
      text: "Para entornos con operaciones sensibles, SPEI/SPID o auditorías exigentes.",
      items: ["Controles y evidencia", "SIEM/SOAR para flujos críticos", "Continuidad e incidentes"],
      cta: "Hablar con DOGUI",
    },
  ],
};

export const contacto = {
  id: "contacto",
  kicker: "Contacto",
  title: "Cuéntanos qué quieres proteger y armamos el primer alcance.",
  text: "Agenda una llamada para revisar riesgos, prioridades y el servicio que conviene activar primero. Podemos empezar con un diagnóstico, un proyecto puntual o una operación continua.",
  form: {
    honeypot: "Sitio web",
    name: "Nombre",
    company: "Empresa",
    email: "Correo",
    service: "Servicio de interés",
    servicePlaceholder: "Selecciona una opción",
    groups: [
      { label: "Servicios gestionados", options: ["SOC / MDR", "Pentesting / Red Team", "Respuesta a incidentes", "Forense digital / Investigación de fraude", "GRC / Cumplimiento", "DOGUI vCISO", "Automatizaciones"] },
      {
        label: "Productos y plataformas",
        options: ["Threat Exposure Monitoring / Dark Web", "SGSI / CIDSI", "DOGUI Awareness", "PyME / WhatsApp Security Assistant", "Software DOGUI"],
      },
      { label: "Sector financiero", options: ["SPEI / SPID"] },
    ],
    phone: "Teléfono o WhatsApp (opcional)",
    size: "Tamaño de la empresa",
    sizePlaceholder: "Selecciona",
    sizes: ["1 a 10 personas", "11 a 50 personas", "51 a 250 personas", "Más de 250 personas"],
    urgency: "¿Qué tan urgente es?",
    urgencies: ["Quiero información", "En las próximas semanas", "Esta semana", "Tengo un incidente ahora"],
    message: "Mensaje",
    messagePlaceholder: "Cuéntanos tu necesidad, urgencia o contexto",
    consentBefore: "He leído el ",
    consentLink: "Aviso de privacidad",
    consentAfter: " y acepto que DOGUI use mis datos para atender mi solicitud.",
    marketing: "Quiero recibir alertas de amenazas, novedades e invitaciones de DOGUI (opcional).",
    privacyMore: "Aviso de privacidad integral",
    submit: "Enviar solicitud",
    note: "Te contactamos para entender tu caso y preparar tu cotización: cada propuesta se arma según el alcance de tu empresa.",
    sending: "Enviando solicitud…",
    success: "Listo: recibimos tu solicitud y DOGUI te contactará.",
    fallback: "No pudimos enviar el formulario desde el sitio; abrimos tu correo con los datos listos para que nos escribas.",
    booking: "Agendar llamada de 30 min",
    // Opción que preselecciona el botón «Reportar incidente».
    incidentService: "Respuesta a incidentes",
    // Correo de respaldo (si la API no responde) y datos extra que viajan en el mensaje.
    mail: {
      incident: "[INCIDENTE] ",
      subject: "Solicitud DOGUI - ",
      defaultService: "Ciberseguridad",
      name: "Nombre",
      company: "Empresa",
      email: "Correo",
      phone: "Teléfono/WhatsApp",
      size: "Tamaño",
      urgency: "Urgencia",
      service: "Servicio",
      marketing: "Acepta comunicaciones",
      yes: "sí",
      no: "no",
      message: "Mensaje",
      defaultMessage: "Quiero que DOGUI me contacte para definir alcance.",
    },
  },
};

export const footer = {
  text: "Servicios de ciberseguridad, automatización y consultoría financiera especializada.",
  link: { label: "Agenda tu diagnóstico", href: "#contacto" },
  legal: [
    { label: "Aviso de privacidad", path: "privacidad/" },
    { label: "Términos de uso", path: "terminos/" },
    { label: "Checklist para PyMEs", path: "checklist/" },
  ],
};

// ── Incidente en curso ───────────────────────────────────────────────────
export const incident = {
  title: "¿Te están atacando ahora?",
  text: "Ransomware, una cuenta tomada o un fraude en curso: márcalo como incidente y lo atendemos con prioridad. Mientras tanto, desconecta de la red los equipos afectados sin apagarlos ni borrar nada, para conservar la evidencia.",
  cta: "Reportar incidente",
  call: "Llamar ahora",
  whatsapp: "WhatsApp",
};

export const whatsapp = {
  label: "Escríbenos por WhatsApp",
  message: "Hola DOGUI, quiero información sobre ciberseguridad para mi empresa.",
  incidentMessage: "Hola DOGUI, tengo un incidente de seguridad en curso y necesito ayuda.",
};

// ── Herramientas gratuitas (se calculan en el navegador) ─────────────────
export const recursos = {
  id: "herramientas",
  kicker: "Gratis para tu empresa",
  title: "Revisa hoy cómo está tu empresa.",
  text: "Herramientas rápidas y sin registro. Tus respuestas se calculan en tu navegador: no se envían a DOGUI.",
  tabs: ["Autodiagnóstico", "¿Por dónde empiezo?", "Revisión de correo"],
  quiz: {
    title: "Autodiagnóstico en 2 minutos",
    text: "10 preguntas sobre las prácticas que más evitan incidentes en una PyME.",
    answers: [
      { label: "Sí", points: 10 },
      { label: "En parte", points: 5 },
      { label: "No / no sé", points: 0 },
    ],
    questions: [
      { q: "¿Todas las cuentas de correo y nube piden un segundo factor (MFA) además de la contraseña?", fix: "Activa MFA en correo, nube y banca: es la medida que más ataques de cuentas detiene.", service: "Ransomware Readiness", option: "PyME / WhatsApp Security Assistant" },
      { q: "¿Tienes respaldos automáticos fuera de tu red y probaste restaurarlos en los últimos 3 meses?", fix: "Ten respaldos fuera de la red y prueba restaurarlos: es lo que te salva de un ransomware.", service: "Ransomware Readiness", option: "PyME / WhatsApp Security Assistant" },
      { q: "¿Las computadoras y sistemas se actualizan de forma automática?", fix: "Automatiza las actualizaciones de sistema operativo, navegador y programas críticos.", service: "Exposure Scan", option: "PyME / WhatsApp Security Assistant" },
      { q: "¿Tu equipo recibió capacitación contra phishing y fraudes en el último año?", fix: "Capacita a tu equipo con simulaciones cortas: el factor humano es la entrada más común.", service: "DOGUI Awareness", option: "DOGUI Awareness" },
      { q: "¿Sabes quién tiene acceso a qué sistemas y quitas los accesos cuando alguien se va?", fix: "Haz un inventario de accesos y un proceso de alta y baja de personal.", service: "Compliance Lite", option: "GRC / Cumplimiento" },
      { q: "¿Tu dominio tiene SPF y DMARC para evitar que suplanten tus correos?", fix: "Configura SPF, DKIM y DMARC para que nadie envíe correos haciéndose pasar por ti.", service: "Email Security Check", option: "Threat Exposure Monitoring / Dark Web" },
      { q: "¿Revisas si correos o contraseñas de tu empresa aparecen en filtraciones?", fix: "Monitorea filtraciones de correos y contraseñas para cambiarlas antes de que las usen.", service: "DOGUI Threat Exposure Monitoring", option: "Threat Exposure Monitoring / Dark Web" },
      { q: "¿Todas las computadoras tienen antivirus o EDR administrado y alguien revisa sus alertas?", fix: "Protege cada equipo con un EDR administrado y que alguien atienda sus alertas.", service: "SOC / MDR administrado", option: "SOC / MDR" },
      { q: "¿Tienes un plan escrito de qué hacer y a quién llamar ante un incidente?", fix: "Escribe un plan de respuesta de una página: quién decide, a quién llamar y qué aislar.", service: "Respuesta a incidentes", option: "Respuesta a incidentes" },
      { q: "¿Alguien vigila la seguridad de forma continua y te reporta riesgos a dirección?", fix: "Asigna un responsable de seguridad, interno o externo, que reporte riesgos a dirección.", service: "DOGUI vCISO", option: "DOGUI vCISO" },
    ],
    levels: [
      { min: 70, label: "Buena base", text: "Tienes prácticas sólidas. El siguiente paso es vigilar de forma continua y medir." },
      { min: 40, label: "En desarrollo", text: "Hay avances, pero quedan huecos que un atacante aprovecharía. Prioriza los de abajo." },
      { min: 0, label: "Riesgo alto", text: "Tu empresa está expuesta a los ataques más comunes. Empieza por los tres puntos de abajo." },
    ],
    result: "Tu resultado",
    gaps: "Lo primero que conviene resolver",
    cta: "Quiero mi diagnóstico completo",
    restart: "Volver a empezar",
    note: "Resultado orientativo; no sustituye una evaluación profesional.",
    // Mensaje que llena el formulario: {score}, {level} y {items}.
    summary: "Mi autodiagnóstico en el sitio: {score}/100 ({level}).",
    pending: " Pendientes: {items}.",
  },
  selector: {
    title: "¿Por dónde empiezo?",
    text: "Tres preguntas y te decimos qué servicio conviene empezar primero.",
    steps: [
      { id: "size", q: "¿Cuántas personas trabajan en tu empresa?", options: ["1 a 10", "11 a 50", "51 a 250", "Más de 250"] },
      {
        id: "worry",
        q: "¿Qué te preocupa más hoy?",
        options: [
          "Que mi equipo caiga en fraudes o phishing",
          "Que se filtren correos, contraseñas o datos",
          "Cumplir con clientes, auditorías o ISO 27001",
          "Detectar y responder ataques todo el tiempo",
          "Proteger operaciones financieras (SPEI/SPID)",
          "Investigar un fraude o incidente que ya ocurrió",
        ],
      },
      { id: "team", q: "¿Quién ve la seguridad hoy?", options: ["Nadie, o el dueño", "Alguien de TI, sin ser especialista", "Un equipo de seguridad"] },
    ],
    result: "Te recomendamos empezar con",
    plus: "Y para dar dirección",
    cta: "Cotizar esta recomendación",
    restart: "Cambiar respuestas",
    // Mensaje que llena el formulario: {main}, {plus}, {size} y {worry}.
    message: "Me interesa: {main}{plus}. Empresa de {size} personas; preocupación principal: {worry}.",
    // Servicio que recomienda cada respuesta (tools.js elige la clave) y su opción del formulario.
    picks: {
      awareness: { title: "DOGUI Awareness", text: "Cursos prácticos, microcapacitaciones, simulaciones de phishing, evaluaciones y constancias para reducir el riesgo humano.", option: "DOGUI Awareness" },
      exposure: { title: "DOGUI Threat Exposure Monitoring", text: "Monitoreo de filtraciones, dark web, deep web, Telegram y exposición digital.", option: "Threat Exposure Monitoring / Dark Web" },
      compliance: { title: "Compliance Lite", text: "Ordena ISO 27001 básico, matriz de riesgos, políticas, activos, responsables, evidencias y avance.", option: "GRC / Cumplimiento" },
      cidsi: { title: "CIDSI", text: "Plataforma propia para operar seguridad, riesgo y cumplimiento: 16 áreas, centro de control, evidencias verificables y reportes.", option: "SGSI / CIDSI" },
      whatsapp: { title: "DOGUI WhatsApp Security Assistant", text: "Tus empleados reportan por WhatsApp links, correos falsos, archivos raros e intentos de fraude, y reciben alertas internas.", option: "PyME / WhatsApp Security Assistant" },
      soc: { title: "SOC / MDR administrado", text: "Monitoreo, clasificación, investigación y respuesta coordinada para equipos, nube, correo, identidad y red.", option: "SOC / MDR" },
      spei: { title: "Consultoría SPEI/SPID", text: "Controles, trazabilidad, monitoreo y continuidad para flujos de pagos y operación financiera.", option: "SPEI / SPID" },
      forense: { title: "DOGUI Forense", text: "Forense digital e investigación de fraude: preservamos la evidencia, reconstruimos los hechos y entregamos un informe claro.", option: "Forense digital / Investigación de fraude" },
      diagnostico: { title: "Diagnóstico", text: "Para saber dónde estás parado y qué resolver primero.", option: "" },
      vciso: { title: "DOGUI vCISO", text: "Dirección de ciberseguridad sin contratar un CISO interno: diagnóstico, roadmap, riesgos, políticas y reportes para dirección.", option: "DOGUI vCISO" },
    },
  },
  email: {
    title: "Revisión de correo",
    text: "Escribe el dominio de tu empresa y revisamos si tiene SPF y DMARC, las configuraciones que evitan que alguien envíe correos haciéndose pasar por ti.",
    label: "Dominio de tu empresa",
    placeholder: "tuempresa.com",
    submit: "Revisar",
    checking: "Revisando registros públicos…",
    invalid: "Escribe un dominio válido, por ejemplo tuempresa.com",
    failed: "No pudimos consultar el DNS en este momento. Intenta de nuevo en unos minutos.",
    note: "Solo consulta registros DNS públicos, a través del DNS de Cloudflare. DKIM requiere conocer el selector de tu proveedor: lo revisamos en el diagnóstico completo.",
    cta: "Quiero que lo revisen a fondo",
    ctaService: "Threat Exposure Monitoring / Dark Web",
    // {domain}: el dominio revisado.
    ctaMessage: "Quiero revisar a fondo el correo de {domain} (SPF, DKIM y DMARC).",
    status: { ok: "Bien", warn: "Mejorable", bad: "Riesgo" },
    // Resultado de cada revisión: [título, explicación].
    checks: {
      mx: ["Recibe correo", "El dominio tiene servidores de correo (MX)."],
      noMx: ["Sin servidores de correo", "No encontramos registros MX: si usas este dominio para correo, revisa su configuración."],
      noSpf: ["Sin SPF", "Cualquiera podría enviar correos a nombre de tu dominio sin que los servidores lo detecten."],
      dupSpf: ["SPF duplicado", "Hay más de un registro SPF; eso invalida la verificación. Debe quedar uno solo."],
      hardSpf: ["SPF estricto", "Solo los servidores autorizados pueden enviar por tu dominio (-all)."],
      softSpf: ["SPF suave", "Tienes SPF, pero en modo suave (~all): los correos no autorizados se marcan, no se rechazan."],
      openSpf: ["SPF permisivo", "Tu SPF permite casi cualquier remitente (?all, +all o sin cierre)."],
      noDmarc: ["Sin DMARC", "No hay política DMARC: los correos que suplantan tu dominio pueden llegar a la bandeja de entrada."],
      reject: ["DMARC en rechazo", "Los correos que suplantan tu dominio se rechazan (p=reject)."],
      quarantine: ["DMARC en cuarentena", "Los correos que suplantan tu dominio se mandan a spam (p=quarantine)."],
      none: ["DMARC solo monitorea", "Tienes DMARC en modo de observación (p=none): todavía no bloquea suplantaciones."],
      noRua: ["DMARC sin reportes", "No recibes reportes (rua): no sabrás quién intenta enviar a tu nombre."],
    },
  },
  report: {
    title: "Así se ve un reporte ejecutivo",
    text: "Recibes hallazgos con evidencia, su nivel de riesgo y qué hacer, en lenguaje claro para dirección.",
    badge: "Ejemplo con datos ficticios",
    company: "Empresa Ejemplo, S.A. de C.V.",
    period: "Reporte ejecutivo · Monitoreo de exposición",
    risk: "Riesgo general",
    riskValue: "Medio",
    head: ["Hallazgo", "Riesgo", "Qué hacer"],
    rows: [
      ["Contraseña de un correo corporativo en una filtración pública", "Alto", "Cambiarla, cerrar sesiones abiertas y activar MFA"],
      ["Dominio parecido al de la empresa registrado este mes", "Medio", "Vigilarlo y preparar la solicitud de baja"],
      ["DMARC solo en modo de monitoreo", "Bajo", "Pasar a cuarentena después de revisar remitentes"],
    ],
  },
  checklist: {
    title: "Checklist de ciberseguridad para PyMEs",
    text: "20 puntos para revisar con tu equipo. Imprímelo o guárdalo en PDF.",
    cta: "Abrir checklist",
  },
};

// Checklist imprimible (página /checklist/).
export const checklist = {
  title: "Checklist de ciberseguridad para PyMEs",
  lede: "Prácticas básicas que evitan la mayoría de los incidentes en empresas pequeñas y medianas. Marca lo que ya tienes y empieza por lo que falta.",
  print: "Imprimir o guardar en PDF",
  groups: [
    {
      title: "Cuentas y accesos",
      items: [
        "MFA activo en correo, nube, banca y redes sociales de la empresa.",
        "Contraseñas únicas y un gestor de contraseñas para el equipo.",
        "Cuentas personales para cada empleado (nada de usuarios compartidos).",
        "Accesos que se quitan el mismo día que alguien deja la empresa.",
      ],
    },
    {
      title: "Correo y dominio",
      items: [
        "SPF, DKIM y DMARC configurados en el dominio.",
        "Filtro de correo con protección contra phishing y adjuntos peligrosos.",
        "Un canal claro para reportar correos o mensajes sospechosos.",
      ],
    },
    {
      title: "Equipos y sistemas",
      items: [
        "Actualizaciones automáticas en computadoras, celulares y servidores.",
        "Antivirus o EDR en todos los equipos, con alguien que atienda sus alertas.",
        "Discos cifrados en laptops y bloqueo automático de pantalla.",
        "Inventario de equipos, sistemas y servicios en la nube.",
      ],
    },
    {
      title: "Respaldos y continuidad",
      items: [
        "Respaldos automáticos con una copia fuera de la red.",
        "Prueba de restauración al menos cada tres meses.",
        "Lista de sistemas críticos y cuánto tiempo puede operar la empresa sin ellos.",
      ],
    },
    {
      title: "Personas",
      items: [
        "Capacitación corta contra phishing y fraudes al menos una vez al año.",
        "Regla de doble verificación para pagos, cambios de cuenta bancaria y transferencias.",
        "Política simple de uso de equipos, WhatsApp y herramientas de IA.",
      ],
    },
    {
      title: "Monitoreo y respuesta",
      items: [
        "Revisión periódica de correos y contraseñas de la empresa en filtraciones.",
        "Plan de una página: quién decide, a quién llamar y qué aislar ante un incidente.",
        "Un responsable de seguridad, interno o externo, que reporte riesgos a dirección.",
      ],
    },
  ],
  cta: "¿Quieres que lo revisemos contigo?",
  ctaLink: "Agendar diagnóstico",
};

// ── Preguntas frecuentes y glosario ──────────────────────────────────────
export const faq = {
  id: "preguntas",
  kicker: "Preguntas frecuentes",
  title: "Lo que nos preguntan antes de empezar.",
  items: [
    {
      q: "¿Necesito tener un área de TI o de seguridad?",
      a: "No. Muchos servicios de DOGUI están pensados para PyMEs sin SOC ni mesa de ayuda: monitoreamos, te alertamos y te decimos qué hacer en lenguaje claro. Si tienes equipo de TI, trabajamos con él.",
    },
    {
      q: "Ya tengo antivirus, ¿no es suficiente?",
      a: "El antivirus protege las computadoras, pero no te avisa si tus correos o contraseñas aparecen en una filtración, si alguien registra un dominio parecido al tuyo para engañar a tus clientes o si un empleado cae en un fraude por WhatsApp. Por eso combinamos monitoreo, capacitación y respuesta.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "Depende del alcance: número de personas, dominios, equipos y servicios que necesitas. Después de una llamada para entender tu caso te enviamos una cotización a la medida.",
    },
    {
      q: "¿Cómo empezamos?",
      a: "Con una llamada para revisar tu situación y tus prioridades. Después recibes una propuesta con alcance y entregables. Puedes iniciar con un diagnóstico, un proyecto puntual u operación continua.",
    },
    {
      q: "¿Qué recibo?",
      a: "Depende del servicio. En el monitoreo de exposición, por ejemplo, recibes alertas de hallazgos críticos con evidencia, nivel de riesgo por hallazgo, recomendaciones y un reporte ejecutivo.",
    },
    {
      q: "¿Qué hacen si nos atacan?",
      a: "Atendemos el incidente: contención, análisis de causa raíz y un plan de mejora para que no se repita. Si te está pasando ahora, marca «Tengo un incidente ahora» en el formulario.",
    },
    {
      q: "¿Funciona por WhatsApp?",
      a: "Sí. Con DOGUI WhatsApp Security Assistant tus empleados reportan links, correos, archivos y fraudes desde el canal que ya usan, y DOGUI Awareness envía capacitaciones y evaluaciones por ahí.",
    },
    {
      q: "¿Qué hago si sospecho de un fraude o de alguien de mi equipo?",
      a: "No borres nada, no apagues los equipos y no confrontes a la persona: cualquiera de esas cosas puede destruir evidencia. Contáctanos primero; preservamos la información y trabajamos con tus abogados.",
    },
    {
      q: "¿Qué hacen con la información de mi empresa?",
      a: "La tratamos con confidencialidad y conforme a nuestro Aviso de privacidad. El alcance y las reglas de confidencialidad de cada servicio quedan por escrito en la propuesta y el contrato.",
    },
    {
      q: "¿Trabajan con empresas reguladas o del sector financiero?",
      a: "Sí: acompañamos cumplimiento de ISO 27001 y PCI DSS, y damos consultoría especializada para participantes de SPEI y SPID.",
    },
  ],
  glossaryTitle: "Glosario rápido",
  glossary: [
    ["SOC", "Centro de operaciones de seguridad: un equipo que vigila alertas todo el día."],
    ["MDR", "Detección y respuesta administradas: el SOC no solo avisa, también contiene el ataque."],
    ["EDR", "Protección avanzada para computadoras que detecta comportamientos sospechosos, no solo virus conocidos."],
    ["TEM", "Monitoreo de exposición: buscar si tus datos, correos o marca aparecen en filtraciones o en la dark web."],
    ["SIEM", "Sistema que junta los registros de tus equipos y servicios para detectar ataques."],
    ["SOAR", "Automatización de respuesta: acciones automáticas ante una alerta (bloquear, abrir ticket, avisar)."],
    ["vCISO", "Director de seguridad externo: dirección y plan de seguridad sin contratar a alguien de tiempo completo."],
    ["SGSI", "Sistema de gestión de seguridad de la información: el método ordenado que pide ISO 27001."],
    ["CIDSI", "Software propio de DOGUI para operar el SGSI: controles, evidencias, riesgos e indicadores."],
    ["MFA", "Segundo factor de autenticación: un código o app además de la contraseña."],
    ["SPF · DKIM · DMARC", "Registros del dominio que evitan que alguien envíe correos haciéndose pasar por tu empresa."],
    ["Phishing", "Engaño por correo, WhatsApp o SMS para robar contraseñas, datos o dinero."],
    ["Ransomware", "Ataque que cifra tu información y pide un rescate para devolverla."],
    ["ISO 27001 · PCI DSS", "Normas de seguridad: la primera para la información en general, la segunda para datos de tarjetas."],
    ["SPEI · SPID", "Sistemas de pagos electrónicos de Banxico en pesos y en dólares."],
    ["Imagen forense", "Copia exacta de un disco o celular, para analizarla sin tocar el original."],
    ["Hash", "Huella digital de un archivo: si cambia un solo dato, la huella cambia. Así se comprueba que la copia es idéntica."],
    ["Cadena de custodia", "Registro de quién tuvo la evidencia, cuándo y qué hizo con ella."],
    ["BEC", "Compromiso de correo de negocios: suplantar o entrar a un correo de la empresa para desviar pagos."],
    ["eDiscovery", "Buscar, ordenar y revisar correos y documentos electrónicos para un caso legal."],
  ],
};

// Imágenes fijas de la experiencia 3D, una por capítulo. Se ven en el modo estático
// (reducir movimiento, sin WebGL, sin JS); el texto alternativo describe la escena.
export const renders = {
  hero: "Laptop con un túnel de luz naranja en la pantalla, la entrada al perímetro",
  detectar: "Radar de detección con hallazgos marcados en naranja",
  responder: "Muro de monitores de un SOC con tableros de alertas, entre racks de servidores",
  automatizar: "Flujo de automatización: alerta, engrane del playbook y escudo de contención conectados",
  contacto: "Logo 3D de DOGUI sobre una placa negra, rodeado de evidencias digitales",
};
