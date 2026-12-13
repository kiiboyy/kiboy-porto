# Foto galeri

Taruh foto Anda di folder ini (JPG/WebP, sisi panjang ±2000px, < 500 KB), lalu isi `src`
pada item `gallery` di `packages/content/src/data.ts`, contoh:

```ts
{ id: "g1", title: "Lomba Drift", category: "Otomotif", src: "/gallery/drift-01.jpg", alt: "Mobil drift di lintasan" }
```

Item tanpa `src` tampil sebagai placeholder bergradasi.
