# DEPLOYMENT.md — GitHub → Vercel

Satu repo GitHub, **tiga project Vercel** (satu per unit). Setiap push ke `main` men-deploy ulang yang berubah.

## 0. Push ke GitHub

```bash
pnpm install            # membuat pnpm-lock.yaml (wajib di-commit)
pnpm check              # typecheck + test + build harus hijau
git init && git add . && git commit -m "feat: portofolio awal"
git branch -M main
git remote add origin https://github.com/<username>/rizki-portfolio.git
git push -u origin main
```

## 1. Deploy contact-api (dulu, karena web butuh URL-nya)

1. vercel.com/new → import repo.
2. **Root Directory:** `services/contact-api`. Framework terdeteksi **Hono** otomatis.
   Install & build command sudah diatur di `services/contact-api/vercel.json`.
3. **Environment Variables:**

| Nama | Nilai |
|---|---|
| `RESEND_API_KEY` | dari resend.com → API Keys |
| `CONTACT_TO_EMAIL` | `rizkisabni6@gmail.com` |
| `CONTACT_FROM_EMAIL` | `Portfolio <onboarding@resend.dev>` (ganti setelah verifikasi domain) |
| `ALLOWED_ORIGINS` | `https://<domain-web>.vercel.app` (tambahkan domain custom bila ada, pisah koma) |

4. Deploy → catat URL, mis. `https://rizki-contact-api.vercel.app`. Cek `…/health`.

> Akun Resend gratis dengan pengirim `onboarding@resend.dev` hanya bisa mengirim ke email pemilik akun Resend.
> Daftarkan Resend dengan `rizkisabni6@gmail.com` agar langsung berfungsi.

## 2. Deploy web

1. vercel.com/new → import repo yang sama.
2. **Root Directory:** `apps/web`. Framework: Next.js.
3. **Environment Variables:**

| Nama | Nilai |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://<domain-web>.vercel.app` |
| `NEXT_PUBLIC_CONTACT_API_URL` | URL contact-api dari langkah 1 (tanpa `/` di akhir) |

4. Deploy. Pastikan domain web sudah ada di `ALLOWED_ORIGINS` contact-api (redeploy contact-api bila diubah).

## 3. Deploy profile-api (opsional)

Root Directory `services/profile-api`, tanpa env. Cek `…/v1/profile`.

## 4. Hanya deploy yang berubah (hemat build)

Di setiap project Vercel → Settings → Git → **Ignored Build Step**:

```bash
npx turbo-ignore
```

Turborepo akan melewati build bila unit itu (dan dependensinya) tidak berubah.

## Pengujian lokal

```bash
cp apps/web/.env.example apps/web/.env.local
cp services/contact-api/.env.example services/contact-api/.env   # opsional
pnpm dev     # web :3000 · contact-api :4001 · profile-api :4002
```

Tanpa `RESEND_API_KEY`, contact-api lokal hanya mencetak pesan ke terminal (mode dev).

## Troubleshooting

| Gejala | Penyebab & solusi |
|---|---|
| Form: "Failed to fetch" | Domain web belum ada di `ALLOWED_ORIGINS`, atau URL API salah. |
| contact-api 503 | `RESEND_API_KEY` belum diisi di production. |
| contact-api 502 | Resend menolak (cek log Vercel; biasanya pengirim/domain belum diverifikasi). |
| Build gagal "Cannot find module @rizki/content" | Root Directory salah, atau `vercel.json` bawaan terhapus. |
| `ERR_PNPM_FROZEN_LOCKFILE` | Jalankan `pnpm install` lalu commit `pnpm-lock.yaml`. |
