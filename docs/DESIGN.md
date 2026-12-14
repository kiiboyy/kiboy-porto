# DESIGN.md — Sistem Desain "Midnight Navy"

Panduan visual portofolio Muhammad Rizki Sabni. Terinspirasi dari bahasa desain halaman produk Apple:
tipografi besar, ruang kosong lega, satu aksen warna, gerak yang tenang. Palet: midnight navy,
cream, dan sentuhan gold.

> **Aturan emas:** semua warna & ukuran berasal dari token di `apps/web/src/app/globals.css`.
> Jangan menulis hex langsung di komponen (hero memakai token tetap `night`/`navy`/`gold`/`cream`).

---

## 1. Prinsip

| Prinsip | Artinya di kode |
|---|---|
| **Konten adalah pahlawan** | Teks besar, sedikit dekorasi. Satu ide per section. |
| **Satu aksen** | Navy (light) / gold (dark) hanya untuk aksi & penanda. Perunggu hanya untuk tanggal/periode. |
| **Ruang = kemewahan** | Section `py-24 md:py-32`, kontainer maks. 980px (lebar khas apple.com). |
| **Gerak yang tenang** | Fade-up 24px, 0,7 dtk, kurva Apple. Mati otomatis bila *reduced motion*. |
| **Aksesibel dulu** | Kontras ≥ 4.5:1, fokus terlihat, landmark & label lengkap. |

## 2. Warna

Palet dasar: **Midnight** `#101820` · **Navy** `#243746` · **Gold** `#C49A6C` · **Cream** `#E8E4DC`.

### Light
| Token | Hex | Pakai untuk |
|---|---|---|
| `bg` | `#E8E4DC` | Latar halaman (cream) |
| `surface` | `#F4F1EB` | Kartu |
| `surface-2` | `#DDD7CB` | Section selang-seling, input |
| `ink` | `#101820` | Teks utama |
| `muted` | `#4E5B67` | Teks sekunder |
| `line` | `rgb(16 24 32 / 10%)` | Garis & ring kartu |
| `accent` | `#243746` | Tombol, link, eyebrow (navy) |
| `bronze` | `#8A6236` | Tanggal / periode (gold digelapkan agar kontras di atas cream) |

### Dark (otomatis via `prefers-color-scheme`)
| Token | Hex |
|---|---|
| `bg` | `#101820` |
| `surface` | `#17222D` |
| `surface-2` | `#1D2B38` |
| `ink` | `#E8E4DC` |
| `muted` | `#9AA5AF` |
| `accent` | `#C49A6C` (gold) |
| `bronze` | `#C49A6C` |

### Tetap (tidak berubah per tema)
| Token | Hex | Pakai |
|---|---|---|
| `night` | `#101820` | Latar hero |
| `navy` | `#243746` | Cahaya hero, galeri |
| `gold` | `#C49A6C` | Tombol & aksen hero, ring foto profil |
| `cream` | `#E8E4DC` | Teks hero |

**Rasio:** ±80% netral (cream/midnight), ±15% navy, ≤5% gold.

## 3. Tipografi

Font sistem — di perangkat Apple tampil sebagai **SF Pro**, di Windows/Android jatuh ke Segoe UI/Roboto.
Tidak ada web font → tidak ada layout shift, nol request tambahan.

```
-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", "Segoe UI", Roboto, …
```

| Peran | Kelas Tailwind | Catatan |
|---|---|---|
| Nama (hero) | `text-5xl sm:text-7xl md:text-8xl` + `.display` | semibold, tracking −0.025em |
| Judul section | `text-4xl md:text-6xl` + `.display` | Kalimat pendek bergaya Apple: "Kerja nyata, di lapangan." |
| Eyebrow | `.eyebrow` (14px, semibold, accent) | 1–2 kata di atas judul |
| Judul kartu | `text-2xl font-semibold tracking-tight` | |
| Body besar | `text-xl md:text-2xl` | Paragraf "Tentang" |
| Body | `text-[15px] leading-relaxed` | Isi kartu |
| Meta | `text-xs` / `text-sm` | Label, chip, footer |

## 4. Layout & Spasi

- Kontainer: `.container-apple` → `max-w-[980px] px-6`.
- Grid: 1 kolom (mobile) → 2 kolom (`md`) untuk kartu; galeri bento 2 → 4 kolom.
- Jarak kartu `gap-5`; padding kartu `p-7`.
- Radius: kartu & galeri `rounded-3xl` (24px), input `rounded-xl`, tombol & chip `rounded-full`.
- Section selang-seling `bg` ↔ `bg-surface-2/60` agar ritme halaman terasa.

## 5. Komponen

| Komponen | File | Catatan |
|---|---|---|
| Nav kaca | `components/nav.tsx` | Transparan di hero → `backdrop-blur-xl` + garis tipis setelah scroll. Tinggi 48px seperti apple.com. |
| Hero | `components/hero.tsx` | Selalu gelap. Nama, tagline gradasi baja, 2 CTA, 3 statistik. |
| Section | `components/section.tsx` | Eyebrow + judul + intro opsional. Pakai untuk setiap section baru. |
| Kartu pengalaman | `components/experience.tsx` | Chip tipe, periode perunggu, poin dengan titik aksen, tag. Hover naik 4px. |
| Galeri bento | `components/gallery.tsx` | Placeholder gradasi bila `src` kosong. |
| Timeline | `components/organizations.tsx` | Garis kiri + titik aksen. |
| Form kontak | `components/contact-form.tsx` | Validasi Zod yang sama dengan server, honeypot, status ARIA. |
| Tombol | `.btn .btn-primary` / `.btn .btn-ghost` | Primary = pil aksen. Ghost = teks aksen + "›". |

## 6. Gerak

- `Reveal` (`components/reveal.tsx`): opacity 0 → 1, translateY 24px → 0, 0,7 dtk,
  `cubic-bezier(0.25, 0.1, 0.25, 1)`, sekali saja per elemen.
- Delay bertingkat 0,05–0,1 dtk antar item.
- Hover: `-translate-y-1` (kartu), `scale-105` (foto), 500–700ms.
- `prefers-reduced-motion: reduce` → semua animasi mati, konten langsung tampil.
- Tanpa JavaScript → konten tetap terlihat (kelas `js` dipasang oleh skrip kecil di `<head>`).

## 7. Nada Tulisan

- Bahasa Indonesia baku, ringkas, aktif.
- Judul section = pernyataan pendek bergaya Apple, 2–5 kata, diakhiri titik.
  Contoh: "Momen yang bergerak cepat." "Memimpin. Mencatat. Menggerakkan."
- Hindari klaim yang tidak bisa dibuktikan (angka, penghargaan) — data hanya dari CV.

## 8. Checklist sebelum merge

- [ ] Tidak ada hex baru di komponen (pakai token).
- [ ] Cek light **dan** dark.
- [ ] Cek lebar 390px (iPhone) dan 1280px.
- [ ] Navigasi keyboard: semua link/tombol bisa difokus & terlihat.
- [ ] Gambar baru punya `alt` yang deskriptif.
