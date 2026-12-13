export interface ContactEnv {
  resendApiKey?: string;
  toEmail: string;
  fromEmail: string;
  allowedOrigins: string[];
  isProduction: boolean;
}

export function readEnv(source: NodeJS.ProcessEnv = process.env): ContactEnv {
  return {
    resendApiKey: source.RESEND_API_KEY || undefined,
    toEmail: source.CONTACT_TO_EMAIL || "rizkisabni6@gmail.com",
    fromEmail: source.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
    allowedOrigins: (source.ALLOWED_ORIGINS || "http://localhost:3000")
      .split(",")
      .map((o) => o.trim())
      .filter(Boolean),
    isProduction: source.VERCEL_ENV === "production" || source.NODE_ENV === "production",
  };
}
