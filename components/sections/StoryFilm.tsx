"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

/** The anniversary film, as the page hands it over (one locale resolved). */
export interface Film {
  src: string;
  poster?: string;
  years: string;
  title: string;
  cover: string;
  tracks?: readonly { src: string; srclang: string; label: string }[];
}

interface FilmLabels {
  play: string;
  close: string;
  duration: string;
  brand: string;
}

function formatDuration(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return null;
  const s = Math.round(seconds);
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * The film full screen, with sound, only after a click. Escape, the close
 * button or a click on the backdrop dismiss it; focus returns to the trigger.
 */
function FilmLightbox({ film, closeLabel, onClose }: { film: Film; closeLabel: string; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={film.title}
      className="fixed inset-0 grid place-items-center bg-navy-950/90 p-4 backdrop-blur-md sm:p-8"
      style={{ zIndex: "var(--z-modal)" }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-6xl">
        <button
          ref={closeButton}
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute -top-12 end-0 grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-glacier-400 hover:text-glacier-300"
        >
          <Icon name="close" size={20} />
        </button>
        <video
          src={film.src}
          poster={film.poster}
          controls
          autoPlay
          playsInline
          className="aspect-video w-full rounded-2xl bg-black object-contain shadow-2xl"
        >
          {film.tracks?.map((track) => (
            <track key={track.srclang} kind="subtitles" src={track.src} srcLang={track.srclang} label={track.label} />
          ))}
        </video>
      </div>
    </div>,
    document.body,
  );
}

/** Opens the lightbox; shared by the band and the inline link. */
function useFilm() {
  const [open, setOpen] = useState(false);
  /* Stable, so the lightbox's mount effect runs once per opening. */
  const hide = useCallback(() => setOpen(false), []);
  return { open, show: () => setOpen(true), hide };
}

/**
 * About page: the 45-year story as a wide cover with a play button. The
 * duration is read from the file, so swapping the film updates it.
 */
export function StoryFilmBand({
  film,
  eyebrow,
  heading,
  body,
  labels,
}: {
  film: Film;
  eyebrow: string;
  heading: string;
  body: string;
  labels: FilmLabels;
}) {
  const { open, show, hide } = useFilm();
  const [duration, setDuration] = useState<string | null>(null);
  const probe = useRef<HTMLVideoElement>(null);

  /* The metadata may load before hydration, and then the event is missed. */
  useEffect(() => {
    const node = probe.current;
    if (!node || node.readyState < 1) return;
    const frame = requestAnimationFrame(() => setDuration(formatDuration(node.duration)));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-14">
        <div>
          <Eyebrow inverse>
            {eyebrow} · <span className="ltr-inline tabular">{film.years}</span>
          </Eyebrow>
          <h2 id="film-heading" className="mt-4 max-w-[18ch] text-3xl text-white md:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 max-w-[48ch] text-ink-inverse-muted">{body}</p>
        </div>

        <button
          type="button"
          onClick={show}
          aria-label={labels.play.replace("{title}", film.title)}
          className="group relative block aspect-video w-full overflow-hidden rounded-3xl border border-white/15 bg-[radial-gradient(120%_120%_at_50%_0%,#3a3990,#1b1a4a_60%,#100f2c)] text-start"
        >
          {/* Silent probe: gives the duration and, without a poster, the first frame. */}
          <video
            ref={probe}
            src={film.src}
            poster={film.poster}
            preload="metadata"
            muted
            playsInline
            tabIndex={-1}
            aria-hidden="true"
            onLoadedMetadata={(event) => setDuration(formatDuration(event.currentTarget.duration))}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60 transition-[transform,opacity] duration-700 group-hover:scale-[1.03] group-hover:opacity-75"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
          <span className="absolute start-5 top-5 text-2xs font-semibold uppercase tracking-[0.16em] text-white/85 sm:start-7 sm:top-6">
            {labels.brand}
          </span>
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-glacier-500 shadow-xl transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
              <Icon name="play" size={32}className="translate-x-0.5 fill-current" />
            </span>
          </span>
          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-6">
            <span className="font-display text-lg text-white sm:text-2xl">{film.cover}</span>
            <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs text-white backdrop-blur">
              {labels.duration} <span className="ltr-inline tabular">{duration ?? "00:00"}</span>
            </span>
          </span>
        </button>
      </div>
      {open ? <FilmLightbox film={film} closeLabel={labels.close} onClose={hide} /> : null}
    </>
  );
}

/** A quiet "watch the journey" link that opens the same film. */
export function FilmLink({
  film,
  label,
  closeLabel,
  className,
}: {
  film: Film;
  label: string;
  closeLabel: string;
  className?: string;
}) {
  const { open, show, hide } = useFilm();
  return (
    <>
      <button
        type="button"
        onClick={show}
        className={cn(
          "group inline-flex min-h-11 items-center gap-3 rounded-full border border-white/20 py-1.5 ps-1.5 pe-5 text-sm font-semibold text-white transition-colors hover:border-glacier-400",
          className,
        )}
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-glacier-400 text-navy-950 transition-transform group-hover:scale-110">
          <Icon name="play" size={16} className="translate-x-px fill-current" />
        </span>
        {label}
      </button>
      {open ? <FilmLightbox film={film} closeLabel={closeLabel} onClose={hide} /> : null}
    </>
  );
}
