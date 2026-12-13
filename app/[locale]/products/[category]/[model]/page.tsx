import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionHeading, Shell, Eyebrow } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnergyBadge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ProductPhoto } from "@/components/product/ProductPhoto";
import { ProductRender } from "@/components/art/ProductRender";
import { QuoteButton } from "@/components/forms/QuoteButton";
import { BreadcrumbJsonLd, ProductJsonLd } from "@/components/seo/JsonLd";
import { categoryBySlug, productBySlug, products, subcategoryOf } from "@/lib/data/products";
import { brochureFor, manualFor, specSheetFor } from "@/lib/data/documents";
import { site } from "@/lib/data/site";
import { getDictionary } from "@/lib/i18n";
import { localePath, locales, type Locale } from "@/lib/i18n/config";
import type { TechKey } from "@/lib/data/types";

const techIcons: Record<TechKey, IconName> = {
  emmd: "gauge",
  led: "bolt",
  r290: "leaf",
  lowE: "snow",
  lock: "lock",
  castors: "box",
  digital: "temperature",
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    products.map((product) => ({
      locale,
      category: product.categorySlug,
      model: product.slug,
    })),
  );
}

export async function generateMetadata(
  props: PageProps<"/[locale]/products/[category]/[model]">,
): Promise<Metadata> {
  const { locale, model } = await props.params;
  const product = productBySlug.get(model);
  if (!product) return {};

  const typedLocale = locale as Locale;
  return {
    title: `${product.name} (${product.code})`,
    description: product.summary[typedLocale],
    alternates: { canonical: `/${locale}/products/${product.categorySlug}/${product.slug}` },
    openGraph: {
      title: `${product.name} · ${product.code}`,
      description: product.summary[typedLocale],
    },
  };
}

/**
 * One model, kept simple (client amend P5):
 *
 *   Opening      the cabinet on a light stage beside its name, summary, the
 *                four-line spec list and the two actions
 *   Benefits     the model's features and built-in technology
 *   Photos       further photographs, when there are any
 *   Files        downloads beside the technical information
 *   Closing      "Interested in this model?": quote or customise
 *
 * The branded cooler photograph will lead once supplied; the white product
 * shots stand in until then.
 */
