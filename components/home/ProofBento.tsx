import { Icon, type IconName } from "@/components/ui/Icon";
import { Eyebrow, Shell } from "@/components/ui/Section";
import { StatFigure } from "@/components/ui/StatFigure";
import type { Locale } from "@/lib/i18n/config";
import { TextReveal } from "@/components/motion/TextReveal";
import type { Dictionary } from "@/lib/i18n";

/** One glyph per headline figure, in dictionary order (years, countries,
 *  people, markets, coolers, capacity). */
const statIcons: IconName[] = ["snow", "factory", "users", "globe", "box", "gauge"];

/**
 * "Everest at a glance": the brand statement beside its heading, then the six
 * headline figures in ruled columns on the navy ground, like Why Everest and
 * Latest News (six across from
 * lg, three by two below). A figure carries a detail line only where the
 * client asked for one (the manufacturing countries).
 */
export function ProofBento({ locale, dictionary: d }: { locale: Locale; dictionary: Dictionary }) {
  return (
    <section aria-labelledby="proof-heading" className="relative py-12 lg:py-16">
      <Shell>
        <div className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-12">
          <div className="flex flex-col gap-2 lg:pt-1.5">
            <Eyebrow inverse>{d.home.discover.eyebrow}</Eyebrow>
            <h2 id="proof-heading" className="text-sm font-normal text-white/60">
              {d.home.trust.heading}
            </h2>
          </div>
          <TextReveal as="p" variant="scrub" className="max-w-[60ch] font-display text-lg leading-normal text-white sm:text-xl">
            {d.home.discover.body}
          </TextReveal>
        </div>

        <ul
          aria-label={d.home.trust.heading}
          className="mt-10 grid grid-cols-2 border-y border-white/20 sm:grid-cols-3 lg:mt-12 lg:grid-cols-6"
        >
          {d.home.trust.stats.map((stat, index) => (
            <li
              key={stat.label}
              className="flex flex-col border-white/20 px-4 py-5 sm:px-5 sm:py-6 lg:px-6 lg:py-7 max-sm:even:border-s max-sm:nth-[n+3]:border-t sm:max-lg:not-nth-[3n+1]:border-s sm:max-lg:nth-[n+4]:border-t lg:not-first:border-s"
            >
              <StatFigure
                value={stat.value}
                suffix={stat.suffix}
                locale={locale}
                className="text-3xl text-white sm:text-4xl lg:text-[2.5rem]"
              />
              <span aria-hidden="true" className="mt-3 block h-0.5 w-6 rounded-full bg-glacier-400" />
              <p className="mt-3 flex items-start gap-1.5 text-sm leading-snug text-white/80">
                <Icon
                  name={statIcons[index % statIcons.length]}
                  size={16}
                  className="mt-px shrink-0 text-glacier-300"
                />
                <span>{stat.label}</span>
              </p>
              {stat.detail ? (
                <p className="mt-1 ps-5.5 text-xs leading-snug text-white/55">{stat.detail}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </Shell>
    </section>
  );
}
