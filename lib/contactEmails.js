// Branded HTML emails for the contact form (site colours: navy #0f172a, green #55e6a5, yellow #facc15).
// The header is navy because the logo text is white.
// Email clients ignore <style> and modern CSS, so everything is table-based with inline styles.
// All visitor values passed in here must already be HTML-escaped.

const SITE = "https://gdac.dev";
const C = {
  page: "#eef2f6",
  dark: "#02050a",
  card: "#ffffff",
  text: "#0f172a",
  muted: "#64748b",
  border: "#e2e8f0",
  green: "#55e6a5",
  greenDark: "#10b981",
  yellow: "#facc15",
};

function layout({ preheader, heading, body, footer }) {
  return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:${C.page};">
<span style="display:none;max-height:0;overflow:hidden;opacity:0;">${preheader}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};padding:24px 12px;">
<tr><td align="center">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${C.card};border-radius:14px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;">
    <tr><td style="background:${C.text};padding:22px 28px;">
      <a href="${SITE}" style="text-decoration:none;">
        <img src="${SITE}/images/logo.png" width="130" alt="GDACTECH" style="display:block;border:0;width:130px;height:auto;">
      </a>
    </td></tr>
    <tr><td style="height:4px;line-height:4px;font-size:0;background:${C.green};">&nbsp;</td></tr>
    <tr><td style="padding:32px 28px 8px;">
      <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:${C.text};">${heading}</h1>
      ${body}
    </td></tr>
    <tr><td style="padding:24px 28px 28px;border-top:1px solid ${C.border};font-size:12px;line-height:1.6;color:${C.muted};">
      ${footer}
    </td></tr>
  </table>
</td></tr>
</table>
</body></html>`;
}

const button = (href, label) =>
  `<a href="${href}" style="display:inline-block;background:${C.green};color:${C.dark};font-weight:bold;font-size:15px;text-decoration:none;padding:12px 24px;border-radius:8px;">${label}</a>`;

/** Email to Arsene with the visitor's message. */
const OWNER_COPY = {
  en: {
    name: "Name",
    email: "Email",
    subject: "Subject",
    language: "Language",
    languageValue: "English",
    reply: (name) => `Reply to ${name}`,
    preheader: (name) => `New message from ${name}`,
    heading: "New message from your portfolio",
    footer: (link) => `Sent from the contact form at ${link} (English version). Replying to this email goes straight to the visitor.`,
    mailSubject: (name, subject) =>
      subject ? `Portfolio Contact: ${subject} — from ${name}` : `Portfolio Contact Form submission from ${name}`,
  },
  fr: {
    name: "Nom",
    email: "E-mail",
    subject: "Objet",
    language: "Langue",
    languageValue: "Français",
    reply: (name) => `Répondre à ${name}`,
    preheader: (name) => `Nouveau message de ${name}`,
    heading: "Nouveau message depuis votre portfolio",
    footer: (link) => `Envoyé depuis le formulaire de contact de ${link} (version française). Répondre à cet e-mail écrit directement au visiteur.`,
    mailSubject: (name, subject) =>
      subject ? `Contact Portfolio : ${subject} — de ${name}` : `Nouveau message du formulaire de contact de ${name}`,
  },
};

/** Subject line of the email to Arsene, in the visitor's language. Values must be plain one-line text. */
export const ownerSubject = ({ name, subject, locale }) =>
  OWNER_COPY[locale === "en" ? "en" : "fr"].mailSubject(name, subject);

/**
 * Email to Arsene with the visitor's message. It is written in the language the visitor was
 * using on the site, which also tells Arsene which language to reply in.
 */
export function ownerEmail({ name, email, subject, message, locale }) {
  const o = OWNER_COPY[locale === "en" ? "en" : "fr"];
  const row = (label, value, shaded) =>
    `<tr${shaded ? ` style="background:#f8fafc;"` : ""}>
      <td style="padding:10px 12px;font-weight:bold;color:${C.text};width:110px;vertical-align:top;font-size:14px;">${label}</td>
      <td style="padding:10px 12px;color:#334155;font-size:14px;line-height:1.6;">${value}</td>
    </tr>`;

  const body = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.border};border-radius:8px;border-collapse:separate;">
      ${row(o.name, name)}
      ${row(o.email, `<a href="mailto:${email}" style="color:${C.greenDark};">${email}</a>`, true)}
      ${subject ? row(o.subject, subject) : ""}
      ${row(o.language, o.languageValue, !subject)}
    </table>
    <div style="margin:20px 0;padding:16px 18px;background:#f8fafc;border-left:4px solid ${C.yellow};border-radius:4px;color:#334155;font-size:15px;line-height:1.7;">${message}</div>
    <p style="margin:0 0 8px;">${button(`mailto:${email}`, o.reply(name))}</p>`;

  return layout({
    preheader: o.preheader(name),
    heading: o.heading,
    body,
    footer: o.footer(`<a href="${SITE}" style="color:${C.greenDark};">gdac.dev</a>`),
  });
}