export default async function ProductPage(
  props: PageProps<"/[locale]/products/[category]/[model]">,
) {
  const { locale, category: categorySlug, model } = await props.params;
  const product = productBySlug.get(model);
  const category = categoryBySlug.get(categorySlug as never);

  /* Guard the pairing too: a valid model under the wrong category is a 404. */
  if (!product || !category || product.categorySlug !== category.slug) notFound();

  const typedLocale = locale as Locale;
  const d = getDictionary(locale);
  const pp = d.productPage;
  const path = (p: string) => localePath(typedLocale, p);
  const url = `${site.url}${path(`/products/${product.categorySlug}/${product.slug}`)}`;
  const { specs } = product;
  const subcategory = subcategoryOf(product)?.name[typedLocale] ?? "";
  const quote = {
    product: `${product.name} (${product.code})`,
    hidden: { product: `${product.name} (${product.code})`, productCode: product.code, productUrl: url },
  };

  const summaryRows: { label: string; value: string; ltr?: boolean }[] = [
    {
      label: d.products.card.dimensions,
      value: `${specs.dimensions.width} × ${specs.dimensions.depth} × ${specs.dimensions.height} mm`,
      ltr: true,
    },
    { label: d.products.card.cabinType, value: subcategory },
    { label: d.products.card.capacity, value: `${specs.capacity} ${d.units.litres}`, ltr: true },
  ];
  if (product.frameStyle) {
    summaryRows.push({ label: d.products.card.range, value: d.products.frameStyles[product.frameStyle] });
  }

  const benefits: { icon: IconName; title: string; body: string }[] = [
    ...product.features.map((feature) => ({
      icon: "check" as IconName,
      title: feature.title[typedLocale],
      body: feature.body[typedLocale],
    })),
    ...product.tech.slice(0, 3).map((key) => ({
      icon: techIcons[key],
      title: d.techLabels[key].name,
      body: d.techLabels[key].body,
    })),
  ];

  const files = [
    { label: pp.specSheet, href: specSheetFor(product.slug, typedLocale) },
    { label: pp.userManual, href: manualFor(product.slug, typedLocale) },
    { label: pp.rangeBrochure, href: brochureFor(product.categorySlug, typedLocale) },
    /* No energy label file yet: listed, marked "On request". */
    { label: pp.energyLabel, href: null },
  ];

  const technical: { label: string; value: string; ltr?: boolean }[] = [
    {
      label: pp.externalDimensions,
      value: `${specs.dimensions.width} × ${specs.dimensions.depth} × ${specs.dimensions.height} mm`,
      ltr: true,
    },
    /* Not supplied by the client yet. */
    { label: pp.internalDimensions, value: pp.onRequest },
    { label: pp.grossVolume, value: `${specs.capacity} ${d.units.litres}`, ltr: true },
    { label: pp.netVolume, value: `${specs.netCapacity} ${d.units.litres}`, ltr: true },
    { label: pp.numberOfShelves, value: specs.shelves[typedLocale] },
    {
      label: d.specs.temperatureRange,
      value: `${specs.temperatureRange.min}…${specs.temperatureRange.max} ${d.units.celsius}`,
      ltr: true,
    },
    { label: d.specs.refrigerant, value: specs.refrigerant, ltr: true },
    { label: d.specs.climateClass, value: specs.climateClass, ltr: true },
    { label: d.specs.energyClass, value: specs.energyClass, ltr: true },
    { label: d.specs.annualConsumption, value: `${specs.annualConsumption} ${d.units.kwh}`, ltr: true },
    { label: d.specs.power, value: specs.power, ltr: true },
    { label: d.specs.netWeight, value: `${specs.netWeight} kg`, ltr: true },
    /* Not supplied by the client yet. */
    { label: pp.containerLoading, value: pp.onRequest },
  ];

  const extraPhotos = product.images.slice(1, 5);

  return (
    <>
      <ProductJsonLd product={product} category={category} locale={typedLocale} url={url} />
      <BreadcrumbJsonLd
        items={[
          { name: d.common.home, url: `${site.url}${path("/")}` },
          { name: d.nav.products, url: `${site.url}${path("/products")}` },
          { name: category.name[typedLocale], url: `${site.url}${path(`/products/${category.slug}`)}` },
          { name: product.name, url },
        ]}
      />

      {/* Opening */}
      <section aria-labelledby="product-heading" className="pt-6 pb-12 lg:pt-10 lg:pb-16">
        <Shell>
          <Breadcrumbs
            label={d.a11y.breadcrumb}
            inverse
            items={[
              { label: d.common.home, href: path("/") },
              { label: d.nav.products, href: path("/products") },
              { label: category.name[typedLocale], href: path(`/products/${category.slug}`) },
              { label: product.name },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
            <div className="panel-light relative aspect-square overflow-hidden rounded-3xl">
              {product.images[0] ? (
                <ProductPhoto
                  src={product.images[0]}
                  alt={`${product.name} ${product.code}`}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  priority
                  className="bg-transparent"
                  imageClassName="p-[9%] mix-blend-multiply"
                />
              ) : (
                <ProductRender art={product.art} angle="three-quarter" alt={product.name} />
              )}
            </div>

            <div className="min-w-0">
              <Eyebrow inverse>{`${category.name[typedLocale]} · ${subcategory}`}</Eyebrow>

              <div className="mt-4 flex flex-wrap items-center gap-4">
                <h1 id="product-heading" className="text-4xl leading-[1.05] text-white md:text-5xl">
                  {product.name}
                </h1>
                <EnergyBadge value={specs.energyClass} label={d.common.energyClass} />
              </div>

              <p className="mt-4 max-w-[52ch] text-lg text-ink-inverse-muted">{product.summary[typedLocale]}</p>

              <dl className="mt-7 divide-y divide-hairline border-y border-hairline">
                {summaryRows.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                    <dt className="text-ink-muted">{row.label}</dt>
                    <dd className={row.ltr ? "ltr-inline tabular font-semibold text-ink-strong" : "font-semibold text-ink-strong"}>
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <QuoteButton request={quote} size="lg" icon="arrowRight">
                  {d.cta.requestQuote}
                </QuoteButton>
                <ButtonLink href={specSheetFor(product.slug, typedLocale)} variant="inverse" size="lg" icon="download" external>
                  {d.cta.downloadSpecSheet}
                </ButtonLink>
              </div>

              {product.retail ? (
                <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-inverse-muted">
                  {d.productPage.retailBody}
                  {product.retail.amazon ? (
                    <a href={product.retail.amazon} target="_blank" rel="noopener noreferrer" className="font-semibold text-glacier-300">
                      {d.common.buyOnAmazon}
                    </a>
                  ) : null}
                  {product.retail.noon ? (
                    <a href={product.retail.noon} target="_blank" rel="noopener noreferrer" className="font-semibold text-glacier-300">
                      {d.common.buyOnNoon}
                    </a>
                  ) : null}
                </p>
              ) : null}
            </div>
          </div>
        </Shell>
      </section>

      {/* Key benefits */}
      <section aria-labelledby="benefits-heading" className="py-12 lg:py-16">
        <Shell>
          <SectionHeading id="benefits-heading" title={pp.keyBenefits} inverse />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <li key={benefit.title} className="panel-light flex gap-4 rounded-2xl p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-glacier-100 text-glacier-700">
                  <Icon name={benefit.icon} size={20} />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold text-ink-strong">{benefit.title}</span>
                  <span className="mt-1 block text-sm text-ink-muted">{benefit.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </Shell>
      </section>

      {/* Photos */}
      {extraPhotos.length > 0 ? (
        <section aria-labelledby="photos-heading" className="py-12 lg:py-16">
          <Shell>
            <SectionHeading id="photos-heading" title={pp.photosHeading} inverse />
            <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {extraPhotos.map((src, index) => (
                <li key={src} className="panel-light relative aspect-square overflow-hidden rounded-2xl">
                  <ProductPhoto
                    src={src}
                    alt={`${product.name}, ${index + 2}`}
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    className="bg-transparent"
                    imageClassName="p-[8%] mix-blend-multiply"
                  />
                </li>
              ))}
            </ul>
          </Shell>
        </section>
      ) : null}

      {/* Files and technical information */}
      <section aria-labelledby="technical-heading" className="py-12 lg:py-16">
        <Shell className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <h2 className="font-display text-2xl text-white md:text-3xl">{pp.filesHeading}</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {files.map((file) => (
                <li key={file.label}>
                  {file.href === null ? (
                    <div className="panel-light flex min-h-14 items-center justify-between gap-3 rounded-xl px-4 text-sm font-semibold text-ink-strong">
                      <span className="flex items-center gap-3">
                        <Icon name="document" size={20} className="text-glacier-600" />
                        {file.label}
                      </span>
                      <span className="text-xs font-normal text-ink-muted">{pp.onRequest}</span>
                    </div>
                  ) : (
                  <a
                    href={file.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="panel-light panel-light-hover flex min-h-14 items-center justify-between gap-3 rounded-xl px-4 text-sm font-semibold text-ink-strong no-underline"
                  >
                    <span className="flex items-center gap-3">
                      <Icon name="document" size={20} className="text-glacier-600" />
                      {file.label}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-ink-muted">
                      PDF
                      <Icon name="download" size={16} />
                    </span>
                  </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 id="technical-heading" className="font-display text-2xl text-white md:text-3xl">
              {pp.technicalHeading}
            </h2>
            <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
              {technical.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                  <dt className="text-ink-muted">{row.label}</dt>
                  <dd className={row.ltr ? "ltr-inline tabular text-end font-semibold text-ink-strong" : "text-end font-semibold text-ink-strong"}>
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-ink-inverse-muted">{pp.specNote}</p>
          </div>
        </Shell>
      </section>

      {/* Closing */}
      <section aria-labelledby="interest-heading" className="pb-16 pt-4 lg:pb-20">
        <Shell>
          <div className="flex flex-col gap-6 rounded-3xl border border-white/15 bg-[linear-gradient(135deg,#2b2a68,#131233)] p-8 md:flex-row md:items-center md:justify-between lg:p-10">
            <div>
              <h2 id="interest-heading" className="font-display text-2xl text-white md:text-3xl">
                {pp.ctaHeading}
              </h2>
              <p className="mt-2 text-ink-inverse-muted">{pp.ctaBody}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <QuoteButton request={quote} icon="arrowRight">
                {d.cta.requestQuote}
              </QuoteButton>
              <ButtonLink href={path("/customize")} variant="inverse">
                {d.cta.customizeFridge}
              </ButtonLink>
            </div>
          </div>
        </Shell>
      </section>
    </>
  );
}
