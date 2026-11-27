"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const reducedMotion = "(prefers-reduced-motion: reduce)";

type CarouselLabels = {
  carousel: string;
  previous: string;
  next: string;
  pause: string;
  play: string;
};

export function CardCarousel({
  heading,
  labelId,
  direction,
  labels,
  interval = 5500,
  children,
}: {
  heading: ReactNode;
  labelId: string;
  direction: "ltr" | "rtl";
  labels: CarouselLabels;
  interval?: number;
  children: ReactNode;
}) {
  const [viewport, api] = useEmblaCarousel({ align: "start", loop: true, direction });
  const carousel = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const Previous = direction === "rtl" ? ArrowRight : ArrowLeft;
  const Next = direction === "rtl" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (!api || !progress.current) return;
    const indicator = progress.current;
    const update = () => {
      const fraction = (api.selectedScrollSnap() + 1) / api.scrollSnapList().length;
      indicator.style.transform = `scaleX(${fraction})`;
    };

    update();
    api.on("select", update).on("reInit", update);
    return () => { api.off("select", update).off("reInit", update); };
  }, [api]);

  useEffect(() => {
    if (!api || !carousel.current || !playing || hovered) return;

    const media = window.matchMedia(reducedMotion);
    let visible = false;
    let timer: number | undefined;

    const reconcile = () => {
      window.clearInterval(timer);
      if (visible && !media.matches && !document.hidden) {
        timer = window.setInterval(() => {
          if (api.canScrollNext()) api.scrollNext();
          else api.scrollTo(0);
        }, interval);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.35;
      reconcile();
    }, { threshold: 0.35 });

    observer.observe(carousel.current);
    media.addEventListener("change", reconcile);
    document.addEventListener("visibilitychange", reconcile);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      media.removeEventListener("change", reconcile);
      document.removeEventListener("visibilitychange", reconcile);
    };
  }, [api, hovered, interval, playing]);

  function move(forward: boolean) {
    if (!api) return;

    setPlaying(false);
    const jump = window.matchMedia(reducedMotion).matches;
    if (forward) {
      if (api.canScrollNext()) api.scrollNext(jump);
      else api.scrollTo(0, jump);
    } else {
      if (api.canScrollPrev()) api.scrollPrev(jump);
      else api.scrollTo(api.scrollSnapList().length - 1, jump);
    }
  }

  return (
    <div
      className="carousel"
      ref={carousel}
      dir={direction}
      role="group"
      aria-roledescription={labels.carousel}
      aria-labelledby={labelId}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        const autoplay = event.target instanceof HTMLElement && event.target.closest(".carousel-autoplay");
        if (!autoplay || autoplay.matches(":focus-visible")) {
          setPlaying(false);
        }
      }}
    >
      <div className="carousel-header">
        {heading}
        {api && (
          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-autoplay"
              aria-label={playing ? labels.pause : labels.play}
              title={playing ? labels.pause : labels.play}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </button>
            <button type="button" aria-label={labels.previous} title={labels.previous} onClick={() => move(false)}>
              <Previous aria-hidden="true" />
            </button>
            <button type="button" aria-label={labels.next} title={labels.next} onClick={() => move(true)}>
              <Next aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <div
        className="carousel-viewport"
        data-enhanced={api ? "" : undefined}
        ref={viewport}
        tabIndex={api ? undefined : 0}
        onPointerDown={() => setPlaying(false)}
      >
        <ul className="carousel-track">{children}</ul>
      </div>
      {api && <div className="carousel-progress" aria-hidden="true"><span ref={progress} /></div>}
    </div>
  );
}
