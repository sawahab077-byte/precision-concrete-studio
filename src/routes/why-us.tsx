import { createFileRoute } from "@tanstack/react-router";
import { Clock, FlaskConical, Gauge, Truck, Wallet, Headset } from "lucide-react";
import lab from "@/assets/lab.jpg.asset.json";
import pour from "@/assets/pour.jpg.asset.json";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/why-us")({
  head: () => pageHead("Why Choose Us", "Why builders choose Shree Rama Ready Mix Concrete: tested quality, accurate batching, on-time delivery and expert support."),
  component: WhyUs,
});

const reasons = [
  { icon: FlaskConical, t: "Tested quality", d: "Raw materials and finished concrete checked in our lab." },
  { icon: Gauge, t: "Accurate batching", d: "Computerised weighing keeps every load consistent." },
  { icon: Clock, t: "On-time delivery", d: "Pours scheduled so your crew never waits." },
  { icon: Truck, t: "Reliable fleet", d: "Well-maintained transit mixers and pump support." },
  { icon: Wallet, t: "Cost effective", d: "No site storage, less labour and minimal wastage." },
  { icon: Headset, t: "Expert support", d: "Help choosing the right grade and admixtures." },
];
const steps = ["Share your requirement", "Mix design & quote", "Schedule the pour", "Delivery & placement"];

function WhyUs() {
  return (
    <>
      <PageHero eyebrow="Why Us" title="The reliable choice for stronger construction." text="Quality, precision and punctuality — the three things every pour depends on." image={pour.url} />
      <section className="container-x py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: I, t, d }) => (
            <div key={t} className="card-soft p-8"><span className="grid size-14 place-items-center rounded-full bg-primary text-accent"><I className="size-6" /></span><h3 className="mt-5 text-xl font-bold text-primary">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="container-x grid items-center gap-14 lg:grid-cols-2">
        <img src={lab.url} alt="Concrete cube compression test" loading="lazy" className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift" />
        <div>
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold text-primary">Simple from order to pour</h2>
          <ol className="mt-8 grid gap-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-5 rounded-full border border-border bg-card p-2 pr-6 shadow-soft">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent font-display font-bold text-accent-foreground">{i + 1}</span>
                <span className="font-semibold text-primary">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
