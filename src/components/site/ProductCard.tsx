import { Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [wished, setWished] = useState(false);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-square overflow-hidden bg-secondary/40">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground shadow-soft">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute top-3 left-3 mt-8 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-accent-foreground">
            -{discount}%
          </span>
        )}
        <button
          onClick={() => setWished((v) => !v)}
          aria-label="Wishlist"
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 backdrop-blur transition-all hover:bg-background hover:scale-110"
        >
          <Heart className={`h-4 w-4 transition-colors ${wished ? "fill-accent text-accent" : "text-foreground"}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{product.category}</p>
        <h3 className="mt-1 line-clamp-2 font-medium text-sm text-foreground min-h-10">{product.name}</h3>

        <div className="mt-2 flex items-center gap-1.5">
          <Star className="h-3.5 w-3.5 fill-accent text-accent" />
          <span className="text-xs font-medium">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-semibold text-foreground">${product.price.toFixed(2)}</span>
            {product.oldPrice && (
              <span className="text-xs text-muted-foreground line-through">${product.oldPrice.toFixed(2)}</span>
            )}
          </div>
        </div>

        <Button
          onClick={() => add(product)}
          variant="default"
          size="sm"
          className="mt-4 w-full"
        >
          <ShoppingCart className="h-4 w-4" /> Add to Cart
        </Button>
      </div>
    </div>
  );
}