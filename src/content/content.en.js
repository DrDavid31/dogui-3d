// Versión en inglés (EE. UU.) de content.js: misma estructura, ids, enlaces e íconos;
// solo cambia el texto. Si editas content.js, refleja el cambio aquí (npm run i18n:check).

export const site = {
  lang: "en-US",
  title: "DOGUI | Cybersecurity, automation, and SPEI/SPID consulting",
  description:
    "DOGUI protects companies with SOC/MDR, digital exposure monitoring, vCISO, digital forensics, an ISMS with its in-house CIDSI software, awareness, automation, and SPEI/SPID consulting.",
  ogTitle: "DOGUI | Cybersecurity and SPEI/SPID consulting",
  ogDescription:
    "Managed services, digital exposure monitoring, an ISMS with in-house CIDSI software, automation, and specialized consulting for critical operations.",
  ogImageAlt: "DOGUI · Offensive, defensive, and financial cybersecurity",
  twitterDescription:
    "SOC/MDR, digital exposure monitoring, vCISO, digital forensics, awareness, CIDSI ISMS, and SPEI/SPID consulting for companies.",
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
  title: "Everything DOGUI offers",
  groups: [
    {
      label: "Detect",
      items: [
        { href: "#exposicion", label: "Digital exposure", text: "Leaks, emails, and brand on the dark web and Telegram." },
        { href: "#pyme", label: "SMB services", text: "Ready-to-run protection, with a WhatsApp channel." },
        { href: "#awareness", label: "Awareness", text: "Courses and phishing simulations for your team." },
      ],
    },
    {
      label: "Respond",
      items: [
        { href: "#servicios", label: "Services", text: "SOC/MDR, pentesting, incident response, and compliance." },
        { href: "#metodo", label: "Method", text: "From assessment to ongoing operations, in 4 steps." },
        { href: "#vciso", label: "vCISO", text: "Security leadership without hiring a CISO." },
        { href: "#spei-spid", label: "SPEI/SPID", text: "Consulting for payment flows and financial operations." },
        { href: "#forense", label: "Forensics and fraud", text: "Evidence and investigation when something has already happened." },
      ],
    },
    {
      label: "Automate",
      items: [
        { href: "#automatizacion", label: "Automations", text: "Alerts, blocks, and tickets without repetitive work." },
        { href: "#productos", label: "Products", text: "Intelligence, endpoints, correlation, and risk." },
        { href: "#sgsi", label: "CIDSI", text: "Our own security, risk, and compliance platform." },
        { href: "#saas", label: "DOGUI Software", text: "14 in-house products on your infrastructure." },
      ],
    },
    {
      label: "Get started",
      items: [
        { href: "#como-empezar", label: "Where to start", text: "Pick the service and we'll tailor it to your company." },
        { href: "#herramientas", label: "Free assessment", text: "Self-assessment, service finder, and email check." },
        { href: "#preguntas", label: "FAQ", text: "Costs, antivirus, WhatsApp, and more." },
        { href: "#contacto", label: "Contact", text: "Tell us what you want to protect." },
      ],
    },
  ],
};

export const cta = { label: "Book an assessment", href: "#contacto" };

// Capítulos de la narrativa (indicador inferior).
export const chapters = [
  { id: "detectar", n: "01", label: "Detect", title: "Detect", subtitle: "Every incident starts with a signal." },
  { id: "responder", n: "02", label: "Respond", title: "Respond", subtitle: "Welcome to the operations center." },
  { id: "automatizar", n: "03", label: "Automate", title: "Automate", subtitle: "Now it responds on its own." },
  { id: "contacto", n: "04", label: "Contact", title: "Contact", subtitle: "Pick your starting point and we'll grow from there." },
];

// Frases de transición de la narrativa.
export const story = {
  perimeter: "Enter the perimeter.",
  riskA: "The biggest risk isn't the attack.",
  riskB: "It's not finding out in time.",
  closeA: "Detect sooner.",
  closeB: "Respond faster.",
  finalA: "Stop chasing alerts.",
  finalB: "Start defending.",
};

export const hero = {
  kicker: "Offensive, defensive, and financial cybersecurity",
  title: "DOGUI protects your operations before, during, and after an attack.",
  copy:
    "Managed services, specialized consulting, and automations to detect threats, respond to incidents, and strengthen critical environments, including SPEI and SPID payment flows.",
  primary: { label: "Book an assessment", href: "#contacto", icon: "calendar-check" },
  secondary: { label: "See everything we offer", href: "#como-empezar", icon: "packages" },
  panel: {
    label: "DOGUI executive view",
    status: "Coordinated defense",
    pill: "MX",
    title: "Comprehensive defense for critical environments",
    metrics: [
      { icon: "radar", n: "01", label: "Detect" },
      { icon: "siren", n: "02", label: "Respond" },
      { icon: "workflow", n: "03", label: "Automate" },
    ],
    stack: [
      { icon: "eye", label: "Digital exposure", value: "Dark web, Telegram, and leaks" },
      { icon: "shield-check", label: "Operations", value: "SOC/MDR, response, and automation" },
      { icon: "building", label: "Leadership", value: "vCISO, ISMS, and compliance" },
    ],
    note: "SOC, intelligence, offensive testing, and financial consulting coordinated in a single plan.",
  },
};

export const socConsole = {
  title: "SOC console",
  live: "Live",
  alerts: [
    { sev: "High", level: "high", event: "Anomalous VPN sign-in", state: "Contained" },
    { sev: "Medium", level: "mid", event: "Phishing reported by an employee", state: "Analyzing" },
    { sev: "Low", level: "low", event: "Port scan from an external IP", state: "Blocked" },
  ],
  satellites: ["Containment", "Evidence", "Report"],
};

export const capabilities = {
  label: "DOGUI core capabilities",
  lede: "We detect exposed credentials, brand mentions, and fraud signals across open sources, Telegram, the deep web, and the dark web.",
  items: [
    { icon: "radar", label: "CTI" },
    { icon: "eye", label: "Dark Web" },
    { icon: "database-zap", label: "Leaks" },
    { icon: "message-warning", label: "WhatsApp Security" },
    { icon: "shield-check", label: "SOC/MDR" },
    { icon: "bug", label: "Pentest" },
    { icon: "workflow", label: "SOAR" },
    { icon: "user-check", label: "vCISO" },
  ],
};

export const trust = [
  { icon: "shield-check", value: "24/7", label: "Monitoring and response" },
  { icon: "radar", value: "360", label: "A view of technical and operational risk" },
  { icon: "building", value: "MX", label: "Built for Mexican financial operations" },
  { icon: "chart", value: "90", label: "A prioritized roadmap in days" },
];

export const intro = {
  title: "Stop chasing scattered alerts. Build a defense that earns trust.",
  text: "DOGUI combines specialists, technology, and automation so your company gains visibility, responds faster, and can demonstrate its controls to clients, auditors, and business partners.",
};

// ─── Capítulo 01 · Detectar ────────────────────────────────────────────────

export const detectGraph = {
  nodes: ["Domain", "Emails", "Telegram", "Dark web", "Repositories", "Ransomware sites"],
  findings: ["Leaked credential", "Lookalike domain detected", "Exposed document"],
  findingLabel: "Finding",
};

