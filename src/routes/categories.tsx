import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CategoryCard } from "@/components/site/CategoryCard";
import { categories } from "@/data/products";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Categories — Verdant Organics" },
      { name: "description", content: "Explore all organic farming categories: fertilizers, seeds, tools, wellness, fresh produce and live plants." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <SiteLayout>
      <section className="bg-gradient-hero border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Browse</p>
          <h1 className="mt-2 font-display text-5xl font-semibold tracking-tight">Shop by Category</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">From soil to harvest — find everything you need for a thriving garden.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((c) => <CategoryCard key={c.id} {...c} />)}
        </div>
      </section>
    </SiteLayout>
  );
}