const COPY = {
  en: {
    subject: "I received your message. Thank you!",
    heading: (name) => `Thank you, ${name}!`,
    intro:
      "Your message has reached me. I read every message personally and will get back to you as soon as possible, usually within 24 to 48 hours.",
    meanwhile: "In the meantime, you can look at my recent projects or download my CV:",
    cta: "Visit my portfolio",
    signoff: "Best regards,",
    role: "Fullstack Developer & Odoo Specialist",
    footer:
      "You receive this email because this address was entered in the contact form on gdac.dev. If that wasn't you, you can ignore it.",
  },
  fr: {
    subject: "J'ai bien reçu votre message. Merci !",
    heading: (name) => `Merci, ${name}&nbsp;!`,
    intro:
      "Votre message m'est bien parvenu. Je lis chaque message personnellement et je vous répondrai dans les plus brefs délais, généralement sous 24 à 48 heures.",
    meanwhile: "En attendant, vous pouvez découvrir mes projets récents ou télécharger mon CV&nbsp;:",
    cta: "Visiter mon portfolio",
    signoff: "Bien cordialement,",
    role: "Développeur Fullstack & Spécialiste Odoo",
    footer:
      "Vous recevez cet e-mail car cette adresse a été saisie dans le formulaire de contact de gdac.dev. Si ce n'était pas vous, ignorez-le simplement.",
  },
};

/**
 * Confirmation sent to the visitor. It deliberately does NOT repeat their message or subject:
 * otherwise anyone could use the form to send text of their choice to any address.
 */
export function visitorEmail({ name, plainName, locale }) {
  const c = COPY[locale === "en" ? "en" : "fr"];
  const p = (html) => `<p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#334155;">${html}</p>`;

  const body = `
    ${p(c.intro)}
    ${p(c.meanwhile)}
    <p style="margin:0 0 24px;">${button(SITE, c.cta)}</p>
    <p style="margin:0;font-size:15px;line-height:1.6;color:#334155;">${c.signoff}<br>
      <strong style="color:${C.text};">Arsene Demenou</strong><br>
      <span style="color:${C.muted};font-size:13px;">${c.role}</span>
    </p>`;

  const links = [
    [SITE, "gdac.dev"],
    ["https://www.linkedin.com/in/arsene-demenou/", "LinkedIn"],
    ["https://github.com/gdac-dev", "GitHub"],
  ]
    .map(([href, label]) => `<a href="${href}" style="color:${C.greenDark};text-decoration:none;font-weight:bold;">${label}</a>`)
    .join(" &nbsp;·&nbsp; ");

  return {
    subject: c.subject,
    html: layout({
      preheader: c.intro,
      heading: c.heading(name),
      body,
      footer: `${links}<br><br>${c.footer}`,
    }),
    text: `${c.heading(plainName)}\n\n${c.intro}\n\n${c.meanwhile} ${SITE}\n\n${c.signoff}\nArsene Demenou\n${c.role}`.replace(/&nbsp;/g, " "),
  };
}
