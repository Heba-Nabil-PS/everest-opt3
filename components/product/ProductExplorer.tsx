"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ProductCard } from "./ProductCard";
import { CustomizationCard } from "./CustomizationCard";
import { t, type Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import type { FrameStyle, Product, ProductCategory } from "@/lib/data/types";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "capacityAsc" | "capacityDesc" | "energy" | "nameAsc";
type GroupKey = "category" | "type" | "capacity" | "frame";
type Filters = Record<GroupKey, string[]>;

const emptyFilters: Filters = { category: [], type: [], capacity: [], frame: [] };

const capacityBands = [
  { id: "0-250", test: (c: number) => c <= 250 },
  { id: "251-500", test: (c: number) => c > 250 && c <= 500 },
  { id: "501-1000", test: (c: number) => c > 500 && c <= 1000 },
  { id: "1001+", test: (c: number) => c > 1000 },
];

const frameOrder: FrameStyle[] = ["standard", "f2020", "frameless", "frameless-led"];

/** Subcategory slugs repeat across ranges (countertop, double door), so a type is keyed by both. */
const typeKey = (product: Pick<Product, "categorySlug" | "subcategory">) =>
  `${product.categorySlug}:${product.subcategory}`;

interface Option {
  value: string;
  label: string;
  count: number;
}

interface Group {
  key: GroupKey;
  label: string;
  /** Options in sections (Cabin Type is split by range when both are listed). */
  sections: { heading?: string; options: Option[] }[];
}

/**
 * The model grid with a horizontal filter bar above it (client amend P2):
 * Category, Cabin Type, Capacity and Frame Style open as dropdowns of
 * checkboxes, one at a time, with Clear at the end of the bar. The count of
 * matching models and the sort sit between the bar and the grid. The
 * customization tile always leads the grid.
 *
 * Frame Style appears only once models carry a frame style (the client's
 * spec list), so the bar never offers a filter that matches nothing.
 */
export function ProductExplorer({
  products,
  categories,
  locale,
  dictionary: d,
  initialType,
}: {
  products: Product[];
  /** Categories listed in the Category and Cabin Type dropdowns. */
  categories: ProductCategory[];
  locale: Locale;
  dictionary: Dictionary;
  /** Pre-selected subcategory slug, e.g. from `?type=single-door`. */
  initialType?: string;
}) {
  const f = d.products.filters;
  const [filters, setFilters] = useState<Filters>(() => ({
    ...emptyFilters,
    type: initialType
      ? [...new Set(products.filter((p) => p.subcategory === initialType).map(typeKey))]
      : [],
  }));
  const [sort, setSort] = useState<SortKey>("featured");
  const [openKey, setOpenKey] = useState<GroupKey | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  /* Phones: the filters live in a sheet, opened from the toolbar button or
     from a floating button once the toolbar has scrolled away. */
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showFab, setShowFab] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const sheetCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const node = toolbarRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowFab(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!sheetOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheetCloseRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  /* One dropdown at a time; outside click and Escape close it. */
  useEffect(() => {
    if (!openKey) return;
    const onPointer = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setOpenKey(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenKey(null);
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [openKey]);

  /* Mirror the type selection in the URL so a filtered range can be shared. */
  useEffect(() => {
    const url = new URL(window.location.href);
    const slugs = [...new Set(filters.type.map((key) => key.split(":")[1]))];
    if (slugs.length === 1) url.searchParams.set("type", slugs[0]);
    else url.searchParams.delete("type");
    window.history.replaceState(window.history.state, "", url);
  }, [filters.type]);

  const groups = useMemo(() => {
    const count = (test: (p: Product) => boolean) => products.filter(test).length;
    const result: Group[] = [];

    if (categories.length > 1) {
      result.push({
        key: "category",
        label: f.category,
        sections: [
          {
            options: categories.map((category) => ({
              value: category.slug,
              label: category.name[locale],
              count: count((p) => p.categorySlug === category.slug),
            })),
          },
        ],
      });
    }

    /* Cabin types follow the chosen category; with none chosen, both ranges
       are listed under their own headings. */
    const shownCategories = filters.category.length
      ? categories.filter((c) => filters.category.includes(c.slug))
      : categories;
    result.push({
      key: "type",
      label: f.cabinType,
      sections: shownCategories
        .map((category) => ({
          heading: shownCategories.length > 1 ? category.name[locale] : undefined,
          options: category.subcategories
            .map((sub) => {
              const value = `${category.slug}:${sub.slug}`;
              return { value, label: sub.name[locale], count: count((p) => typeKey(p) === value) };
            })
            .filter((option) => option.count > 0),
        }))
        .filter((section) => section.options.length > 0),
    });

    result.push({
      key: "capacity",
      label: f.capacity,
      sections: [
        {
          options: capacityBands.map((band, index) => ({
            value: band.id,
            label: f.bands[index],
            count: count((p) => band.test(p.specs.capacity)),
          })),
        },
      ],
    });

    if (products.some((p) => p.frameStyle)) {
      result.push({
        key: "frame",
        label: f.frameStyle,
        sections: [
          {
            options: frameOrder.map((style) => ({
              value: style,
              label: d.products.frameStyles[style],
              count: count((p) => p.frameStyle === style),
            })),
          },
        ],
      });
    }

    return result;
  }, [products, categories, filters.category, locale, f, d.products.frameStyles]);

  const visible = useMemo(() => {
    const match = (values: string[], test: (value: string) => boolean) =>
      values.length === 0 || values.some(test);

    const filtered = products.filter(
      (p) =>
        match(filters.category, (v) => p.categorySlug === v) &&
        match(filters.type, (v) => typeKey(p) === v) &&
        match(filters.capacity, (v) => capacityBands.find((b) => b.id === v)!.test(p.specs.capacity)) &&
        match(filters.frame, (v) => p.frameStyle === v),
    );

    const sorters: Record<SortKey, (a: Product, b: Product) => number> = {
      featured: (a, b) => Number(b.featured) - Number(a.featured) || a.specs.capacity - b.specs.capacity,
      capacityAsc: (a, b) => a.specs.capacity - b.specs.capacity,
      capacityDesc: (a, b) => b.specs.capacity - a.specs.capacity,
      energy: (a, b) =>
        a.specs.annualConsumption / a.specs.capacity - b.specs.annualConsumption / b.specs.capacity,
      nameAsc: (a, b) => a.name.localeCompare(b.name),
    };

    return [...filtered].sort(sorters[sort]);
  }, [products, filters, sort]);

  const toggle = (key: GroupKey, value: string) =>
    setFilters((current) => {
      const next = {
        ...current,
        [key]: current[key].includes(value)
          ? current[key].filter((v) => v !== value)
          : [...current[key], value],
      };
      /* Narrowing the category drops cabin types from the other range. */
      if (key === "category" && next.category.length) {
        next.type = next.type.filter((type) => next.category.includes(type.split(":")[0]));
      }
      return next;
    });

  const activeCount = Object.values(filters).reduce((sum, values) => sum + values.length, 0);

  /* One sort control, placed in the phone toolbar or beside the count. */
  const sortControl = (
    <span className="panel-light relative block rounded-full">
      <select
        value={sort}
        onChange={(event) => setSort(event.target.value as SortKey)}
        aria-label={d.common.sortBy}
        className="min-h-11 w-full appearance-none rounded-full border-0 bg-transparent pe-10 ps-4 text-sm font-medium text-ink-strong"
      >
        {(Object.keys(d.products.sort) as SortKey[]).map((key) => (
          <option key={key} value={key}>
            {d.products.sort[key]}
          </option>
        ))}
      </select>
      <Icon
        name="chevronDown"
        size={16}
        className="pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
      />
    </span>
  );
  const clear = () => {
    setFilters(emptyFilters);
    setOpenKey(null);
  };

  return (
    <div>
      {/* Filter bar */}
      <div
        ref={barRef}
        role="group"
        aria-label={f.heading}
        className="relative flex flex-col rounded-2xl bg-[linear-gradient(90deg,#2b2a68_0%,#244f93_55%,#29b5e0_100%)] max-sm:hidden text-white shadow-[0_18px_40px_-24px_rgb(0_0_0/0.8)] sm:flex-row sm:items-stretch rtl:bg-[linear-gradient(270deg,#2b2a68_0%,#244f93_55%,#29b5e0_100%)]"
      >
        <div className="grid flex-1 grid-cols-2 sm:flex sm:divide-x sm:divide-white/15 rtl:sm:divide-x-reverse">
          {groups.map((group, index) => {
            const selected = filters[group.key].length;
            const isOpen = openKey === group.key;
            return (
              <div
                key={group.key}
                className={cn(
                  /* Phones anchor the dropdown to the whole bar, so it never runs off-screen. */
                  "sm:relative sm:flex-1",
                  index % 2 === 1 && "max-sm:border-s max-sm:border-white/15",
                  index > 1 && "max-sm:border-t max-sm:border-white/15",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`filter-${group.key}`}
                  onClick={() => setOpenKey(isOpen ? null : group.key)}
                  className={cn(
                    "relative flex h-full min-h-15 w-full items-center justify-between gap-2 px-5 text-start text-sm font-medium text-white",
                    /* Open: the label turns bold and the chevron flips; no line, no block. */
                    isOpen ? "font-semibold" : "text-white/90 hover:text-white",
                  )}
                >
                  <span className="flex items-center gap-2">
                    {group.label}
                    {selected > 0 ? (
                      <span className="tabular grid h-5 min-w-5 place-items-center stage-light rounded-full bg-white px-1.5 text-2xs font-bold text-[#23225b]">
                        {selected}
                      </span>
                    ) : null}
                  </span>
                  <Icon
                    name="chevronDown"
                    size={16}
                    className={cn("text-white/85 transition-transform duration-200", isOpen && "rotate-180")}
                  />
                </button>

                <div
                  id={`filter-${group.key}`}
                  hidden={!isOpen}
                  className="panel-light absolute inset-x-0 top-full z-20 mt-3 rounded-xl shadow-[0_24px_48px_-16px_rgb(0_0_0/0.65)] sm:inset-x-auto sm:start-3 sm:w-72"
                >
                  {/* A small pointer up to the filter it belongs to. */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 start-7 h-3 w-3 rotate-45 rounded-[2px] bg-white max-sm:hidden"
                  />
                  <div className="max-h-[26rem] overflow-y-auto p-2">
                  {group.sections.map((section) => (
                    <div key={section.heading ?? group.key} className="py-1">
                      {section.heading ? (
                        <p className="px-2 pb-1 pt-2 text-2xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          {section.heading}
                        </p>
                      ) : null}
                      <OptionList
                        options={section.options}
                        selected={filters[group.key]}
                        onToggle={(value) => toggle(group.key, value)}
                      />
                    </div>
                  ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center border-t border-white/15 p-3 sm:border-s sm:border-t-0 sm:px-4">
          <button
            type="button"
            onClick={clear}
            disabled={activeCount === 0}
            className="stage-light min-h-11 w-full rounded-full bg-white px-10 text-sm font-medium text-[#23225b] transition-colors hover:bg-[#eefaff] disabled:cursor-default disabled:hover:bg-white sm:w-auto"
          >
            {f.clear}
          </button>
        </div>
      </div>

      {/* Phones: Filter and Sort side by side. */}
      <div ref={toolbarRef} className="flex items-center gap-3 sm:hidden">
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-haspopup="dialog"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#2b2a68,#29b5e0)] px-5 text-sm font-semibold text-white rtl:bg-[linear-gradient(270deg,#2b2a68,#29b5e0)]"
        >
          <Icon name="filter" size={16} />
          {f.button}
          {activeCount > 0 ? (
            <span className="tabular stage-light grid h-5 min-w-5 place-items-center rounded-full bg-white px-1.5 text-2xs font-bold text-[#23225b]">
              {activeCount}
            </span>
          ) : null}
        </button>
        <div className="flex-1">{sortControl}</div>
      </div>

      {/* Count and sort (the sort sits in the phone toolbar above) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 sm:mt-6">
        <p aria-live="polite" className="text-sm text-ink-muted">
          {t(d.common.showing, { shown: visible.length, total: products.length })}
        </p>

        <label className="flex items-center gap-2 text-sm text-ink-muted max-sm:hidden">
          <span>{d.common.sortBy}</span>
          {sortControl}
        </label>
      </div>

      {/* Grid */}
      <div className="mt-6">
        {visible.length === 0 ? (
          <div className="panel-light rounded-2xl p-12 text-center">
            <p className="font-display text-lg font-semibold text-ink-strong">{d.common.noMatches}</p>
            <p className="mt-2 text-ink-muted">{d.common.noMatchesHint}</p>
            <Button variant="secondary" className="mt-6" onClick={clear}>
              {d.common.clearFilters}
            </Button>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <li className="h-full">
              <CustomizationCard locale={locale} dictionary={d} />
            </li>
            {visible.map((product) => (
              <li key={product.slug} className="h-full">
                <ProductCard product={product} locale={locale} dictionary={d} />
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Phones: a floating filter button once the toolbar is out of view. */}
      <button
        type="button"
        onClick={() => setSheetOpen(true)}
        aria-label={f.button}
        aria-haspopup="dialog"
        tabIndex={showFab ? undefined : -1}
        className={cn(
          "fixed bottom-24 start-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[linear-gradient(135deg,#2b2a68,#29b5e0)] text-white shadow-[0_12px_30px_-8px_rgb(0_0_0/0.7)] ring-1 ring-white/20 transition-[opacity,transform] duration-300 sm:hidden",
          showFab && !sheetOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <Icon name="filter" size={24} />
        {activeCount > 0 ? (
          <span className="tabular stage-light absolute -end-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-2xs font-bold text-[#23225b]">
            {activeCount}
          </span>
        ) : null}
      </button>

      {/* Phones: every filter in one sheet, portalled to the body so it sits
          above the fixed quote bar (the grid lives in its own stacking layer). */}
      {sheetOpen ? createPortal(
        <div role="dialog" aria-modal="true" aria-labelledby="filter-sheet-title" className="fixed inset-0 sm:hidden" style={{ zIndex: "var(--z-modal)" }}>
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setSheetOpen(false)}
            className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm"
          />
          <div className="panel-light absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-3xl shadow-[0_-20px_60px_-20px_rgb(0_0_0/0.7)]">
            <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-4">
              <h2 id="filter-sheet-title" className="font-display text-xl text-ink-strong">
                {f.heading}
              </h2>
              <SheetClose label={f.close} onClick={() => setSheetOpen(false)} buttonRef={sheetCloseRef} />
            </div>
            <div className="flex-1 overflow-y-auto px-5">
              {groups.map((group) => (
                <section key={group.key} className="border-b border-hairline py-4 last:border-b-0">
                  <h3 className="text-sm font-semibold text-ink-strong">{group.label}</h3>
                  {group.sections.map((section) => (
                    <div key={section.heading ?? group.key} className="mt-2">
                      {section.heading ? (
                        <p className="px-2 pb-1 pt-2 text-2xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          {section.heading}
                        </p>
                      ) : null}
                      <OptionList
                        options={section.options}
                        selected={filters[group.key]}
                        onToggle={(value) => toggle(group.key, value)}
                      />
                    </div>
                  ))}
                </section>
              ))}
            </div>
            <div className="flex gap-3 border-t border-hairline p-4">
              <button
                type="button"
                onClick={clear}
                disabled={activeCount === 0}
                className="min-h-12 flex-1 rounded-full border border-hairline-strong text-sm font-semibold text-ink-strong disabled:opacity-40"
              >
                {f.clear}
              </button>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="min-h-12 flex-[2] rounded-full bg-[linear-gradient(90deg,#2b2a68,#29b5e0)] text-sm font-semibold text-white rtl:bg-[linear-gradient(270deg,#2b2a68,#29b5e0)]"
              >
                {t(f.done, { n: visible.length })}
              </button>
            </div>
          </div>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}

/** Round close button used by the phone filter sheet. */
function SheetClose({ label, onClick, buttonRef }: { label: string; onClick: () => void; buttonRef: React.Ref<HTMLButtonElement> }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-hairline-strong text-ink-strong transition-colors hover:border-glacier-400 hover:text-glacier-600"
    >
      <Icon name="close" size={20} />
    </button>
  );
}

function OptionList({
  options,
  selected,
  onToggle,
}: {
  options: Option[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <ul className="flex flex-col gap-0.5">
      {options.map((option) => {
        const checked = selected.includes(option.value);
        const disabled = option.count === 0 && !checked;
        return (
          <li key={option.value}>
            <label
              className={cn(
                "flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-2 text-sm text-ink-strong transition-colors hover:bg-surface-muted",
                disabled && "cursor-not-allowed opacity-45",
              )}
            >
              <input
                type="checkbox"
                checked={checked}
                disabled={disabled}
                onChange={() => onToggle(option.value)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-glacier-500",
                  checked ? "border-glacier-400 bg-glacier-400 text-white" : "border-hairline-strong bg-white",
                )}
              >
                {checked ? <Icon name="check" size={16} /> : null}
              </span>
              <span className="flex-1">{option.label}</span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}
