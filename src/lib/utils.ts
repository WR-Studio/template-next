import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Mesma altura do header fixo (Tailwind `h-14`) */
const NAV_OFFSET_PX = 56;

/** Scroll até `id` com offset do menu fixo (aceita `#secao` ou `secao`). */
export function scrollToSection(href: string) {
  if (typeof window === "undefined") return;
  const id = href.startsWith("#") ? href.slice(1) : href;
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}
