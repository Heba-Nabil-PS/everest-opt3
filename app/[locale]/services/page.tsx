import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceWheel } from "@/components/sections/ServiceWheel";
import { RevealRows } from "@/components/motion/RevealRows";
import { SectionHeading, Shell, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ServiceForm } from "@/components/forms/ServiceForm";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/data/site";
import { getDictionary } from "@/lib/i18n";
import { localePath, type Locale } from "@/lib/i18n/config";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";

/** Stand-in photography per service, in dictionary order, until the new shoot. */
const servicePhotos = [
  "/images/gallery-warehouse.jpg",
  "/images/services-technician.jpg",
  "/images/rnd-testing.jpg",
  "/images/gallery-welding.jpg",
  "/images/gallery-assembly.jpg",
  "/images/gallery-robotics.jpg",
  "/images/gallery-retail.jpg",
];

export async function generateMetadata(props: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await props.params;
  const d = getDictionary(locale);
  return {
    title: d.services.meta.title,
    description: d.services.meta.description,
    alternates: { canonical: `/${locale}/services` },
  };
}

/**
 * Everest CoolCare (client amend C1/C2):
 *
 *   Header + intro      the promise, then what CoolCare brings together
 *   Wheel + reach       seven services around the hub, beside where the
 *                       service network is today and where it goes next
 *   Detail              one row per service, no per-row buttons
 *   Request service     the form, then the customer-care teams by territory
 */