export const exposicion = {
  id: "exposicion",
  kicker: "Digital exposure monitoring",
  title: "Detect leaks, mentions, and risk signals before they affect your company.",
  text: [
    "DOGUI Threat Exposure Monitoring identifies whether information about your company, employees, domains, systems, or brand is exposed in open sources, public repositories, Telegram channels, the deep web, the dark web, and leak sites.",
    "It's built for companies that need to know what can be seen about them from the outside, without running an in-house threat intelligence team.",
  ],
  aside: {
    label: "What you get",
    title: "Monitoring, evidence, and concrete actions.",
    text: "We turn every finding into a clear alert, with its risk level, mitigation recommendations, and follow-up until it's closed.",
  },
  // Texto del producto TEM (catálogo de productos del sitio actual).
  product: {
    tag: "TEM",
    title: "DOGUI Threat Exposure Monitoring",
    text: [
      "Monitoring of leaks, the dark web, the deep web, Telegram, and digital exposure.",
      "We identify mentions, exposed credentials, leaked documents, suspicious domains, and risk signals related to your company.",
    ],
    items: [
      "Leaked corporate emails",
      "Brand mentions and exposed documents",
      "Lookalike domains, public Telegram, and leak sources",
      "Relevant alerts and a monthly executive report",
    ],
    strong: "We detect digital exposure before it turns into fraud, phishing, or an incident.",
  },
  monitor: {
    title: "What we monitor",
    items: [
      "Corporate domains",
      "Employee emails",
      "Brand names",
      "Key executives",
      "Internal systems",
      "Exposed documents",
      "Leaked credentials",
      "Public Telegram channels",
      "Public repositories",
      "Ransomware leak sites",
      "Forums and leak sources",
    ],
  },
  deliver: {
    title: "What we deliver",
    items: [
      "Alerts on critical findings",
      "Controlled evidence",
      "Risk level per finding",
      "Mitigation recommendations",
      "Monthly executive report",
      "Follow-up on findings until closure",
    ],
  },
  flowLabel: "How DOGUI Threat Exposure Monitoring works",
  flow: [
    { n: "01", title: "We define what to watch", text: "Domain, brand, emails, executives, systems, and sensitive terms." },
    { n: "02", title: "We monitor risk sources", text: "Our own automations search for relevant signals around the clock." },
    { n: "03", title: "We validate findings", text: "We rule out false positives and prioritize by impact on your operations." },
    { n: "04", title: "We alert and recommend", text: "You get clear evidence, a risk level, and suggested actions." },
    { n: "05", title: "We report every month", text: "Executive summary with trends, findings, and open items." },
  ],
};

export const pyme = {
  id: "pyme",
  kicker: "SMB | Actionable security services",
  title: "Cybersecurity that's understandable, measurable, and ready to run without an in-house SOC.",
  text: "DOGUI offers lightweight services for small and midsize businesses: WhatsApp reporting, link and file analysis, phishing simulations, credential monitoring, external exposure, brand protection, secure email, ransomware readiness, compliance, and defense against AI-driven fraud.",
  heroCard: {
    label: "Flagship product",
    title: "DOGUI WhatsApp Security Assistant",
    text: "Your employees already use WhatsApp. DOGUI turns it into your first line of defense: that's where they report links, fake emails, odd files, and fraud attempts, and receive internal alerts.",
    items: [
      "Automatic ticket creation",
      "Automatic containment responses",
      "Official channel for employees",
      "Ideal for small businesses without a SOC or security help desk",
    ],
  },
  clusters: [
    {
      title: "Detection and response",
      count: "4 products",
      label: "DOGUI detection and response products",
      items: [
        { icon: "message-warning", title: "WhatsApp Security Assistant", text: "Official channel to report links, emails, files, fraud, internal alerts, and tickets.", strong: "Your employees already use WhatsApp. DOGUI turns it into your first line of defense." },
        { icon: "link", title: "Link & File Checker", text: "Scans links, PDFs, Excel and Word files, ZIPs, or images before you open them, over WhatsApp or a web dashboard.", strong: "Before you open an odd file, send it to DOGUI." },
        { icon: "bug", title: "Phishing Simulator", text: "Email, WhatsApp, or text campaigns with metrics on clicks, reports, scores, and training.", strong: "We measure and reduce human risk before real fraud happens." },
        { icon: "fingerprint", title: "Credential Exposure Monitor", text: "Detects leaked corporate accounts and prioritizes critical users in leadership, finance, HR, and IT.", strong: "We let you know when your company's accounts are exposed." },
      ],
    },
    {
      title: "Brand and attack surface protection",
      count: "4 products",
      label: "DOGUI brand and attack surface protection products",
      items: [
        { icon: "shield-check", title: "Brand Protection", text: "Monitors lookalike domains, fake profiles, cloned pages, fake offers, and suspicious mentions.", strong: "We detect when someone tries to use your name to deceive your customers." },
        { icon: "scan", title: "Exposure Scan", text: "Checks subdomains, ports, exposed logins, certificates, headers, and vulnerable services.", strong: "We show you what an attacker sees when they look up your company online." },
        { icon: "chart", title: "Executive Cyber Report", text: "Monthly report with overall risk, findings, highest-risk employees, incidents, and recommendations.", strong: "Cybersecurity translated into clear reports for leadership." },
        { icon: "building", title: "Vendor Risk Lite", text: "Assesses vendors with a checklist, domain, leaked emails, exposure, HTTPS, DNS, SPF, DKIM, and DMARC.", strong: "Before you trust them with data or access, DOGUI checks their basic risk." },
      ],
    },
    {
      title: "Compliance and continuity",
      count: "4 products",
      label: "DOGUI compliance and continuity products",
      items: [
        { icon: "mail-warning", title: "Email Security Check", text: "Checks SPF, DKIM, DMARC, MX, possible spoofing, and domain security, with a monthly verification.", strong: "Stops people from sending fake emails in your company's name." },
        { icon: "siren", title: "Ransomware Readiness", text: "Assesses backups, MFA, admin users, exposed services, patches, segmentation, and response.", strong: "We check whether you can recover without stopping operations." },
        { icon: "file-lock", title: "Compliance Lite", text: "Organizes basic ISO 27001, risk matrix, policies, assets, owners, evidence, and progress.", strong: "Get your company ready for audits, corporate clients, and best practices." },
        { icon: "bot", title: "AI Fraud Defense", text: "Detects suspicious messages, urgent payment requests, deepfake scams, and multichannel fraud.", strong: "Protects finance and leadership against AI-generated fraud." },
      ],
    },
  ],
};

export const whatsappChat = {
  name: "DOGUI Awareness",
  account: "Business account",
  label: "Sample DOGUI Awareness messages",
  bubbles: [
    "New course available: how to spot phishing.",
    "Answer this security question.",
    "Does this link look safe or suspicious?",
    "Report any strange message here.",
    "Your phishing simulation is complete.",
  ],
};

export const awareness = {
  id: "awareness",
  kicker: "DOGUI Awareness",
  title: "Cybersecurity awareness program for companies.",
  text: [
    "People are still one of the main entry points for security incidents. DOGUI Awareness trains your staff with hands-on courses, microlearning, phishing simulations, assessments, certificates, and executive reports.",
    "Train your team to spot threats before they turn into incidents.",
  ],
  summary: [
    {
      title: "What's included",
      items: [
        "Cybersecurity courses for employees",
        "Monthly microlearning",
        "Assessments per user",
        "Certificates of participation",
        "Phishing simulations",
        "Email and WhatsApp campaigns",
        "Executive reports",
        "Recommendations by department",
        "Progress and risk-level tracking",
      ],
    },
    {
      title: "Formats",
      items: [
        "Onboarding course for all staff",
        "Monthly program with micro-courses and recurring reports",
        "Department training for Finance, HR, Leadership, IT, and Operations",
      ],
    },
    {
      title: "Benefits",
      items: [
        "Reduces the risk of phishing and digital fraud",
        "Improves how employees respond",
        "Strengthens your security culture",
        "Produces training evidence",
        "Delivers clear metrics for leadership",
        "Supports good practices and audits",
      ],
    },
  ],
  whatsapp: {
    title: "Awareness delivered on the channel your employees already use.",
    text: "DOGUI Awareness integrates with WhatsApp to reinforce training, send reminders, run mini-assessments, and let employees report threats from the same channel. That's what sets it apart from an ordinary course.",
  },
  coursesLabel: "DOGUI Awareness course catalog",
  coursesTitle: "Hands-on courses that reduce human risk by role and by threat.",
  courses: [
    { n: "Course 1", title: "Cybersecurity basics for employees", text: "For all staff." },
    { n: "Course 2", title: "Phishing and social engineering", text: "Fake emails, WhatsApp, calls, and texts." },
    { n: "Course 3", title: "Password security and MFA", text: "Good access practices." },
    { n: "Course 4", title: "Protecting confidential information", text: "Personal data, internal documents, and clients." },
    { n: "Course 5", title: "Digital fraud for Finance and Administration", text: "Wire transfers, vendors, and fake invoices." },
    { n: "Course 6", title: "Security for Human Resources", text: "Malicious résumés, personal data, and fake job offers." },
    { n: "Course 7", title: "Ransomware for non-technical users", text: "How to prevent it and what to do." },
    { n: "Course 8", title: "Safe use of AI tools", text: "ChatGPT, sensitive data, prompts, and internal documents." },
    { n: "Course 9", title: "Security when working from home", text: "Wi-Fi, personal devices, and remote access." },
    { n: "Course 10", title: "First response to incidents", text: "What to report, who to notify, and what not to do." },
  ],
  mapLabel: "DOGUI product map",
  map: [
    { title: "DOGUI WhatsApp Security Assistant", text: "Incident reporting over WhatsApp" },
    { title: "DOGUI Link & File Checker", text: "Link and file analysis" },
    { title: "DOGUI Phishing Simulator", text: "Phishing simulations" },
    { title: "DOGUI Awareness", text: "Courses and awareness" },
    { title: "DOGUI Exposure Scan", text: "External exposure" },
    { title: "DOGUI Compliance Lite", text: "Evidence and controls" },
  ],
};

