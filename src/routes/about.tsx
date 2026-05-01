import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Leaf, Heart, Globe, Users } from "lucide-react";
import heroImg from "@/assets/hero-farm.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Verdant Organics" },
      { name: "description", content: "Verdant is a community-driven organic marketplace connecting regenerative farms with growers and home gardeners worldwide." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Leaf, title: "Regenerative", desc: "We partner only with farms practicing regenerative, soil-positive agriculture." },
  { icon: Heart, title: "People First", desc: "Fair prices for farmers, transparent sourcing, honest products for our customers." },
  { icon: Globe, title: "Climate Positive", desc: "Carbon-neutral shipping and 1% of revenue goes to reforestation efforts." },
  { icon: Users, title: "Community", desc: "12,000+ growers exchanging knowledge, tips and stories on our platform." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Our Story</p>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
              Growing a kinder<br/><span className="text-primary italic">food system.</span>
            </h1>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-lg">
              Verdant began in 2014 with a single idea: that the way we grow food should heal the planet, not harm it. Today we connect 200+ regenerative farms with growers in every corner of the country.
            </p>
            <div className="mt-8 flex gap-3">
              <Link to="/products"><Button variant="hero" size="lg">Shop Our Mission</Button></Link>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[2.5rem] shadow-glow">
              <img src={heroImg} alt="Organic farm" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">What we believe</p>
          <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight">Values that root us</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-3xl border border-border bg-card p-6 hover:shadow-card transition-all hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary mb-4">
                <v.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold">{v.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-[2.5rem] bg-gradient-primary p-10 sm:p-16 text-primary-foreground text-center shadow-glow">
          <div className="grid gap-8 sm:grid-cols-3 max-w-3xl mx-auto">
            {[
              { v: "200+", l: "Partner farms" },
              { v: "12K+", l: "Growers served" },
              { v: "1M+", l: "Trees planted" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-display text-5xl font-semibold">{s.v}</p>
                <p className="text-sm text-primary-foreground/80 mt-2">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}