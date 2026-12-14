# CLAUDE.md

Panduan untuk Claude Code saat bekerja di repo ini. Baca juga `docs/ARCHITECTURE.md` dan `docs/DESIGN.md`.

## Ringkas
Monorepo pnpm + Turborepo: `apps/web` (Next.js 16, React 19, Tailwind 4), `services/contact-api` &
`services/profile-api` (Hono 5, deploy terpisah di Vercel), `packages/content` (data CV + schema Zod).
Bahasa UI & dokumentasi: **Bahasa Indonesia**.

## Perintah
- `pnpm install` · `pnpm dev` · `pnpm check` (wajib hijau sebelum selesai)
- Satu paket: `pnpm --filter @rizki/<web|contact-api|profile-api|content> <script>`
- `packages/content` di-build ke `dist/`; setelah mengubahnya jalankan `pnpm --filter @rizki/content build`
  (turbo melakukannya otomatis untuk `dev`/`build`/`typecheck`).

## Aturan kode
- TypeScript strict; jangan pakai `any`. Tipe berasal dari `z.infer` di `packages/content/src/schemas.ts`.
- Data CV hanya di `packages/content/src/data.ts`. Jangan hardcode isi CV di komponen.
- Kontrak request/response baru → tambahkan schema di `packages/content`, pakai di client **dan** service.
- Service: logika di `createApp(deps)` (`src/app.ts`), dependensi luar (mailer, env) di-inject agar bisa dites.
  `src/index.ts` hanya merakit & `export default app` (dibutuhkan deteksi Hono di Vercel).
- Web: Server Component secara default; `"use client"` hanya untuk interaksi (nav, form, reveal).
- Setiap section memakai `<Section>`; animasi masuk memakai `<Reveal>` (CSS, bukan library).
- Import service-side antar file pakai ekstensi `.js` (ESM NodeNext).
- Tambah/ubah perilaku service → tambah test di `src/*.test.ts` (Vitest, `app.request()`).

## Aturan desain (ringkas dari docs/DESIGN.md)
- Warna hanya lewat token Tailwind: `bg`, `surface`, `surface-2`, `ink`, `muted`, `line`, `accent`, `bronze` (+ tetap: `night`, `navy`, `gold`, `cream`).
- Kontainer `.container-apple` (980px). Judul section = kalimat pendek diakhiri titik.
- Palet midnight navy: #101820 · #243746 · #C49A6C · #E8E4DC. Satu aksen (navy di light, gold di dark). Perunggu hanya untuk tanggal. Cek light + dark + 390px.
- Hormati `prefers-reduced-motion`; semua kontrol bisa dipakai dengan keyboard.

## Jangan
- Menambah secret ke `apps/web` atau ke variabel `NEXT_PUBLIC_*`.
- Mengubah `vercel.json` di tiap unit tanpa memperbarui `docs/DEPLOYMENT.md`.
- Menambah web font atau library animasi besar tanpa alasan kuat.