// ─── Capítulo 02 · Responder ───────────────────────────────────────────────

export const servicios = {
  id: "servicios",
  kicker: "Services",
  title: "Cybersecurity that's ready to operate, not just to present.",
  items: [
    {
      icon: "shield-check",
      kicker: "Managed defense",
      title: "Managed SOC / MDR",
      text: "Coordinated monitoring, triage, investigation, and response for devices, cloud, email, identity, and network.",
      items: ["Threat detection and containment", "Incident response playbooks", "Executive and technical reports"],
    },
    {
      icon: "bug",
      kicker: "Offensive",
      title: "Pentesting and Red Team",
      text: "Controlled testing to find real attack paths before someone else uses them.",
      items: ["Web, APIs, mobile apps, cloud, and internal network", "Social engineering and controlled phishing", "Exploitation, evidence, and remediation"],
    },
    {
      icon: "hard-drive",
      kicker: "Defensive",
      title: "Blue Team and hardening",
      text: "Improved configurations, telemetry, baselines, and detection rules for critical environments.",
      items: ["Windows, Linux, Active Directory, and cloud", "Identity and email hardening", "Validation with Purple Team exercises"],
    },
    {
      icon: "siren",
      kicker: "Crisis",
      title: "Incident response and forensics",
      text: "Structured response to ransomware, credential theft, data leaks, and account compromise.",
      items: ["Containment and eradication", "Root-cause analysis", "Lessons learned and improvement plan"],
    },
    {
      icon: "file-lock",
      kicker: "Compliance",
      title: "GRC, PCI DSS, and ISO 27001",
      text: "Control mapping, evidence, and action plans to improve your security posture without slowing down operations.",
      items: ["Maturity assessment", "Policies and procedures", "Audit support"],
    },
    {
      icon: "graduation-cap",
      kicker: "Training",
      title: "Awareness and simulations",
      text: "Programs that turn users, support staff, and technical teams into a real layer of defense.",
      items: ["Phishing campaigns", "Role-based training", "Continuous improvement metrics"],
    },
    {
      icon: "database-zap",
      kicker: "In-house software",
      title: "ISMS with the CIDSI platform",
      text: "Implementation of an information security management system with software developed by DOGUI.",
      items: ["Regulatory framework, evidence, and findings", "KPI, KRI, and KCI metrics", "Incident, access, and vulnerability management"],
    },
    {
      icon: "building",
      kicker: "External leadership",
      title: "DOGUI vCISO",
      text: "Strategic cybersecurity leadership for companies that need direction, control, and compliance without hiring an in-house CISO.",
      items: ["Assessment, roadmap, and risk matrix", "Policies, committee, and executive reports", "Vendor and incident oversight"],
    },
  ],
};

export const metodo = {
  id: "metodo",
  kicker: "Method",
  title: "A clear path, from assessment to ongoing operations.",
  steps: [
    { n: "01", title: "We assess", text: "We review your attack surface, controls, processes, tools, and top-priority risks." },
    { n: "02", title: "We prioritize", text: "We separate the urgent from the important with a plan ranked by impact, cost, and effort." },
    { n: "03", title: "We implement", text: "We set up controls, automations, monitoring, and operational documentation." },
    { n: "04", title: "We operate", text: "We maintain visibility, response, reporting, and continuous improvement with clear metrics." },
  ],
};

export const vciso = {
  id: "vciso",
  kicker: "DOGUI vCISO",
  title: "External cybersecurity leadership for companies.",
  text: [
    "DOGUI vCISO provides strategic cybersecurity leadership for companies that need to protect their operations, meet client requirements, reduce risk, and make better decisions without hiring a full-time CISO.",
    "We act as your external security lead: we assess risks, set priorities, write policies, follow up on controls, coordinate vendors, and present executive reports to leadership.",
  ],
  aside: {
    label: "Leadership on demand",
    title: "Your external CISO, without hiring one full-time.",
    text: "An external cybersecurity lead who tells you what to do, what to prioritize, and how to reduce risk month after month.",
  },
  problem: {
    title: "Many companies have tools, but not a clear security strategy.",
    items: [
      "They don't have an in-house CISO.",
      "They don't know where to start with cybersecurity.",
      "They need to answer clients' security questionnaires.",
      "They want to prepare for ISO 27001.",
      "They've had incidents or fraud.",
      "They have technology vendors, but no one oversees them.",
      "They need clear reports for leadership.",
      "They want to reduce risk without building an entire security department.",
    ],
  },
  deliverablesLabel: "DOGUI vCISO deliverables",
  deliverables: [
    { n: "01", title: "Initial maturity assessment", text: "Review of critical assets, access, email, backups, cloud, vendors, policies, incidents, controls, external exposure, and required compliance.", strong: "Deliverable: maturity report, risk map, and 90-day plan." },
    { n: "02", title: "Cybersecurity roadmap", text: "A 30-, 60-, and 90-day plan with actions such as MFA, critical accounts, SPF/DKIM/DMARC, backups, awareness, a risk matrix, and incident response.", strong: "Deliverable: monthly roadmap prioritized by risk, cost, and impact." },
    { n: "03", title: "Governance and policies", text: "Policies for security, passwords, acceptable use, email, classification, access, backup, incidents, onboarding/offboarding/changes, and vendors.", strong: "Deliverable: DOGUI documentation kit tailored to the client." },
    { n: "04", title: "Risk management", text: "A matrix with impact, likelihood, risk level, owner, treatment plan, due date, and monthly follow-up.", strong: "Deliverable: risk register updated monthly." },
    { n: "05", title: "Monthly security committee", text: "Monthly summary, open risks, incidents, roadmap progress, pending decisions, priorities, and investment recommendations.", strong: "Deliverable: executive minutes, agreements, and owners." },
    { n: "06", title: "Vendor oversight", text: "Checklist for security, access, basic contracts, backups, MFA, patches, and follow-up on open items with critical vendors.", strong: "Deliverable: risk score per vendor." },
    { n: "07", title: "Audits and clients", text: "Support with security questionnaires, evidence requests, client requirements, internal audits, and ISO 27001 controls.", strong: "Deliverable: security evidence folder." },
    { n: "08", title: "Executive incident response", text: "Severity definition, containment recommendations, coordination with IT and vendors, evidence, communication, and lessons learned.", strong: "Deliverable: post-incident report and improvement plan." },
  ],
  ecosystem: {
    title: "The vCISO organizes and activates the DOGUI service ecosystem.",
    text: "DOGUI protects your company on three fronts: employees, digital exposure, and strategic cybersecurity leadership.",
    label: "Services activated by the vCISO",
    items: [
      { problem: "Employees fall for phishing", service: "DOGUI Awareness" },
      { problem: "No reporting channel", service: "WhatsApp Security Assistant" },
      { problem: "Suspicious links and files", service: "Link & File Checker" },
      { problem: "Exposed emails", service: "Credential Exposure Monitor" },
      { problem: "Company exposed on the internet", service: "Exposure Scan" },
      { problem: "Brand risk", service: "Brand Protection" },
      { problem: "Lack of controls", service: "Compliance Lite" },
      { problem: "Ransomware risk", service: "Ransomware Readiness" },
      { problem: "Needs advanced monitoring", service: "SOC/MDR" },
    ],
  },
};

