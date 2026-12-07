"use client";

import { Bus, X } from "lucide-react";
import { CallButton } from "@/components/CallButton";

/**
 * Bus-ticket styled call prompt. Loaded lazily (see CallPopup) so it adds
 * nothing to the initial bundle. Non-modal: it never traps focus or blocks
 * the page. A call is not a reservation, and the copy says so.
 */
export default function CallPopupCard({
  onClose,
  onCall,
}: {
  onClose: () => void;
  onCall: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-label="Call the booking desk"
      className="popup-in fixed right-3 z-40 w-[calc(100vw-1.5rem)] max-w-sm drop-shadow-[0_10px_24px_rgba(16,36,59,0.28)] md:bottom-5 md:right-5"
      style={{ bottom: "calc(5.5rem + env(safe-area-inset-bottom))" }}
    >
      <div className="ticket-notch overflow-hidden rounded-2xl">
        <div className="relative bg-navy px-5 pb-5 pt-4 text-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close call prompt"
            className="absolute right-1.5 top-1.5 grid h-11 w-11 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <p className="pr-10 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
            Independent booking desk
          </p>
          <p className="mt-2 pr-8 font-heading text-2xl font-extrabold leading-tight">
            Planning a bus trip?
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/70" aria-hidden="true">
            <span>Your city</span>
            <span className="h-px flex-1 border-t-2 border-dashed border-white/30" />
            <Bus className="h-4 w-4 text-gold" />
            <span className="h-px flex-1 border-t-2 border-dashed border-white/30" />
            <span>Your stop</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            Talk through your trip with a booking specialist. Availability and
            fares are confirmed on the call.
          </p>
        </div>
        <div className="flex h-[8.5rem] flex-col justify-center gap-2.5 border-t-2 border-dashed border-navy/25 bg-white px-5">
          <div onClick={onCall}>
            <CallButton location="popup" fullWidth size="lg" variant="gold" />
          </div>
          <p className="text-center text-xs leading-snug text-muted">
            A call is not a booking until the desk confirms your reservation.
          </p>
        </div>
      </div>
    </div>
  );
}
