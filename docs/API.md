# API.md

Semua respons JSON. Skema ada di `packages/content/src/schemas.ts`.

## contact-api (`services/contact-api`, lokal :4001)

### `GET /health`
`200 {"ok":true,"mailer":"resend"|"dev-log"}`

### `POST /v1/contact`
Hanya dari origin di `ALLOWED_ORIGINS`. Body maks. 16 KB. Rate limit 5 permintaan / 10 menit / IP.

```json
{ "name": "Budi", "email": "budi@mail.com", "subject": "Tawaran kerja", "message": "Halo Rizki…", "company": "" }
```

| Status | Body |
|---|---|
| 201 | `{"ok":true,"id":"<id-resend>"}` |
| 400 | `{"ok":false,"error":"Data tidak valid","issues":{"email":["Format email tidak valid"]}}` |
| 429 | `{"ok":false,"error":"Terlalu banyak permintaan…"}` + header `Retry-After` |
| 502 | Resend gagal |
| 503 | `RESEND_API_KEY` belum diatur (production) |

```bash
curl -X POST http://localhost:4001/v1/contact -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d '{"name":"Budi","email":"budi@mail.com","subject":"Halo","message":"Pesan percobaan saja"}'
```

## profile-api (`services/profile-api`, lokal :4002)

CORS `*`, `ETag` (dukung `If-None-Match` → 304), `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`.

| Endpoint | Isi |
|---|---|
| `GET /v1/portfolio` | Semua data |
| `GET /v1/profile` | Profil & kontak |
| `GET /v1/experience` | Daftar pengalaman kerja |
| `GET /v1/experience/:id` | Satu pengalaman (404 bila tidak ada) |
| `GET /v1/organizations` | Pengalaman organisasi |
| `GET /v1/education` | Riwayat pendidikan |
| `GET /v1/skills` | Kelompok keahlian |
| `GET /v1/gallery` | Item galeri |
