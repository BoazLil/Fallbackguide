type MailPayload = {
  html: string;
  subject: string;
  text: string;
  toEmail: string;
  toName?: string;
};

const mailerToken =
  process.env.FALLBACKGUIDE_MAILERSEND_API_TOKEN ||
  process.env.FALLBACKGUIDE_MAILERSEND_API_KEY ||
  process.env.MAILERSEND_API_TOKEN ||
  "";
const mailerFromEmail = process.env.FALLBACKGUIDE_MAILERSEND_FROM_EMAIL || "";
const mailerFromName = process.env.FALLBACKGUIDE_MAILERSEND_FROM_NAME || "FallbackGuide";
const mailerReplyToEmail = process.env.FALLBACKGUIDE_MAILERSEND_REPLY_TO_EMAIL || "";
const mailerReplyToName =
  process.env.FALLBACKGUIDE_MAILERSEND_REPLY_TO_NAME || mailerFromName;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function isMailerConfigured() {
  return Boolean(mailerToken && mailerFromEmail);
}

export async function sendMail({ html, subject, text, toEmail, toName }: MailPayload) {
  if (!isMailerConfigured()) {
    return false;
  }

  const response = await fetch("https://api.mailersend.com/v1/email", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${mailerToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: {
        email: mailerFromEmail,
        name: mailerFromName,
      },
      reply_to: mailerReplyToEmail
        ? {
            email: mailerReplyToEmail,
            name: mailerReplyToName,
          }
        : undefined,
      to: [
        {
          email: toEmail,
          name: toName || toEmail,
        },
      ],
      subject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`MailerSend request failed: ${details || response.statusText}`);
  }

  return true;
}

export async function sendApplicantReceiptEmail({
  email,
  fullName,
  platforms,
}: {
  email: string;
  fullName: string;
  platforms: string[];
}) {
  const platformLine = platforms.length ? platforms.join(", ") : "your requested platforms";
  const safeName = escapeHtml(fullName);

  return sendMail({
    toEmail: email,
    toName: fullName,
    subject: "We got your FallbackGuide application",
    text:
      `Hi ${fullName},\n\n` +
      `Thanks for applying to test FallbackGuide. We received your info and we’re reviewing your request for ${platformLine}.\n\n` +
      `We’ll follow up once we’ve reviewed the application and know the right path for your device.\n\n` +
      `- FallbackGuide`,
    html:
      `<p>Hi ${safeName},</p>` +
      `<p>Thanks for applying to test <strong>FallbackGuide</strong>. We received your info and we’re reviewing your request for <strong>${escapeHtml(platformLine)}</strong>.</p>` +
      `<p>We’ll follow up once we’ve reviewed the application and know the right path for your device.</p>` +
      `<p>- FallbackGuide</p>`,
  });
}

export async function sendApplicantInviteEmail({
  email,
  fullName,
  inviteLink,
}: {
  email: string;
  fullName: string;
  inviteLink: string;
}) {
  const safeName = escapeHtml(fullName);
  const safeInviteLink = escapeHtml(inviteLink);

  return sendMail({
    toEmail: email,
    toName: fullName,
    subject: "Your FallbackGuide test invite is ready",
    text:
      `Hi ${fullName},\n\n` +
      `Your FallbackGuide test invite is ready.\n\n` +
      `Open this link to continue:\n${inviteLink}\n\n` +
      `If you hit any issues, reply to this email and we’ll help.\n\n` +
      `- FallbackGuide`,
    html:
      `<p>Hi ${safeName},</p>` +
      `<p>Your <strong>FallbackGuide</strong> test invite is ready.</p>` +
      `<p><a href="${safeInviteLink}">Open your invite link</a></p>` +
      `<p>If you hit any issues, reply to this email and we’ll help.</p>` +
      `<p>- FallbackGuide</p>`,
  });
}

export async function sendApplicantUpdateEmail({
  body,
  email,
  fullName,
  subject,
}: {
  body: string;
  email: string;
  fullName: string;
  subject: string;
}) {
  const safeName = escapeHtml(fullName);
  const safeBody = escapeHtml(body).replaceAll("\n", "<br />");

  return sendMail({
    toEmail: email,
    toName: fullName,
    subject,
    text: `Hi ${fullName},\n\n${body}\n\n- FallbackGuide`,
    html: `<p>Hi ${safeName},</p><p>${safeBody}</p><p>- FallbackGuide</p>`,
  });
}

export async function sendBackofficeOtpEmail({
  code,
  email,
}: {
  code: string;
  email: string;
}) {
  const safeEmail = escapeHtml(email);

  return sendMail({
    toEmail: email,
    toName: email,
    subject: "Your FallbackGuide backoffice login code",
    text:
      `Your FallbackGuide backoffice one-time code is: ${code}\n\n` +
      `It expires in 10 minutes.\n\n` +
      `If you did not request this code, you can ignore this email.\n\n` +
      `- FallbackGuide`,
    html:
      `<p>Your FallbackGuide backoffice one-time code is:</p>` +
      `<p style="font-size:28px;font-weight:700;letter-spacing:0.12em;">${escapeHtml(code)}</p>` +
      `<p>It expires in 10 minutes.</p>` +
      `<p>If you did not request this code for <strong>${safeEmail}</strong>, you can ignore this email.</p>` +
      `<p>- FallbackGuide</p>`,
  });
}
