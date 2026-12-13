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
        "Mendokumentasikan momen wisuda: foto individu, keluarga, dan kelompok.",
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
      items: ["Fotografi Event", "Fotografi Otomotif", "Survei & Observasi", "Administrasi"],
    },
    {
      label: "Soft Skills",
      items: ["Kepemimpinan", "Komunikasi", "Kerja Sama Tim", "Manajemen Waktu"],
    },
    { label: "Bahasa", items: ["Bahasa Indonesia", "Bahasa Arab"] },
  ],
  gallery: [
    { id: "g1", title: "Lomba Drift", category: "Otomotif", alt: "Mobil drift di lintasan" },
    { id: "g2", title: "Pameran Mobil", category: "Otomotif", alt: "Mobil di area pameran" },
    { id: "g3", title: "Konser", category: "Event", alt: "Panggung konser" },
    { id: "g4", title: "Mobil LA", category: "Otomotif", alt: "Foto detail mobil" },
    { id: "g5", title: "Wisuda", category: "Wisuda", alt: "Potret wisudawan" },
    { id: "g6", title: "Momen Keluarga", category: "Wisuda", alt: "Foto keluarga saat wisuda" },
  ],
};

export const portfolio: Portfolio = portfolioSchema.parse(raw);
