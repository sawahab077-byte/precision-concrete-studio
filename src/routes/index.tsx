import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, FlaskConical, Gem, Handshake, ShieldCheck, Truck, Building2, Factory, Route as RoadIcon, Home as HomeIcon } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import pour from "@/assets/pour.jpg.asset.json";
import lab from "@/assets/lab.jpg.asset.json";
import slab from "@/assets/slab.jpg.asset.json";
import fleet from "@/assets/fleet.jpg.asset.json";
import { Eyebrow } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { grades, pageHead, stats } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => pageHead("Premium Ready Mix Concrete", "Shree Rama Ready Mix Concrete supplies quality-tested concrete grades M10 to M60 with planned, on-time delivery for homes, commercial and infrastructure projects."),
  component: Index,
});

const sectors = [
  { icon: HomeIcon, title: "Residential", text: "Foundations, slabs, columns and roofs for homes and apartments." },
  { icon: Building2, title: "Commercial", text: "Offices, malls, hospitals and schools with large structural pours." },
  { icon: Factory, title: "Industrial", text: "Warehouses and factory floors built for heavy loads." },
  { icon: RoadIcon, title: "Infrastructure", text: "Roads, culverts, drains and public works." },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-linear-to-br from-background via-secondary to-background">
        <div className="container-x grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.15fr] lg:py-24">
          <div>
            <Eyebrow>Building a stronger tomorrow</Eyebrow>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] text-primary md:text-7xl">
              Shree Rama<br /><span className="text-accent">Ready Mix</span> Concrete
            </h1>
            <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-lg text-muted-foreground">
              <span>Superior Quality</span><span className="text-accent">•</span><span>On-Time Delivery</span><span className="text-accent">•</span><span>Stronger Construction</span>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-dark">Get a Quote <ArrowRight className="size-4" /></Link>
              <Link to="/products" className="btn btn-outline">Explore Products</Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 -z-0 rounded-[3rem] bg-accent/20 blur-2xl" />
            <img src={hero.url} alt="Ready-mix concrete truck at the Shree Rama batching plant" fetchPriority="high" className="relative aspect-[16/11] w-full rounded-[2.5rem] object-cover shadow-lift" />
            <div className="absolute -bottom-6 left-6 rounded-3xl bg-card p-5 shadow-lift">
              <p className="font-display text-3xl font-bold text-primary">M10–M60</p>
              <p className="text-sm text-muted-foreground">Grades produced to spec</p>
            </div>
          </div>
        </div>
        <div className="container-x pb-16">
          <div className="grid gap-4 rounded-[2rem] bg-card p-6 shadow-soft sm:grid-cols-3">
            {[{ i: Gem, t: "Premium Quality Concrete" }, { i: Clock, t: "On-Time Delivery" }, { i: Handshake, t: "Trusted by Builders" }].map(({ i: I, t }) => (
              <div key={t} className="flex items-center gap-4 px-2">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent"><I className="size-6" /></span>
                <span className="font-semibold text-primary">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <img src={pour.url} alt="Crew pouring concrete into a reinforced foundation" loading="lazy" className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-soft" />
          <img src={lab.url} alt="Engineer testing concrete cubes in the lab" loading="lazy" className="mt-12 aspect-[3/4] w-full rounded-[2rem] object-cover shadow-soft" />
        </div>
        <div>
          <Eyebrow>About Shree Rama</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold text-primary md:text-5xl">Concrete you can build your reputation on.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">We produce ready-mix concrete in a computerised batching plant using graded aggregates, quality cement and precise water-cement control. Every mix is designed to your specification and checked before it leaves our plant.</p>
          <ul className="mt-6 grid gap-3">
            {["Computerised batching for consistent mixes", "Cube testing and quality records for every grade", "Transit mixers and pumps planned to your schedule"].map((t) => (
              <li key={t} className="flex items-start gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent" />{t}</li>
            ))}
          </ul>
          <Link to="/about" className="btn btn-dark mt-8">More About Us <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      <section className="bg-gradient-brand curve-top curve-bottom py-20 text-primary-foreground">
        <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-[2rem] border border-primary-foreground/15 bg-primary-foreground/5 p-8 text-center">
              <p className="font-display text-4xl font-bold text-accent">{s.value}</p>
              <p className="mt-2 opacity-80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><Eyebrow>Our products</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary md:text-5xl">A grade for every structure</h2></div>
          <Link to="/products" className="btn btn-outline">All Products <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {grades.map((g, i) => (
            <div key={g.name} className="card-soft p-7">
              <span className="font-display text-sm font-semibold text-accent">0{i + 1}</span>
              <h3 className="mt-3 text-2xl font-bold text-primary">{g.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{g.use}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="relative overflow-hidden rounded-[2.5rem]">
            <img src={fleet.url} alt="Fleet of transit mixer trucks at sunrise" loading="lazy" className="h-full min-h-80 w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-primary/90 to-transparent" />
            <div className="absolute bottom-0 p-8 text-primary-foreground">
              <Truck className="size-8 text-accent" />
              <h3 className="mt-3 text-3xl font-bold">Dedicated transit mixer fleet</h3>
              <p className="mt-2 max-w-md opacity-85">Deliveries planned around your site access and pour timings.</p>
            </div>
          </div>
          <div className="grid gap-5">
            <div className="card-soft flex gap-5 p-7"><FlaskConical className="size-10 shrink-0 text-accent" /><div><h3 className="text-xl font-bold text-primary">In-house quality lab</h3><p className="mt-2 text-sm text-muted-foreground">Slump, temperature and cube strength checks for consistent results.</p></div></div>
            <div className="relative overflow-hidden rounded-[2rem]"><img src={slab.url} alt="Large commercial slab being finished" loading="lazy" className="h-56 w-full object-cover" /></div>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="text-center"><Eyebrow>Sectors we serve</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary md:text-5xl">From homes to highways</h2></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map(({ icon: I, title, text }) => (
            <div key={title} className="card-soft p-7 text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-accent-soft text-accent"><I className="size-7" /></span>
              <h3 className="mt-5 text-xl font-bold text-primary">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
