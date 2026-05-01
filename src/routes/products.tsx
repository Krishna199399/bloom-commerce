import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductGrid } from "@/components/site/ProductGrid";
import { products, categories } from "@/data/products";
import { SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "All Products — Verdant Organics" },
      { name: "description", content: "Browse our full catalog of organic fertilizers, heirloom seeds, garden tools, fresh produce and herbal wellness essentials." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const [active, setActive] = useState<string>("all");
  const [sort, setSort] = useState<string>("featured");

  const filtered = useMemo(() => {
    let list = active === "all" ? products : products.filter((p) => p.category.toLowerCase().includes(active));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [active, sort]);

  return (
    <SiteLayout>
      <section className="bg-gradient-hero border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Marketplace</p>
          <h1 className="mt-2 font-display text-5xl font-semibold tracking-tight">All Products</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">Every item is certified organic, sustainably sourced and lab tested.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <button
            onClick={() => setActive("all")}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${active === "all" ? "bg-primary text-primary-foreground border-primary" : "border-border bg-card hover:border-primary/40"}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.name.toLowerCase().split(" ")[0])}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${active === c.name.toLowerCase().split(" ")[0] ? "bg-primary text-primary-foreground border-primary" : "border-border bg-card hover:border-primary/40"}`}
            >
              {c.name}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium outline-none focus:border-primary">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <ProductGrid products={filtered} />
      </section>
    </SiteLayout>
  );
}