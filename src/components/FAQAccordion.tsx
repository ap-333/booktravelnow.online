"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export type FaqItem = { q: string; a: string };

/**
 * Accessible accordion: each question is a real <button> with aria-expanded
 * and aria-controls, answers are labelled regions. Keyboard: Tab/Enter/Space.
 * Answers are plain strings so the same data can feed FAQPage structured data.
 */
export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const base = useId();
  const [open, setOpen] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const btnId = `${base}-q-${i}`;
        const panelId = `${base}-a-${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-bold text-navy hover:text-brand sm:px-6 sm:text-lg"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-brand transition-transform ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="px-5 pb-5 sm:px-6"
            >
              <p className="max-w-3xl leading-relaxed text-ink/85">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
