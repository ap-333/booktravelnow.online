import type { LucideIcon } from "lucide-react";

export function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <article className="h-full rounded-2xl border border-line bg-white p-6">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-soft text-brand">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-4 font-heading text-lg font-extrabold text-navy">{title}</h3>
      <p className="mt-2 leading-relaxed text-ink/80">{description}</p>
    </article>
  );
}
