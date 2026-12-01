import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import logo from "@/assets/shree-rama-logo.png.asset.json";
import { contact, locationUrl, navigation } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-primary text-primary-foreground md:block">
        <div className="container-x flex h-10 items-center justify-between text-[13px]">
          <div className="flex items-center gap-6 opacity-90">
            <span className="inline-flex items-center gap-2"><Clock className="size-3.5 text-accent" />{contact.hours}</span>
            <a href={locationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><MapPin className="size-3.5 text-accent" />Find our plant</a>
          </div>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 font-medium hover:text-accent"><Phone className="size-3.5 text-accent" />{contact.phone}</a>
        </div>
      </div>
      <div className="border-b border-border/70 bg-card shadow-soft backdrop-blur-xl">
        <div className="container-x flex h-24 items-center justify-between gap-6">
          <Link to="/" onClick={() => setOpen(false)} aria-label="Shree Rama Ready Mix Concrete home" className="shrink-0">
            <img src={logo.url} alt="Shree Rama Ready Mix Concrete" className="h-14 w-auto md:h-[4.5rem]" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-border bg-secondary/60 p-1 lg:flex">
            {navigation.map((n) => (
              <Link key={n.to} to={n.to} className="nav-pill" activeProps={{ className: "nav-pill is-active" }} activeOptions={{ exact: true }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Link to="/contact" className="btn btn-accent hidden lg:inline-flex">Get a Quote <ArrowRight className="size-4" /></Link>
          <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full border border-border lg:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && (
          <nav aria-label="Mobile" className="container-x grid gap-1 pb-5 lg:hidden">
            {navigation.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-medium hover:bg-secondary" activeProps={{ className: "rounded-2xl px-4 py-3 font-medium bg-secondary text-primary" }} activeOptions={{ exact: true }}>
                {n.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-accent mt-2 justify-center">Get a Quote <ArrowRight className="size-4" /></Link>
          </nav>
        )}
      </div>
    </header>
  );
}
