import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow, SectionHeading, Shell } from "@/components/ui/Section";
import { FigureRow } from "@/components/ui/FigureRow";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/data/site";
import { getDictionary } from "@/lib/i18n";
import { ClimateMap } from "@/components/art/ClimateMap";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { localePath, type Locale } from "@/lib/i18n/config";

/** Client-supplied logo per recognition card (Dec amend); the last card keeps
 *  an icon. ISO 22044 / BEE India has no logo supplied yet, so it shows an icon
 *  at logo size until the client sends one: drop its path in here. */
const recognitionLogos: (string | undefined)[] = ["/images/excellence/iso-17025-logo.png", undefined, undefined];

/** One glyph per engineering capability, in dictionary order. */
const capabilityIcons: IconName[] = ["cube", "layers", "snow", "bolt", "temperature", "wrench"];

export async function generateMetadata(props: PageProps<"/[locale]/research-and-development">): Promise<Metadata> {
  const { locale } = await props.params;
  const d = getDictionary(locale);
  return {
    title: d.innovation.meta.title,
    description: d.innovation.meta.description,
    alternates: { canonical: `/${locale}/research-and-development` },
  };
}

/**
 * Research & Development, built from the client's R&D copy (amend R1). No
 * customer brand names appear on this page; customer approvals are described
 * generically. Photographs are stand-ins until the new shoot.
 */
