import nodemailer from "nodemailer";

export type LeadEmailPayload = {
  source?: string;
  name: string;
  phone: string;
  email?: string;
  organisation?: string;
  message?: string;
  language?: string;
  answers?: Record<string, string[]>;
  recommendation?: {
    primary: string;
    match: number | null;
    secondary: string[];
  } | null;
  createdAt?: Date;
  meta?: { userAgent?: string; referer?: string };
};

function env(name: string) {
  return process.env[name]?.trim() || "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function isEmailConfigured() {
  return Boolean(env("SMTP_USER") && env("SMTP_PASS"));
}

function getTransporter() {
  const user = env("SMTP_USER");
  const pass = env("SMTP_PASS");
  if (!user || !pass) return null;

  const host = env("SMTP_HOST") || "smtp.gmail.com";
  const port = Number(env("SMTP_PORT") || "465");
  const secure = env("SMTP_SECURE")
    ? env("SMTP_SECURE") === "true"
    : port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

const COMPANY = {
  name: "Archevix",
  office: "Peruvayal, Kozhikode, Kerala, India",
  phone: "+91 94962 40561",
  whatsapp: "https://wa.me/919496240561",
  email: "business.archevix@gmail.com",
  instagram: "https://www.instagram.com/archevix.in",
};

const FONT_BODY = "'Helvetica Neue',Helvetica,Arial,'Segoe UI',sans-serif";
const FONT_SERIF = "Georgia,'Times New Roman',serif";

const CARD_THEME = {
  panel: "#0a0a0a",
  card: "#111722",
  footer: "#080b10",
  border: "#242c3a",
  divider: "#202736",
  gold: "#d5ae72",
  goldSoft: "#e6c893",
  text: "#e8ebf0",
  heading: "#f5f7fa",
  muted: "#a5abbc",
  subtle: "#7b8392",
};

const PAGE_THEMES = {
  light: {
    page: "#ffffff",
    border: "#1b2028",
    tagline: "#6b7280",
    scheme: "light",
    metaScheme: "light only",
  },
  dark: {
    page: "#07090d",
    border: "#242c3a",
    tagline: "#5f6675",
    scheme: "dark",
    metaScheme: "dark only",
  },
} as const;

type ShellOptions = {
  page?: "light" | "dark";
  eyebrow?: string;
  title: string;
  intro: string;
  rows: Array<[string, string]>;
  note?: string;
  preheader?: string;
  cta?: { label: string; href: string };
};

function renderShell({
  page = "dark",
  eyebrow,
  title,
  intro,
  rows,
  note,
  preheader,
  cta,
}: ShellOptions) {
  const pageTheme = PAGE_THEMES[page];
  const rowHtml = rows
    .map(([label, value], index) => {
      const divider =
        index < rows.length - 1
          ? `border-bottom:1px solid ${CARD_THEME.divider};`
          : "";
      return `
        <tr>
          <td class="em-label" style="padding:14px 20px 14px 0;vertical-align:top;width:128px;${divider}font-family:${FONT_BODY};font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:${CARD_THEME.gold};font-weight:700;line-height:1.7;">
            ${escapeHtml(label)}
          </td>
          <td class="em-value" style="padding:14px 0;vertical-align:top;${divider}font-family:${FONT_BODY};font-size:14px;line-height:1.7;color:${CARD_THEME.text};word-break:break-word;">
            ${escapeHtml(value).replace(/\n/g, "<br/>")}
          </td>
        </tr>`;
    })
    .join("");

  const introHtml = escapeHtml(intro).replace(/\n/g, "<br/>");

  return `<!DOCTYPE html>
<html lang="en" style="color-scheme:${pageTheme.scheme};">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="color-scheme" content="${pageTheme.metaScheme}" />
  <meta name="supported-color-schemes" content="${pageTheme.metaScheme}" />
  <title>${escapeHtml(title)}</title>
  <style>
    @media (max-width: 620px) {
      .em-pad { padding-left:24px !important; padding-right:24px !important; }
      .em-title { font-size:24px !important; }
      .em-label { width:84px !important; font-size:9px !important; letter-spacing:0.12em !important; padding-right:10px !important; }
      .em-value { font-size:13px !important; }
      .em-hide { display:none !important; }
      .em-foot-row { display:block !important; }
      .em-foot { display:block !important; width:100% !important; text-align:left !important; padding-top:14px !important; }
      .em-btn a { display:block !important; }
    }
  </style>
</head>
<body bgcolor="${pageTheme.page}" style="margin:0;padding:0;background:${pageTheme.page};">
  <div style="display:none;font-size:1px;color:${pageTheme.page};line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
    ${escapeHtml(preheader || intro)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${pageTheme.page}" style="background:${pageTheme.page};padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:${CARD_THEME.panel};border:1px solid ${pageTheme.border};border-radius:14px;overflow:hidden;">
          <tr>
            <td height="4" style="height:4px;line-height:4px;font-size:0;background:${CARD_THEME.gold};">&nbsp;</td>
          </tr>
          <tr>
            <td class="em-pad" style="padding:26px 40px;border-bottom:1px solid ${CARD_THEME.border};">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="58" style="width:58px;vertical-align:middle;">
                    <table role="presentation" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="44" height="44" align="center" valign="middle" bgcolor="${CARD_THEME.gold}" style="width:44px;height:44px;background:${CARD_THEME.gold};border-radius:11px;font-family:${FONT_SERIF};font-size:24px;font-weight:700;color:#0a0a0a;line-height:44px;text-align:center;">A</td>
                      </tr>
                    </table>
                  </td>
                  <td style="vertical-align:middle;padding-left:12px;">
                    <div style="font-family:${FONT_SERIF};font-size:20px;letter-spacing:0.24em;color:${CARD_THEME.heading};font-weight:700;line-height:1.2;">
                      ARCHEVIX
                    </div>
                    <div style="margin-top:5px;font-family:${FONT_BODY};font-size:9px;letter-spacing:0.2em;text-transform:uppercase;color:${CARD_THEME.subtle};line-height:1.4;">
                      Crafted in Code
                    </div>
                  </td>
                  <td align="right" class="em-hide" style="vertical-align:middle;font-family:${FONT_BODY};font-size:9px;letter-spacing:0.18em;text-transform:uppercase;color:${CARD_THEME.subtle};line-height:1.7;">
                    Kozhikode<br />Kerala, India
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="em-pad" style="padding:38px 40px 4px;">
              ${
                eyebrow
                  ? `<div style="margin-bottom:12px;font-family:${FONT_BODY};font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:${CARD_THEME.gold};font-weight:700;line-height:1.5;">${escapeHtml(eyebrow)}</div>`
                  : ""
              }
              <h1 class="em-title" style="margin:0 0 16px;font-family:${FONT_SERIF};font-size:30px;line-height:1.28;color:${CARD_THEME.heading};font-weight:600;">
                ${escapeHtml(title)}
              </h1>
              <p style="margin:0;font-family:${FONT_BODY};font-size:15px;line-height:1.8;color:${CARD_THEME.muted};">
                ${introHtml}
              </p>
            </td>
          </tr>
          <tr>
            <td class="em-pad" style="padding:28px 40px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${CARD_THEME.card}" style="background:${CARD_THEME.card};border:1px solid ${CARD_THEME.border};border-radius:12px;">
                <tr>
                  <td style="padding:18px 22px 2px;font-family:${FONT_BODY};font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:${CARD_THEME.subtle};font-weight:700;line-height:1.5;">
                    Enquiry details
                  </td>
                </tr>
                <tr>
                  <td style="padding:2px 22px 6px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      ${rowHtml}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          ${
            note
              ? `<tr><td class="em-pad" style="padding:16px 40px 0;font-family:${FONT_BODY};font-size:12px;line-height:1.7;color:${CARD_THEME.subtle};font-style:italic;">${escapeHtml(note)}</td></tr>`
              : ""
          }
          ${
            cta
              ? `<tr><td class="em-pad" style="padding:28px 40px 34px;">
                   <table role="presentation" cellpadding="0" cellspacing="0" class="em-btn">
                     <tr>
                       <td bgcolor="${CARD_THEME.gold}" style="border-radius:8px;">
                         <a href="${escapeHtml(cta.href)}" style="display:inline-block;padding:14px 28px;font-family:${FONT_BODY};font-size:13px;font-weight:700;letter-spacing:0.03em;color:#0a0a0a;text-decoration:none;border-radius:8px;">${escapeHtml(cta.label)} &rarr;</a>
                       </td>
                     </tr>
                   </table>
                 </td></tr>`
              : `<tr><td style="padding:0 0 20px;font-size:0;line-height:0;">&nbsp;</td></tr>`
          }
          <tr>
            <td class="em-pad" style="padding:26px 40px 30px;background:${CARD_THEME.footer};border-top:1px solid ${CARD_THEME.border};">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr class="em-foot-row">
                  <td style="vertical-align:top;font-family:${FONT_BODY};font-size:12px;line-height:1.8;color:${CARD_THEME.subtle};">
                    <div style="font-family:${FONT_SERIF};font-size:14px;letter-spacing:0.18em;color:${CARD_THEME.goldSoft};font-weight:700;">ARCHEVIX</div>
                    <div style="margin-top:6px;">
                      ${escapeHtml(COMPANY.office)}
                    </div>
                  </td>
                  <td class="em-foot" align="right" style="vertical-align:top;font-family:${FONT_BODY};font-size:12px;line-height:1.9;color:${CARD_THEME.subtle};">
                    <a href="tel:${COMPANY.phone.replace(/\s/g, "")}" style="color:${CARD_THEME.goldSoft};text-decoration:none;">${escapeHtml(COMPANY.phone)}</a><br />
                    <a href="mailto:${COMPANY.email}" style="color:${CARD_THEME.goldSoft};text-decoration:none;">${escapeHtml(COMPANY.email)}</a><br />
                    <a href="${COMPANY.instagram}" style="color:${CARD_THEME.goldSoft};text-decoration:none;">@archevix.in</a>
                  </td>
                </tr>
              </table>
              <div style="margin-top:20px;padding-top:14px;border-top:1px solid ${CARD_THEME.divider};font-family:${FONT_BODY};font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:#5f6675;">
                Crafted in Code &middot; Kerala
              </div>
            </td>
          </tr>
        </table>
        <div style="margin-top:18px;font-family:${FONT_BODY};font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:${pageTheme.tagline};">
          Crafted in Code &middot; Kerala
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function answersSummary(lead: LeadEmailPayload) {
  if (!lead.answers || Object.keys(lead.answers).length === 0) return "—";
  return Object.entries(lead.answers)
    .map(([key, values]) => `${key}: ${values.join(", ")}`)
    .join(" | ");
}

function recommendationSummary(lead: LeadEmailPayload) {
  if (!lead.recommendation) return "—";
  const { primary, match, secondary } = lead.recommendation;
  const parts = [primary];
  if (match != null) parts[0] = `${primary} (${match}% match)`;
  if (secondary.length) parts.push(`also: ${secondary.join(", ")}`);
  return parts.join(" · ");
}

export type EmailResult = { ok: boolean; id?: string; error?: string };

function getMailContext() {
  const transporter = getTransporter();
  if (!transporter) return null;

  const fromName = env("SMTP_FROM_NAME") || COMPANY.name;
  const fromAddress = env("MAIL_FROM") || env("SMTP_USER");
  const toAddress = env("MAIL_TO") || COMPANY.email;
  const from = `${fromName} <${fromAddress}>`;

  return { transporter, from, toAddress };
}

/**
 * Sends the internal "new enquiry" notification to Archevix.
 * Destination: MAIL_TO, falling back to business.archevix@gmail.com.
 */
export async function sendLeadNotification(
  lead: LeadEmailPayload,
): Promise<EmailResult> {
  const context = getMailContext();
  if (!context) {
    console.warn("Lead notification skipped: SMTP_USER/SMTP_PASS not configured");
    return { ok: false, error: "email-not-configured" };
  }

  const { transporter, from, toAddress } = context;
  const submittedAt = (lead.createdAt ?? new Date()).toISOString();
  const sourceLabel = lead.source === "quiz" ? "Solution finder (quiz)" : "Contact form";

  const notificationRows: Array<[string, string]> = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email || "—"],
    ["Organisation", lead.organisation || "—"],
    ["Message", lead.message || "—"],
    ["Source", sourceLabel],
    ["Language", lead.language === "ml" ? "Malayalam" : "English"],
    ["Recommendation", recommendationSummary(lead)],
    ["Quiz answers", answersSummary(lead)],
    ["Consent", "Yes"],
    ["Submitted", submittedAt],
    ["User agent", lead.meta?.userAgent || "—"],
    ["Referer", lead.meta?.referer || "—"],
  ];

  const notificationHtml = renderShell({
    eyebrow: "New lead",
    title: "New lead received",
    intro: `A new enquiry has arrived through the ${sourceLabel.toLowerCase()}. Details are below — respond to the client promptly.`,
    rows: notificationRows,
    note: "Reply directly to this email to reach the client (reply-to is set to their address when provided).",
    preheader: `New enquiry from ${lead.name} — ${lead.phone}`,
    cta: {
      label: "Call the client",
      href: `tel:${lead.phone.replace(/[^\d+]/g, "")}`,
    },
  });

  const notificationText = [
    "New lead received",
    "",
    `A new enquiry has arrived through the ${sourceLabel.toLowerCase()}.`,
    "",
    ...notificationRows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Reply directly to this email to reach the client.",
  ].join("\n");

  try {
    const info = await transporter.sendMail({
      from,
      to: toAddress,
      replyTo: lead.email || undefined,
      subject: `New lead — ${lead.name} (${lead.source === "quiz" ? "quiz" : "contact"})`,
      html: notificationHtml,
      text: notificationText,
    });

    return { ok: true, id: info.messageId };
  } catch (error) {
    console.error("Could not send lead notification", error);
    return { ok: false, error: "email-send-failed" };
  }
}

/** Sends the branded confirmation email to the client. */
export async function sendLeadAutoReply(
  lead: LeadEmailPayload,
): Promise<EmailResult> {
  if (!lead.email) return { ok: false, error: "no-recipient" };

  const context = getMailContext();
  if (!context) {
    console.warn("Lead auto-reply skipped: SMTP_USER/SMTP_PASS not configured");
    return { ok: false, error: "email-not-configured" };
  }

  const { transporter, from } = context;
  const replyRows: Array<[string, string]> = [
    ["Your name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Message", lead.message || "—"],
  ];
  const replyHtml = renderShell({
    page: "light",
    eyebrow: "Enquiry received",
    title: "We received your enquiry",
    intro: `Hello ${lead.name},\n\nThank you for reaching out to Archevix. We have received your message and a member of our team will respond shortly — usually within one business day. For urgent matters, call or WhatsApp us on ${COMPANY.phone}.`,
    rows: replyRows,
    note: "If you did not submit this enquiry, please ignore this email.",
    preheader: `Thanks ${lead.name} — your enquiry is with our team.`,
    cta: { label: "Chat on WhatsApp", href: COMPANY.whatsapp },
  });
  const replyText = [
    `Hello ${lead.name},`,
    "",
    "Thank you for reaching out to Archevix. We have received your enquiry and will respond shortly — usually within one business day.",
    "",
    "Your details:",
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email}`,
    `Message: ${lead.message || "—"}`,
    "",
    `Phone: ${COMPANY.phone}`,
    `Email: ${COMPANY.email}`,
    `WhatsApp: ${COMPANY.whatsapp}`,
    "",
    `— ${COMPANY.name}`,
  ].join("\n");

  try {
    const info = await transporter.sendMail({
      from,
      to: lead.email,
      subject: "We received your enquiry — Archevix",
      html: replyHtml,
      text: replyText,
    });

    return { ok: true, id: info.messageId };
  } catch (error) {
    console.error("Could not send lead auto-reply", error);
    return { ok: false, error: "email-send-failed" };
  }
}

/** Sends both the internal notification and the client auto-reply. */
export async function sendLeadEmail(lead: LeadEmailPayload): Promise<{
  ok: boolean;
  id?: string;
  error?: string;
  notification?: EmailResult;
  autoReply?: EmailResult;
}> {
  const notification = await sendLeadNotification(lead);
  const autoReply = lead.email ? await sendLeadAutoReply(lead) : undefined;

  return {
    ok: notification.ok,
    id: notification.id,
    error: notification.error,
    notification,
    autoReply,
  };
}
