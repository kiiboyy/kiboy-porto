# Portofolio — Muhammad Rizki Sabni

Situs portofolio pribadi bergaya Apple dengan palet **Midnight Steel** (biru malam, baja, perunggu),
dibangun sebagai monorepo microservice dan siap deploy ke Vercel.

| Unit | Teknologi | Port lokal | Fungsi |
|---|---|---|---|
| `apps/web` | Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4 | 3000 | Situs portofolio (statis) |
| `services/contact-api` | Hono 5 di Vercel Functions | 4001 | Form kontak → email (Resend) |
| `services/profile-api` | Hono 5 di Vercel Functions | 4002 | API JSON publik data CV |
| `packages/content` | TypeScript + Zod 4 | – | Data CV & kontrak bersama |
| `packages/tsconfig` | – | – | Konfigurasi TS bersama |

## Mulai cepat

Syarat: Node.js 22+, pnpm 10 (`corepack enable`).

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local
pnpm dev          # menjalankan ketiga unit sekaligus
```

Buka http://localhost:3000.

## Perintah

| Perintah | Fungsi |
|---|---|
| `pnpm dev` | Semua unit mode dev |
| `pnpm build` | Build semua |
| `pnpm typecheck` | Cek tipe semua paket |
| `pnpm test` | Unit test (Vitest) content + services |
| `pnpm check` | typecheck + test + build (dipakai CI) |
| `pnpm --filter @rizki/web dev` | Hanya web |

## Mengubah isi

- **Data CV** (nama, pengalaman, organisasi, keahlian): `packages/content/src/data.ts` — satu tempat, dipakai semua unit.
- **Foto galeri**: taruh di `apps/web/public/gallery/`, isi `src` di data galeri (lihat README di folder itu).
- **File CV PDF**: ganti `apps/web/public/cv/CV-Muhammad-Rizki-Sabni.pdf`.
- **Warna & tipografi**: token di `apps/web/src/app/globals.css`, aturan di `docs/DESIGN.md`.

## Dokumentasi

- [`docs/DESIGN.md`](docs/DESIGN.md) — sistem desain (warna, tipografi, komponen, gerak)
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — arsitektur microservice & keputusan teknis
- [`docs/API.md`](docs/API.md) — endpoint contact-api & profile-api
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — langkah GitHub → Vercel
- [`CLAUDE.md`](CLAUDE.md) — panduan untuk Claude Code
