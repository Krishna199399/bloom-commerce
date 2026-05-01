import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductGrid } from "@/components/site/ProductGrid";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Tag, Clock, Gift } from "lucide-react";
import offerImg from "@/assets/offer-banner.jpg";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { title: "Offers & Deals — Verdant Organics" },
      { name: "description", content: "Save up to 40% on certified organic products. Limited-time deals on fertilizers, seeds, tools and more." },
    ],
  }),
  component: OffersPage,
});

function OffersPage() {
  const onSale = products.filter((p) => p.oldPrice);

  return (
    <SiteLayout>
      <section className="relative overflow-hidden border-b border-border">
        <img src={offerImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-primary opacity-90" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-primary-foreground">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/90 px-4 py-1.5 text-xs font-semibold text-accent-foreground">
            <Tag className="h-3.5 w-3.5" /> Save up to 40%
          </span>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl font-semibold tracking-tight max-w-3xl">Harvest Season Offers</h1>
          <p className="mt-4 max-w-xl text-primary-foreground/85">Stock up on essentials with our biggest deals of the season. Limited time only.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3 mb-12">
          {[
            { icon: Tag, title: "40% Off Fertilizers", desc: "Code: HARVEST40" },
            { icon: Gift, title: "Free Tool Set", desc: "On orders over $80" },
            { icon: Clock, title: "Flash Sale Friday", desc: "24 hours only" },
          ].map((o) => (
            <div key={o.title} className="rounded-3xl border border-border bg-card p-6 hover:shadow-card transition-all hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent mb-4">
                <o.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-semibold">{o.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{o.desc}</p>
              <Link to="/products"><Button variant="soft" size="sm" className="mt-4">Shop now</Button></Link>
            </div>
          ))}
        </div>

        <h2 className="font-display text-3xl font-semibold tracking-tight mb-6">All Discounted Products</h2>
        <ProductGrid products={onSale} />
      </section>
    </SiteLayout>
  );
}