export default async function ServicesPage(props: PageProps<"/[locale]/services">) {
  const { locale } = await props.params;
  const typedLocale = locale as Locale;
  const d = getDictionary(locale);
  const s = d.services;
  const path = (p: string) => localePath(typedLocale, p);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: d.common.home, url: `${site.url}${path("/")}` },
          { name: d.nav.services, url: `${site.url}${path("/services")}` },
        ]}
      />

      <PageHero
        image="/images/services-technician.jpg"
        eyebrow={s.hero.eyebrow}
        title={s.hero.headline}
        subline={s.hero.subline}
        crumbLabel={d.a11y.breadcrumb}
        crumbs={[{ label: d.common.home, href: path("/") }, { label: d.nav.services }]}
        wide
      >
        <div className="mt-8">
          <ButtonLink href="#request-service" icon="arrowRight">
            {d.cta.requestService}
          </ButtonLink>
        </div>
      </PageHero>

      {/* Intro */}
      <section aria-labelledby="services-intro-heading" className="py-12 lg:py-16">
        <Shell className="max-w-6xl text-center">
          <h2 id="services-intro-heading" className="mx-auto max-w-[36ch] font-display text-2xl text-white md:text-3xl">
            {s.intro.heading}
          </h2>
          {s.intro.paragraphs.map((paragraph) => (
            <TextReveal as="p" variant="scrub" key={paragraph.slice(0, 24)} className="mx-auto mt-5 max-w-[100ch] text-ink-inverse-muted lg:text-lg">
              {paragraph}
            </TextReveal>
          ))}
        </Shell>
      </section>

      {/* Wheel + reach */}
      <section aria-labelledby="offer-heading" className="py-12 lg:py-16">
        <Shell className="grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:items-start">
          <div>
            <SectionHeading id="offer-heading" eyebrow={s.offer.eyebrow} title={s.offer.heading} inverse />
            <div className="mt-8">
              <ServiceWheel items={s.items} centre={s.offer.centre} />
            </div>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {s.offer.channels.map((channel) => (
                <li key={channel.title} className="panel-light rounded-full px-5 py-2.5 text-sm">
                  <span className="font-semibold text-ink-strong">{channel.title}</span>
                  <span className="text-ink-muted"> · {channel.body}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-center text-sm text-ink-inverse-muted">{s.offer.channelsNote}</p>
          </div>

          <aside aria-labelledby="reach-heading" className="panel-light rounded-3xl p-7">
            <Eyebrow>{s.reach.eyebrow}</Eyebrow>
            <h2 id="reach-heading" className="mt-3 font-display text-2xl">
              {s.reach.heading}
            </h2>
            <ol className="relative mt-7 flex flex-col gap-7 border-s border-hairline-strong ps-6">
              <li className="relative">
                <span aria-hidden="true" className="absolute -start-[1.95rem] top-1 h-3.5 w-3.5 rounded-full bg-glacier-400" />
                <p className="text-2xs font-semibold uppercase tracking-[0.14em] text-ink-muted">{s.reach.home.label}</p>
                <p className="mt-1 font-display text-lg font-bold text-ink-strong">{s.reach.home.title}</p>
                <p className="mt-1 text-sm text-ink-muted">{s.reach.home.body}</p>
              </li>
              <li className="relative">
                <span aria-hidden="true" className="absolute -start-[1.95rem] top-1 h-3.5 w-3.5 rounded-full bg-glacier-400" />
                <p className="text-2xs font-semibold uppercase tracking-[0.14em] text-ink-muted">{s.reach.today.label}</p>
                <p className="mt-1 font-display text-lg font-bold text-ink-strong">
                  <span className="ltr-inline me-1.5 text-3xl">{s.reach.today.figure}</span>
                  {s.reach.today.title}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{s.reach.today.body}</p>
              </li>
              <li className="relative">
                <span aria-hidden="true" className="absolute -start-[1.95rem] top-1 h-3.5 w-3.5 rounded-full border-2 border-glacier-400 bg-navy-950" />
                <p className="text-2xs font-semibold uppercase tracking-[0.14em] text-glacier-600">{s.reach.next.label}</p>
                <p className="mt-1 font-display text-lg font-bold text-ink-strong">{s.reach.next.title}</p>
                <p className="mt-1 text-sm text-ink-muted">{s.reach.next.body}</p>
              </li>
            </ol>
            <Link
              href={path("/global-presence")}
              className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-glacier-300 no-underline hover:text-white"
            >
              {s.reach.cta}
              <Icon name="arrowRight" size={16} className="rtl:-scale-x-100" />
            </Link>
          </aside>
        </Shell>
      </section>

      {/* Service by service */}
      <section aria-labelledby="detail-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading id="detail-heading" eyebrow={s.detail.eyebrow} title={s.detail.heading} inverse />
          {/* As the mockup: no boxes, a picture and its text side by side,
              alternating sides, rows split by light rules. */}
          <RevealRows className="mt-10 divide-y divide-white/15 border-y border-white/15">
            {s.items.map((item, index) => (
              <li
                key={item.id}
                id={item.id}
                className="grid scroll-mt-28 items-center gap-6 py-8 md:grid-cols-2 md:gap-12 lg:gap-16 lg:py-10"
              >
                <div className={cn("reveal-media relative aspect-16/10 overflow-hidden rounded-2xl border border-white/10", index % 2 === 1 && "md:order-2")}>
                  <Image
                    src={servicePhotos[index] ?? servicePhotos[0]}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="reveal-text flex flex-col justify-center">
                  <span className="tabular text-sm font-semibold text-glacier-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-white md:text-3xl">{item.title}</h3>
                  <p className="mt-3 max-w-[48ch] text-white/75 lg:text-lg">{item.body}</p>
                </div>
              </li>
            ))}
          </RevealRows>
        </Shell>
      </section>

      {/* Request service + customer care */}
      <section id="request-service" aria-labelledby="service-form-heading" className="scroll-mt-28 pb-16 pt-8 lg:pb-20">
        <Shell>
          <div className="panel-dark mx-auto max-w-5xl rounded-3xl p-6 sm:p-8 lg:p-12">
            <div className="text-center">
              <Eyebrow centered>{s.form.eyebrow}</Eyebrow>
              <h2 id="service-form-heading" className="mt-3 font-display text-2xl md:text-3xl">
                {s.form.heading}
              </h2>
              <p className="mt-2 text-ink-muted">{s.form.body}</p>
            </div>
            <div className="mt-8">
              <ServiceForm locale={typedLocale} dictionary={d} />
            </div>

            <div className="mt-12 border-t border-hairline pt-8 text-center">
              <h3 className="font-display text-xl">{s.contacts.heading}</h3>
              <p className="mt-1 text-sm text-ink-muted">{s.contacts.body}</p>
              <Reveal as="ul" stagger className="mt-5 grid gap-4 md:grid-cols-3">
                {s.contacts.teams.map((team) => (
                  <li key={team.email} className="rounded-2xl border border-hairline bg-surface-muted p-5 text-start">
                    <p className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-[0.14em] text-glacier-600">
                      <Icon name="mail" size={16} />
                      {team.region}
                    </p>
                    <p className="mt-2 font-display text-lg font-bold text-ink-strong">{team.name}</p>
                    <a href={`mailto:${team.email}`} className="ltr-inline mt-1 block break-all text-xs text-glacier-300 underline underline-offset-4 lg:text-sm">
                      {team.email}
                    </a>
                  </li>
                ))}
              </Reveal>
            </div>
          </div>
        </Shell>
      </section>
    </>
  );
}
