import { Hono } from "hono";
import { cors } from "hono/cors";
import { etag } from "hono/etag";
import { secureHeaders } from "hono/secure-headers";
import { portfolio as defaultPortfolio, type Portfolio } from "@rizki/content";

const CACHE = "public, s-maxage=3600, stale-while-revalidate=86400";

export function createApp(data: Portfolio = defaultPortfolio) {
  const app = new Hono();
  app.use("*", secureHeaders());
  app.use("/v1/*", cors({ origin: "*", allowMethods: ["GET"] }));
  app.use("/v1/*", etag());
  app.use("/v1/*", async (c, next) => {
    await next();
    if (c.res.status === 200) c.header("Cache-Control", CACHE);
  });

  app.get("/", (c) =>
    c.json({
      service: "profile-api",
      version: "1.0.0",
      endpoints: ["/v1/portfolio", "/v1/profile", "/v1/experience", "/v1/organizations", "/v1/education", "/v1/skills", "/v1/gallery"],
    }),
  );
  app.get("/health", (c) => c.json({ ok: true }));

  app.get("/v1/portfolio", (c) => c.json(data));
  app.get("/v1/profile", (c) => c.json(data.profile));
  app.get("/v1/experience", (c) => c.json(data.experience));
  app.get("/v1/experience/:id", (c) => {
    const item = data.experience.find((e) => e.id === c.req.param("id"));
    return item ? c.json(item) : c.json({ error: "Not found" }, 404);
  });
  app.get("/v1/organizations", (c) => c.json(data.organizations));
  app.get("/v1/education", (c) => c.json(data.education));
  app.get("/v1/skills", (c) => c.json(data.skills));
  app.get("/v1/gallery", (c) => c.json(data.gallery));

  app.notFound((c) => c.json({ error: "Not found" }, 404));
  return app;
}
