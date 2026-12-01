import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, X } from "lucide-react";
import logo from "@/assets/shree-rama-logo.png.asset.json";
import { navigation } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-border/70 bg-card/95 shadow-soft backdrop-blur-xl">
      <div className="container-x flex h-20 items-center justify-between gap-6 md:h-24">
        <Link to="/" aria-label="Shree Rama Ready Mix Concrete home" className="shrink-0">
          <img src={logo.url} alt="Shree Rama Ready Mix Concrete" className="h-12 w-auto sm:h-14 md:h-[4.5rem]" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-border bg-secondary/60 p-1 xl:flex">
          {navigation.map((n) => (
            <Link key={n.to} to={n.to} className="nav-pill" activeProps={{ className: "nav-pill is-active" }} activeOptions={{ exact: true }}>{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn btn-accent hidden sm:inline-flex">Get a Quote <ArrowRight className="size-4" /></Link>
          <button aria-label="Open menu" aria-expanded={open} aria-controls="side-menu" onClick={() => setOpen(true)} className="flex size-12 flex-col items-center justify-center gap-[5px] rounded-2xl border border-border bg-card shadow-soft transition hover:shadow-lift xl:hidden">
            <span className="h-0.5 w-5 rounded-full bg-foreground" /><span className="h-0.5 w-5 rounded-full bg-foreground" /><span className="h-0.5 w-3.5 self-center translate-x-[3px] rounded-full bg-foreground" />
          </button>
        </div>
      </div>
    </header>

      <div className={`fixed inset-0 z-50 xl:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-foreground/30 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
        <aside id="side-menu" role="dialog" aria-label="Menu" className={`absolute inset-y-0 right-0 flex w-1/2 min-w-[190px] max-w-md flex-col rounded-l-[2rem] bg-card shadow-lift transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-end p-4 sm:p-6">
            <button aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full border border-border transition hover:rotate-90 hover:bg-secondary"><X className="size-5" /></button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 pb-6 sm:px-6">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Menu</p>
            <ul className="grid gap-1">
              {navigation.map((n, i) => (
                <li key={n.to} style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }} className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
                  <Link to={n.to} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-2xl px-3 py-3 font-display text-base font-semibold text-foreground hover:bg-secondary sm:px-4 sm:text-xl" activeProps={{ className: "flex items-center justify-between rounded-2xl px-3 py-3 font-display text-base font-semibold bg-secondary text-foreground sm:px-4 sm:text-xl" }} activeOptions={{ exact: true }}>
                    {n.label}<ArrowRight className="size-4 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </>
  );
}
