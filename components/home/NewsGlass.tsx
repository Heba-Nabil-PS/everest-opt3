import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading, Shell } from "@/components/ui/Section";
import { anniversaryFilm, latestNews } from "@/lib/data/news";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { NewsPager, type NewsItem } from "./NewsPager";

/** DD.MM.YYYY, as in the client's mockup; Latin digits in both languages. */
function shortDate(iso: string) {
  const [y, m, day] = iso.split("-");
  return `${day}.${m}.${y}`;
}

/**
 * Latest News (client amend H6), laid out as the mockup: heading, then three
 * stories in ruled columns with page dots (see NewsPager).
 */
export function NewsGlass({ locale, dictionary: d }: { locale: Locale; dictionary: Dictionary }) {
  const n = d.home.news;
  const articles = latestNews(9);
  if (articles.length === 0) return null;

  const stories: NewsItem[] = articles.map((article) => ({
    kind: "story",
    slug: article.slug,
    date: shortDate(article.date),
    dateTime: article.date,
    title: article.title[locale],
    image: article.image,
    href: localePath(locale, `/news/${article.slug}`),
  }));
  /* The anniversary film takes the third column, as in the mockup. */
  stories.splice(2, 0, {
    kind: "video",
    slug: "everest-45-years-film",
    title: anniversaryFilm.title[locale],
    src: anniversaryFilm.src,
    poster: anniversaryFilm.poster,
    cover: { brand: n.brand, years: anniversaryFilm.years, title: anniversaryFilm.cover[locale] },
  });

  return (
    <section aria-labelledby="news-heading" className="relative py-12 lg:py-16">
      <Shell>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <SectionHeading id="news-heading" eyebrow={n.eyebrow} title={n.heading} inverse animate={false} />
          <Link
            href={localePath(locale, "/news")}
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-glacier-300 no-underline"
          >
            <span className="link-underline">{n.cta}</span>
            <Icon name="arrowRight" size={16} className="rtl:-scale-x-100" />
          </Link>
        </div>

        <div className="mt-12 lg:mt-16">
          <NewsPager
            items={stories}
            labels={{ more: n.more, page: n.page, pages: n.pages, duration: n.duration, play: n.play }}
          />
        </div>
      </Shell>
    </section>
  );
}
