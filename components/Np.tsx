import { toPreeti } from "@/lib/preeti";

const DEVA_RUN = /([\u0900-\u097F]+(?:[\s\u0964?!,]+[\u0900-\u097F]+)*[\u0964?!]?)/;

/**
 * Renders Nepali (Devanagari) runs in the Aakriti display font.
 * Aakriti is a Preeti-layout font, so runs are converted to Preeti keystrokes
 * for display while the real Unicode text stays available to screen readers & search.
 */
export function Np({ children, className = "" }: { children: string; className?: string }) {
  const parts = children.split(DEVA_RUN).filter(Boolean);
  return (
    <span className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {parts.map((p, i) =>
          DEVA_RUN.test(p) && /[\u0900-\u097F]/.test(p) ? (
            <span key={i} className="aakriti text-[1.08em]">
              {toPreeti(p)}
            </span>
          ) : (
            <span key={i}>{p}</span>
          ),
        )}
      </span>
    </span>
  );
}
