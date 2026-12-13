import type { Metadata } from "next";
import { categories } from "@/lib/data/products";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeading, Shell } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ContactForm } from "@/components/forms/ContactForm";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { markets } from "@/lib/data/markets";
import { site } from "@/lib/data/site";
import { getDictionary } from "@/lib/i18n";
import { Reveal } from "@/components/motion/Reveal";
import { localePath, type Locale } from "@/lib/i18n/config";

export async function generateMetadata(props: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await props.params;
  const d = getDictionary(locale);
  return {
    title: d.contact.meta.title,
    description: d.contact.meta.description,
    alternates: { canonical: `/${locale}/contact` },
  };
}

export default async function ContactPage(props: PageProps<"/[locale]/contact">) {
  const { locale } = await props.params;
  const { subject } = await props.searchParams;
  const typedLocale = locale as Locale;
  const d = getDictionary(locale);
  const path = (p: string) => localePath(typedLocale, p);

  /* A link like /contact?subject=service pre-selects the right routing. */
  const requested = typeof subject === "string" ? subject : undefined;
  const defaultType =
    requested && requested in d.contact.inquiryTypes ? requested : "quote";

  const regional = markets.filter((market) => market.contact);

  const details: {
    icon: IconName;
    label: string;
    value: React.ReactNode;
    href?: string;
    external?: boolean;
  }[] = [
    { icon: "phone", label: d.contact.phoneLabel, value: <span className="ltr-inline">{site.phone}</span>, href: `tel:${site.phoneHref}` },
    { icon: "mail", label: d.contact.emailLabel, value: <span className="ltr-inline break-all">{site.email}</span>, href: `mailto:${site.email}` },
    {
      icon: "pin",
      label: d.contact.headOfficeLabel,
      value: `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.country}`,
      href: site.address.mapsUrl,
      external: true,
    },
    { icon: "clock", label: d.contact.hoursLabel, value: d.contact.hours },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: d.common.home, url: `${site.url}${path("/")}` },
          { name: d.nav.contact, url: `${site.url}${path("/contact")}` },
        ]}
      />

      <PageHero
        image="/images/contact-city.jpg"
        eyebrow={d.contact.hero.eyebrow}
        title={d.contact.hero.headline}
        subline={d.contact.hero.subline}
        crumbLabel={d.a11y.breadcrumb}
        crumbs={[{ label: d.common.home, href: path("/") }, { label: d.nav.contact }]}
      />

      {/* Inquiry form with the direct contact details beside it */}
      <Section ground="muted" id="inquiry" aria-labelledby="contact-form-heading" className="scroll-mt-32">
        <Shell className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-start lg:gap-10">
          <div className="panel-dark rounded-3xl p-6 sm:p-8 lg:p-10">
            <SectionHeading
              id="contact-form-heading"
              eyebrow={d.contact.formEyebrow}
              title={d.contact.formHeading}
              intro={d.contact.formBody}
            />
            <div className="mt-8">
              <ContactForm
                locale={typedLocale}
                dictionary={d}
                defaultType={defaultType}
                productOptions={[
                  ...categories.flatMap((category) =>
                    category.subcategories.map((sub) => {
                      const label = `${category.name[typedLocale]} · ${sub.name[typedLocale]}`;
                      return { value: label, label };
                    }),
                  ),
                  /* "Custom" for a made-to-order cabinet (client amend CF2). */
                  { value: d.contact.customOption, label: d.contact.customOption },
                ]}
              />
            </div>
          </div>

          <aside
            aria-labelledby="contact-info-heading"
            className="relative isolate overflow-hidden rounded-3xl bg-deep p-7 text-white shadow-xl lg:sticky lg:top-28 lg:p-9"
          >
            <div aria-hidden="true" className="absolute -end-20 -top-20 -z-10 h-64 w-64 rounded-full bg-glacier-400/20 blur-3xl" />

            <h2 id="contact-info-heading" className="text-2xl text-white">
              {d.contact.infoHeading}
            </h2>
            <p className="mt-2 text-sm text-ink-inverse-muted">{d.contact.infoBody}</p>

            <ul className="mt-7 flex flex-col gap-2">
              {details.map((item) => {
                const body = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-glacier-300 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-glacier-400 group-hover:text-navy-900">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-2xs font-semibold uppercase tracking-[0.16em] text-glacier-300">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-white">{item.value}</span>
                    </span>
                  </>
                );

                return (
                  <li key={item.icon}>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group -mx-3 flex items-center gap-4 rounded-2xl p-3 no-underline transition-colors hover:bg-white/5"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="group -mx-3 flex items-center gap-4 p-3">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </aside>
        </Shell>
      </Section>

      {/* Regional contacts: offices and manufacturing, then service (client amend CF2) */}
      <section aria-labelledby="regional-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading
            id="regional-heading"
            eyebrow={d.contact.regionalEyebrow}
            title={d.contact.regionalHeading}
            intro={d.contact.regionalIntro}
            align="center"
            className="mx-auto"
            inverse
           
          />

          <h3 className="mt-12 font-display text-xl text-white">{d.contact.salesGroup}</h3>
          <Reveal as="ul" stagger className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {regional.map((market) => (
              <li key={market.country} className="panel-light panel-light-hover flex h-full flex-col rounded-2xl p-6">
                <h4 className="font-display text-lg font-bold text-ink-strong">{market.name[typedLocale]}</h4>
                <p className="mt-1 text-sm text-ink-muted">{market.contact!.label[typedLocale]}</p>
                <div className="mt-4 flex flex-col gap-2 border-t border-hairline pt-4 text-sm">
                  {market.contact!.phone ? (
                    <a href={`tel:${market.contact!.phone.replace(/\s/g, "")}`} className="inline-flex min-h-6 items-center gap-2 text-ink-strong no-underline hover:text-glacier-600">
                      <Icon name="phone" size={16} className="text-glacier-600" />
                      <span className="ltr-inline">{market.contact!.phone}</span>
                    </a>
                  ) : null}
                  {market.contact!.email ? (
                    <a href={`mailto:${market.contact!.email}`} className="inline-flex min-h-6 items-center gap-2 break-all text-ink-strong no-underline hover:text-glacier-600">
                      <Icon name="mail" size={16} className="text-glacier-600" />
                      <span className="ltr-inline">{market.contact!.email}</span>
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </Reveal>

          <h3 className="mt-12 font-display text-xl text-white">{d.contact.serviceGroup}</h3>
          <Reveal as="ul" stagger className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.services.contacts.teams.map((team) => (
              <li key={team.email} className="panel-light panel-light-hover flex h-full flex-col rounded-2xl p-6">
                <p className="text-2xs font-semibold uppercase tracking-[0.14em] text-glacier-600">{team.region}</p>
                <h4 className="mt-2 font-display text-lg font-bold text-ink-strong">{team.name}</h4>
                <a href={`mailto:${team.email}`} className="mt-4 inline-flex min-h-6 items-center gap-2 break-all border-t border-hairline pt-4 text-sm text-ink-strong no-underline hover:text-glacier-600">
                  <Icon name="mail" size={16} className="text-glacier-600" />
                  <span className="ltr-inline">{team.email}</span>
                </a>
              </li>
            ))}
          </Reveal>
        </Shell>
      </section>
    </>
  );
}
