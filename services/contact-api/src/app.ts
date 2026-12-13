import { Hono } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import { bodyLimit } from "hono/body-limit";
import { contactRequestSchema, type ContactResponse } from "@rizki/content";
import type { ContactEnv } from "./env.js";
import { MailerNotConfiguredError, type Mailer } from "./mailer.js";
import { createRateLimiter } from "./rate-limit.js";

export interface Deps {
  env: ContactEnv;
  mailer: Mailer;
  rateLimit?: { limit: number; windowMs: number };
}

export function createApp({ env, mailer, rateLimit = { limit: 5, windowMs: 10 * 60_000 } }: Deps) {
  const limiter = createRateLimiter(rateLimit.limit, rateLimit.windowMs);
  const app = new Hono();

  app.use("*", secureHeaders());
  app.use(
    "/v1/*",
    cors({
      origin: (origin) => (env.allowedOrigins.includes(origin) ? origin : null),
      allowMethods: ["POST", "OPTIONS"],
      allowHeaders: ["Content-Type"],
      maxAge: 86400,
    }),
  );

  app.get("/", (c) => c.json({ service: "contact-api", version: "1.0.0" }));
  app.get("/health", (c) => c.json({ ok: true, mailer: env.resendApiKey ? "resend" : "dev-log" }));

  app.post("/v1/contact", bodyLimit({ maxSize: 16 * 1024 }), async (c) => {
    const ip =
      c.req.header("x-forwarded-for")?.split(",")[0]?.trim() || c.req.header("x-real-ip") || "anon";
    const rl = limiter.check(ip);
    if (!rl.allowed) {
      c.header("Retry-After", String(rl.retryAfter));
      return c.json<ContactResponse>({ ok: false, error: "Terlalu banyak permintaan. Coba lagi nanti." }, 429);
    }

    const body = await c.req.json().catch(() => null);
    const parsed = contactRequestSchema.safeParse(body);
    if (!parsed.success) {
      const issues: Record<string, string[]> = {};
      for (const i of parsed.error.issues) {
        const key = String(i.path[0] ?? "form");
        (issues[key] ??= []).push(i.message);
      }
      return c.json<ContactResponse>({ ok: false, error: "Data tidak valid", issues }, 400);
    }

    try {
      const { id } = await mailer.send(parsed.data);
      return c.json<ContactResponse>({ ok: true, id }, 201);
    } catch (err) {
      console.error("[contact-api] gagal kirim:", err);
      const status = err instanceof MailerNotConfiguredError ? 503 : 502;
      return c.json<ContactResponse>({ ok: false, error: "Pesan gagal dikirim. Silakan email langsung." }, status);
    }
  });

  app.notFound((c) => c.json<ContactResponse>({ ok: false, error: "Not found" }, 404));
  return app;
}
