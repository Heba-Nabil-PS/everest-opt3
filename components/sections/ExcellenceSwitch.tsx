import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * The switch under the header of the two Business Excellence & Sustainability
 * pages (client amend S1): a two-way pill that moves the visitor between them.
 */
export function ExcellenceSwitch({
  current,
  locale,
  dictionary: d,
}: {
  current: "excellence" | "sustainability";
  locale: Locale;
  dictionary: Dictionary;
}) {
  const items = [
    { key: "excellence", label: d.nav.businessExcellence, href: "/business-excellence" },
    { key: "sustainability", label: d.nav.sustainability, href: "/sustainability" },
  ] as const;

  return (
    <nav aria-label={d.nav.excellenceSustainability} className="flex justify-center pt-10">
      <ul className="panel-light inline-flex gap-1 rounded-full p-1.5">
        {items.map((item) => {
          const active = item.key === current;
          return (
            <li key={item.key}>
              <Link
                href={localePath(locale, item.href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold no-underline transition-colors",
                  active ? "bg-navy-700 text-white" : "text-ink-strong hover:bg-surface-muted",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
