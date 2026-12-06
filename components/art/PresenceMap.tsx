"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { DOT_STEP, DOT_TOP_LAT, landRows } from "@/lib/data/world-dots";
import type { LocationType, PresenceLocation } from "@/lib/data/locations";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

type Filter = "all" | LocationType;

/** The crop shown: Ireland to Sri Lanka, North Africa to the Cape. In dot units. */
const VIEW = { x: 70, y: 6, w: 58, h: 48 };
const toXY = (lon: number, lat: number) => ({ x: (lon + 180) / DOT_STEP, y: (DOT_TOP_LAT - lat) / DOT_STEP });

const dots = landRows.flatMap((row, y) =>
  y < VIEW.y || y > VIEW.y + VIEW.h
    ? []
    : row
        .split(",")
        .map(Number)
        .filter((x) => x >= VIEW.x && x <= VIEW.x + VIEW.w)
        .map((x) => ({ x, y })),
);

interface Labels {
  filters: Record<Filter, string>;
  filterLabel: string;
  selected: string;
  types: { mu: string; office: string; headOffice: string; service: string };
  comingNext: string;
  serviceNote: string;
  contact: string;
  locationsLabel: string;
}

/**
 * Global Presence map (client amend GP3): a dotted landmass with one pin per
 * country. Visitors choose All, MU (Manufacturing Units), Offices or Service,
 * and only matching locations stay on the map. Selecting a location shows
 * what Everest has there, a short description, contact details and a way to
 * the Contact page. The row of location buttons under the map is the
 * keyboard-friendly equivalent of the pins.
 */
export function PresenceMap({
  locations,
  locale,
  labels,
  contactHref,
}: {
  locations: PresenceLocation[];
  locale: Locale;
  labels: Labels;
  contactHref: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState(locations[0]?.id);

  const matches = (loc: PresenceLocation) =>
    filter === "all" || loc.types.includes(filter) || (filter === "mu" && Boolean(loc.muComing));
  const shown = locations.filter(matches);
  const selected = shown.find((loc) => loc.id === selectedId) ?? shown[0];

  const chooseFilter = (next: Filter) => {
    setFilter(next);
    const stillShown = locations.filter((loc) =>
      next === "all" || loc.types.includes(next) || (next === "mu" && Boolean(loc.muComing)),
    );
    if (!stillShown.some((loc) => loc.id === selectedId)) setSelectedId(stillShown[0]?.id);
  };

  const typeLine = (loc: PresenceLocation) =>
    [
      loc.types.includes("mu") ? labels.types.mu : null,
      loc.muComing ? `${labels.types.mu} · ${labels.comingNext} ${loc.muComing}` : null,
      loc.headOffice ? labels.types.headOffice : loc.types.includes("office") ? labels.types.office : null,
      loc.types.includes("service") ? labels.types.service : null,
    ]
      .filter(Boolean)
      .join(" · ");

  return (
    <div>
      <div role="group" aria-label={labels.filterLabel} className="flex flex-wrap gap-2">
        {(Object.keys(labels.filters) as Filter[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => chooseFilter(key)}
            className={cn(
              "min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors",
              /* stage-light keeps the active pill white: the dark theme turns
                 plain bg-white into a dark surface. */
              filter === key
                ? "stage-light border-white bg-white text-[#23225b] shadow-[0_6px_20px_-8px_rgb(255_255_255/0.5)]"
                : "border-white/30 text-white hover:border-white/60 hover:bg-white/5",
            )}
          >
            {labels.filters[key]}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.7fr_1fr] lg:items-start">
        <div className="panel-light overflow-hidden rounded-3xl p-3 sm:p-5">
          <div className="relative" style={{ aspectRatio: `${VIEW.w} / ${VIEW.h}` }} dir="ltr">
            <svg
              viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {dots.map((dot) => (
                <circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={0.34} fill="#c9d6e6" />
              ))}
            </svg>

            {shown.map((loc) => {
              const { x, y } = toXY(loc.lon, loc.lat);
              const active = selected?.id === loc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedId(loc.id)}
                  aria-label={loc.name[locale]}
                  aria-pressed={active}
                  className={cn("group absolute -translate-x-1/2 -translate-y-full", active ? "z-20" : "z-10 hover:z-30")}
                  style={{ left: `${((x - VIEW.x) / VIEW.w) * 100}%`, top: `${((y - VIEW.y) / VIEW.h) * 100}%` }}
                >
                  <span
                    className={cn(
                      "grid h-8 w-8 place-items-center rounded-full transition-transform sm:h-9 sm:w-9",
                      active ? "scale-110 bg-glacier-400 text-navy-900" : "bg-navy-700 text-white group-hover:bg-navy-600",
                      loc.muComing && filter === "mu" && !active && "border-2 border-dashed border-navy-700 bg-white text-navy-700",
                    )}
                  >
                    <Icon name="pin" size={20} />
                  </span>
                  <span
                    className={cn(
                      "pointer-events-none absolute start-full top-1 ms-1 hidden whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-2xs font-semibold text-navy-800 shadow",
                      active ? "sm:block" : "sm:group-hover:block",
                    )}
                  >
                    {loc.name[locale]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Keyboard- and phone-friendly list of the same locations. */}
          <ul aria-label={labels.locationsLabel} className="mt-4 flex flex-wrap gap-2 border-t border-hairline pt-4">
            {shown.map((loc) => (
              <li key={loc.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(loc.id)}
                  aria-pressed={selected?.id === loc.id}
                  className={cn(
                    "min-h-9 rounded-full border px-3 text-xs font-semibold transition-colors",
                    selected?.id === loc.id
                      ? "border-navy-700 bg-navy-700 text-white"
                      : "border-hairline-strong text-ink-strong hover:border-glacier-500",
                  )}
                >
                  {loc.name[locale]}
                </button>
              </li>
            ))}
          </ul>
          {filter === "service" ? <p className="mt-3 text-sm text-ink-muted">{labels.serviceNote}</p> : null}
        </div>

        {selected ? (
          <aside
            aria-live="polite"
            className="rounded-3xl border border-white/15 bg-[linear-gradient(160deg,#2b2a68,#131233)] p-7 text-white"
          >
            <p className="text-2xs font-semibold uppercase tracking-[0.18em] text-glacier-300">{labels.selected}</p>
            <h3 className="mt-2 font-display text-2xl text-white">{selected.name[locale]}</h3>
            <p className="mt-2 text-sm font-semibold text-glacier-300">{typeLine(selected)}</p>
            <p className="mt-4 text-white/85">{selected.description[locale]}</p>
            {selected.lines || selected.email ? (
              <div className="mt-5 border-t border-white/15 pt-5 text-sm text-white/85">
                {selected.lines?.map((line) => (
                  <p key={line} className="ltr-inline block">
                    {line}
                  </p>
                ))}
                {selected.email ? (
                  <a href={`mailto:${selected.email}`} className="ltr-inline mt-1 block break-all text-glacier-300">
                    {selected.email}
                  </a>
                ) : null}
              </div>
            ) : null}
            <Link
              href={contactHref}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-glacier-400 px-5 text-sm font-semibold text-navy-950 no-underline transition-colors hover:bg-glacier-300"
            >
              {labels.contact}
              <Icon name="arrowRight" size={16} className="rtl:-scale-x-100" />
            </Link>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
