export type Step = { title: string; body: string };

export const homeSteps: Step[] = [
  { title: "Call Our Booking Desk", body: "Speak with our booking team." },
  {
    title: "Share Your Requirements",
    body: "Discuss travel dates, destinations and passenger requirements.",
  },
  {
    title: "Review Available Options",
    body: "Understand ticket availability, pricing and applicable charges.",
  },
  {
    title: "Authorize Your Booking",
    body: "Confirm your choice and receive booking confirmation after successful processing.",
  },
];

/**
 * Four-step timeline. Horizontal on desktop, vertical on mobile.
 * Rendered as an ordered list so assistive tech announces the sequence.
 */
export function BookingSteps({
  steps = homeSteps,
  tone = "light",
}: {
  steps?: Step[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <ol className="relative grid gap-8 lg:grid-cols-4 lg:gap-6">
      {/* desktop connector line */}
      <span
        aria-hidden="true"
        className={`absolute left-6 right-6 top-6 hidden h-px lg:block ${dark ? "bg-white/25" : "bg-line"}`}
      />
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-5 lg:block">
          {/* mobile connector line */}
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className={`absolute left-6 top-14 -bottom-8 w-px lg:hidden ${dark ? "bg-white/25" : "bg-line"}`}
            />
          )}
          <span
            className={`relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 font-heading text-base font-extrabold ${
              dark ? "border-gold bg-navy text-gold" : "border-gold bg-white text-navy"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="lg:mt-5">
            <h3 className={`font-heading text-lg font-extrabold ${dark ? "text-white" : "text-navy"}`}>
              {s.title}
            </h3>
            <p className={`mt-2 leading-relaxed ${dark ? "text-white/80" : "text-ink/80"}`}>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