export const impacto = {
  id: "impacto",
  title: "A clear proposal for leadership, technology, and compliance.",
  items: [
    { n: "01", title: "Smaller attack surface", text: "We prioritize the vulnerabilities, access, and configurations that actually raise your risk." },
    { n: "02", title: "Faster response", text: "We turn alerts into decisions, tickets, blocks, and evidence with measurable playbooks." },
    { n: "03", title: "Greater commercial trust", text: "Executive deliverables to demonstrate controls to clients, partners, audits, and committees." },
    { n: "04", title: "Well-protected financial operations", text: "A specialized focus on sensitive processes, traceability, continuity, and SPEI/SPID flows." },
  ],
  audienceLabel: "Target audiences",
  audience: ["Banks", "Fintech", "Sofomes", "Retail", "Government", "Critical businesses"],
};

export const spei = {
  id: "spei-spid",
  kicker: "SPEI/SPID",
  title: "SPEI/SPID with controls, traceability, and operational response.",
  text: "We help institutions and providers that take part in payment flows strengthen their security, evidence, continuity, and monitoring. The goal: operate with less risk and a better ability to react.",
  label: "SPEI and SPID services",
  items: [
    { icon: "scan", title: "Controls assessment", text: "Review of architecture, access, logs, segregation of duties, and sensitive processes." },
    { icon: "chart", title: "Monitoring and alerting", text: "SIEM/SOAR use cases, event traceability, and prioritized operational alerts." },
    { icon: "workflow", title: "Continuity and incidents", text: "Playbooks, tabletop exercises, evidence, and response coordination for high-impact scenarios." },
  ],
};

export const forense = {
  id: "forense",
  kicker: "Digital forensics and fraud investigation",
  title: "When something has already happened, we reconstruct what occurred and back it up with evidence.",
  text: "Internal fraud, compromised email, diverted payments, or information that left the company. We preserve the evidence before it's lost, reconstruct the facts, and deliver a clear report for leadership and your attorneys.",
  itemsLabel: "Digital forensics and fraud investigation services",
  items: [
    {
      icon: "hard-drive",
      kicker: "Evidence",
      title: "Evidence preservation",
      text: "Forensic copies of computers, phones, email, and cloud accounts, without altering the original.",
      items: ["Hash-verified forensic image", "Documented chain of custody", "Logs captured before they're overwritten"],
    },
    {
      icon: "scan",
      kicker: "Analysis",
      title: "Digital forensic analysis",
      text: "What happened on each system, when, and from which account, even when data is incomplete or deleted.",
      items: ["Deleted or altered files", "User activity and logs", "Timeline of events"],
    },
    {
      icon: "fingerprint",
      kicker: "Internal fraud",
      title: "Internal fraud investigation",
      text: "Confidential investigations into embezzlement, corruption, and misconduct.",
      items: ["Misappropriation of funds and conflicts of interest", "Review of company email and devices", "Findings kept separate from opinions"],
    },
    {
      icon: "mail-warning",
      kicker: "External fraud",
      title: "Compromised email and payment fraud",
      text: "How they impersonated or broke into an account, which messages they changed, and where the payment went.",
      items: ["Business email compromise (BEC)", "Altered invoices and bank accounts", "Timeline for the bank and the authorities"],
    },
    {
      icon: "file-lock",
      kicker: "Information",
      title: "Data theft",
      text: "What left the company, from which account or device, and through what channel.",
      items: ["Copies to USB drives, the cloud, and personal email", "Departing employees and vendors", "Trade secrets and customer databases"],
    },
    {
      icon: "chart",
      kicker: "Data",
      title: "Data analysis and fund tracing",
      text: "We cross-check payments, vendors, and payroll to find patterns and follow the money.",
      items: ["Unusual vendors and payments", "Links between people and accounts", "Loss quantification"],
    },
    {
      icon: "building",
      kicker: "Legal",
      title: "Litigation support",
      text: "We work with your attorneys and experts, and we organize the case's digital information.",
      items: ["Written technical report", "Document search and review (eDiscovery)", "Technical support for complaints and lawsuits"],
    },
    {
      icon: "shield-check",
      kicker: "Prevention",
      title: "Anti-fraud controls",
      text: "We close the gap it got through, so it doesn't happen again.",
      items: ["Fraud risk assessment", "Whistleblower channel", "Training for your team"],
    },
  ],
  cases: {
    kicker: "When to call us",
    title: "We follow the trail as far as the data leads.",
    label: "Common cases",
    items: [
      "A payment went to the wrong account",
      "Someone changed an invoice or a vendor's bank details",
      "Someone who left the company took information with them",
      "Money or inventory doesn't add up",
      "You received an internal complaint or a legal request",
      "There was an attack and you need to know what they touched",
    ],
  },
  aside: {
    label: "If you suspect something today",
    title: "Don't delete, don't shut down, don't confront.",
    text: "Leave devices as they are, keep the emails, and don't alert the person involved. Every change can destroy evidence: contact us before you move anything.",
  },
  steps: {
    kicker: "How we work",
    title: "From the first suspicion to the final report.",
    items: [
      { n: "01", title: "We preserve", text: "We secure devices, accounts, and logs, with a record of who touched what and when." },
      { n: "02", title: "We analyze", text: "We work on verified copies and cross-check digital evidence against operational data." },
      { n: "03", title: "We reconstruct", text: "We build the timeline: what happened, how, and which accounts or devices were involved." },
      { n: "04", title: "We report", text: "A report for leadership and attorneys, with findings, evidence, and what to fix." },
    ],
  },
  note: "We investigate your company's systems and data with authorization from the appropriate person. If the case reaches an authority, that authority decides which evidence it admits and how much weight to give it: that's why we work with your attorneys from the start.",
};

// ─── Capítulo 03 · Automatizar ─────────────────────────────────────────────

export const automation = {
  id: "automatizacion",
  kicker: "SOAR",
  title: "Less repetitive work. More measurable response.",
  text: "DOGUI builds automations that enrich alerts, block indicators, open tickets, notify the people in charge, and document the evidence, without relying on fragile manual processes.",
  steps: [
    { title: "Input", text: "Alert, IOC, ticket, or critical event" },
    { title: "Playbook", text: "Enrichment, validation, and decision" },
    { title: "Output", text: "Containment, evidence, and reporting" },
  ],
};

export const productos = {
  id: "productos",
  kicker: "Products",
  title: "Technology for visibility, control, and speed.",
  items: [
    { icon: "radar", tag: "CTI", title: "Threat intelligence", text: "Monitoring of threat actors, domains, exposed credentials, suspicious infrastructure, and active campaigns." },
    { icon: "hard-drive", tag: "EDR", title: "Endpoint and anti-malware", text: "Device protection, telemetry, and containment, with operational follow-up and concrete recommendations." },
    { icon: "chart", tag: "SIEM", title: "Correlation and monitoring", text: "Centralized logging, detection rules, dashboards, and alerts for security teams." },
    { icon: "eye", tag: "TEM", title: "DOGUI Threat Exposure Monitoring", text: "Monitoring of leaks, the dark web, the deep web, Telegram, and digital exposure.", ref: "#exposicion" },
    { icon: "file-lock", tag: "GRC", title: "Risk management", text: "Control inventory, risk matrix, evidence, findings, and remediation tracking." },
    { icon: "workflow", tag: "SOAR", title: "Security automation", text: "Playbooks, integrations, and assistants that cut response times and reduce repetitive manual tasks." },
  ],
};

