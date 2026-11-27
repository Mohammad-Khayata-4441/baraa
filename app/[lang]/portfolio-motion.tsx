"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const staggerGroups = [
  ".reach-grid > div",
  ".about-copy > :not(.section-heading)",
  ".initiative-list > li",
  ".series-list > details",
  ".regional-grid > article",
  ".press-list > li",
  ".timeline > li",
  ".contact-actions > a",
];

export function PortfolioMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = scope.current;
    if (!root) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out", clearProps: "opacity,transform" } })
        .from(".hero-copy > *", { y: 32, opacity: 0.45, stagger: 0.105, duration: 0.82 })
        .from(".hero-frame", { y: 28, opacity: 0.65, duration: 1.05 }, 0.1)
        .from(".hero-photo img", { scale: 1.14, duration: 1.2 }, 0.08);

      const enter = (targets: Element[], trigger: Element, stagger = 0.09) => {
        gsap.from(targets, {
          y: 26,
          opacity: 0.7,
          duration: 0.8,
          stagger,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger, start: "top 87%", once: true },
        });
      };

      staggerGroups.forEach((selector) => {
        const targets = [...root.querySelectorAll(selector)];
        const group = targets[0]?.parentElement;
        if (group) enter(targets, group);
      });

      root.querySelectorAll(".section-heading, .statement").forEach((group) => {
        enter([...group.children], group, 0.12);
      });
      root.querySelectorAll(".carousel-viewport, .partners-layout > .media-placeholder").forEach((panel) => {
        enter([panel], panel);
      });

      root.querySelectorAll<HTMLImageElement>("[data-reveal-image]").forEach((image) => {
        gsap.fromTo(image, { scale: 1.18, yPercent: 4 }, {
          scale: 1,
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: image.parentElement, start: "top 96%", end: "center 53%", scrub: 0.55 },
        });
      });
    }, root);

    media.add("(min-width: 1024px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)", () => {
      const area = root.querySelector<HTMLElement>("[data-pin-area]");
      const panel = area?.querySelector<HTMLElement>("[data-pin-panel]");
      const progress = panel?.querySelector(".pin-progress span");
      if (!area || !panel || !progress) return;

      panel.setAttribute("data-pin-ready", "");
      const indicator = gsap.fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: "none", paused: true });

      ScrollTrigger.create({
        animation: indicator,
        trigger: area,
        start: "top 96px",
        end: () => `+=${Math.max(1, area.offsetHeight - panel.offsetHeight)}`,
        pin: panel,
        pinSpacing: false,
        scrub: 0.25,
        invalidateOnRefresh: true,
      });

      // The accordion changes the end position without changing the viewport.
      let refreshFrame = 0;
      const observer = new ResizeObserver(() => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      observer.observe(area);

      return () => {
        observer.disconnect();
        cancelAnimationFrame(refreshFrame);
        panel.removeAttribute("data-pin-ready");
      };
    }, root);

    return () => media.revert();
  }, { scope });

  return <div ref={scope}>{children}</div>;
}
