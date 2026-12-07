import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  trail,
  tone = "light",
}: {
  trail: { name: string; path: string }[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((item, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={dark ? "text-white/70" : "text-muted"}>
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={`underline-offset-2 hover:underline ${dark ? "text-white" : "text-brand"}`}
                >
                  {item.name}
                </Link>
              )}
              {!last && (
                <ChevronRight
                  className={`h-3.5 w-3.5 ${dark ? "text-white/50" : "text-muted"}`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
