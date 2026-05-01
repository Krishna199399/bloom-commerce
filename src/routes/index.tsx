import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Sparkles, Truck, ShieldCheck, Award, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CategoryCard } from "@/components/site/CategoryCard";
import { ProductGrid } from "@/components/site/ProductGrid";
import { ProductCard } from "@/components/site/ProductCard";
import { FeatureCard } from "@/components/site/FeatureCard";
import { ReviewCard } from "@/components/site/ReviewCard";
import { products, categories } from "@/data/products";
import heroImg from "@/assets/hero-farm.jpg";
import offerImg from "@/assets/offer-banner.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Verdant — Organic Farming & Wellness Marketplace" },
      { name: "description", content: "Shop premium organic fertilizers, heirloom seeds, garden tools and wellness essentials. Trusted by farmers, loved by gardeners." },
      { property: "og:title", content: "Verdant — Organic Farming & Wellness Marketplace" },
      { property: "og:description", content: "Shop premium organic fertilizers, heirloom seeds, garden tools and wellness essentials." },
    ],
  }),
  component: HomePage,
});

const features = [
  { icon: Leaf, title: "100% Eco-Friendly", description: "Every product is certified organic and sustainably sourced from regenerative farms." },
  { icon: ShieldCheck, title: "Trusted by Farmers", description: "Over 12,000 farms across the country rely on Verdant for their daily essentials." },
  { icon: Truck, title: "Fast Free Delivery", description: "Free shipping on orders over $40, with carbon-neutral logistics nationwide." },
  { icon: Award, title: "Lab Quality Tested", description: "Every batch is independently tested for purity, potency and ecological safety." },
];

const reviews = [
  { name: "Sarah Mitchell", role: "Home Gardener", initials: "SM", rating: 5, text: "The organic fertilizer transformed my tomato yield this season. My garden has never looked greener — Verdant is now my go-to." },
  { name: "James O'Connor", role: "Organic Farmer", initials: "JO", rating: 5, text: "Quality is unmatched. Fast delivery, honest sourcing, and prices that respect both the farmer and the planet." },
  { name: "Aria Patel", role: "Wellness Coach", initials: "AP", rating: 5, text: "Love the herbal tinctures — clean ingredients, beautiful packaging, and you can taste the freshness in every drop." },
];

function HomePage() {
  const featured = products.slice(0, 4);
  const trending = products.filter((p) => p.trending);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24 items-center">
          <div className="flex flex-col">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary-soft/60 px-4 py-1.5 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" /> 100% Organic · Farm to Door
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Cultivating a <span className="text-primary italic">greener</span> tomorrow.
            </h1>
            <p className="mt-6 max-w-lg text-base text-muted-foreground sm:text-lg leading-relaxed">
              Premium organic fertilizers, heirloom seeds and garden essentials — sustainably sourced and trusted by 12,000+ growers worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products">
                <Button variant="hero" size="xl">Shop Now <ArrowRight className="h-5 w-5" /></Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="xl">Our Story</Button>
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-8">
              {[
                { v: "12K+", l: "Happy Farmers" },
                { v: "200+", l: "Organic Products" },
                { v: "4.9★", l: "Customer Rating" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-2xl font-semibold text-foreground">{s.v}</p>
                  <p className="text-xs text-muted-foreground mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -m-6 rounded-[3rem] bg-gradient-primary/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-glow">
              <img src={heroImg} alt="Hands holding fresh organic plants" width={1280} height={1024} className="h-full w-full object-cover aspect-[5/6]" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 rounded-2xl bg-background p-4 shadow-card border border-border">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft">
                <Leaf className="h-6 w-6 text-primary" />
              </span>
              <div>
                <p className="font-semibold text-sm">Carbon Neutral</p>
                <p className="text-xs text-muted-foreground">Shipping included</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Browse</p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight">Shop by Category</h2>
          </div>
          <Link to="/categories" className="text-sm font-medium text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">
            View all <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 sm:gap-6">
          {categories.map((c) => <CategoryCard key={c.id} {...c} />)}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Hand-picked</p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight">Featured Products</h2>
            <p className="mt-2 text-muted-foreground">The season's most loved organic essentials.</p>
          </div>
          <Link to="/products" className="text-sm font-medium text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">
            All products <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      {/* TRENDING / HORIZONTAL SCROLL */}
      <section className="bg-secondary/40 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">Trending now</p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight">Best Sellers</h2>
            </div>
            <Link to="/products" className="text-sm font-medium text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">
              See all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-5 overflow-x-auto scroll-smooth scrollbar-hide px-4 sm:px-6 lg:px-8 pb-4 snap-x">
            {trending.map((p) => (
              <div key={p.id} className="w-64 sm:w-72 shrink-0 snap-start">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Why Verdant</p>
          <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight">Rooted in trust, grown with care</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => <FeatureCard key={f.title} {...f} />)}
        </div>
      </section>

      {/* OFFER BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-primary shadow-glow">
          <img src={offerImg} alt="Sustainable farm at sunset" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-overlay" />
          <div className="relative grid gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:p-16 items-center">
            <div className="text-primary-foreground">
              <span className="inline-block rounded-full bg-accent/90 px-4 py-1 text-xs font-semibold text-accent-foreground">Limited time</span>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-6xl">Up to 40% off harvest essentials</h2>
              <p className="mt-4 text-primary-foreground/85 max-w-lg">Stock up on certified organic fertilizers, heirloom seeds and tools. Offer ends Sunday.</p>
              <div className="mt-6 flex gap-3">
                <Link to="/offers"><Button variant="accent" size="lg">Claim Offer</Button></Link>
                <Link to="/products"><Button variant="outline" size="lg" className="bg-background/10 border-primary-foreground/30 text-primary-foreground hover:bg-background/20">Browse</Button></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Loved by growers</p>
          <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight">What our community says</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r) => <ReviewCard key={r.name} {...r} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-[2.5rem] bg-cream border border-border p-10 sm:p-16 text-center shadow-soft">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-1.5 text-xs font-medium text-primary">
            <Leaf className="h-3.5 w-3.5" /> Join 12,000+ growers
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-tight max-w-2xl mx-auto">
            Start your sustainable journey today
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
            Get exclusive offers, growing guides and early access to new harvests delivered straight to your inbox.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/products"><Button variant="hero" size="xl">Explore Shop</Button></Link>
            <Link to="/about"><Button variant="outline" size="xl">Learn More</Button></Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
