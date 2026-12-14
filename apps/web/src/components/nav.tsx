"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Nav({ name, cvUrl }: { name: string; cvUrl: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "bg-bg/72 border-b border-line backdrop-blur-xl backdrop-saturate-150"
          : "bg-transparent",
      )}
    >
      <nav aria-label="Navigasi utama" className="container-apple flex h-12 items-center justify-between">
        <a
          href="#"
          className={cn("text-[15px] font-semibold tracking-tight", scrolled || open ? "text-ink" : "text-cream")}
        >
          {name.split(" ").slice(0, 2).join(" ")}
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={cn(
                  "text-xs transition-opacity hover:opacity-100",
                  scrolled ? "text-ink opacity-80" : "text-cream opacity-80",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href={cvUrl} download className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-ink">
              Unduh CV
            </a>
          </li>
        </ul>
        <button
          type="button"
          className={cn("md:hidden", scrolled || open ? "text-ink" : "text-cream")}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <ul id="menu-mobile" className="container-apple space-y-1 pb-6 md:hidden">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)} className="block py-2 text-2xl font-semibold">
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a href={cvUrl} download className="btn btn-primary">
              Unduh CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
