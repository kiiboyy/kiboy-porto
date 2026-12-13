import { formatDateId, formatPeriod, type Education, type Profile } from "@rizki/content";
import { Section } from "./section";
import { Reveal } from "./reveal";

export function About({ profile, education }: { profile: Profile; education: Education[] }) {
  const latest = education[0];
  const facts = [
    { label: "Domisili", value: profile.location },
    { label: "Tempat, tanggal lahir", value: `${profile.birth.place}, ${formatDateId(profile.birth.date)}` },
    latest && { label: "Pendidikan", value: `${latest.institution} (${formatPeriod(latest.period)})` },
    { label: "Email", value: profile.contact.email, href: `mailto:${profile.contact.email}` },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <Section id="tentang" eyebrow="Tentang" title="Teliti dengan bahasa. Tajam dengan lensa.">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="text-xl leading-relaxed text-ink/85 md:text-2xl md:leading-relaxed">{profile.summary}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="card space-y-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs font-medium text-muted">{f.label}</dt>
                <dd className="mt-0.5 font-medium break-words">
                  {f.href ? (
                    <a href={f.href} className="text-accent hover:underline">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
