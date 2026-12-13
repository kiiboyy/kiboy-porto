import { describe, expect, it } from "vitest";
import { createApp } from "./app.js";

describe("profile-api", () => {
  const app = createApp();

  it("menyajikan profil dengan cache header", async () => {
    const res = await app.request("/v1/profile");
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toContain("s-maxage");
    expect(((await res.json()) as { name: string }).name).toBe("Muhammad Rizki Sabni");
  });

  it("detail pengalaman & 404", async () => {
    expect((await app.request("/v1/experience/kemenag-bandung")).status).toBe(200);
    expect((await app.request("/v1/experience/tidak-ada")).status).toBe(404);
  });

  it("ETag → 304", async () => {
    const first = await app.request("/v1/skills");
    const tag = first.headers.get("etag")!;
    const second = await app.request("/v1/skills", { headers: { "If-None-Match": tag } });
    expect(second.status).toBe(304);
  });
});