// CIDSI: módulo completo. Las capacidades salen de la guía de usuario y de administración
// de la versión actual (sin datos de clientes ni hallazgos internos).
export const sgsi = {
  id: "sgsi",
  kicker: "CIDSI · Our own software",
  title: "CIDSI: security, risk, and compliance on one platform.",
  text: "CIDSI is DOGUI's own software for running an Information Security Management System end to end: governance, compliance, risk, vulnerabilities, incidents, forensics, threat intelligence, evidence, automation, reporting, and artificial intelligence. It's installed on your server, and each person sees only what applies to them.",
  primary: { label: "Request a CIDSI demo", href: "#contacto" },
  // Página del proyecto CIDSI: al poner su URL aparece el botón «Ver proyecto CIDSI».
  secondary: { label: "View the CIDSI project", href: "", external: true },
  console: {
    tag: "CIDSI",
    title: "Control center",
    label: "CIDSI overview",
    blocks: [
      { title: "Frameworks", text: "ISO 27001:2022 and NIST CSF 2.0, with a statement of applicability and mappings." },
      { title: "Metrics", text: "20 metrics, each with its formula, data source, and calculation date." },
      { title: "Evidence", text: "Versions, validity, integrity, and links to controls, risks, and audits." },
      { title: "Reports", text: "Word, PDF, Excel, or print, built from the platform's data." },
    ],
    pdca: ["Planning", "Execution", "Monitoring", "Continuous improvement"],
  },
  capabilities: [
    { title: "Governance, risk, and compliance", text: "Objectives, legal requirements, controls, policies with read acknowledgment, exceptions, and audits, with a temporary link for external auditors." },
    { title: "Security operations", text: "Assets with criticality and exposure, prioritized vulnerabilities, incidents with response playbooks, and threat intelligence in one place." },
    { title: "Privacy, third parties, and continuity", text: "Personal data and data subject requests with deadlines, vendors with contracts and a questionnaire by link, continuity, and disaster recovery." },
    { title: "Access and administration", text: "Roles and profiles with four permission levels per area, two-step verification, API keys, and multiple organizations, each with its own database." },
  ],
  areas: {
    kicker: "16 areas",
    title: "The whole management system, area by area.",
    label: "CIDSI areas",
    items: [
      { title: "Governance", text: "Your own objectives and metrics, stakeholders, legal requirements, documents, minutes, and changes." },
      { title: "Compliance", text: "Statement of applicability, controls, periodic reviews, frameworks and mappings, policies, and exceptions." },
      { title: "Action plans", text: "Action board; many actions are created automatically from findings, nonconforming reviews, or rules." },
      { title: "Risk", text: "Inherent and residual levels, treatment, heat map, financial loss, and a threat library." },
      { title: "Continuity", text: "Business impact, plans, drills, disruption scenarios, and disaster recovery." },
      { title: "Assets", text: "Inventory with criticality, exposure, dependencies, and a map; import from CSV or Excel." },
      { title: "Vulnerabilities", text: "P1 to P4 priority with its rationale, scanner imports, KEV and EPSS catalogs, and CVSS." },
      { title: "Incidents", text: "Timeline, response playbooks, ATT&CK techniques, metrics, and an escalation matrix." },
      { title: "Forensic investigation", text: "Case files with a reference number, acquisition hash, chain of custody, timeline, and report." },
      { title: "Evidence", text: "Repository with versions, validity, integrity, and links to controls, risks, and audits." },
      { title: "Threat intelligence", text: "Indicators with source, confidence, TLP, and expiration; actors, ATT&CK, STIX, and MISP." },
      { title: "Audit", text: "Audits, findings, and evidence requests, with a temporary link for external auditors." },
      { title: "Personal data", text: "Processing activities, data subject requests with business-day deadlines, and impact assessments." },
      { title: "Vendors", text: "Inherent and residual risk, contracts with security clauses, and a questionnaire by link." },
      { title: "Training", text: "Courses with exams, certificates, and phishing simulations." },
      { title: "Automation", text: "Rules with history, retries, and human approval, plus signed deliveries to other systems." },
    ],
  },
  features: {
    kicker: "What sets CIDSI apart",
    title: "Built to prove, not just to record.",
    label: "What sets CIDSI apart",
    items: [
      { n: "01", title: "Control center", text: "20 metrics grouped by topic, each with its trend, formula, data source, and calculation date; at the top, alerts for leadership and pending decisions.", strong: "Leadership sees where every number comes from." },
      { n: "02", title: "Reports ready to deliver", text: "Choose the type, period, version, and classification; the report is built from the data in Word, PDF, Excel, or print-ready format, and you add recommendations and conclusions.", strong: "Fewer hours building presentations." },
      { n: "03", title: "Verifiable integrity", text: "Every change goes into a log with a sequential stamp and a chained fingerprint; every file keeps its SHA-256 fingerprint and is verified on the server.", strong: "You can prove no one altered records or evidence." },
      { n: "04", title: "Automation with control", text: "Rules that create action plans, notify the owner, escalate to leadership, or send to other systems with signed deliveries. A data change waits for an administrator's approval.", strong: "Follow-up moves on its own; decisions stay yours." },
      { n: "05", title: "AI assistant with sources", text: "Specialists in risk, vulnerabilities, audit, or leadership that separate facts with their source, inferences, and recommendations. It only reads what the person can see and never changes records.", strong: "It can run inside your network, without sending your data to the cloud." },
      { n: "06", title: "Standards and sharing", text: "ISO 27001:2022 and NIST CSF 2.0; KEV and EPSS catalogs, NVD lookups, MITRE ATT&CK, and threat intelligence sharing with STIX 2.1, TAXII, and MISP.", strong: "It speaks the same language as your auditors and your tools." },
      { n: "07", title: "Permissions by area", text: "Administrator, editor, reader, and custom profiles with four access levels in each of the 16 areas, two-step verification, and personal API keys.", strong: "Everyone sees and edits only what applies to them." },
      { n: "08", title: "On your own server", text: "It's installed on your infrastructure and can serve multiple organizations, each with its own isolated database.", strong: "Your security information stays with you." },
    ],
  },
};

