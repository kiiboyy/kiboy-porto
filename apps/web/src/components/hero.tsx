import { ArrowDown, Download } from "lucide-react";
import type { Portfolio } from "@rizki/content";
import { Reveal } from "./reveal";

export function Hero({ data }: { data: Portfolio }) {
  const { profile } = data;
  const stats = [
    { value: data.experience.length, label: "Pengalaman kerja" },
    { value: data.organizations.length, label: "Peran organisasi" },
    { value: 2, label: "Bahasa" },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      {/* Cahaya biru-baja ala keynote */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,#13294b_0%,transparent_70%),radial-gradient(40%_40%_at_85%_80%,rgba(36,86,230,0.25)_0%,transparent_70%)]"
      />
      <div className="container-apple flex min-h-[92dvh] flex-col items-center justify-center pt-24 pb-16 text-center">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-white/60">{profile.headline}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="display mt-4 text-5xl leading-[1.05] sm:text-7xl md:text-8xl">{profile.name}</h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="display mt-5 bg-gradient-to-b from-[#c9d6ea] to-[#6f86a8] bg-clip-text text-3xl text-transparent md:text-5xl">
            {profile.tagline}
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={profile.cvUrl} download className="btn bg-[#2456e6] text-white hover:bg-[#1b45c2]">
              <Download size={16} aria-hidden /> Unduh CV
            </a>
            <a href="#kontak" className="btn text-[#8fb0ff] hover:underline underline-offset-4">
              Hubungi saya ›
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.3} className="mt-20 w-full">
          <dl className="mx-auto grid max-w-xl grid-cols-3 divide-x divide-white/10">
            {stats.map((s) => (
              <div key={s.label} className="px-2">
                <dt className="text-xs text-white/50">{s.label}</dt>
                <dd className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <a href="#tentang" aria-label="Gulir ke bagian tentang" className="mt-16 text-white/40 hover:text-white/80">
          <ArrowDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
