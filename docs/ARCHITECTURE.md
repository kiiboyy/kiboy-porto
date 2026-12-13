# ARCHITECTURE.md

## Gambaran

Monorepo **pnpm + Turborepo** dengan 3 unit yang di-deploy terpisah (masing-masing satu project Vercel)
dan 2 paket bersama.

```
                    ┌──────────────────────────────┐
   Pengunjung ────▶ │  apps/web  (Next.js 16)      │  SSG — HTML statis di CDN Vercel
                    │  portofolio.vercel.app       │
                    └──────────────┬───────────────┘
                                   │ POST /v1/contact (fetch dari browser, CORS)
                                   ▼
                    ┌──────────────────────────────┐        ┌──────────┐
                    │ services/contact-api (Hono)  │ ─────▶ │  Resend  │ ─▶ email Rizki
                    │ validasi · rate limit · CORS │        └──────────┘
                    └──────────────────────────────┘

                    ┌──────────────────────────────┐
   Integrasi lain ▶ │ services/profile-api (Hono)  │  GET /v1/* — JSON publik + ETag + cache CDN
                    └──────────────────────────────┘

   packages/content  ← data CV + schema Zod (kontrak) — diimpor oleh ketiganya saat build
   packages/tsconfig ← konfigurasi TypeScript bersama
```

## Kenapa begini?

| Keputusan | Alasan |
|---|---|
| **Web dirender statis** dari `@rizki/content`, bukan fetch ke profile-api | Halaman tetap cepat & online walau service mati. SEO maksimal. |
| **contact-api terpisah** | Satu-satunya bagian yang butuh secret (`RESEND_API_KEY`). Bisa di-scale, di-log, dan di-rotate tanpa menyentuh web. |
| **profile-api terpisah** | Menyediakan data CV sebagai API publik (mis. untuk aplikasi lain / bot) tanpa membebani web. |
| **Kontrak di `packages/content`** | `contactRequestSchema` dipakai di form (client) dan di server → validasi identik, tipe end-to-end. |
| **Hono** | Ringan, berbasis Web Standards, didukung Vercel tanpa konfigurasi (zero-config). |
| **Tanpa SDK Resend** | Cukup satu `fetch` → bundle service kecil, cold start cepat. |

## Struktur folder

```
apps/web/
  src/app/            layout, page, sitemap, robots, icon, not-found
  src/components/     satu file per section + komponen dasar (section, reveal, nav)
  src/lib/            site.ts (env & nav), cn.ts
  public/cv/          PDF CV (tombol "Unduh CV")
  public/gallery/     foto galeri

services/contact-api/
  src/app.ts          createApp(deps) — murni, mudah dites (mailer di-inject)
  src/index.ts        entry Vercel: export default app
  src/dev.ts          server lokal (Node) port 4001
  src/env.ts          baca & normalisasi env
  src/mailer.ts       Resend via fetch; mode dev = log ke konsol
  src/rate-limit.ts   fixed-window in-memory
  src/app.test.ts     Vitest

services/profile-api/
  src/app.ts          rute GET /v1/*, CORS publik, ETag, Cache-Control
  src/index.ts · src/dev.ts (port 4002) · src/app.test.ts

packages/content/
  src/schemas.ts      Zod schema + tipe
  src/data.ts         DATA CV (edit di sini)
  src/format.ts       helper format periode & tanggal
```

## Alur data form kontak

1. Pengguna mengisi form → `contactRequestSchema.safeParse` di browser (pesan error per field).
2. `fetch(NEXT_PUBLIC_CONTACT_API_URL + "/v1/contact")`.
3. contact-api: CORS (hanya `ALLOWED_ORIGINS`) → body limit 16 KB → rate limit (5 / 10 menit / IP)
   → validasi Zod yang sama → honeypot `company` harus kosong → kirim via Resend.
4. Respons: `201 {ok,id}` · `400 {issues}` · `429` (+`Retry-After`) · `502/503`.
5. Bila `NEXT_PUBLIC_CONTACT_API_URL` kosong, form jatuh ke `mailto:` — situs tetap berfungsi.

## Keamanan

- Secret hanya di contact-api (env Vercel), tidak pernah di web.
- Header keamanan: `secureHeaders()` (Hono) dan `headers()` di `next.config.ts`.
- Escape HTML pada isi email. `reply_to` = email pengirim.
- **Batasan rate limit:** memori per instance serverless. Untuk limit global, ganti store di
  `rate-limit.ts` dengan Upstash Redis (`@upstash/ratelimit`) — antarmuka `check(key)` tetap sama.

## Menambah service baru

1. Salin `services/profile-api` → `services/<nama>-api`, ubah `name` di `package.json` & `vercel.json`.
2. Taruh kontrak (schema) di `packages/content/src/schemas.ts` bila dipakai web.
3. Buat project Vercel baru dengan Root Directory `services/<nama>-api` (lihat DEPLOYMENT.md).
