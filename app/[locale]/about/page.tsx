import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { Eyebrow, SectionHeading, Shell } from "@/components/ui/Section";
import { FigureRow } from "@/components/ui/FigureRow";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { FilmCover } from "@/components/sections/StoryFilm";
import { directors } from "@/lib/data/company";
import { filmFor } from "@/lib/data/news";
import { site } from "@/lib/data/site";
import { getDictionary } from "@/lib/i18n";
import { localePath, type Locale } from "@/lib/i18n/config";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";

/** Initials for a leader whose approved portrait has not been supplied yet. */
const initials = (name: string) =>
  name
    .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, "")
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export async function generateMetadata(props: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await props.params;
  const d = getDictionary(locale);
  return {
    title: d.about.meta.title,
    description: d.about.meta.description,
    alternates: { canonical: `/${locale}/about` },
  };
}

/**
 * About Everest (client amends A1–A6): header, company overview with its
 * figures, mission and vision, the values as an expanding list, strategic
 * leadership without bios, and a closing band back to the products. The
 * milestone timeline moved to Global Presence.
 */
export default async function AboutPage(props: PageProps<"/[locale]/about">) {
  const { locale } = await props.params;
  const typedLocale = locale as Locale;
  const d = getDictionary(locale);
  const a = d.about;
  const path = (p: string) => localePath(typedLocale, p);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: d.common.home, url: `${site.url}${path("/")}` },
          { name: d.nav.about, url: `${site.url}${path("/about")}` },
        ]}
      />

      <PageHero
        image="/images/about-factory.jpg"
        eyebrow={a.hero.eyebrow}
        title={a.hero.headline}
        subline={a.hero.subline}
        crumbLabel={d.a11y.breadcrumb}
        crumbs={[{ label: d.common.home, href: path("/") }, { label: d.nav.about }]}
      />

      {/* Company overview */}
      <section aria-labelledby="story-heading" className="py-12 lg:py-16">
        <Shell>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <div>
              <SectionHeading id="story-heading" eyebrow={a.overview.eyebrow} title={a.overview.heading} inverse />
              {/* `scrub`: each paragraph lights up word by word with the scroll,
                  as on the earlier About. Each drives its own trigger, so a
                  plain wrapper here: a staggered Reveal would fight them. */}
              <div className="mt-6 flex flex-col gap-4 text-ink-inverse-muted">
                {a.overview.paragraphs.map((paragraph) => (
                  <TextReveal as="p" variant="scrub" key={paragraph.slice(0, 24)}>
                    {paragraph}
                  </TextReveal>
                ))}
              </div>
            </div>
            {/* The anniversary film in place of the story photo; plays in a lightbox on click. */}
            <Reveal animation="scale-in">
            <FilmCover
              film={filmFor(typedLocale)}
              fallbackPoster="/images/hero-factory.jpg"
              className="aspect-4/3"
              labels={{
                play: d.home.news.play,
                close: d.a11y.closeDialog,
                duration: d.home.news.duration,
                brand: d.home.news.brand,
              }}
            />
            </Reveal>
          </div>

          <FigureRow items={a.overview.stats} className="mt-10" />
        </Shell>
      </section>

      {/* Mission and vision */}
      <section aria-labelledby="mvv-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading
            id="mvv-heading"
            eyebrow={a.mvv.eyebrow}
            title={a.mvv.heading}
            intro={a.mvv.brandMessage}
            align="center"
            inverse
           
            className="mx-auto"
          />
          <Reveal as="div" stagger className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              { block: a.mvv.mission, icon: "gauge" as const },
              { block: a.mvv.vision, icon: "globe" as const },
            ].map(({ block, icon }, index) => (
              /* As the mockup: Mission on navy, Vision on the deeper navy. */
              <article key={block.label} className={cn("rounded-3xl p-8 lg:p-10", index === 0 ? "panel-dark" : "panel-deep")}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-glacier-100 text-glacier-700">
                  <Icon name={icon} size={24} />
                </span>
                <p className="mt-6 text-2xs font-semibold uppercase tracking-[0.18em] text-glacier-600">{block.label}</p>
                <p className="mt-3 max-w-[44ch] font-display text-xl leading-snug text-ink-strong md:text-2xl">{block.body}</p>
              </article>
            ))}
          </Reveal>
        </Shell>
      </section>

      {/* Values: an expanding list, the first one open */}
      <section aria-labelledby="values-heading" className="py-12 lg:py-16">
        <Shell className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <SectionHeading
            id="values-heading"
            eyebrow={a.mvv.values.eyebrow}
            title={a.mvv.values.heading}
            intro={a.mvv.values.intro}
            inverse
           
          />
          <Reveal as="ol" stagger className="divide-y divide-hairline border-y border-hairline">
            {a.mvv.values.items.map((value, index) => (
              <li key={value.title}>
                <details className="group" open={index === 0}>
                  <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 py-3 [&::-webkit-details-marker]:hidden">
                    <span className="tabular w-6 text-sm font-semibold text-glacier-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-display text-xl text-ink-strong">{value.title}</span>
                    <Icon name="chevronDown" size={20} className="text-glacier-600 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="pb-5 ps-10 text-ink-muted">{value.body}</p>
                </details>
              </li>
            ))}
          </Reveal>
        </Shell>
      </section>

      {/* Strategic leadership, without bios */}
      <section aria-labelledby="leadership-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading
            id="leadership-heading"
            eyebrow={a.leadership.eyebrow}
            title={a.leadership.heading}
            intro={a.leadership.intro}
            inverse
           
          />
          <Reveal as="ul" stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {directors.map((person) => (
              <li key={person.id} className="panel-dark overflow-hidden rounded-2xl">
                <div className="relative aspect-4/5 bg-ice">
                  {person.photo ? (
                    <Image
                      src={person.photo}
                      alt={`${person.name[typedLocale]}, ${person.role[typedLocale]}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-[center_20%]"
                    />
                  ) : (
                    <div role="img" aria-label={person.name[typedLocale]} className="absolute inset-0 grid place-items-center">
                      <span className="grid h-28 w-28 place-items-center rounded-full bg-navy-700 font-display text-4xl font-bold text-white">
                        {initials(person.name.en)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold">{person.name[typedLocale]}</h3>
                  <p className="mt-1 text-sm font-medium text-glacier-600">{person.role[typedLocale]}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </Shell>
      </section>

      {/* Closing band */}
      <section aria-labelledby="about-cta-heading" className="pb-16 pt-4 lg:pb-20">
        <Shell>
          <Reveal className="flex flex-col gap-8 rounded-3xl border border-white/15 bg-[linear-gradient(135deg,#2b2a68,#131233)] p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div>
              <Eyebrow inverse>{a.cta.eyebrow}</Eyebrow>
              <h2 id="about-cta-heading" className="mt-4 max-w-[22ch] text-3xl text-white md:text-4xl">
                {a.cta.heading}
              </h2>
              <p className="mt-3 max-w-[58ch] text-white/75">{a.cta.body}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink href={path("/products")} icon="arrowRight">
                {a.cta.primary}
              </ButtonLink>
              <ButtonLink href={path("/customize")} variant="inverse">
                {a.cta.secondary}
              </ButtonLink>
            </div>
          </Reveal>
        </Shell>
      </section>
    </>
  );
}
