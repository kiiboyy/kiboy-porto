import { BriefcaseBusiness, Mail, MessageCircle } from "lucide-react";
import type { Profile } from "@rizki/content";
import { contactApiUrl } from "@/lib/site";
import { Section } from "./section";
import { Reveal } from "./reveal";
import { ContactForm } from "./contact-form";

export function Contact({ profile }: { profile: Profile }) {
  const links = [
    { icon: MessageCircle, label: "WhatsApp", value: profile.contact.phone, href: profile.contact.whatsapp },
    { icon: Mail, label: "Email", value: profile.contact.email, href: `mailto:${profile.contact.email}` },
    { icon: BriefcaseBusiness, label: "LinkedIn", value: "muhammad-rizki-sabni", href: profile.contact.linkedin },
  ];

  return (
    <Section
      id="kontak"
      eyebrow="Kontak"
      title="Mari bekerja sama."
      intro="Terbuka untuk peluang kerja, proyek fotografi, dan kolaborasi. Biasanya membalas dalam 1×24 jam."
      className="bg-surface-2/60"
    >
      <div className="grid gap-5 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <ul className="space-y-3">
            {links.map(({ icon: Icon, ...l }) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="card flex items-center gap-4 p-5 transition-colors hover:bg-surface-2"
                >
                  <span className="grid size-10 place-items-center rounded-full bg-accent/10 text-accent">
                    <Icon size={18} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted">{l.label}</span>
                    <span className="block truncate font-medium">{l.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <ContactForm apiUrl={contactApiUrl} fallbackEmail={profile.contact.email} />
        </Reveal>
      </div>
    </Section>
  );
}
