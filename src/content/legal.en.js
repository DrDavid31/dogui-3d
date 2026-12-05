// Versión en inglés (EE. UU.) del aviso de privacidad y los términos de uso. Es una
// traducción de cortesía de legal.js: los datos del responsable (razón social, domicilio,
// correo) se toman de ahí, así que solo se capturan una vez.
import { legal as es } from "./legal.js";

const dateEn = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export const legal = { ...es, updated: dateEn(es.updatedISO) };

const who = (L) => `${L.owner}${L.address ? `, with its address at ${L.address}` : ""}`;

/** Short privacy notice (art. 16, section II): shown next to the form. */
export const privacyShort = (L) =>
  `${who(L)} is responsible for the data you give us in this form (name, company, email, optional phone, company size, service, urgency, and message). We use it to handle your request and prepare your assessment or quote; with your permission, also to send you news. You can limit its use or opt out of the optional purposes by writing to ${L.privacyEmail}.`;

/**
 * Full Privacy Notice. Each section: { id, h, body: [blocks] } where a block is a
 * paragraph (string) or { list: [...] } / { h: "subheading" }.
 */
export const privacy = (L, { phone } = {}) => ({
  title: "Full Privacy Notice",
  lede: `How ${L.owner} handles the personal data it collects through this site, by email, WhatsApp, and phone calls, and in its business relationship with clients. This is a courtesy translation; the Spanish version is the legally binding one.`,
  sections: [
    {
      id: "responsable",
      h: "1. Data controller",
      body: [
        `${who(L)} («DOGUI» or «we») is responsible for processing your personal data under Mexico's Federal Law on the Protection of Personal Data Held by Private Parties (LFPDPPP), published in the Official Gazette of the Federation on March 20, 2025 (last amended on November 14, 2025).`,
        `DOGUI's privacy team handles everything related to your data at ${L.privacyEmail}${phone ? ` and at ${phone}` : ""}.`,
      ],
    },
    {
      id: "datos",
      h: "2. Personal data we process",
      body: [
        { h: "Data you give us" },
        {
          list: [
            "Identification and contact details: name, company, job title (if you provide it), email address, and, optionally, phone or WhatsApp number.",
            "Details of your request: company size, service of interest, urgency level, and the message you write.",
            "If you hire us: contact details for the people in charge of the project and billing information (legal name, tax ID (RFC), tax address, tax regime, and email for invoices).",
          ],
        },
        { h: "Data generated when you use the site" },
        {
          list: [
            "Technical browsing data (IP address, browser, date and time, pages requested) that the hosting provider logs for security and operations.",
            "On DOGUI's own domain, basic analytics with a pseudonymous identifier stored in your browser (see section 9). We do not use advertising or third-party cookies.",
          ],
        },
        { h: "Free tools" },
        "The self-assessment and the service finder are calculated in your browser: your answers are not sent to DOGUI unless you choose to copy the result into the contact form. The email check queries public DNS records for the domain you enter (not for individuals) through a public DNS service.",
        { h: "Sensitive and financial data" },
        "We do not request sensitive personal data (for example, about health, origin, beliefs, or sexual orientation). Please do not include it in your messages. The site does not collect financial or asset data; if it were ever required to provide a service, we will ask for your express consent, as required by article 7 of the LFPDPPP.",
        "This site is intended for businesses and professionals; we do not knowingly collect data from anyone under 18.",
      ],
    },
    {
      id: "finalidades",
      h: "3. How we use your data",
      body: [
        { h: "Necessary (primary) purposes" },
        {
          list: [
            "Handling your request and getting in touch with you.",
            "Understanding your needs and preparing an assessment, a proposal, or a quote.",
            "Scheduling and holding calls or meetings.",
            "If you hire us: entering into, performing, and managing the contractual relationship, providing support, sending you reports, and invoicing.",
            "Responding to your rights requests and complying with legal obligations.",
            "Protecting the site and preventing fraud, abuse, or automated submissions (spam).",
          ],
        },
        { h: "Optional (secondary) purposes" },
        "Only with your permission, which you can give by checking the box on the form:",
        {
          list: [
            "Sending you newsletters, threat alerts, news, and invitations to events or webinars.",
            "Inviting you to satisfaction surveys or market research.",
            "Measuring site usage statistically to improve it.",
          ],
        },
        `If you don't want us to use your data for these purposes, leave the box unchecked or write to us at any time at ${L.privacyEmail} with the subject «Secondary purposes». Every informational email includes a way to unsubscribe. Opting out does not affect the services you request from us or hire us for.`,
        { h: "Legal basis (for those covered by the GDPR or other international laws)" },
        "We process your data to take pre-contractual steps or perform a contract (necessary purposes), to comply with legal obligations, based on our legitimate interest in the security of the site, and, for the optional purposes, with your consent, which you can withdraw whenever you want.",
      ],
    },
    {
      id: "limitar",
      h: "4. How to limit the use or disclosure of your data",
      body: [
        {
          list: [
            `Write to ${L.privacyEmail} asking us to limit the use of your data or to add you to our exclusion list so you don't receive communications.`,
            "Turn off site analytics from section 9 of this notice. We also honor your browser's Global Privacy Control and «Do Not Track» signals.",
            "If you are a consumer in Mexico, you can sign up for PROFECO's Public Registry to Avoid Advertising (REPEP).",
          ],
        },
      ],
    },
    {
      id: "arco",
      h: "5. ARCO rights and withdrawal of consent",
      body: [
        "You have the right to know what data we hold about you and how we use it (Access), to ask us to correct it (Rectification), to have it deleted (Cancellation), and to object to its use for specific purposes (Opposition). You can also withdraw the consent you gave us at any time, without retroactive effect.",
        { h: "How to submit your request" },
        `Send an email to ${L.privacyEmail} with the subject «ARCO Rights» that includes, in accordance with article 28 of the LFPDPPP:`,
        {
          list: [
            "Your name and an address or email to receive the response.",
            "A copy of your official ID or, if a representative is acting for you, the document proving their authority and their identity.",
            "A clear description of the data regarding which you want to exercise your right (except for access requests) and of the right you are exercising.",
            "Any other information that helps us locate your data. If you request a correction, state what should be corrected and attach supporting documentation.",
          ],
        },
        { h: "Deadlines and cost" },
        "We will send you our response within a maximum of 20 days from the date we receive your request; if it is granted, we will carry it out within the following 15 days. These deadlines may be extended once for an equal period when justified by the case (article 31). Exercising your rights is free of charge; only reproduction or shipping costs may apply (article 34).",
        "In some cases we may not be able to delete your data or stop processing it, for example when a law requires us to keep it or it is necessary to perform a current contract with you. If so, we will explain this in our response.",
      ],
    },
    {
      id: "transferencias",
      h: "6. Who we share your data with",
      body: [
        "We do not sell or rent your personal data, nor do we share it with third parties for advertising purposes.",
        "To operate, we rely on providers (processors) that handle data on our behalf, solely to provide their service to us and under confidentiality and security obligations:",
        {
          list: [
            "Site hosting: GitHub Pages (GitHub, Inc., United States).",
            "DOGUI's email and work tools.",
            "Messaging and online scheduling, when you choose to use them to contact us (for example, Meta's WhatsApp or a booking service).",
            "Public DNS service used by the email check (Cloudflare, Inc.).",
          ],
        },
        "We will only transfer your data to third parties without your consent in the cases permitted by article 36 of the LFPDPPP, such as when required by law or by a competent authority, when necessary for a contract entered into in your interest, or to establish, exercise, or defend a right in legal proceedings. With every transfer, we will provide this notice to the recipient (article 35).",
        "Some providers are located outside Mexico. When your data leaves your country, we work with providers that offer contractual data protection safeguards, such as standard contractual clauses where the applicable law requires them.",
      ],
    },
    {
      id: "conservacion",
      h: "7. How long we keep your data",
      body: [
        "If you don't hire us, we keep the data from your request for up to 24 months from our last contact, to follow up on your proposal. If you hire us, we keep it for the duration of the business relationship and afterward for the periods required by tax and commercial laws. When that period ends, we block it and securely delete it.",
      ],
    },
    {
      id: "seguridad",
      h: "8. Security of your data",
      body: [
        "We apply administrative, technical, and physical security measures to protect your data against damage, loss, alteration, destruction, or unauthorized use, access, or processing (article 18), including encryption in transit (HTTPS), access limited to the staff who need it, and multi-factor authentication on our accounts. Everyone involved in processing keeps it confidential, even after their relationship with DOGUI ends (article 20).",
        "If a security breach occurs that significantly affects your property or moral rights, we will inform you immediately so you can take action (article 19).",
      ],
    },
    {
      id: "cookies",
      h: "9. Cookies and tracking technologies",
      body: [
        "This site does not use advertising cookies or third-party tracking tools (such as social media pixels or Google Analytics), and its fonts are served from the site itself.",
        "We use your browser's local storage only to: (a) remember whether you turned off analytics and (b) on DOGUI's own domain, store a pseudonymous identifier to measure visits, clicks on contact buttons, and technical errors. We do not use it to identify you, and we do not share it.",
        { measure: true },
      ],
    },
    {
      id: "internacional",
      h: "10. If you live outside Mexico",
      body: [
        "We recognize the rights granted to you by the law of your country and handle them through the same channel (section 5):",
        {
          list: [
            "European Union, European Economic Area, and United Kingdom (GDPR): access, rectification, erasure, restriction, portability, objection, and withdrawal of consent, and the right to lodge a complaint with the supervisory authority in your country.",
            "California and other U.S. states with privacy laws (such as the CCPA/CPRA): the right to know what data we process, and to access, correct, delete, and port your data, and not to be discriminated against for exercising your rights. We do not sell or share personal data for cross-context behavioral advertising, and we honor the Global Privacy Control signal. You may act through an authorized agent.",
            "Brazil (LGPD), Colombia, Argentina, Chile, Peru, and other countries: the rights provided by your local law.",
          ],
        },
        "We do not make decisions with legal effects on you based solely on automated processing. The results of the free tools are for guidance only.",
      ],
    },
    {
      id: "autoridad",
      h: "11. Authority",
      body: [
        "If you believe your right to data protection has been violated, you can file a rights protection proceeding with the Secretariat of Anti-Corruption and Good Governance, the competent authority under the LFPDPPP. The request must be filed within 15 days after the date we send you our response or, if you don't receive one, after the deadline to respond has expired (article 40).",
      ],
    },
    {
      id: "cambios",
      h: "12. Changes to this notice",
      body: [
        "We will post any changes on this page, along with the date of the last update. If a change is substantial, we will also notify the people in our records by email. If we wanted to use your data for a new purpose, we will ask for your consent again (article 11).",
      ],
    },
  ],
});

