import type { LucideIcon } from "lucide-react";
import { CallButton } from "@/components/CallButton";
import { siteConfig } from "@/config/site";

export function ServiceCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-[0_1px_2px_rgba(16,36,59,0.04)] transition-shadow hover:shadow-[0_8px_24px_rgba(16,36,59,0.08)]">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-heading text-xl font-extrabold text-navy">{title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-ink/80">{description}</p>
      <div className="mt-6">
        <CallButton
          location="service_card"
          size="md"
          label="Call to Book"
          ariaLabel={`Call to book ${title} at ${siteConfig.phoneDisplay}`}
          fullWidth
        />
      </div>
    </article>
  );
}
