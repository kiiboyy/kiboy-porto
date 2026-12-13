import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-24 md:py-32", className)}>
      <div className="container-apple">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`} className="display mt-2 text-4xl md:text-6xl">
            {title}
          </h2>
          {intro && <p className="mt-5 max-w-2xl text-lg text-muted md:text-xl">{intro}</p>}
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
