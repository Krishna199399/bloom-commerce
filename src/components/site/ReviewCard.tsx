import { Star, Quote } from "lucide-react";

type Props = { name: string; role: string; rating: number; text: string; initials: string };

export function ReviewCard({ name, role, rating, text, initials }: Props) {
  return (
    <div className="relative rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
      <Quote className="absolute top-5 right-5 h-8 w-8 text-primary-soft" />
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`h-4 w-4 ${i < rating ? "fill-accent text-accent" : "text-muted"}`} />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-foreground/90">"{text}"</p>
      <div className="mt-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-primary text-sm font-semibold text-primary-foreground">
          {initials}
        </div>
        <div>
          <p className="font-semibold text-sm">{name}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
    </div>
  );
}