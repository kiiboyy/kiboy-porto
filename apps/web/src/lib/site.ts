export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const contactApiUrl = process.env.NEXT_PUBLIC_CONTACT_API_URL?.replace(/\/$/, "") || null;

export const navItems = [
  { href: "#tentang", label: "Tentang" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#galeri", label: "Galeri" },
  { href: "#organisasi", label: "Organisasi" },
  { href: "#kontak", label: "Kontak" },
] as const;
