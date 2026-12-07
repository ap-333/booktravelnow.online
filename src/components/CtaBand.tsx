import { Container } from "@/components/Section";
import { CallButton } from "@/components/CallButton";
import { PhotoBackdrop } from "@/components/PhotoBackdrop";
import { siteConfig } from "@/config/site";

export function CtaBand({
  title = "Ready to Reserve Your Bus Ticket?",
  description = "Speak with our independent booking team and get assistance with your next intercity journey.",
  image = "/images/photos/passengers-sunset.jpg",
}: {
  title?: string;
  description?: string;
  image?: string;
}) {
  return (
    <section
      aria-labelledby="cta-band-title"
      className="on-dark relative isolate overflow-hidden bg-navy py-20 sm:py-28"
    >
      <PhotoBackdrop src={image} overlay={78} position="object-[55%_45%]" />
      <Container className="relative z-10 text-center">
        <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-gold">
          <span aria-hidden="true" className="h-px w-10 bg-gold" />
          Call the booking desk
          <span aria-hidden="true" className="h-px w-10 bg-gold" />
        </p>
        <h2
          id="cta-band-title"
          className="mx-auto mt-5 max-w-3xl font-heading text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl"
        >
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{description}</p>
        <div className="mt-9">
          <CallButton location="cta_band" size="xl" label={`Call ${siteConfig.phoneDisplay}`} />
        </div>
        <p className="mt-6 text-sm text-white/70">
          Independent booking assistance. Ticket availability and pricing are subject to confirmation.
        </p>
      </Container>
    </section>
  );
}
