import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground curve-bottom">
      <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/90 to-primary/40" />
      <div className="container-x py-24 md:py-32">
        <nav className="flex items-center gap-2 text-sm opacity-80"><Link to="/" className="hover:text-accent">Home</Link><ChevronRight className="size-4" /><span>{eyebrow}</span></nav>
        <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg opacity-85">{text}</p>
      </div>
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent"><span className="h-0.5 w-10 rounded-full bg-accent" />{children}</p>;
}
