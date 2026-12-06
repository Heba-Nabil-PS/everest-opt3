import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/**
 * Key figures on the navy ground, as on the homepage's "At a glance": ruled
 * columns, no boxes. Large white value, a short cyan rule, then the label.
 * Two columns on phones, four from lg. Used on About, R&D and Global Presence.
 * The columns rise in one after another as the row scrolls into view.
 */
export function FigureRow({
  items,
  className,
}: {
  items: readonly { value: string; label: string }[];
  className?: string;
}) {
  return (
    <Reveal as="dl" stagger className={cn("grid grid-cols-2 border-t border-white/15 lg:grid-cols-4", className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col-reverse justify-end border-b border-white/15 py-6 odd:border-e odd:pe-5 even:ps-5 lg:border-e lg:px-6 lg:first:ps-0 lg:last:border-e-0 lg:even:ps-6"
        >
          <dt className="mt-3 text-sm leading-snug text-white/70">{item.label}</dt>
          {/* The cyan rule is drawn by the value itself: a dl row holds only dt and dd. */}
          <dd className="font-display text-3xl leading-none font-bold text-white after:mt-4 after:block after:h-0.5 after:w-8 after:rounded-full after:bg-glacier-400 sm:text-4xl md:text-5xl">
            <span className="ltr-inline">{item.value}</span>
          </dd>
        </div>
      ))}
    </Reveal>
  );
}
