import type { ContactRequest } from "@rizki/content";
import type { ContactEnv } from "./env.js";

export interface Mailer {
  send(msg: ContactRequest): Promise<{ id: string }>;
}

export class MailerNotConfiguredError extends Error {
  constructor() {
    super("RESEND_API_KEY belum diatur");
  }
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Kirim lewat REST API Resend (tanpa SDK agar bundle kecil). */
export function createResendMailer(env: ContactEnv, fetchImpl: typeof fetch = fetch): Mailer {
  return {
    async send(msg) {
      if (!env.resendApiKey) {
        if (env.isProduction) throw new MailerNotConfiguredError();
        console.info("[contact-api] DEV — email tidak dikirim:", msg);
        return { id: `dev-${Date.now()}` };
      }
      const res = await fetchImpl("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.resendApiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: env.fromEmail,
          to: [env.toEmail],
          reply_to: msg.email,
          subject: `[Portfolio] ${msg.subject}`,
          text: `Dari: ${msg.name} <${msg.email}>\n\n${msg.message}`,
          html: `<p><strong>Dari:</strong> ${escape(msg.name)} &lt;${escape(msg.email)}&gt;</p><p>${escape(msg.message).replace(/\n/g, "<br>")}</p>`,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
      const data = (await res.json()) as { id?: string };
      return { id: data.id ?? "unknown" };
    },
  };
}
