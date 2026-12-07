import { siteConfig } from "@/config/site";
import { CallButton } from "@/components/CallButton";

/**
 * Persistent bottom call bar for phones. Hidden from `md` up (the header CTA
 * is always visible there). Layout reserves matching space via <Spacer/> so
 * it never covers page content, and padding respects device safe areas.
 */
export function MobileCallBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-navy/10 bg-white px-4 pt-3 shadow-[0_-4px_16px_rgba(16,36,59,0.08)] md:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      role="region"
      aria-label="Call the booking desk"
    >
      <CallButton
        location="mobile"
        fullWidth
        size="lg"
        label={`Call ${siteConfig.phoneDisplay}`}
      />
    </div>
  );
}

export function MobileCallBarSpacer() {
  return (
    <div
      aria-hidden="true"
      className="md:hidden"
      style={{ height: "calc(5rem + env(safe-area-inset-bottom))" }}
    />
  );
}
