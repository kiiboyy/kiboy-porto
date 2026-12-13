import { formatPeriod, type Education, type SkillGroup } from "@rizki/content";
import { Section } from "./section";
import { Reveal } from "./reveal";

export function EducationSkills({ education, skills }: { education: Education[]; skills: SkillGroup[] }) {
  return (
    <Section id="pendidikan" eyebrow="Pendidikan & Keahlian" title="Fondasi yang kokoh.">
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal className="h-full">
          <div className="card h-full">
            <h3 className="text-sm font-semibold text-muted">Pendidikan</h3>
            <ol className="mt-5 space-y-6">
              {education.map((e) => (
                <li key={e.id}>
                  <time className="text-sm font-semibold text-bronze">{formatPeriod(e.period)}</time>
                  <p className="mt-0.5 text-lg font-semibold tracking-tight">{e.institution}</p>
                  <p className="text-[15px] text-muted">{e.program}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="h-full">
          <div className="card h-full">
            <h3 className="text-sm font-semibold text-muted">Keahlian</h3>
            <div className="mt-5 space-y-6">
              {skills.map((g) => (
                <div key={g.label}>
                  <p className="font-semibold tracking-tight">{g.label}</p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="rounded-full px-3 py-1.5 text-sm ring-1 ring-line">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
