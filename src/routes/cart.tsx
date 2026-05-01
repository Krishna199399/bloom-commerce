import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Verdant Organics" },
      { name: "description", content: "Review the organic products in your cart and proceed to a sustainable checkout." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove, total, clear } = useCart();

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="font-display text-5xl font-semibold tracking-tight">Your Cart</h1>
        <p className="mt-2 text-muted-foreground">{items.length} {items.length === 1 ? "item" : "items"} · sustainable shipping included</p>

        {items.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-border bg-card p-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary mb-4">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h2 className="font-display text-2xl font-semibold">Your cart is empty</h2>
            <p className="text-muted-foreground mt-2">Time to fill it with something organic.</p>
            <Link to="/products"><Button variant="hero" size="lg" className="mt-6">Browse products</Button></Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {items.map((i) => (
                <div key={i.id} className="flex gap-4 rounded-3xl border border-border bg-card p-4">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-secondary">
                    <img src={i.image} alt={i.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{i.category}</p>
                    <h3 className="font-medium text-foreground">{i.name}</h3>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-border p-1">
                        <button onClick={() => setQty(i.id, i.qty - 1)} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-secondary"><Minus className="h-3 w-3" /></button>
                        <span className="text-sm font-medium w-6 text-center">{i.qty}</span>
                        <button onClick={() => setQty(i.id, i.qty + 1)} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-secondary"><Plus className="h-3 w-3" /></button>
                      </div>
                      <p className="font-semibold">${(i.price * i.qty).toFixed(2)}</p>
                    </div>
                  </div>
                  <button onClick={() => remove(i.id)} className="self-start text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <button onClick={clear} className="text-sm text-muted-foreground hover:text-destructive">Clear cart</button>
            </div>

            <aside className="rounded-3xl border border-border bg-card p-6 h-fit lg:sticky lg:top-24 shadow-soft">
              <h2 className="font-display text-xl font-semibold">Order Summary</h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>${total.toFixed(2)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd className="text-success font-medium">Free</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Tax</dt><dd>${(total * 0.08).toFixed(2)}</dd></div>
                <div className="border-t border-border pt-3 mt-3 flex justify-between text-base font-semibold">
                  <dt>Total</dt><dd>${(total * 1.08).toFixed(2)}</dd>
                </div>
              </dl>
              <Button variant="hero" size="lg" className="w-full mt-6">Checkout</Button>
              <Link to="/products" className="mt-3 block text-center text-sm text-muted-foreground hover:text-primary">Continue shopping</Link>
            </aside>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}