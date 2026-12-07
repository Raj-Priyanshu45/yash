import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../hooks/useIsomorphicLayoutEffect";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function useSiteMotion(ready: boolean, reducedMotion: boolean) {
  useIsomorphicLayoutEffect(() => {
    if (!ready || reducedMotion) return;

    const context = gsap.context(() => {
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: "max",
          scrub: 0.25,
        },
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="heading"]').forEach((element) => {
        const lines = element.querySelectorAll<HTMLElement>(".line-mask-inner");
        if (!lines.length) return;

        gsap.from(lines, {
          yPercent: 115,
          duration: 1.05,
          ease: "expo.out",
          stagger: 0.075,
          scrollTrigger: {
            trigger: element,
            start: "top 84%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 24,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="scale"]').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          scale: 1.035,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
        });
      });

      ScrollTrigger.batch('[data-reveal="row"]', {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.09,
          });
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-label-line]").forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: line,
            start: "top 92%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((path) => {
        const length = (path as unknown as SVGPathElement).getTotalLength?.() ?? 0;
        if (!length) return;
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: path.closest("svg") ?? path,
            start: "top 88%",
            end: "bottom 45%",
            scrub: 0.6,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-schematic-line]").forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: line,
            start: "top 92%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-fact-row]").forEach((row, index) => {
        gsap.from(row, {
          opacity: 0,
          x: 18,
          duration: 0.7,
          delay: index * 0.035,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row,
            start: "top 92%",
            once: true,
          },
        });
      });

      gsap.from(".experience-row", {
        opacity: 0,
        x: 28,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".experience-list",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".project-row", {
        opacity: 0,
        y: 22,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".project-list",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".signal-card", {
        opacity: 0,
        y: 28,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".signals-grid",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".contact-title .line-mask-inner", {
        yPercent: 115,
        duration: 1.15,
        stagger: 0.09,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".contact-title",
          start: "top 86%",
          once: true,
        },
      });
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshTimer);
      context.revert();
    };
  }, [ready, reducedMotion]);
}