export const saas = {
  id: "saas",
  kicker: "DOGUI Software",
  title: "A complete, self-hosted stack of in-house software.",
  text: "Fourteen in-house products covering security, communication, artificial intelligence, and business continuity. They run on your infrastructure or ours, with your data under your control.",
  counters: [
    { value: "14", label: "in-house products" },
    { value: "30+", label: "OSINT modules" },
  ],
  clusters: [
    {
      title: "Security and monitoring",
      count: "4 products",
      label: "DOGUI security and monitoring software",
      items: [
        { icon: "radar", title: "Ciberpatrullaje", text: "More than 30 OSINT intelligence modules that watch GitHub, cloud buckets, Pastebin, and the indexed dark web for your company's exposed data.", strong: "Detects leaked secrets before anyone else finds them." },
        { icon: "onion", title: "DarkWeb IA", text: "OSINT investigation on the dark web: AI refines your search, queries .onion search engines over Tor, filters the results, and reads the pages for you.", strong: "A findings report with suggested pivots. The AI can run on your own machine, without sending the investigation to the cloud." },
        { icon: "bug", title: "Autonomous Pentest", text: "An AI agent plans and runs security tests inside isolated containers, with more than 20 professional tools built in.", strong: "Reusable findings memory and automatic vulnerability reports." },
        { icon: "graduation-cap", title: "Awareness", text: "Awareness platform with video courses, verified progress per lesson, and phishing simulations.", strong: "Monthly executive report and a no-code builder for your own courses." },
      ],
    },
    {
      title: "Communication and AI",
      count: "4 products",
      label: "DOGUI communication and artificial intelligence software",
      items: [
        { icon: "message-warning", title: "WhatsApp Suite", text: "Report suspicious links and files, simulate phishing campaigns, and get answers from Joule, the AI copilot, all inside WhatsApp.", strong: "Creates tickets and automatic alerts without the employee leaving the chat." },
        { icon: "workflow", title: "Houston", text: "AI agents running parallel missions that browse the web, use Gmail, and carry out real tasks, always with your approval before they act.", strong: "They learn from every mission and apply what they learned to future ones." },
        { icon: "database-zap", title: "Dogui IA", text: "A unified interface to chat with any model, local or in the cloud, with RAG search over your own documents.", strong: "Multi-user with roles and permissions, ready for an entire team." },
        { icon: "bot", title: "Cronos", text: "A voice-driven cybersecurity assistant that runs real network scans and narrates what it finds as it goes.", strong: "Audited scope: it blocks commands outside the authorized scope." },
      ],
    },
    {
      title: "Productivity",
      count: "3 products",
      label: "DOGUI productivity software",
      items: [
        { icon: "user-check", title: "CRM", text: "Contacts, companies, deals, and workflows in one place, with open GraphQL and REST APIs to connect it with the rest of your operations.", strong: "Ready to connect with EVA, DOGUI's own assistant." },
        { icon: "file-lock", title: "PDF Toolkit", text: "More than 50 tools to merge, sign, convert, and OCR your documents, without a single file leaving your infrastructure.", strong: "Documented REST API to automate entire workflows." },
        { icon: "scan", title: "Whisper", text: "Voice-to-text dictation and meeting transcription with complete privacy: audio can be processed locally and never leave the device.", strong: "Speaker diarization and a voice-controlled AI agent." },
      ],
    },
    {
      title: "Data and continuity",
      count: "3 products",
      label: "DOGUI data and continuity software",
      items: [
        { icon: "hard-drive", title: "Storage", text: "Your own photo and video cloud, with automatic backup from your phone, facial recognition, and semantic search.", strong: "A private alternative to Google Photos, on your own infrastructure." },
        { icon: "fingerprint", title: "Vault", text: "Self-hosted password manager, compatible with the official Bitwarden apps for browser, desktop, and mobile.", strong: "Real-time sync and a protected admin panel." },
        { icon: "link", title: "Remote", text: "Our own remote desktop, end-to-end encrypted, to provide support or access a computer without relying on TeamViewer or AnyDesk.", strong: "Pairing with a rotating code, just like the commercial tools." },
      ],
    },
  ],
};

// ─── Capítulo 04 · Contacto ────────────────────────────────────────────────

// Puntos de entrada: servicios, sin niveles ni suscripciones.
export const paquetes = {
  id: "como-empezar",
  kicker: "Where to start",
  title: "Pick the service you need and we'll tailor it to your company.",
  items: [
    {
      icon: "scan",
      title: "Assessment",
      text: "To know where you stand and what to fix first.",
      items: ["Executive posture review", "Priority risk map", "30-, 60-, and 90-day plan"],
      cta: "Request a scope",
    },
    {
      icon: "shield-check",
      title: "Protected Operations",
      text: "For companies that need ongoing monitoring, response, and reporting.",
      items: ["SOC/MDR and use cases", "Dark web intelligence and monitoring", "Response automations"],
      cta: "Get a quote",
    },
    {
      icon: "eye",
      title: "Digital exposure",
      text: "To find out whether information, your brand, or employees are exposed on the internet, the dark web, or leak sources.",
      items: [
        "Monitoring of 1 or more domains",
        "Leaked emails and brand mentions",
        "Public Telegram, OSINT, and lookalike domains",
        "Exposed documents, critical alerts, and a monthly report",
      ],
      cta: "Request monitoring",
    },
    {
      icon: "globe-lock",
      title: "Critical Financial",
      text: "For environments with sensitive operations, SPEI/SPID, or demanding audits.",
      items: ["Controls and evidence", "SIEM/SOAR for critical flows", "Continuity and incidents"],
      cta: "Talk to DOGUI",
    },
  ],
};

export const contacto = {
  id: "contacto",
  kicker: "Contact",
  title: "Tell us what you want to protect and we'll scope the first engagement.",
  text: "Book a call to review risks, priorities, and which service to activate first. We can start with an assessment, a one-off project, or ongoing operations.",
  form: {
    honeypot: "Website",
    name: "Name",
    company: "Company",
    email: "Email",
    service: "Service of interest",
    servicePlaceholder: "Select an option",
    groups: [
      { label: "Managed services", options: ["SOC / MDR", "Pentesting / Red Team", "Incident response", "Digital forensics / Fraud investigation", "GRC / Compliance", "DOGUI vCISO", "Automations"] },
      {
        label: "Products and platforms",
        options: ["Threat Exposure Monitoring / Dark Web", "ISMS / CIDSI", "DOGUI Awareness", "SMB / WhatsApp Security Assistant", "DOGUI Software"],
      },
      { label: "Financial sector", options: ["SPEI / SPID"] },
    ],
    phone: "Phone or WhatsApp (optional)",
    size: "Company size",
    sizePlaceholder: "Select",
    sizes: ["1 to 10 people", "11 to 50 people", "51 to 250 people", "More than 250 people"],
    urgency: "How urgent is it?",
    urgencies: ["I want information", "In the next few weeks", "This week", "I have an incident right now"],
    message: "Message",
    messagePlaceholder: "Tell us about your need, urgency, or context",
    consentBefore: "I have read the ",
    consentLink: "Privacy Notice",
    consentAfter: " and agree that DOGUI may use my data to handle my request.",
    marketing: "I want to receive threat alerts, news, and invitations from DOGUI (optional).",
    privacyMore: "Full Privacy Notice",
    submit: "Send request",
    note: "We'll reach out to understand your situation and prepare your quote: every proposal is built around your company's scope.",
    sending: "Sending request…",
    success: "Done: we received your request and DOGUI will contact you.",
    fallback: "We couldn't send the form from the site, so we opened your email app with the details ready for you to send.",
    booking: "Book a 30-minute call",
    // Opción que preselecciona el botón «Reportar incidente».
    incidentService: "Incident response",
    // Correo de respaldo (si la API no responde) y datos extra que viajan en el mensaje.
    mail: {
      incident: "[INCIDENT] ",
      subject: "DOGUI request - ",
      defaultService: "Cybersecurity",
      name: "Name",
      company: "Company",
      email: "Email",
      phone: "Phone/WhatsApp",
      size: "Size",
      urgency: "Urgency",
      service: "Service",
      marketing: "Accepts communications",
      yes: "yes",
      no: "no",
      message: "Message",
      defaultMessage: "I'd like DOGUI to contact me to define the scope.",
    },
  },
};

export const footer = {
  text: "Cybersecurity services, automation, and specialized financial consulting.",
  link: { label: "Book your assessment", href: "#contacto" },
  legal: [
    { label: "Privacy Notice", path: "privacidad/" },
    { label: "Terms of Use", path: "terminos/" },
    { label: "SMB checklist", path: "checklist/" },
  ],
};

// ── Incidente en curso ───────────────────────────────────────────────────
export const incident = {
  title: "Under attack right now?",
  text: "Ransomware, a taken-over account, or fraud in progress: mark it as an incident and we'll handle it as a priority. In the meantime, disconnect affected devices from the network without shutting them down or deleting anything, to preserve the evidence.",
  cta: "Report an incident",
  call: "Call now",
  whatsapp: "WhatsApp",
};

export const whatsapp = {
  label: "Message us on WhatsApp",
  message: "Hi DOGUI, I'd like information about cybersecurity for my company.",
  incidentMessage: "Hi DOGUI, I have a security incident in progress and I need help.",
};

