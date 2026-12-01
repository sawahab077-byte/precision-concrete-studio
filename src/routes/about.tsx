import { createFileRoute } from "@tanstack/react-router";
import { Eye, Target, Award, Users, Leaf, ShieldCheck } from "lucide-react";
import fleet from "@/assets/fleet.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "Learn about Shree Rama Ready Mix Concrete — our plant, quality process, mission and values."),
  component: About,
});

const values = [
  { icon: Award, t: "Quality first", d: "Every batch is controlled, tested and recorded." },
  { icon: ShieldCheck, t: "Integrity", d: "Honest quantities, correct grades, transparent billing." },
  { icon: Users, t: "Customer partnership", d: "We plan with contractors, not just deliver to them." },
  { icon: Leaf, t: "Responsible production", d: "Dust control, water recycling and less site waste." },
];

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Building stronger foundations, together." text="A ready-mix concrete company focused on consistent quality, careful planning and dependable delivery." image={fleet.url} />
      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2">
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold text-primary">Shree Rama Ready Mix Concrete</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">Shree Rama Ready Mix Concrete supplies engineered concrete for residential, commercial and infrastructure work. Our batching plant combines accurate weighing systems, quality raw materials and trained operators so that the concrete arriving on your site matches the mix design you approved.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Ready-mix removes the uncertainty of site mixing — no storage of cement and aggregates, less labour, less wastage and a stronger, more uniform structure.</p>
        </div>
        <img src={hero.url} alt="Shree Rama batching plant and mixer truck" loading="lazy" className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift" />
      </section>
      <section className="container-x grid gap-5 md:grid-cols-2">
        <div className="rounded-[2rem] bg-gradient-brand p-10 text-primary-foreground"><Target className="size-10 text-accent" /><h3 className="mt-4 text-2xl font-bold">Our Mission</h3><p className="mt-3 opacity-85">To deliver high-quality ready-mix concrete on time, every time, helping our customers build safer and longer-lasting structures.</p></div>
        <div className="rounded-[2rem] bg-accent-soft p-10"><Eye className="size-10 text-accent" /><h3 className="mt-4 text-2xl font-bold text-primary">Our Vision</h3><p className="mt-3 text-muted-foreground">To be the most trusted ready-mix concrete partner in our region, known for quality, reliability and service.</p></div>
      </section>
      <section className="container-x py-20">
        <div className="text-center"><Eyebrow>Our values</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary">What we stand for</h2></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: I, t, d }) => (
            <div key={t} className="card-soft p-7"><I className="size-9 text-accent" /><h3 className="mt-4 text-lg font-bold text-primary">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
