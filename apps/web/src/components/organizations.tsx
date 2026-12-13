import { formatPeriod, type Organization } from "@rizki/content";
import { Section } from "./section";
import { Reveal } from "./reveal";

export function Organizations({ items }: { items: Organization[] }) {
  return (
    <Section
      id="organisasi"
      eyebrow="Organisasi"
      title="Memimpin. Mencatat. Menggerakkan."
      className="bg-surface-2/60"
    >
      <ol className="relative border-l border-line pl-8">
        {items.map((org, i) => (
          <li key={org.id} className="relative pb-12 last:pb-0">
            <span aria-hidden className="absolute top-2 -left-[37px] size-2.5 rounded-full bg-accent ring-4 ring-bg" />
            <Reveal delay={i * 0.05}>
              <time className="text-sm font-semibold text-bronze">{formatPeriod(org.period)}</time>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">{org.role}</h3>
              <p className="text-muted">{org.organization}</p>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/85">{org.summary}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