// ── Herramientas gratuitas (se calculan en el navegador) ─────────────────
export const recursos = {
  id: "herramientas",
  kicker: "Free for your company",
  title: "Check where your company stands today.",
  text: "Quick tools, no sign-up. Your answers are calculated in your browser: they are not sent to DOGUI.",
  tabs: ["Self-assessment", "Where do I start?", "Email check"],
  quiz: {
    title: "2-minute self-assessment",
    text: "10 questions about the practices that prevent the most incidents at a small business.",
    answers: [
      { label: "Yes", points: 10 },
      { label: "Partly", points: 5 },
      { label: "No / I don't know", points: 0 },
    ],
    questions: [
      { q: "Do all email and cloud accounts require a second factor (MFA) in addition to the password?", fix: "Turn on MFA for email, cloud, and banking: it's the measure that stops the most account attacks.", service: "Ransomware Readiness", option: "SMB / WhatsApp Security Assistant" },
      { q: "Do you have automatic backups off your network, and have you tested restoring them in the last 3 months?", fix: "Keep backups off the network and test restoring them: that's what saves you from ransomware.", service: "Ransomware Readiness", option: "SMB / WhatsApp Security Assistant" },
      { q: "Do your computers and systems update automatically?", fix: "Automate updates for the operating system, browser, and critical software.", service: "Exposure Scan", option: "SMB / WhatsApp Security Assistant" },
      { q: "Has your team received anti-phishing and fraud training in the past year?", fix: "Train your team with short simulations: people are the most common way in.", service: "DOGUI Awareness", option: "DOGUI Awareness" },
      { q: "Do you know who has access to which systems, and do you remove access when someone leaves?", fix: "Build an access inventory and an onboarding and offboarding process.", service: "Compliance Lite", option: "GRC / Compliance" },
      { q: "Does your domain have SPF and DMARC to keep others from spoofing your emails?", fix: "Set up SPF, DKIM, and DMARC so no one can send emails pretending to be you.", service: "Email Security Check", option: "Threat Exposure Monitoring / Dark Web" },
      { q: "Do you check whether your company's emails or passwords show up in data leaks?", fix: "Monitor leaks of emails and passwords so you can change them before they're used.", service: "DOGUI Threat Exposure Monitoring", option: "Threat Exposure Monitoring / Dark Web" },
      { q: "Do all computers have managed antivirus or EDR, and does someone review their alerts?", fix: "Protect every device with managed EDR and have someone handle its alerts.", service: "Managed SOC / MDR", option: "SOC / MDR" },
      { q: "Do you have a written plan for what to do and who to call during an incident?", fix: "Write a one-page response plan: who decides, who to call, and what to isolate.", service: "Incident response", option: "Incident response" },
      { q: "Does someone monitor security continuously and report risks to leadership?", fix: "Assign a security lead, in-house or external, who reports risks to leadership.", service: "DOGUI vCISO", option: "DOGUI vCISO" },
    ],
    levels: [
      { min: 70, label: "Solid foundation", text: "You have solid practices. The next step is continuous monitoring and measurement." },
      { min: 40, label: "In progress", text: "You've made progress, but there are gaps an attacker could exploit. Prioritize the ones below." },
      { min: 0, label: "High risk", text: "Your company is exposed to the most common attacks. Start with the three items below." },
    ],
    result: "Your result",
    gaps: "What to fix first",
    cta: "I want my full assessment",
    restart: "Start over",
    note: "Indicative result; it does not replace a professional assessment.",
    // Mensaje que llena el formulario: {score}, {level} y {items}.
    summary: "My self-assessment on the site: {score}/100 ({level}).",
    pending: " Open items: {items}.",
  },
  selector: {
    title: "Where do I start?",
    text: "Three questions and we'll tell you which service to start with.",
    steps: [
      { id: "size", q: "How many people work at your company?", options: ["1 to 10", "11 to 50", "51 to 250", "More than 250"] },
      {
        id: "worry",
        q: "What worries you most today?",
        options: [
          "My team falling for scams or phishing",
          "Emails, passwords, or data getting leaked",
          "Meeting client, audit, or ISO 27001 requirements",
          "Detecting and responding to attacks around the clock",
          "Protecting financial operations (SPEI/SPID)",
          "Investigating fraud or an incident that already happened",
        ],
      },
      { id: "team", q: "Who handles security today?", options: ["No one, or the owner", "Someone in IT who isn't a specialist", "A security team"] },
    ],
    result: "We recommend starting with",
    plus: "And for leadership",
    cta: "Get a quote for this recommendation",
    restart: "Change answers",
    // Mensaje que llena el formulario: {main}, {plus}, {size} y {worry}.
    message: "I'm interested in: {main}{plus}. Company of {size} people; main concern: {worry}.",
    // Servicio que recomienda cada respuesta (tools.js elige la clave) y su opción del formulario.
    picks: {
      awareness: { title: "DOGUI Awareness", text: "Hands-on courses, microlearning, phishing simulations, assessments, and certificates to reduce human risk.", option: "DOGUI Awareness" },
      exposure: { title: "DOGUI Threat Exposure Monitoring", text: "Monitoring of leaks, the dark web, the deep web, Telegram, and digital exposure.", option: "Threat Exposure Monitoring / Dark Web" },
      compliance: { title: "Compliance Lite", text: "Organizes basic ISO 27001, risk matrix, policies, assets, owners, evidence, and progress.", option: "GRC / Compliance" },
      cidsi: { title: "CIDSI", text: "Our own platform for running security, risk, and compliance: 16 areas, a control center, verifiable evidence, and reports.", option: "ISMS / CIDSI" },
      whatsapp: { title: "DOGUI WhatsApp Security Assistant", text: "Your employees report links, fake emails, odd files, and fraud attempts through WhatsApp, and get internal alerts.", option: "SMB / WhatsApp Security Assistant" },
      soc: { title: "Managed SOC / MDR", text: "Monitoring, triage, investigation, and coordinated response for devices, cloud, email, identity, and network.", option: "SOC / MDR" },
      spei: { title: "SPEI/SPID consulting", text: "Controls, traceability, monitoring, and continuity for payment flows and financial operations.", option: "SPEI / SPID" },
      forense: { title: "DOGUI Forensics", text: "Digital forensics and fraud investigation: we preserve the evidence, reconstruct the facts, and deliver a clear report.", option: "Digital forensics / Fraud investigation" },
      diagnostico: { title: "Assessment", text: "To know where you stand and what to fix first.", option: "" },
      vciso: { title: "DOGUI vCISO", text: "Cybersecurity leadership without hiring an in-house CISO: assessment, roadmap, risk, policies, and reports for leadership.", option: "DOGUI vCISO" },
    },
  },
  email: {
    title: "Email check",
    text: "Enter your company's domain and we'll check whether it has SPF and DMARC, the settings that keep anyone from sending emails pretending to be you.",
    label: "Your company's domain",
    placeholder: "yourcompany.com",
    submit: "Check",
    checking: "Checking public records…",
    invalid: "Enter a valid domain, for example yourcompany.com",
    failed: "We couldn't query DNS right now. Please try again in a few minutes.",
    note: "It only queries public DNS records, through Cloudflare's DNS. DKIM requires knowing your provider's selector: we check it in the full assessment.",
    cta: "I want a thorough review",
    ctaService: "Threat Exposure Monitoring / Dark Web",
    // {domain}: el dominio revisado.
    ctaMessage: "I want a thorough review of email for {domain} (SPF, DKIM, and DMARC).",
    status: { ok: "Good", warn: "Needs work", bad: "Risk" },
    // Resultado de cada revisión: [título, explicación].
    checks: {
      mx: ["Receives email", "The domain has mail servers (MX)."],
      noMx: ["No mail servers", "We didn't find MX records: if you use this domain for email, check its configuration."],
      noSpf: ["No SPF", "Anyone could send emails on behalf of your domain without servers detecting it."],
      dupSpf: ["Duplicate SPF", "There's more than one SPF record, which breaks verification. Keep only one."],
      hardSpf: ["Strict SPF", "Only authorized servers can send for your domain (-all)."],
      softSpf: ["Soft SPF", "You have SPF, but in soft mode (~all): unauthorized emails are flagged, not rejected."],
      openSpf: ["Permissive SPF", "Your SPF allows almost any sender (?all, +all, or no closing mechanism)."],
      noDmarc: ["No DMARC", "There's no DMARC policy: emails spoofing your domain can land in the inbox."],
      reject: ["DMARC set to reject", "Emails spoofing your domain are rejected (p=reject)."],
      quarantine: ["DMARC set to quarantine", "Emails spoofing your domain are sent to spam (p=quarantine)."],
      none: ["DMARC only monitors", "Your DMARC is in monitoring mode (p=none): it doesn't block spoofing yet."],
      noRua: ["DMARC without reports", "You don't receive reports (rua): you won't know who is trying to send in your name."],
    },
  },
  report: {
    title: "This is what an executive report looks like",
    text: "You get findings with evidence, their risk level, and what to do, in plain language for leadership.",
    badge: "Example with fictitious data",
    company: "Example Company, Inc.",
    period: "Executive report · Exposure monitoring",
    risk: "Overall risk",
    riskValue: "Medium",
    head: ["Finding", "Risk", "What to do"],
    rows: [
      ["Password for a corporate email account found in a public leak", "High", "Change it, sign out of open sessions, and turn on MFA"],
      ["Domain similar to the company's registered this month", "Medium", "Monitor it and prepare the takedown request"],
      ["DMARC in monitoring mode only", "Low", "Move to quarantine after reviewing senders"],
    ],
  },
  checklist: {
    title: "Cybersecurity checklist for small and midsize businesses",
    text: "20 items to review with your team. Print it or save it as a PDF.",
    cta: "Open checklist",
  },
};

