import { Resend } from "resend";

import { siteConfig } from "@/config/site";
import type { ContactFormFields } from "@/lib/validations";
import { escapeHtml, sanitizeHeaderValue, sanitizeText } from "@/lib/utils";

/**
 * Email delivery for contact-form enquiries, via Resend.
 *
 * Required environment variables (see `.env.example`):
 *   RESEND_API_KEY:     server-only secret, never exposed to the client.
 *   CONTACT_TO_EMAIL:   inbox that receives enquiries.
 *   CONTACT_FROM_EMAIL: verified sender on your Resend domain.
 *
 * Until these are set, `isEmailConfigured()` returns false and the route
 * handler responds honestly instead of pretending the message was sent.
 */

const apiKey = process.env.RESEND_API_KEY;
const toEmail = process.env.CONTACT_TO_EMAIL;
const fromEmail = process.env.CONTACT_FROM_EMAIL;

export function isEmailConfigured(): boolean {
  return Boolean(apiKey && toEmail && fromEmail);
}

export function missingEmailEnvVars(): string[] {
  return [
    !apiKey && "RESEND_API_KEY",
    !toEmail && "CONTACT_TO_EMAIL",
    !fromEmail && "CONTACT_FROM_EMAIL",
  ].filter(Boolean) as string[];
}

let client: Resend | null = null;

function getClient(): Resend {
  if (!client) {
    if (!apiKey) throw new Error("RESEND_API_KEY is not configured.");
    client = new Resend(apiKey);
  }
  return client;
}

type SendResult = { ok: true; id?: string } | { ok: false; error: string };

export async function sendContactEnquiry(
  input: ContactFormFields,
  meta: { submittedAt: Date; ip: string },
): Promise<SendResult> {
  if (!isEmailConfigured()) {
    return {
      ok: false,
      error: `Email is not configured. Missing: ${missingEmailEnvVars().join(", ")}`,
    };
  }

  const fullName = sanitizeText(input.fullName);
  const email = sanitizeText(input.email);
  const organization = sanitizeText(input.organization);
  const country = sanitizeText(input.country);
  const service = sanitizeText(input.service);
  const message = sanitizeText(input.message);

  const subject = sanitizeHeaderValue(
    `New enquiry from ${organization} (${service})`,
  );

  const rows: Array<[string, string]> = [
    ["Name", fullName],
    ["Email", email],
    ["Organization", organization],
    ["Country", country],
    ["Service", service],
    ["Received", meta.submittedAt.toISOString()],
    ["Source IP", meta.ip],
  ];

  const text = [
    `New enquiry via ${siteConfig.name}`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en"><body style="margin:0;padding:24px;background:#f7f8fc;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0b0d17">
  <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5e8f0;border-radius:16px;overflow:hidden">
    <div style="padding:20px 28px;background:linear-gradient(100deg,#0f6fd8,#1d55fe 36%,#5b35e0 72%,#7e46ec)">
      <p style="margin:0;color:#ffffff;font-size:15px;font-weight:600;letter-spacing:-0.01em">
        New enquiry via ${escapeHtml(siteConfig.name)}
      </p>
    </div>
    <table role="presentation" style="width:100%;border-collapse:collapse;padding:8px">
      ${rows
        .map(
          ([k, v]) => `<tr>
        <td style="padding:10px 28px;border-bottom:1px solid #eef1f7;color:#566078;font-size:13px;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td>
        <td style="padding:10px 28px;border-bottom:1px solid #eef1f7;font-size:14px;font-weight:500">${escapeHtml(v)}</td>
      </tr>`,
        )
        .join("")}
    </table>
    <div style="padding:20px 28px">
      <p style="margin:0 0 8px;color:#566078;font-size:13px">Message</p>
      <div style="white-space:pre-wrap;font-size:14px;line-height:1.65">${escapeHtml(message)}</div>
    </div>
  </div>
</body></html>`;

  try {
    const { data, error } = await getClient().emails.send({
      from: `${siteConfig.name} <${fromEmail}>`,
      to: [toEmail!],
      replyTo: email,
      subject,
      text,
      html,
    });

    if (error) {
      return { ok: false, error: error.message ?? "Resend rejected the request." };
    }
    return { ok: true, id: data?.id };
  } catch (cause) {
    return {
      ok: false,
      error: cause instanceof Error ? cause.message : "Unknown email failure.",
    };
  }
}
