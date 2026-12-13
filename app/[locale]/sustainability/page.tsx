import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { ExcellenceSwitch } from "@/components/sections/ExcellenceSwitch";
import { Eyebrow, SectionHeading, Shell } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/data/site";
import { getDictionary } from "@/lib/i18n";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { localePath, type Locale } from "@/lib/i18n/config";

/** Client-supplied illustration per focus area, by id. "products" (D) uses a
 *  stand-in in the same style (Dec amend): the supplied file was a copy of
 *  the ISO/IEC 17025 badge. */
const areaImages: Record<string, string | undefined> = {
  climate: "/images/excellence/esg-climate.png",
  energy: "/images/excellence/esg-energy.png",
  manufacturing: "/images/excellence/esg-manufacturing.png",
  products: "/images/excellence/esg-products.png",
  people: "/images/excellence/esg-people-cover.png",
  "supply-chain": "/images/excellence/esg-supply-chain.png",
};

export async function generateMetadata(props: PageProps<"/[locale]/sustainability">): Promise<Metadata> {
  const { locale } = await props.params;
  const d = getDictionary(locale);
  return {
    title: d.sustainability.meta.title,
    description: d.sustainability.meta.description,
    alternates: { canonical: `/${locale}/sustainability` },
  };
}

/**
 * Sustainability (client amend S3): the ESG approach and six focus areas,
 * then the way forward. Shares its template and switch with the Business
 * Excellence page.
 */
export default async function SustainabilityPage(props: PageProps<"/[locale]/sustainability">) {
  const { locale } = await props.params;
  const typedLocale = locale as Locale;
  const d = getDictionary(locale);
  const s = d.sustainability;
  const path = (p: string) => localePath(typedLocale, p);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: d.common.home, url: `${site.url}${path("/")}` },
          { name: d.nav.sustainability, url: `${site.url}${path("/sustainability")}` },
        ]}
      />

      <PageHero
        image="/images/esg-solar.jpg"
        eyebrow={d.excellence.sectionLabel}
        title={s.hero.headline}
        subline={s.hero.subline}
        crumbLabel={d.a11y.breadcrumb}
        crumbs={[{ label: d.common.home, href: path("/") }, { label: d.nav.sustainability }]}
      />

      <ExcellenceSwitch current="sustainability" locale={typedLocale} dictionary={d} />

      {/* Approach */}
      <section aria-labelledby="approach-heading" className="py-12 lg:py-16">
        <Shell className="max-w-6xl text-center">
          <SectionHeading
            id="approach-heading"
            eyebrow={s.approach.eyebrow}
            title={s.approach.heading}
            align="center"
            inverse
           
            className="mx-auto"
          />
          <TextReveal as="p" variant="scrub" className="mx-auto mt-5 max-w-[100ch] text-ink-inverse-muted lg:text-lg">{s.approach.body}</TextReveal>
        </Shell>
      </section>

      {/* Focus areas */}
      <section aria-labelledby="areas-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading id="areas-heading" eyebrow={s.areas.eyebrow} title={s.areas.heading} inverse />
          <Reveal as="ul" stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.areas.items.map((area, index) => {
              const image = areaImages[area.id];
              return (
                <li key={area.id} className="panel-light flex flex-col overflow-hidden rounded-3xl">
                  <div className="relative aspect-video bg-white">
                    {image ? (
                      <Image src={image} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    ) : (
                      <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-ice text-glacier-600">
                        <Icon name="leaf" size={32} className="h-14 w-14" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col border-t border-hairline p-6">
                    <span className="grid h-7 w-7 place-items-center rounded-md bg-glacier-100 text-xs font-bold text-glacier-800">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <h3 className="mt-3 font-display text-xl leading-snug">{area.title}</h3>
                    <p className="mt-2 text-sm text-ink-muted">{area.body}</p>
                  </div>
                </li>
              );
            })}
          </Reveal>
        </Shell>
      </section>

      {/* Way forward */}
      <section aria-labelledby="forward-heading" className="pb-16 pt-4 lg:pb-20">
        <Shell>
          <Reveal className="flex flex-col gap-8 rounded-3xl border border-white/15 bg-[linear-gradient(135deg,#2b2a68,#131233)] p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div>
              <Eyebrow inverse>{s.closing.eyebrow}</Eyebrow>
              <h2 id="forward-heading" className="mt-4 max-w-[36ch] text-3xl text-white md:text-4xl">
                {s.closing.heading}
              </h2>
              {s.closing.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-3 max-w-[88ch] text-white/75 lg:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink href={path("/business-excellence")} icon="arrowRight">
                {s.closing.primary}
              </ButtonLink>
              <ButtonLink href={path("/research-and-development")} variant="inverse">
                {s.closing.secondary}
              </ButtonLink>
            </div>
          </Reveal>
        </Shell>
      </section>
    </>
  );
}
