"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export interface StoryItem {
  kind: "story";
  slug: string;
  /** DD.MM.YYYY */
  date: string;
  dateTime: string;
  title: string;
  image: string;
  href: string;
}

/** A film among the stories (the mockup's third column): plays in place. */
export interface VideoItem {
  kind: "video";
  slug: string;
  title: string;
  src: string;
  poster?: string;
  /** Words on the drawn cover, used while there is no poster image. */
  cover: { brand: string; years: string; title: string };
}

export type NewsItem = StoryItem | VideoItem;

interface Labels {
  more: string;
  page: string;
  pages: string;
  duration: string;
  play: string;
}

/**
 * Latest News as the client's mockup: stories in columns split by light
 * vertical rules, each led by its picture, three in view on desktop and one
 * on phones. The row is a native scroller that snaps to a story: swipe on
 * touch, drag with the mouse, or use the dots. A drag never fires the link
 * it started on.
 */
export function NewsPager({
  items,
  labels,
}: {
  items: NewsItem[];
  labels: Labels;
}) {
  const scroller = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  /* Pages are viewport widths of the row (3 stories on desktop, 1 on phones). */
  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    const measure = () => {
      /* A hidden row (e.g. behind an open dialog) measures 0 wide: dividing by
         it gave Infinity pages and crashed the page, so skip until visible. */
      const width = node.clientWidth;
      if (width < 1) return;
      setPageCount(Math.min(items.length, Math.max(1, Math.round(node.scrollWidth / width))));
      setPage(Math.round(Math.abs(node.scrollLeft) / width));
    };
    const first = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    node.addEventListener("scroll", measure, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      observer.disconnect();
      node.removeEventListener("scroll", measure);
    };
  }, [items.length]);

  const goTo = (index: number) => {
    const node = scroller.current;
    if (!node) return;
    const rtl = getComputedStyle(node).direction === "rtl";
    node.scrollTo({ left: index * node.clientWidth * (rtl ? -1 : 1), behavior: "smooth" });
  };

  /* Mouse drag; touch and pen keep the browser's own swipe. */
  const onPointerDown = (event: React.PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    /* Scrubbing a film's timeline must not drag the row. */
    if ((event.target as HTMLElement).closest("video")) return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
  };
  const onPointerMove = (event: React.PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    if (!state) return;
    const dx = event.clientX - state.x;
    if (!state.moved && Math.abs(dx) > 5) {
      state.moved = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (state.moved) event.currentTarget.scrollLeft = state.left - dx;
  };
  const endDrag = (event: React.PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    drag.current = null;
    if (!state?.moved) return;
    /* Keep the flag for the click that ends this drag, then settle on the
       nearest page once snapping is back on. */
    const node = event.currentTarget;
    requestAnimationFrame(() => {
      setDragging(false);
      goTo(Math.round(Math.abs(node.scrollLeft) / node.clientWidth));
    });
  };
  /* Swallow the click that ends a drag, so a drag never opens a story. */
  const onClickCapture = (event: React.MouseEvent) => {
    if (dragging) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  return (
    <div>
      {/* Equal padding on every column (pulled back at the edges), so the pictures match. */}
      <ul
        ref={scroller}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className={cn(
          "no-scrollbar -mx-4 flex overflow-x-auto overscroll-x-contain md:-mx-8",
          dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory",
        )}
      >
        {items.map((item) => item.kind === "video" ? (
          <li
            key={item.slug}
            className="flex w-full shrink-0 snap-start flex-col border-white/20 px-4 py-2 md:w-1/3 md:border-s md:px-8 md:first:border-s-0"
          >
            <VideoStory item={item} labels={labels} />
          </li>
        ) : (
          <li
            key={item.slug}
            className="flex w-full shrink-0 snap-start flex-col border-white/20 px-4 py-2 md:w-1/3 md:border-s md:px-8 md:first:border-s-0"
          >
            <Link
              href={item.href}
              tabIndex={-1}
              aria-hidden="true"
              draggable={false}
              className="group relative mb-5 block aspect-video overflow-hidden rounded-lg border border-white/15"
            >
              <Image
                src={item.image}
                alt=""
                fill
                draggable={false}
                sizes="(min-width: 768px) 30vw, 100vw"
                className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
            <time dateTime={item.dateTime} className="ltr-inline tabular text-sm text-glacier-300">
              {item.date}
            </time>
            <h3 className="mt-3 text-xl leading-snug font-normal text-white">{item.title}</h3>
            <div className="mt-auto pt-6">
              <Link
                href={item.href}
                draggable={false}
                aria-label={`${labels.more}: ${item.title}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/50 px-5 text-sm text-white no-underline transition-colors hover:border-glacier-300 hover:text-glacier-300"
              >
                {labels.more}
                <Icon name="arrowRight" size={16} className="rtl:-scale-x-100" />
              </Link>
            </div>
          </li>
        ))}
      </ul>

      {pageCount > 1 ? (
        <div role="group" aria-label={labels.pages} className="mt-8 flex gap-1">
          {Array.from({ length: pageCount }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={labels.page.replace("{n}", String(i + 1))}
              aria-current={i === page ? "true" : undefined}
              className="grid h-11 w-6 place-items-center"
            >
              <span className={cn("h-2 w-2 rounded-full transition-colors", i === page ? "bg-glacier-400" : "bg-white/30")} />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** m:ss, or h:mm:ss past an hour. */
function formatDuration(seconds: number) {
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rest = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${rest}` : `${String(m).padStart(2, "0")}:${rest}`;
}

/**
 * The mockup's film column: a cover with a play button, then its duration
 * (read from the file) where stories show their date, then the title. The
 * film plays in place, with the browser's own controls.
 */
function VideoStory({ item, labels }: { item: VideoItem; labels: Labels }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState<string | null>(null);

  /* The metadata may load before hydration, and then the event is missed. */
  useEffect(() => {
    const node = video.current;
    if (!node || node.readyState < 1) return;
    const frame = requestAnimationFrame(() => setDuration(formatDuration(node.duration)));
    return () => cancelAnimationFrame(frame);
  }, []);

  const play = () => {
    setPlaying(true);
    void video.current?.play();
  };

  return (
    <>
      <div className="relative mb-5 aspect-video overflow-hidden rounded-lg border border-white/15 bg-[radial-gradient(120%_120%_at_50%_0%,#3a3990,#1b1a4a_60%,#100f2c)]">
        <video
          ref={video}
          src={item.src}
          poster={item.poster}
          preload="metadata"
          playsInline
          controls={playing}
          onLoadedMetadata={(event) => setDuration(formatDuration(event.currentTarget.duration))}
          className={cn("absolute inset-0 h-full w-full bg-black object-contain", !playing && "invisible")}
        />
        {playing ? null : (
          <button
            type="button"
            onClick={play}
            aria-label={labels.play.replace("{title}", item.title)}
            className="group absolute inset-0 flex flex-col p-4 text-start"
          >
            {item.poster ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={item.poster} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <span className="text-2xs font-semibold uppercase tracking-[0.14em] text-white/85">
                {item.cover.brand}
              </span>
            )}
            <span className="stage-light relative m-auto grid h-14 w-14 place-items-center rounded-full bg-white text-glacier-500 shadow-lg transition-transform group-hover:scale-105">
              <Icon name="play" size={24} className="translate-x-0.5 fill-current" />
            </span>
            {item.poster ? null : (
              <span className="text-center">
                <span className="ltr-inline tabular block text-2xs tracking-[0.3em] text-glacier-300">
                  {item.cover.years}
                </span>
                <span className="mt-1 block text-sm text-white">{item.cover.title}</span>
              </span>
            )}
          </button>
        )}
      </div>
      <p className="text-sm text-glacier-300">
        {labels.duration} <span className="ltr-inline tabular">{duration ?? "00:00"}</span>
      </p>
      <h3 className="mt-3 text-xl leading-snug font-normal text-white">{item.title}</h3>
    </>
  );
}
