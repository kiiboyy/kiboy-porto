import { formatPeriod, type Experience } from "@rizki/content";
import { Section } from "./section";
import { Reveal } from "./reveal";

export function ExperienceSection({ items }: { items: Experience[] }) {
  return (
    <Section
      id="pengalaman"
      eyebrow="Pengalaman"
      title="Kerja nyata, di lapangan."
      intro="Dari survei layanan KUA hingga dokumentasi lomba drift — setiap pengalaman melatih ketelitian dan tanggung jawab."
      className="bg-surface-2/60"
    >
      <ol className="grid gap-5 md:grid-cols-2">
        {items.map((exp, i) => (
          <li key={exp.id}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <article className="card flex h-full flex-col transition-transform duration-500 ease-apple hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="chip">{exp.type}</span>
                  <time className="text-sm font-semibold text-bronze">{formatPeriod(exp.period)}</time>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{exp.role}</h3>
                <p className="mt-1 text-muted">{exp.organization}</p>
                <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-ink/85">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
                {exp.tags.length > 0 && (
                  <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Topik">
                    {exp.tags.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
