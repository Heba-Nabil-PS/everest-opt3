import Link from "next/link";
import { cardLinkOverlay } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { ProductRender } from "@/components/art/ProductRender";
import { ProductPhoto } from "./ProductPhoto";
import { subcategoryOf } from "@/lib/data/products";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import type { Product } from "@/lib/data/types";

/**
 * One model card (client amend P4): the product photo on a light stage, the
 * model name, then its key facts as a plain list of label and value
 * (dimensions, cabin type, capacity and, once supplied, the frame-style
 * range) and a single "Learn More". No badges or tag chips.
 */
export function ProductCard({
  product,
  locale,
  dictionary: d,
}: {
  product: Product;
  locale: Locale;
  dictionary: Dictionary;
}) {
  const href = localePath(locale, `/products/${product.categorySlug}/${product.slug}`);
  const c = d.products.card;
  const { width, depth, height } = product.specs.dimensions;

  const rows: { label: string; value: string; ltr?: boolean }[] = [
    { label: c.dimensions, value: `${width} × ${depth} × ${height} mm`, ltr: true },
    { label: c.cabinType, value: subcategoryOf(product)?.name[locale] ?? "" },
    { label: c.capacity, value: `${product.specs.capacity} ${d.units.litres}`, ltr: true },
  ];
  if (product.frameStyle) {
    rows.push({ label: c.range, value: d.products.frameStyles[product.frameStyle] });
  }

  return (
    <article className="panel-light panel-light-hover group relative flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-4/3 overflow-hidden bg-[radial-gradient(ellipse_at_center,#ffffff_40%,#e6f3fa_100%)]">
        {product.images[0] ? (
          <ProductPhoto
            src={product.images[0]}
            alt=""
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            className="bg-transparent"
            imageClassName="p-[8%] mix-blend-multiply"
          />
        ) : (
          <ProductRender art={product.art} angle="three-quarter" alt="" />
        )}
      </div>

      <div className="flex flex-1 flex-col border-t border-hairline p-5">
        {/* Model name is live text, never baked into the image. */}
        <h3 className="font-display text-xl leading-snug font-bold">
          <Link href={href} className={`no-underline hover:text-glacier-600 ${cardLinkOverlay}`}>
            {product.name}
          </Link>
        </h3>

        <dl className="mt-3 divide-y divide-hairline">
          {rows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-4 py-2 text-sm">
              <dt className="text-ink-muted">{row.label}</dt>
              <dd className={row.ltr ? "ltr-inline tabular font-semibold text-ink-strong" : "font-semibold text-ink-strong"}>
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        <span className="mt-auto pt-5">
          <span className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy-700 px-5 text-sm font-semibold text-white transition-colors duration-200 group-hover:bg-navy-600">
            {c.learnMore}
            <Icon name="arrowRight" size={16} className="rtl:-scale-x-100" />
          </span>
        </span>
      </div>
    </article>
  );
}
