import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Clock, FlaskConical, Gem, Handshake, ShieldCheck, Truck, Gauge, Wallet, Headset,
  Building2, Factory, Route as RoadIcon, Home as HomeIcon, Layers, Beaker, CalendarClock, HardHat,
  BadgeCheck, Quote, Star, Phone, Mail, MapPin, UserRound, ArrowUpRight,
} from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import pour from "@/assets/pour.jpg.asset.json";
import lab from "@/assets/lab.jpg.asset.json";
import slab from "@/assets/slab.jpg.asset.json";
import fleet from "@/assets/fleet.jpg.asset.json";
import skyline from "@/assets/skyline.jpg.asset.json";
import texture from "@/assets/texture.jpg.asset.json";
import { Eyebrow } from "@/components/site/PageHero";
import { contact, grades, locationUrl, pageHead, partners, specialties, stats } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => pageHead("Premium Ready Mix Concrete", "Shree Rama Ready Mix Concrete supplies quality-tested concrete grades M10 to M60 with planned, on-time delivery for homes, commercial and infrastructure projects."),
  component: Index,
});

const services = [
  { icon: Truck, t: "Ready-Mix Supply", d: "Fresh concrete batched and delivered by transit mixers." },
  { icon: HardHat, t: "Concrete Pumping", d: "Boom and line pump support for high and hard-to-reach pours." },
  { icon: Beaker, t: "Mix Design", d: "Grades and admixtures designed to your structural needs." },
  { icon: FlaskConical, t: "Quality Testing", d: "Slump, temperature and cube strength checks." },
  { icon: CalendarClock, t: "Pour Scheduling", d: "Multi-truck deliveries timed to your site crew." },
  { icon: Headset, t: "Technical Support", d: "Guidance on grade selection, curing and placement." },
];
const reasons = [
  { icon: Gem, t: "Premium materials", d: "Quality cement, graded aggregates and clean water." },
  { icon: Gauge, t: "Accurate batching", d: "Computerised weighing for every load." },
  { icon: Clock, t: "On-time delivery", d: "Your crew never waits for concrete." },
  { icon: Wallet, t: "Cost effective", d: "Less labour, storage and wastage on site." },
];
const sectors = [
  { icon: HomeIcon, t: "Residential" }, { icon: Building2, t: "Commercial" },
  { icon: Factory, t: "Industrial" }, { icon: RoadIcon, t: "Infrastructure" },
];
const certifications = [
  { t: "IS 456 Compliant Mixes", d: "Concrete designed to Indian Standard for plain & reinforced concrete." },
  { t: "IS 10262 Mix Design", d: "Mix proportioning following the national mix design guideline." },
  { t: "IS 4926 RMC Practice", d: "Production and delivery aligned with ready-mixed concrete code." },
  { t: "Cube Test Reports", d: "7 and 28-day strength reports available for every grade." },
];
const testimonials = [
  { q: "The concrete arrived exactly on schedule and the slab finish was excellent. Very professional team.", n: "Residential builder", r: "Villa project" },
  { q: "Consistent quality across every truck. Their pump support made our upper-floor pours easy.", n: "Site engineer", r: "Commercial complex" },
  { q: "Clear communication, honest quantities and test reports when we needed them.", n: "Contractor", r: "Industrial shed" },
];
const gallery = [
  { img: slab.url, t: "Commercial floor slabs" },
  { img: pour.url, t: "Residential foundations" },
  { img: skyline.url, t: "High-rise structural pours" },
  { img: fleet.url, t: "Transit mixer fleet" },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden curve-bottom text-primary-foreground">
        <img src={hero.url} alt="Ready-mix concrete truck at the Shree Rama batching plant" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/85 to-primary/20" />
        <div className="container-x grid gap-10 py-24 md:py-36">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-3 rounded-full bg-primary-foreground/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent backdrop-blur">
              <HardHat className="size-4" /> Building a stronger tomorrow
            </p>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] md:text-7xl">
              Shree Rama<br /><span className="text-accent">Ready Mix</span> Concrete
            </h1>
            <p className="mt-6 text-lg opacity-90">Superior quality concrete, on-time delivery and stronger construction — for homes, businesses and infrastructure.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-accent">Request a Quote <ArrowRight className="size-4" /></Link>
              <Link to="/products" className="btn btn-ghost-light">Explore Products</Link>
            </div>
          </div>
          <div className="grid max-w-3xl gap-3 sm:grid-cols-3">
            {[{ i: Gem, t: "Premium Quality" }, { i: Clock, t: "On-Time Delivery" }, { i: Handshake, t: "Trusted by Builders" }].map(({ i: I, t }) => (
              <div key={t} className="flex items-center gap-3 rounded-full bg-primary-foreground/10 px-5 py-3 backdrop-blur">
                <I className="size-5 shrink-0 text-accent" /><span className="font-semibold">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <div className="relative grid grid-cols-2 gap-4">
          <img src={pour.url} alt="Crew pouring concrete into a reinforced foundation" loading="lazy" className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-soft" />
          <img src={lab.url} alt="Engineer testing concrete cubes" loading="lazy" className="mt-12 aspect-[3/4] w-full rounded-[2rem] object-cover shadow-soft" />
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-accent px-6 py-3 font-display font-bold text-accent-foreground shadow-lift">Build Stronger. Build Better.</div>
        </div>
        <div>
          <Eyebrow>Company introduction</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold text-primary md:text-5xl">Concrete you can build your reputation on.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">Shree Rama Ready Mix Concrete produces engineered concrete in a computerised batching plant using graded aggregates, quality cement and precise water-cement control. Led by Managing Director Syed Abdul Azeem, our team plans every mix and delivery around your project.</p>
          <ul className="mt-6 grid gap-3">
            {["Computerised batching for consistent mixes", "Cube testing and quality records for every grade", "Transit mixers and pumps planned to your schedule"].map((t) => (
              <li key={t} className="flex items-start gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent" />{t}</li>
            ))}
          </ul>
          <Link to="/about" className="btn btn-dark mt-8">More About Us <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      {/* Services */}
      <section className="relative isolate overflow-hidden py-24">
        <img src={texture.url} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-secondary/80" />
        <div className="container-x">
          <div className="text-center"><Eyebrow>Services overview</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary md:text-5xl">Everything your pour needs</h2></div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: I, t, d }) => (
              <div key={t} className="card-soft p-8"><span className="grid size-14 place-items-center rounded-full bg-primary text-accent"><I className="size-6" /></span><h3 className="mt-5 text-xl font-bold text-primary">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="container-x py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><Eyebrow>Concrete products</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary md:text-5xl">A grade for every structure</h2></div>
          <Link to="/products" className="btn btn-outline">All Products <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {grades.map((g, i) => (
            <div key={g.name} className="card-soft overflow-hidden">
              <div className="bg-gradient-brand px-7 py-6 text-primary-foreground"><span className="text-sm font-semibold text-accent">0{i + 1}</span><h3 className="mt-1 text-2xl font-bold">{g.name}</h3></div>
              <p className="p-7 text-sm leading-relaxed text-muted-foreground">{g.use}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {specialties.map((s) => <span key={s.title} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-primary shadow-soft"><Layers className="size-4 text-accent" />{s.title}</span>)}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-primary py-24 text-primary-foreground curve-top curve-bottom">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><Eyebrow>Completed projects</Eyebrow><h2 className="mt-4 text-4xl font-bold md:text-5xl">Our work on site</h2></div>
            <Link to="/projects" className="btn btn-ghost-light">View Gallery <ArrowRight className="size-4" /></Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-4 md:grid-rows-2">
            {gallery.map((g, i) => (
              <figure key={g.t} className={`group relative overflow-hidden rounded-[2rem] ${i === 0 ? "md:col-span-2 md:row-span-2" : i === 3 ? "md:col-span-2" : ""}`}>
                <img src={g.img} alt={g.t} loading="lazy" className="h-full min-h-60 w-full object-cover transition duration-500 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary/95 to-transparent p-6 font-display text-lg font-bold">{g.t}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <div>
          <Eyebrow>Why choose us?</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold text-primary md:text-5xl">The reliable choice for stronger construction</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {reasons.map(({ icon: I, t, d }) => (
              <div key={t} className="card-soft p-6"><I className="size-8 text-accent" /><h3 className="mt-4 font-bold text-primary">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {sectors.map(({ icon: I, t }) => <span key={t} className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-primary"><I className="size-4 text-accent" />{t}</span>)}
          </div>
        </div>
        <img src={fleet.url} alt="Fleet of transit mixer trucks at sunrise" loading="lazy" className="aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-lift" />
      </section>

      {/* Stats */}
      <section className="relative isolate overflow-hidden py-28 text-primary-foreground">
        <img src={skyline.url} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-primary/85" />
        <div className="container-x">
          <div className="text-center"><Eyebrow>Achievements</Eyebrow><h2 className="mt-4 text-4xl font-bold md:text-5xl">Strength in numbers</h2></div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-[2rem] border border-primary-foreground/15 bg-primary-foreground/5 p-8 text-center backdrop-blur">
                <p className="font-display text-4xl font-bold text-accent">{s.value}</p><p className="mt-2 opacity-85">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="container-x py-24">
        <div className="text-center"><Eyebrow>Quality certifications</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary md:text-5xl">Built to recognised standards</h2></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c) => (
            <div key={c.t} className="card-soft p-8 text-center"><span className="mx-auto grid size-16 place-items-center rounded-full bg-accent-soft text-accent"><BadgeCheck className="size-8" /></span><h3 className="mt-5 text-lg font-bold text-primary">{c.t}</h3><p className="mt-2 text-sm text-muted-foreground">{c.d}</p></div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative isolate overflow-hidden py-24">
        <img src={texture.url} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-accent-soft/80" />
        <div className="container-x">
          <div className="text-center"><Eyebrow>Client testimonials</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary md:text-5xl">What builders say</h2></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.n} className="card-soft p-8">
                <Quote className="size-9 text-accent" />
                <div className="mt-3 flex gap-1 text-accent">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-current" />)}</div>
                <blockquote className="mt-4 leading-relaxed text-foreground">"{t.q}"</blockquote>
                <figcaption className="mt-6 font-semibold text-primary">{t.n}<span className="block text-sm font-normal text-muted-foreground">{t.r}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="container-x py-24">
        <div className="text-center"><Eyebrow>Leadership & partners</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary md:text-5xl">The people behind Shree Rama</h2></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((p) => (
            <div key={p.name} className={`rounded-[2rem] p-8 text-center shadow-soft ${p.lead ? "bg-gradient-brand text-primary-foreground" : "border border-border bg-card"}`}>
              <span className={`mx-auto grid size-20 place-items-center rounded-full ${p.lead ? "bg-accent text-accent-foreground" : "bg-secondary text-primary"}`}><UserRound className="size-9" /></span>
              <h3 className={`mt-5 text-lg font-bold ${p.lead ? "" : "text-primary"}`}>{p.name}</h3>
              <p className={`mt-1 text-sm ${p.lead ? "text-accent" : "text-muted-foreground"}`}>{p.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quote + contact */}
      <section className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] p-10 text-primary-foreground shadow-lift md:p-16">
          <img src={slab.url} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/90 to-primary/60" />
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-bold md:text-5xl">Ready to start your project?</h2>
              <p className="mt-4 max-w-xl opacity-85">Share your grade, quantity and site location — we'll plan the right mix and delivery schedule.</p>
              <Link to="/contact" className="btn btn-accent mt-8">Request a Quote <ArrowRight className="size-4" /></Link>
            </div>
            <ul className="grid gap-3">
              <li><a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-4 rounded-full bg-primary-foreground/10 p-2 pr-6 backdrop-blur hover:bg-primary-foreground/20"><span className="grid size-11 place-items-center rounded-full bg-accent text-accent-foreground"><Phone className="size-5" /></span>{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className="flex items-center gap-4 rounded-full bg-primary-foreground/10 p-2 pr-6 backdrop-blur hover:bg-primary-foreground/20"><span className="grid size-11 place-items-center rounded-full bg-accent text-accent-foreground"><Mail className="size-5" /></span>{contact.email}</a></li>
              <li><a href={locationUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-full bg-primary-foreground/10 p-2 pr-6 backdrop-blur hover:bg-primary-foreground/20"><span className="grid size-11 place-items-center rounded-full bg-accent text-accent-foreground"><MapPin className="size-5" /></span>Find our plant <ArrowUpRight className="ml-auto size-4" /></a></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
