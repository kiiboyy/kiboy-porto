import { portfolioSchema, type Portfolio } from "./schemas.js";

/**
 * DATA CV — edit di sini saja. Web, profile-api, dan contact-api membaca dari sini.
 * Divalidasi dengan Zod saat modul dimuat, jadi salah ketik langsung ketahuan saat build.
 */
const raw: Portfolio = {
  profile: {
    name: "Muhammad Rizki Sabni",
    headline: "Lulusan Bahasa & Sastra Arab · Fotografer Freelance",
    tagline: "Bahasa. Lensa. Kepemimpinan.",
    summary:
      "Lulusan S1 Bahasa dan Sastra Arab UIN Sunan Gunung Djati Bandung dengan pengalaman magang di Kementerian Agama RI dalam survei dan observasi KUA. Fotografer freelance untuk event otomotif, konser, dan wisuda, serta berpengalaman memimpin dan mengelola administrasi organisasi.",
    birth: { place: "Batam", date: "2004-06-03" },
    location: "Bekasi, Jawa Barat",
    contact: {
      phone: "081384613910",
      whatsapp: "https://wa.me/6281384613910",
      email: "rizkisabni6@gmail.com",
      linkedin: "https://www.linkedin.com/in/muhammad-rizki-sabni-117113437",
    },
    cvUrl: "/cv/CV-Muhammad-Rizki-Sabni.pdf",
    photo: "/profile/rizki-sabni.jpg",
  },
  education: [
    {
      id: "uin-sgd",
      institution: "UIN Sunan Gunung Djati Bandung",
      program: "S1 Bahasa dan Sastra Arab, Fakultas Adab dan Humaniora",
      period: { start: "2022", end: "2026" },
    },
    {
      id: "ma-ummul-quro",
      institution: "MA Ummul Quro Al-Islami",
      program: "Madrasah Aliyah",
      period: { start: "2019", end: "2022" },
    },
    {
      id: "mts-ummul-quro",
      institution: "MTs Ummul Quro Al-Islami",
      program: "Madrasah Tsanawiyah",
      period: { start: "2016", end: "2019" },
    },
  ],
  experience: [
    {
      id: "foto-wisuda",
      role: "Fotografer Wisuda",
      organization: "Freelance",
      type: "Freelance",
      period: { start: "2026" },
      highlights: [
        "Memotret potret individu wisudawan dengan konsep dan lokasi kampus.",
        "Menyeleksi dan menyunting dasar foto sebelum diserahkan kepada klien.",
      ],
      tags: ["Fotografi", "Portrait"],
    },
    {
      id: "djarum-mobil-la",
      role: "Fotografer Mobil LA",
      organization: "Volunteer Djarum",
      type: "Freelance",
      period: { start: "2025" },
      highlights: [
        "Memotret mobil untuk kebutuhan dokumentasi dan publikasi.",
        "Menghasilkan foto otomotif sesuai arahan dan standar penyelenggara.",
      ],
      tags: ["Otomotif", "Publikasi"],
    },
    {
      id: "djarum-event",
      role: "Fotografer Event",
      organization: "Volunteer Djarum",
      type: "Freelance",
      period: { start: "2025" },
      highlights: [
        "Mendokumentasikan lomba drift, pameran mobil, dan konser dalam satu rangkaian event.",
        "Menangkap momen penting acara untuk publikasi penyelenggara.",
      ],
      tags: ["Event", "Drift", "Konser"],
    },
    {
      id: "kemenag-bandung",
      role: "Magang — Survei & Observasi KUA",
      organization: "Kementerian Agama Republik Indonesia, Bandung",
      type: "Magang",
      location: "Bandung",
      period: { start: "2024" },
      highlights: [
        "Melaksanakan survei dan observasi pelayanan serta administrasi Kantor Urusan Agama (KUA).",
        "Mengumpulkan dan menyusun data hasil observasi lapangan.",
      ],
      tags: ["Survei", "Observasi", "Administrasi"],
    },
  ],
  organizations: [
    {
      id: "ikapmi",
      role: "Ketua Bidang Sosial dan Ekonomi",
      organization: "Ikapmi Regional Bandung",
      period: { start: "2024", end: "2025" },
      summary: "Memimpin perencanaan dan pelaksanaan program kerja bidang sosial dan ekonomi.",
    },
    {
      id: "el-habsyi",
      role: "Sekretaris",
      organization: "El-Habsyi (Harakat Thalabah Bekasi)",
      period: { start: "2021", end: "2022" },
      summary: "Mengelola administrasi, surat-menyurat, dan notulensi organisasi.",
    },
    {
      id: "pramuka",
      role: "Sekretaris",
      organization: "Pramuka",
      period: { start: "2021", end: "2022" },
      summary: "Menangani administrasi dan dokumentasi kegiatan kepramukaan.",
    },
    {
      id: "gempala",
      role: "Ketua",
      organization: "Gembel Pecinta Alam (Gempala)",
      period: { start: "2019", end: "2020" },
      summary: "Memimpin organisasi serta mengoordinasikan kegiatan anggota.",
    },
  ],
  skills: [
    {
      label: "Keahlian Teknis",
      items: [
        "Fotografi Event",
        "Fotografi Otomotif",
        "Fotografi Portrait",
        "Editing Foto Dasar",
        "Survei & Observasi",
        "Administrasi & Notulensi",
        "Microsoft Office",
      ],
    },
    {
      label: "Soft Skills",
      items: [
        "Komunikatif",
        "Kepemimpinan",
        "Kerja Sama Tim",
        "Manajemen Waktu",
        "Adaptif",
        "Teliti",
        "Problem Solving",
        "Public Speaking",
      ],
    },
    {
      label: "Bahasa",
      items: ["Bahasa Indonesia — Penutur asli", "Bahasa Arab — Menengah", "Bahasa Inggris — Dasar"],
    },
  ],
  // Urutan mengikuti pola bento di components/gallery.tsx: besar, kecil, kecil, lebar, lebar, lebar.
  gallery: [
    { id: "drift", title: "Lomba Drift", category: "Otomotif", src: "/gallery/drift-gr86.jpg", alt: "Mobil GR86 melakukan drift di depan tribun penonton" },
    { id: "wisuda-1", title: "Wisuda", category: "Wisuda", src: "/gallery/wisuda-02.jpg", alt: "Potret wisudawan bertoga di tangga gedung kampus" },
    { id: "la-malam", title: "Mobil LA Malam Hari", category: "Otomotif", src: "/gallery/mobil-la-malam.jpg", alt: "Truk LED LA Ice di jalan kota pada malam hari" },
    { id: "konser-1", title: "Konser", category: "Event", src: "/gallery/konser-01.jpg", alt: "Band tampil di panggung dengan lampu hijau" },
    { id: "la-sate", title: "Mobil LA", category: "Otomotif", src: "/gallery/mobil-la-gedung-sate.jpg", alt: "Truk LED LA Ice melintas di depan Gedung Sate" },
    { id: "autokhana", title: "Autokhana", category: "Otomotif", src: "/gallery/autokhana.jpg", alt: "Mobil pikap modifikasi di arena autokhana" },
    { id: "wisuda-2", title: "Wisuda", category: "Wisuda", src: "/gallery/wisuda-01.jpg", alt: "Potret wisudawan berjas hitam bersandar di dinding batu" },
    { id: "la-2", title: "Mobil LA", category: "Otomotif", src: "/gallery/mobil-la-02.jpg", alt: "Truk LED LA Ice dari samping" },
    { id: "la-3", title: "Gedung Sate", category: "Otomotif", src: "/gallery/mobil-la-03.jpg", alt: "Truk LED LA Ice dan pengendara motor di depan Gedung Sate" },
    { id: "konser-2", title: "Konser", category: "Event", src: "/gallery/konser-02.jpg", alt: "Musisi berinteraksi dengan penonton di atas panggung" },
    { id: "kua-1", title: "Magang KUA", category: "Kegiatan", src: "/gallery/magang-kua-01.jpg", alt: "Mahasiswa magang bersama pegawai KUA Batununggal" },
    { id: "kua-2", title: "Observasi KUA", category: "Kegiatan", src: "/gallery/magang-kua-02.jpg", alt: "Mahasiswa magang bersama pegawai KUA di depan spanduk Siap Nikah" },
  ],
};

export const portfolio: Portfolio = portfolioSchema.parse(raw);
