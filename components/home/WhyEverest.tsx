import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading, Shell } from "@/components/ui/Section";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";

/**
 * Why Everest, as the client's Option 1 mockup: five columns side by side on
 * the navy ground, split by light vertical rules (no cards), each with its
 * number, title, text and one outline button to the page it describes. The
 * buttons share one baseline. Columns stack below lg, split by top rules.
 */
export function WhyEverest({ locale, dictionary: d }: { locale: Locale; dictionary: Dictionary }) {
  const p = d.home.pillars;

  return (
    <section aria-labelledby="why-heading" className="relative py-12 lg:py-16">
      <Shell>
        <SectionHeading id="why-heading" eyebrow={p.eyebrow} title={p.heading} inverse />

        <ol className="mt-12 grid sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {p.items.map((item, index) => (
            <li
              key={item.title}
              className="flex flex-col border-white/20 py-8 max-lg:border-t sm:pe-6 lg:border-s lg:px-3 lg:py-2 xl:px-6 lg:first:border-s-0 lg:first:ps-0"
            >
              <span className="tabular text-sm text-white/70">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl leading-snug font-normal text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/70">{item.body}</p>
              <div className="mt-auto pt-8">
                <Link
                  href={localePath(locale, item.link.href)}
                  className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/50 px-3 text-xs text-white xl:gap-2 xl:px-4 xl:text-sm no-underline transition-colors hover:border-glacier-300 hover:text-glacier-300"
                >
                  {item.link.label}
                  <Icon name="arrowRight" size={16} className="rtl:-scale-x-100" />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </Shell>
    </section>
  );
}