/** Site Terms of Use. */
export const terms = (L) => ({
  title: "Site Terms of Use",
  lede: "Conditions for browsing this site and using its free tools. This is a courtesy translation; the Spanish version is the legally binding one.",
  sections: [
    {
      id: "aceptacion",
      h: "1. Acceptance",
      body: [`By using this site, you accept these terms and the Privacy Notice. The site is operated by ${who(L)}.`],
    },
    {
      id: "contenido",
      h: "2. Information, not a binding offer",
      body: [
        "The content of the site describes DOGUI's services and products for informational purposes. Prices are set by quote according to each company's scope; no section of the site constitutes a binding offer. Each service is formalized with a proposal and a contract that define scope, deliverables, and term.",
      ],
    },
    {
      id: "herramientas",
      h: "3. Free tools",
      body: [
        "The self-assessment, the service finder, the email check, and the checklist are for guidance only: they do not replace a professional assessment or guarantee your company's security.",
        "Only use the email check with your company's domains or domains you are authorized to review. It only queries public DNS records; it does not perform intrusive tests.",
      ],
    },
    {
      id: "uso",
      h: "4. Permitted use",
      body: [
        "You may not attempt to breach, aggressively scan, or overload the site, or use the forms to send spam, malicious code, or unlawful content.",
        `If you find a vulnerability, please report it responsibly to ${L.privacyEmail}; we would appreciate it if you did not disclose it until we have fixed it.`,
      ],
    },
    {
      id: "propiedad",
      h: "5. Intellectual property",
      body: [
        "The DOGUI brand and logo, and the text, design, illustrations, and 3D models on this site belong to DOGUI or are used with permission. They may not be reproduced or used for commercial purposes without written permission. Third-party trademarks mentioned belong to their respective owners.",
      ],
    },
    {
      id: "terceros",
      h: "6. Third-party links and services",
      body: [
        "Some links lead to third-party sites or services (for example, messaging or online scheduling), which are governed by their own terms and privacy notices.",
      ],
    },
    {
      id: "responsabilidad",
      h: "7. Liability",
      body: [
        "We strive to keep the site's information accurate and available, but it may contain errors or change without notice. To the extent permitted by law, DOGUI is not liable for damages arising from the use of the site or its free tools. This does not limit the rights granted to you by consumer protection laws or the obligations DOGUI assumes under a contract.",
      ],
    },
    {
      id: "ley",
      h: "8. Governing law",
      body: [
        "These terms are governed by the federal laws of the United Mexican States. Any dispute will be resolved before the competent courts of DOGUI's domicile in Mexico, unless a law applicable to you provides otherwise.",
      ],
    },
    {
      id: "cambios",
      h: "9. Changes",
      body: ["We may update these terms; the current version is the one posted on this page, with its update date."],
    },
  ],
});
