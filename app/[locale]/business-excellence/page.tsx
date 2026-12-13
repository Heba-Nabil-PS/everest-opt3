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

export async function generateMetadata(props: PageProps<"/[locale]/business-excellence">): Promise<Metadata> {
  const { locale } = await props.params;
  const d = getDictionary(locale);
  return {
    title: d.excellence.meta.title,
    description: d.excellence.meta.description,
    alternates: { canonical: `/${locale}/business-excellence` },
  };
}

/**
 * Business Excellence (client amend S2): certifications, product approvals
 * and regulatory compliance. Shares its template and switch with the
 * Sustainability page.
 */
export default async function BusinessExcellencePage(props: PageProps<"/[locale]/business-excellence">) {
  const { locale } = await props.params;
  const typedLocale = locale as Locale;
  const d = getDictionary(locale);
  const e = d.excellence;
  const path = (p: string) => localePath(typedLocale, p);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: d.common.home, url: `${site.url}${path("/")}` },
          { name: d.nav.businessExcellence, url: `${site.url}${path("/business-excellence")}` },
        ]}
      />

      <PageHero
        image="/images/about-factory.jpg"
        eyebrow={e.sectionLabel}
        title={e.hero.headline}
        subline={e.hero.subline}
        crumbLabel={d.a11y.breadcrumb}
        crumbs={[{ label: d.common.home, href: path("/") }, { label: d.nav.businessExcellence }]}
      />

      <ExcellenceSwitch current="excellence" locale={typedLocale} dictionary={d} />

      {/* Commitment */}
      <section aria-labelledby="commitment-heading" className="py-12 lg:py-16">
        <Shell className="max-w-6xl text-center">
          <SectionHeading
            id="commitment-heading"
            eyebrow={e.commitment.eyebrow}
            title={e.commitment.heading}
            align="center"
            inverse
           
            className="mx-auto"
          />
          {e.commitment.paragraphs.map((paragraph) => (
            <TextReveal as="p" variant="scrub" key={paragraph.slice(0, 24)} className="mx-auto mt-5 max-w-[100ch] text-ink-inverse-muted lg:text-lg">
              {paragraph}
            </TextReveal>
          ))}
        </Shell>
      </section>

      {/* Management systems */}
      <section aria-labelledby="systems-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading id="systems-heading" eyebrow={e.systems.eyebrow} title={e.systems.heading} intro={e.systems.intro} inverse />
          <Reveal as="ul" stagger className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {e.systems.items.map((item) => (
              <li key={item.id} className="panel-light flex flex-col items-center rounded-2xl p-4 text-center sm:p-6">
                <Image
                  src={`/images/excellence/${item.id}-logo.png`}
                  alt=""
                  width={200}
                  height={200}
                  className="h-28 w-28 object-contain sm:h-44 sm:w-44"
                />
                <p className="ltr-inline mt-4 whitespace-nowrap font-display text-base font-bold text-ink-strong sm:mt-5 sm:text-lg">{item.standard}</p>
                <p className="mt-1 text-sm text-ink-muted">{item.title}</p>
              </li>
            ))}
          </Reveal>
        </Shell>
      </section>

      {/* Product certifications and regulatory compliance */}
      <section aria-labelledby="product-cert-heading" className="py-12 lg:py-16">
        <Shell className="grid gap-5 md:grid-cols-2">
          <article className="panel-light flex flex-col rounded-3xl p-8">
            <span className="grid h-28 w-28 place-items-center rounded-2xl bg-ice text-glacier-700">
              <Icon name="bolt" size={32} className="h-12 w-12" />
            </span>
            <h2 id="product-cert-heading" className="mt-6 font-display text-2xl">
              {e.product.heading}
            </h2>
            <p className="mt-3 text-ink-muted">{e.product.body}</p>
            <p className="mt-5 self-start rounded-full bg-glacier-100 px-4 py-2 text-sm font-semibold text-glacier-800">
              {e.product.badge}
            </p>
          </article>
          <article className="panel-light flex flex-col rounded-3xl p-8">
            <Image
              src="/images/excellence/regulatory-compliance-logo.png"
              alt=""
              width={160}
              height={160}
              className="h-32 w-32 rounded-xl object-contain"
            />
            <h2 className="mt-6 font-display text-2xl">{e.regulatory.heading}</h2>
            <p className="mt-3 text-ink-muted">{e.regulatory.body}</p>
          </article>
        </Shell>
      </section>

      {/* Closing */}
      <section aria-labelledby="excellence-closing-heading" className="pb-16 pt-4 lg:pb-20">
        <Shell>
          <Reveal className="flex flex-col gap-8 rounded-3xl border border-white/15 bg-[linear-gradient(135deg,#2b2a68,#131233)] p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div>
              <Eyebrow inverse>{e.closing.eyebrow}</Eyebrow>
              <h2 id="excellence-closing-heading" className="mt-4 max-w-[36ch] text-3xl text-white md:text-4xl">
                {e.closing.heading}
              </h2>
              <p className="mt-3 max-w-[88ch] text-white/75 lg:text-lg">{e.closing.body}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink href={path("/sustainability")} icon="arrowRight">
                {e.closing.primary}
              </ButtonLink>
              <ButtonLink href={path("/research-and-development")} variant="inverse">
                {e.closing.secondary}
              </ButtonLink>
            </div>
          </Reveal>
        </Shell>
      </section>
    </>
  );
}