export default async function InnovationPage(props: PageProps<"/[locale]/research-and-development">) {
  const { locale } = await props.params;
  const typedLocale = locale as Locale;
  const d = getDictionary(locale);
  const r = d.innovation;
  const path = (p: string) => localePath(typedLocale, p);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: d.common.home, url: `${site.url}${path("/")}` },
          { name: d.nav.innovation, url: `${site.url}${path("/research-and-development")}` },
        ]}
      />

      {/* Hero */}
      <section aria-labelledby="rnd-heading" className="under-header pb-12 lg:pb-16">
        <Shell className="pt-8 lg:pt-12">
          <Breadcrumbs
            label={d.a11y.breadcrumb}
            inverse
            items={[{ label: d.common.home, href: path("/") }, { label: d.nav.innovation }]}
          />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
            <div>
              <Eyebrow inverse>{r.hero.eyebrow}</Eyebrow>
              <h1 id="rnd-heading" className="mt-4 text-4xl leading-[1.05] text-white md:text-5xl lg:text-6xl">
                {r.hero.headline}
              </h1>
              <p className="mt-5 font-semibold text-glacier-300">{r.hero.tagline}</p>
              <p className="mt-4 max-w-[56ch] text-lg text-ink-inverse-muted">{r.hero.subline}</p>
            </div>
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
              <Image src="/images/rnd-lab.jpg" alt="" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
        </Shell>
      </section>

      {/* In-house R&D */}
      <section aria-labelledby="inhouse-heading" className="py-12 lg:py-16">
        <Shell>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
              <Image src="/images/rnd-engineers.jpg" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div>
              <SectionHeading id="inhouse-heading" eyebrow={r.inHouse.eyebrow} title={r.inHouse.heading} inverse />
              <TextReveal as="p" variant="scrub" className="mt-5 text-ink-inverse-muted">{r.inHouse.body}</TextReveal>
            </div>
          </div>
          <FigureRow items={r.inHouse.stats} className="mt-10" />
        </Shell>
      </section>

      {/* Engineering capabilities */}
      <section aria-labelledby="capabilities-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading
            id="capabilities-heading"
            eyebrow={r.capabilities.eyebrow}
            title={r.capabilities.heading}
            intro={r.capabilities.intro}
            align="center"
            inverse
           
            className="mx-auto"
          />
          <Reveal as="ul" stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {r.capabilities.items.map((item, index) => (
              <li key={item.title} className="panel-light panel-light-hover flex flex-col gap-3 rounded-2xl p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-glacier-100 text-glacier-700">
                  <Icon name={capabilityIcons[index] ?? "cube"} size={20} />
                </span>
                <h3 className="font-display text-lg leading-snug font-bold">{item.title}</h3>
                <p className="text-sm text-ink-muted">{item.body}</p>
              </li>
            ))}
          </Reveal>
        </Shell>
      </section>

      {/* Refrigeration solutions */}
      <section aria-labelledby="solutions-heading" className="py-12 lg:py-16">
        <Shell>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading id="solutions-heading" eyebrow={r.solutions.eyebrow} title={r.solutions.heading} intro={r.solutions.intro} inverse />
            <ButtonLink href={path("/products")} icon="arrowRight" className="shrink-0">
              {r.solutions.cta}
            </ButtonLink>
          </div>
          <Reveal as="ul" stagger className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {r.solutions.items.map((item) => (
              <li key={item} className="panel-light flex items-center gap-3 rounded-xl px-5 py-4 text-sm font-medium text-ink-strong">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-glacier-400" />
                {item}
              </li>
            ))}
          </Reveal>
        </Shell>
      </section>

      {/* Testing and validation */}
      {/* On its own navy band, as in the mockup: heading and labs across the
          top, then the photo beside the capabilities as a ruled list. */}
      <section
        aria-labelledby="testing-heading"
        className="border-y border-white/10 bg-[linear-gradient(180deg,rgb(43_42_104/0.5),rgb(19_18_51/0.25))] py-14 lg:py-20"
      >
        <Shell>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-14">
            <SectionHeading id="testing-heading" eyebrow={r.testing.eyebrow} title={r.testing.heading} inverse />
            <div>
              <p className="text-ink-inverse-muted lg:text-lg">{r.testing.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {r.testing.labs.map((lab) => (
                  <li key={lab} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm text-white">
                    <Icon name="pin" size={16} className="text-glacier-300" />
                    {lab}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Photo and capabilities share one height: the capabilities fill
              the column as a 2 × 3 grid of tiles, as in the mockup. */}
          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-2 lg:items-stretch lg:gap-14">
            <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-white/10 lg:aspect-auto lg:min-h-full">
              <Image src="/images/rnd-testing.jpg" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col">
              <h3 className="font-display text-xl text-white">{r.testing.listHeading}</h3>
              <Reveal as="ul" stagger className="mt-5 grid flex-1 auto-rows-fr gap-3 sm:grid-cols-2">
                {r.testing.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 text-white/90">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-glacier-400/15 text-glacier-300">
                      <Icon name="check" size={16} />
                    </span>
                    {item}
                  </li>
                ))}
              </Reveal>
            </div>
          </div>
        </Shell>
      </section>

      {/* Standards and recognition */}
      <section aria-labelledby="recognition-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading
            id="recognition-heading"
            eyebrow={r.recognition.eyebrow}
            title={r.recognition.heading}
            intro={r.recognition.intro}
            align="center"
            inverse
           
            className="mx-auto"
          />
          <Reveal as="ul" stagger className="mt-10 grid gap-4 md:grid-cols-3">
            {r.recognition.items.map((item, index) => (
              <li key={item.title} className="panel-light flex flex-col items-center gap-2 rounded-2xl p-6 text-center">
                {/* Every card gets the same 96px mark, logo or icon, so the row is balanced. */}
                {recognitionLogos[index] ? (
                  <span className="relative block h-24 w-24">
                    <Image src={recognitionLogos[index]!} alt={item.title} fill sizes="96px" className="object-contain" />
                  </span>
                ) : (
                  <span className="grid h-24 w-24 place-items-center rounded-full bg-glacier-100 text-glacier-700">
                    <Icon name={index === 2 ? "star" : "shield"} size={32} />
                  </span>
                )}
                <h3 className="mt-2 font-display text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-ink-muted">{item.body}</p>
              </li>
            ))}
          </Reveal>
          <p className="mx-auto mt-8 max-w-[70ch] text-center text-ink-inverse-muted">{r.recognition.outro}</p>
        </Shell>
      </section>

      {/* Global climates */}
      <section aria-labelledby="climates-heading" className="py-12 lg:py-16">
        <Shell className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <SectionHeading id="climates-heading" eyebrow={r.climates.eyebrow} title={r.climates.heading} inverse />
            {r.climates.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-5 text-ink-inverse-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="panel-light rounded-3xl p-7">
            <p className="text-2xs font-semibold uppercase tracking-[0.18em] text-ink-muted">{r.climates.cardLabel}</p>
            <div aria-hidden="true" className="mt-5 h-2.5 rounded-full bg-[linear-gradient(90deg,#2cbae2,#23225b_55%,#e0603a)] rtl:bg-[linear-gradient(270deg,#2cbae2,#23225b_55%,#e0603a)]" />
            <div className="mt-4 flex justify-between gap-6">
              <div>
                <p className="font-display text-2xl font-bold text-glacier-600">{r.climates.cold.value}</p>
                <p className="text-sm text-ink-muted">{r.climates.cold.label}</p>
              </div>
              <div className="text-end">
                <p className="ltr-inline font-display text-2xl font-bold" style={{ color: "#f0845c" }}>{r.climates.hot.value}</p>
                <p className="text-sm text-ink-muted">{r.climates.hot.label}</p>
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <ClimateMap className="block aspect-[56/30] w-full" />
            </div>
          </div>
        </Shell>
      </section>

      {/* What we are building next */}
      <section aria-labelledby="future-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading id="future-heading" eyebrow={r.future.eyebrow} title={r.future.heading} intro={r.future.intro} inverse />
          <Reveal as="ol" stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {r.future.items.map((item, index) => (
              <li key={item} className="border-t-2 border-glacier-400 pt-4">
                <span className="tabular text-sm font-semibold text-glacier-300">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-white">{item}</p>
              </li>
            ))}
          </Reveal>
        </Shell>
      </section>

      {/* Closing */}
      <section aria-labelledby="rnd-closing-heading" className="pb-16 pt-4 lg:pb-20">
        <Shell>
          <Reveal className="flex flex-col gap-8 rounded-3xl border border-white/15 bg-[linear-gradient(135deg,#2b2a68,#131233)] p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div>
              <Eyebrow inverse>{r.closing.eyebrow}</Eyebrow>
              <h2 id="rnd-closing-heading" className="mt-4 max-w-[24ch] text-3xl text-white md:text-4xl">
                {r.closing.heading}
              </h2>
              <p className="mt-3 max-w-[58ch] text-white/75">{r.closing.body}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink href={path("/sustainability")} icon="arrowRight">
                {r.closing.primary}
              </ButtonLink>
              <ButtonLink href={path("/business-excellence")} variant="inverse">
                {r.closing.secondary}
              </ButtonLink>
            </div>
          </Reveal>
        </Shell>
      </section>
    </>
  );
}
