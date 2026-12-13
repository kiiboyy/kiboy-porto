import { describe, expect, it, vi } from "vitest";
import { createApp } from "./app.js";
import type { ContactEnv } from "./env.js";

const env: ContactEnv = {
  toEmail: "to@test.dev",
  fromEmail: "from@test.dev",
  allowedOrigins: ["http://localhost:3000"],
  isProduction: false,
};
const valid = { name: "Budi", email: "budi@mail.com", subject: "Kerja sama", message: "Halo, saya tertarik." };
const post = (app: ReturnType<typeof createApp>, body: unknown, ip = "1.1.1.1") =>
  app.request("/v1/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip, Origin: "http://localhost:3000" },
    body: JSON.stringify(body),
  });

describe("contact-api", () => {
  it("health", async () => {
    const app = createApp({ env, mailer: { send: vi.fn() } });
    expect((await app.request("/health")).status).toBe(200);
  });

  it("201 untuk pesan valid + CORS origin diizinkan", async () => {
    const send = vi.fn().mockResolvedValue({ id: "abc" });
    const res = await post(createApp({ env, mailer: { send } }), valid);
    expect(res.status).toBe(201);
    expect(res.headers.get("access-control-allow-origin")).toBe("http://localhost:3000");
    expect(send).toHaveBeenCalledOnce();
  });

  it("400 dengan detail field untuk data tidak valid", async () => {
    const res = await post(createApp({ env, mailer: { send: vi.fn() } }), { ...valid, email: "x" });
    expect(res.status).toBe(400);
    const json = (await res.json()) as { issues: Record<string, string[]> };
    expect(json.issues.email).toBeDefined();
  });

  it("429 setelah melewati batas", async () => {
    const app = createApp({ env, mailer: { send: vi.fn().mockResolvedValue({ id: "1" }) }, rateLimit: { limit: 2, windowMs: 60_000 } });
    await post(app, valid, "9.9.9.9");
    await post(app, valid, "9.9.9.9");
    expect((await post(app, valid, "9.9.9.9")).status).toBe(429);
  });

  it("502 bila mailer gagal", async () => {
    const res = await post(createApp({ env, mailer: { send: vi.fn().mockRejectedValue(new Error("x")) } }), valid);
    expect(res.status).toBe(502);
  });
});