// Checklist imprimible (página /checklist/).
export const checklist = {
  title: "Cybersecurity checklist for small and midsize businesses",
  lede: "Basic practices that prevent most incidents at small and midsize companies. Check off what you already have and start with what's missing.",
  print: "Print or save as PDF",
  groups: [
    {
      title: "Accounts and access",
      items: [
        "MFA turned on for the company's email, cloud, banking, and social media.",
        "Unique passwords and a password manager for the team.",
        "Individual accounts for every employee (no shared users).",
        "Access removed the same day someone leaves the company.",
      ],
    },
    {
      title: "Email and domain",
      items: [
        "SPF, DKIM, and DMARC set up on the domain.",
        "Email filtering with protection against phishing and dangerous attachments.",
        "A clear channel to report suspicious emails or messages.",
      ],
    },
    {
      title: "Devices and systems",
      items: [
        "Automatic updates on computers, phones, and servers.",
        "Antivirus or EDR on every device, with someone handling its alerts.",
        "Encrypted laptop drives and automatic screen lock.",
        "Inventory of devices, systems, and cloud services.",
      ],
    },
    {
      title: "Backups and continuity",
      items: [
        "Automatic backups with one copy off the network.",
        "A restore test at least every three months.",
        "A list of critical systems and how long the company can operate without them.",
      ],
    },
    {
      title: "People",
      items: [
        "Short anti-phishing and fraud training at least once a year.",
        "A double-check rule for payments, bank account changes, and wire transfers.",
        "A simple policy for using devices, WhatsApp, and AI tools.",
      ],
    },
    {
      title: "Monitoring and response",
      items: [
        "Regular checks for company emails and passwords in data leaks.",
        "A one-page plan: who decides, who to call, and what to isolate during an incident.",
        "A security lead, in-house or external, who reports risks to leadership.",
      ],
    },
  ],
  cta: "Want us to review it with you?",
  ctaLink: "Book an assessment",
};

// ── Preguntas frecuentes y glosario ──────────────────────────────────────
export const faq = {
  id: "preguntas",
  kicker: "Frequently asked questions",
  title: "What people ask us before getting started.",
  items: [
    {
      q: "Do I need an IT or security team?",
      a: "No. Many DOGUI services are designed for small businesses without a SOC or help desk: we monitor, alert you, and tell you what to do in plain language. If you have an IT team, we work with them.",
    },
    {
      q: "I already have antivirus. Isn't that enough?",
      a: "Antivirus protects computers, but it won't tell you if your emails or passwords show up in a leak, if someone registers a domain that looks like yours to trick your customers, or if an employee falls for a WhatsApp scam. That's why we combine monitoring, training, and response.",
    },
    {
      q: "How much does it cost?",
      a: "It depends on the scope: number of people, domains, devices, and services you need. After a call to understand your situation, we send you a tailored quote.",
    },
    {
      q: "How do we get started?",
      a: "With a call to review your situation and priorities. Then you receive a proposal with scope and deliverables. You can start with an assessment, a one-off project, or ongoing operations.",
    },
    {
      q: "What do I get?",
      a: "It depends on the service. With exposure monitoring, for example, you get alerts on critical findings with evidence, a risk level per finding, recommendations, and an executive report.",
    },
    {
      q: "What do you do if we're attacked?",
      a: "We handle the incident: containment, root-cause analysis, and an improvement plan so it doesn't happen again. If it's happening right now, select «I have an incident right now» in the form.",
    },
    {
      q: "Does it work over WhatsApp?",
      a: "Yes. With DOGUI WhatsApp Security Assistant, your employees report links, emails, files, and scams from the channel they already use, and DOGUI Awareness delivers training and assessments there too.",
    },
    {
      q: "What should I do if I suspect fraud or someone on my team?",
      a: "Don't delete anything, don't turn off devices, and don't confront the person: any of those can destroy evidence. Contact us first; we preserve the information and work with your attorneys.",
    },
    {
      q: "What do you do with my company's information?",
      a: "We handle it confidentially and in accordance with our Privacy Notice. The scope and confidentiality rules for each service are set out in writing in the proposal and the contract.",
    },
    {
      q: "Do you work with regulated companies or the financial sector?",
      a: "Yes: we support ISO 27001 and PCI DSS compliance, and we provide specialized consulting for SPEI and SPID participants.",
    },
  ],
  glossaryTitle: "Quick glossary",
  glossary: [
    ["SOC", "Security operations center: a team that watches alerts around the clock."],
    ["MDR", "Managed detection and response: the SOC doesn't just alert you, it also contains the attack."],
    ["EDR", "Advanced protection for computers that detects suspicious behavior, not just known viruses."],
    ["TEM", "Exposure monitoring: checking whether your data, emails, or brand show up in leaks or on the dark web."],
    ["SIEM", "A system that collects logs from your devices and services to detect attacks."],
    ["SOAR", "Response automation: automatic actions when an alert fires (block, open a ticket, notify)."],
    ["vCISO", "External security executive: security leadership and planning without hiring someone full-time."],
    ["ISMS", "Information security management system: the structured method ISO 27001 requires."],
    ["CIDSI", "DOGUI's own software for running the ISMS: controls, evidence, risks, and metrics."],
    ["MFA", "Second authentication factor: a code or app in addition to your password."],
    ["SPF · DKIM · DMARC", "Domain records that keep anyone from sending emails pretending to be your company."],
    ["Phishing", "A scam by email, WhatsApp, or text message to steal passwords, data, or money."],
    ["Ransomware", "An attack that encrypts your information and demands a ransom to give it back."],
    ["ISO 27001 · PCI DSS", "Security standards: the first for information in general, the second for card data."],
    ["SPEI · SPID", "Banxico's electronic payment systems in Mexican pesos and US dollars."],
    ["Forensic image", "An exact copy of a drive or phone, so it can be analyzed without touching the original."],
    ["Hash", "A file's digital fingerprint: if a single bit changes, the fingerprint changes. That's how we prove a copy is identical."],
    ["Chain of custody", "A record of who had the evidence, when, and what they did with it."],
    ["BEC", "Business email compromise: impersonating or breaking into a company email account to divert payments."],
    ["eDiscovery", "Searching, organizing, and reviewing emails and electronic documents for a legal case."],
  ],
};

// Imágenes fijas de la experiencia 3D, una por capítulo. Se ven en el modo estático
// (reducir movimiento, sin WebGL, sin JS); el texto alternativo describe la escena.
export const renders = {
  hero: "Laptop with an orange tunnel of light on the screen, the entrance to the perimeter",
  detectar: "Detection radar with findings marked in orange",
  responder: "A SOC's wall of monitors with alert dashboards, between server racks",
  automatizar: "Automation flow: alert, playbook gear, and containment shield connected",
  contacto: "DOGUI 3D logo on a black plate, surrounded by digital evidence",
};
