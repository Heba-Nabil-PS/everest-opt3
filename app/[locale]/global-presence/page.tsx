import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PlantTimeline } from "@/components/sections/PlantTimeline";
import { PresenceMap } from "@/components/art/PresenceMap";
import { SectionHeading, Shell } from "@/components/ui/Section";
import { FigureRow } from "@/components/ui/FigureRow";
import { ButtonLink } from "@/components/ui/Button";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { FilmLink } from "@/components/sections/StoryFilm";
import { presenceLocations } from "@/lib/data/locations";
import { filmFor } from "@/lib/data/news";
import { site } from "@/lib/data/site";
import { getDictionary } from "@/lib/i18n";
import { Reveal } from "@/components/motion/Reveal";
import { localePath, type Locale } from "@/lib/i18n/config";

export async function generateMetadata(props: PageProps<"/[locale]/global-presence">): Promise<Metadata> {
  const { locale } = await props.params;
  const d = getDictionary(locale);
  return {
    title: d.presence.meta.title,
    description: d.presence.meta.description,
    alternates: { canonical: `/${locale}/global-presence` },
  };
}

/**
 * Global Presence (client amends GP1–GP5): just the plant timeline and the
 * interactive map, closing on the Contact page. Country cards, the Varun
 * Beverages partnership, expansion milestones, offices and "why we build
 * where we build" were removed.
 */
export default async function GlobalPresencePage(props: PageProps<"/[locale]/global-presence">) {
  const { locale } = await props.params;
  const typedLocale = locale as Locale;
  const d = getDictionary(locale);
  const p = d.presence;
  const path = (href: string) => localePath(typedLocale, href);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: d.common.home, url: `${site.url}${path("/")}` },
          { name: d.nav.presence, url: `${site.url}${path("/global-presence")}` },
        ]}
      />

      <PageHero
        image="/images/presence-port.jpg"
        eyebrow={p.hero.eyebrow}
        title={p.hero.headline}
        subline={p.hero.subline}
        crumbLabel={d.a11y.breadcrumb}
        crumbs={[{ label: d.common.home, href: path("/") }, { label: d.nav.presence }]}
      >
        <div className="mt-8">
          <ButtonLink href={path("/about")} icon="arrowRight">
            {p.hero.cta}
          </ButtonLink>
        </div>
      </PageHero>

      {/* Plants */}
      <section aria-labelledby="plants-heading" className="py-12 lg:py-16">
        <Shell>
          <PlantTimeline
            heading={p.plants.heading}
            note={p.plants.note}
            upcomingLabel={p.plants.upcomingLabel}
            items={p.plants.items}
          />
          {/* The same anniversary film as About, opened from the timeline it narrates. */}
          <div className="mt-8 flex justify-center">
            <FilmLink film={filmFor(typedLocale)} label={p.plants.watchFilm} closeLabel={d.a11y.closeDialog} />
          </div>
        </Shell>
      </section>

      {/* Interactive map */}
      <section aria-labelledby="map-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading id="map-heading" eyebrow={p.map.eyebrow} title={p.map.heading} intro={p.map.intro} inverse />

          <FigureRow items={p.map.stats} className="mt-8" />

          <p className="mt-8 text-sm text-ink-inverse-muted">{p.map.muHint}</p>
          <div className="mt-3">
            <PresenceMap
              locations={presenceLocations}
              locale={typedLocale}
              contactHref={path("/contact")}
              labels={{
                filters: p.map.filters,
                filterLabel: p.map.filterLabel,
                selected: p.map.selected,
                types: p.map.types,
                comingNext: p.map.comingNext,
                serviceNote: p.map.serviceNote,
                contact: p.map.contact,
                locationsLabel: p.map.locationsLabel,
              }}
            />
          </div>
        </Shell>
      </section>

      {/* Closing: to the Contact page */}
      <section aria-labelledby="presence-cta-heading" className="pb-16 pt-4 lg:pb-20">
        <Shell>
          <Reveal className="flex flex-col gap-8 rounded-3xl border border-white/15 bg-[linear-gradient(135deg,#2b2a68,#131233)] p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div>
              <h2 id="presence-cta-heading" className="max-w-[24ch] text-3xl text-white md:text-4xl">
                {p.cta.heading}
              </h2>
              <p className="mt-3 max-w-[58ch] text-white/75">{p.cta.body}</p>
            </div>
            <ButtonLink href={path("/contact")} icon="arrowRight" className="shrink-0">
              {p.cta.primary}
            </ButtonLink>
          </Reveal>
        </Shell>
      </section>
    </>
  );
}
