import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";

/**
 * The first tile in the product grid (client amend P3): not a model but the
 * customization service, so it stays a deep navy tile among the light
 * product cards. What can be customized shows as chips, then the three
 * steps, then the way into the customization page. The whole tile is one
 * link.
 */
export function CustomizationCard({ locale, dictionary: d }: { locale: Locale; dictionary: Dictionary }) {
  const c = d.products.customizationCard;

  return (
    <Link
      href={localePath(locale, "/customize")}
      className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-glacier-400/35 bg-[linear-gradient(160deg,#2b2a68_0%,#1b1a47_55%,#131233_100%)] p-6 text-white no-underline shadow-[0_24px_50px_-28px_rgb(2_3_20/0.9)] transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-glacier-300 focus-visible:border-glacier-300"
    >
      <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-glacier-400/15 px-3 py-1 text-2xs font-semibold uppercase tracking-[0.12em] text-glacier-300">
        <Icon name="sparkle" size={16} />
        {c.eyebrow}
      </span>

      <h3 className="mt-5 font-display text-2xl leading-tight text-white">{c.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/75">{c.body}</p>

      <ul aria-label={c.title} className="mt-5 flex flex-wrap gap-1.5">
        {c.options.map((option) => (
          <li key={option} className="rounded-full border border-white/20 px-2.5 py-1 text-xs text-white/85">
            {option}
          </li>
        ))}
      </ul>

      <ol className="mt-6 flex flex-col gap-3">
        {c.steps.map((step, index) => (
          <li key={step} className="flex items-center gap-3 text-sm text-white/90">
            <span className="tabular grid h-6 w-6 shrink-0 place-items-center rounded-full bg-glacier-400/20 text-2xs font-semibold text-glacier-300">
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>

      <span className="mt-auto pt-8">
        <span className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-glacier-400 px-5 text-sm font-semibold text-navy-950 transition-colors duration-200 group-hover:bg-glacier-300">
          {c.cta}
          <Icon name="arrowRight" size={16} className="rtl:-scale-x-100" />
        </span>
      </span>
    </Link>
  );
}
