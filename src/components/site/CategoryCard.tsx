import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

type Props = { id: string; name: string; image: string; count: number };

export function CategoryCard({ name, image, count }: Props) {
  return (
    <Link
      to="/products"
      className="group relative flex flex-col items-center gap-3 rounded-3xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
    >
      <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-primary-soft/50">
        <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="text-center">
        <h3 className="font-medium text-sm text-foreground">{name}</h3>
        <p className="text-xs text-muted-foreground mt-0.5">{count} items</p>
      </div>
      <ArrowUpRight className="absolute top-4 right-4 h-4 w-4 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:text-primary" />
    </Link>
  );
}