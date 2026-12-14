import { z } from "zod";

/** Satu entri waktu, mis. "2022 – 2026" atau "2025". */
export const periodSchema = z.object({
  start: z.string().regex(/^\d{4}$/),
  end: z.string().regex(/^\d{4}$/).optional(),
});

export const educationSchema = z.object({
  id: z.string(),
  institution: z.string(),
  program: z.string(),
  period: periodSchema,
});

export const experienceSchema = z.object({
  id: z.string(),
  role: z.string(),
  organization: z.string(),
  type: z.enum(["Magang", "Freelance", "Volunteer"]),
  location: z.string().optional(),
  period: periodSchema,
  highlights: z.array(z.string()).min(1),
  tags: z.array(z.string()).default([]),
});

export const organizationSchema = z.object({
  id: z.string(),
  role: z.string(),
  organization: z.string(),
  period: periodSchema,
  summary: z.string(),
});

export const skillGroupSchema = z.object({
  label: z.string(),
  items: z.array(z.string()).min(1),
});

export const galleryItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(["Otomotif", "Event", "Wisuda", "Kegiatan"]),
  /** Path di apps/web/public, mis. "/gallery/drift-01.jpg". Kosongkan untuk placeholder. */
  src: z.string().optional(),
  alt: z.string(),
});

export const profileSchema = z.object({
  name: z.string(),
  headline: z.string(),
  tagline: z.string(),
  summary: z.string(),
  birth: z.object({ place: z.string(), date: z.string() }),
  location: z.string(),
  contact: z.object({
    phone: z.string(),
    whatsapp: z.url(),
    email: z.email(),
    linkedin: z.url(),
  }),
  cvUrl: z.string(),
  /** Foto profil di apps/web/public. */
  photo: z.string().optional(),
});

export const portfolioSchema = z.object({
  profile: profileSchema,
  education: z.array(educationSchema),
  experience: z.array(experienceSchema),
  organizations: z.array(organizationSchema),
  skills: z.array(skillGroupSchema),
  gallery: z.array(galleryItemSchema),
});

/** Kontrak contact-api. Dipakai di form (client) DAN di service (server). */
export const contactRequestSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(80),
  email: z.email("Format email tidak valid").max(120),
  subject: z.string().trim().min(3, "Subjek minimal 3 karakter").max(120),
  message: z.string().trim().min(10, "Pesan minimal 10 karakter").max(2000),
  /** Honeypot anti-spam: harus kosong. */
  company: z.string().max(0).optional().default(""),
});

export const contactResponseSchema = z.object({
  ok: z.boolean(),
  id: z.string().optional(),
  error: z.string().optional(),
  issues: z.record(z.string(), z.array(z.string())).optional(),
});

export type Period = z.infer<typeof periodSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Organization = z.infer<typeof organizationSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type Portfolio = z.infer<typeof portfolioSchema>;
export type ContactRequest = z.infer<typeof contactRequestSchema>;
export type ContactResponse = z.infer<typeof contactResponseSchema>;
