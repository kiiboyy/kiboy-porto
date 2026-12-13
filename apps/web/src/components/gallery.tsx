import Image from "next/image";
import { Camera } from "lucide-react";
import type { GalleryItem } from "@rizki/content";
import { cn } from "@/lib/cn";
import { Section } from "./section";
import { Reveal } from "./reveal";

/** Tata letak bento 4 kolom untuk 6 item; pola berulang bila item ditambah. */
const span = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
];
const tone: Record<GalleryItem["category"], string> = {
  Otomotif: "from-[#13294b] via-[#0b1a33] to-[#05080e]",
  Event: "from-[#2a3446] via-[#131b28] to-[#05080e]",
  Wisuda: "from-[#3d5a80] via-[#1b2a40] to-[#0b1220]",
};

export function Gallery({ items }: { items: GalleryItem[] }) {
  return (
    <Section
      id="galeri"
      eyebrow="Fotografi"
      title="Momen yang bergerak cepat."
      intro="Otomotif, panggung, dan hari kelulusan — dibekukan dalam satu bidikan."
    >
      <ul className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.id} className={cn(span[i % span.length])}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <figure
                className={cn(
                  "group relative h-full overflow-hidden rounded-3xl bg-gradient-to-br text-white ring-1 ring-line",
                  tone[item.category],
                )}
              >
                {item.src ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-apple group-hover:scale-105"
                  />
                ) : (
                  <Camera aria-hidden className="absolute top-5 right-5 size-5 text-white/30" />
                )}
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5">
                  <p className="text-xs text-white/60">{item.category}</p>
                  <p className="text-lg font-semibold tracking-tight">{item.title}</p>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
