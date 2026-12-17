import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading, Shell } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { CustomizeForm } from "@/components/forms/CustomizeForm";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/data/site";
import { getDictionary } from "@/lib/i18n";
import { Reveal } from "@/components/motion/Reveal";
import { localePath, type Locale } from "@/lib/i18n/config";

export async function generateMetadata(props: PageProps<"/[locale]/customize">): Promise<Metadata> {
  const { locale } = await props.params;
  const d = getDictionary(locale);
  return {
    title: d.customize.meta.title,
    description: d.customize.meta.description,
    alternates: { canonical: `/${locale}/customize` },
  };
}

/**
 * Customize Your Fridge (client amend P6): one overview page instead of a
 * step-by-step wizard. Everything that can be customized is shown at once,
 * with a "Something else?" tile for anything not listed, then the three-step
 * process and a single inquiry form where the visitor ticks what they want.
 */
export default async function CustomizePage(props: PageProps<"/[locale]/customize">) {
  const { locale } = await props.params;
  const typedLocale = locale as Locale;
  const d = getDictionary(locale);
  const c = d.customize;
  const path = (p: string) => localePath(typedLocale, p);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: d.common.home, url: `${site.url}${path("/")}` },
          { name: d.cta.customizeFridge, url: `${site.url}${path("/customize")}` },
        ]}
      />

      <PageHero
        image="/images/gallery-assembly.jpg"
        eyebrow={c.hero.eyebrow}
        title={c.hero.headline}
        subline={c.hero.subline}
        crumbLabel={d.a11y.breadcrumb}
        crumbs={[{ label: d.common.home, href: path("/") }, { label: d.cta.customizeFridge }]}
      >
        <ButtonLink href="#customize-inquiry" size="lg" icon="arrowRight" className="mt-8">
          {c.hero.cta}
        </ButtonLink>
      </PageHero>

      {/* What we can customize */}
      <section aria-labelledby="options-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading id="options-heading" title={c.optionsHeading} intro={c.optionsIntro} inverse />
          <Reveal as="ul" stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.options.map((option) => (
              <li key={option.id} className="panel-light panel-light-hover flex flex-col gap-3 rounded-2xl p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-glacier-100 text-glacier-700">
                  <Icon name={option.icon as IconName} size={20} />
                </span>
                <h3 className="font-display text-lg leading-snug font-bold">{option.title}</h3>
                <p className="text-sm text-ink-muted">{option.body}</p>
              </li>
            ))}
            {/* Spans two columns so the ten options plus this card close the grid
                on a full row at both two and four columns (client amend, Dec). */}
            <li className="sm:col-span-2">
              <a
                href="#customize-inquiry"
                className="panel-accent panel-dark-hover group flex h-full flex-col gap-3 rounded-2xl p-5 text-white no-underline"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-glacier-400/20 text-glacier-300">
                  <Icon name="plus" size={20} />
                </span>
                <span className="font-display text-lg leading-snug font-bold">{c.somethingElse.title}</span>
                <span className="text-sm text-white/75">{c.somethingElse.body}</span>
                <Icon name="arrowRight" size={20} className="mt-auto text-glacier-300 rtl:-scale-x-100" />
              </a>
            </li>
          </Reveal>
        </Shell>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading id="how-heading" title={c.howHeading} inverse />
          <Reveal as="ol" stagger className="mt-8 grid gap-4 md:grid-cols-3">
            {c.how.map((step, index) => (
              <li key={step.title} className="flex gap-4 border-t border-white/25 pt-5">
                <span className="tabular font-display text-3xl text-glacier-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-lg font-bold text-white">{step.title}</span>
                  <span className="mt-1 block text-sm text-ink-inverse-muted">{step.body}</span>
                </span>
              </li>
            ))}
          </Reveal>
        </Shell>
      </section>

      {/* Inquiry */}
      <section id="customize-inquiry" aria-labelledby="inquiry-heading" className="scroll-mt-28 pb-16 pt-8 lg:pb-20">
        <Shell>
          <div className="panel-dark mx-auto max-w-4xl rounded-3xl p-6 sm:p-8 lg:p-10">
            <h2 id="inquiry-heading" className="font-display text-2xl md:text-3xl">
              {c.formHeading}
            </h2>
            <p className="mt-2 text-ink-muted">{c.formIntro}</p>
            <div className="mt-8">
              <CustomizeForm locale={typedLocale} dictionary={d} />
            </div>
          </div>
        </Shell>
      </section>
    </>
  );
}
