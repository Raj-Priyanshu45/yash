import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../hooks/useIsomorphicLayoutEffect";
import { profile } from "../lib/content";
import { ArrowDown, ArrowUpRight } from "./Icons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type HeroProps = {
  introReady: boolean;
  reducedMotion: boolean;
};

export function Hero({ introReady, reducedMotion }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const readheadRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (reducedMotion) return;
    const hero = heroRef.current;
    if (!hero) return;

    const context = gsap.context(() => {
      gsap.set(".hero-line-inner", { yPercent: 112 });
      gsap.set("[data-hero-fade]", { opacity: 0, y: 18 });
      gsap.set(".hero-status", { opacity: 0, clipPath: "inset(0 0 100% 0)" });
      gsap.set(".hero-signal", { opacity: 0 });
    }, hero);

    return () => context.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!introReady || reducedMotion) return;
    const hero = heroRef.current;
    if (!hero) return;

    const media = gsap.matchMedia();

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
            const scrollTimeline = gsap.timeline({
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "+=68%",
                pin: true,
                scrub: 0.7,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            scrollTimeline
              .to(".hero-line--one .hero-line-inner", { xPercent: -14, yPercent: -7, opacity: 0.16, ease: "none" }, 0)
              .to(".hero-line--two .hero-line-inner", { xPercent: 11, yPercent: 7, opacity: 0.09, ease: "none" }, 0)
              .to(".hero-status", { y: -42, opacity: 0, ease: "none" }, 0)
              .to(".hero-foot", { y: -38, opacity: 0, ease: "none" }, 0)
              .to(".hero-signal", { scale: 1.12, opacity: 0, ease: "none" }, 0)
              .to(".hero-meta", { opacity: 0, y: -20, ease: "none" }, 0);
          });

          media.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
            gsap.to(".hero-title", {
              yPercent: -9,
              opacity: 0.3,
              ease: "none",
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "+=65%",
                scrub: 0.7,
              },
            });
          });

          ScrollTrigger.refresh();
        },
      });

      timeline
        .to(".hero-line-inner", { yPercent: 0, duration: 1.2, stagger: 0.085 }, 0)
        .to(".hero-signal", { opacity: 0.5, duration: 1.1, ease: "power2.out" }, 0.15)
        .to("[data-hero-fade]", { opacity: 1, y: 0, duration: 0.8, stagger: 0.075 }, 0.48)
        .to(
          ".hero-status",
          { opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 0.85, ease: "power3.out" },
          0.62,
        );
    }, hero);

    return () => {
      media.revert();
      context.revert();
    };
  }, [introReady, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const hero = heroRef.current;
    const readhead = readheadRef.current;
    if (!hero || !readhead) return;

    const setY = gsap.quickTo(readhead, "y", { duration: 0.38, ease: "power3.out" });
    const setX = gsap.quickTo(readhead, "x", { duration: 0.5, ease: "power3.out" });
    let bounds = hero.getBoundingClientRect();
    let frame = 0;
    let targetY = bounds.height * 0.55;

    const setInitial = () => {
      bounds = hero.getBoundingClientRect();
      targetY = bounds.height * 0.55;
      void gsap.set(readhead, { y: targetY });
    };

    const update = () => {
      frame = 0;
      setY(targetY);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!bounds.height) return;
      targetY = gsap.utils.clamp(70, bounds.height - 60, event.clientY - bounds.top);
      setX(gsap.utils.clamp(-20, 20, (event.clientX / window.innerWidth - 0.5) * 36));
      if (readoutRef.current) {
        const value = (targetY / bounds.height).toFixed(3);
        readoutRef.current.textContent = `READ / ${value}`;
      }
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const onPointerLeave = () => {
      targetY = bounds.height * 0.55;
      setX(0);
      setY(targetY);
      if (readoutRef.current) readoutRef.current.textContent = "READ / 0.550";
    };

    setInitial();
    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", setInitial, { passive: true });

    const magneticButtons = Array.from(
      hero.querySelectorAll<HTMLElement>("[data-magnetic]"),
    );

    const magneticCleanups = magneticButtons.map((button) => {
      const onMove = (event: PointerEvent) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);
        gsap.to(button, { x: x * 0.12, y: y * 0.16, duration: 0.35, ease: "power2.out" });
      };
      const onLeave = () => {
        gsap.to(button, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" });
      };
      button.addEventListener("pointermove", onMove);
      button.addEventListener("pointerleave", onLeave);
      return () => {
        button.removeEventListener("pointermove", onMove);
        button.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", setInitial);
      magneticCleanups.forEach((cleanup) => cleanup());
    };
  }, [reducedMotion]);

  return (
    <section id="top" ref={heroRef} className="hero" aria-labelledby="hero-title">
      <svg
        className="hero-signal"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line className="signal-grid" x1="0" y1="86" x2="1440" y2="86" />
        <line className="signal-grid" x1="0" y1="208" x2="1440" y2="208" />
        <line className="signal-grid" x1="0" y1="330" x2="1440" y2="330" />
        <path
          d="M0 246 H98 L124 246 L143 232 L166 260 L192 238 L222 246 H310 L338 246 L355 214 L372 281 L396 246 H510 L536 246 L552 238 L568 252 L595 246 H716 L742 246 L760 204 L778 289 L803 246 H906 L932 246 L949 226 L968 262 L991 246 H1110 L1138 246 L1156 216 L1176 280 L1199 246 H1308 L1334 246 L1352 238 L1370 252 L1394 246 H1440"
          data-draw
        />
        <circle className="fill-acid" cx="1432" cy="246" r="3" />
        <circle className="fill-acid" cx="760" cy="204" r="2.5" opacity="0.5" />
        <circle className="fill-acid" cx="355" cy="214" r="2.5" opacity="0.5" />
      </svg>

      <div ref={readheadRef} className="hero-readhead" aria-hidden="true">
        <span ref={readoutRef} className="hero-readhead-label">
          READ / 0.550
        </span>
      </div>

      <div className="page hero-inner">
        <div className="hero-meta" data-hero-fade>
          <span>Yash Chaudhary / backend systems</span>
          <span>Tumkur, IN / 14.22° N, 76.40° E / 2026</span>
        </div>

        <div className="hero-main">
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line hero-line--one">
              <span className="hero-line-inner">Yash</span>
            </span>
            <span className="hero-line hero-line--two">
              <span className="hero-line-inner">Chaudhary</span>
            </span>
          </h1>

          <aside className="hero-status" aria-label="Current focus">
            <div className="status-head">
              <span>Current focus</span>
              <span className="status-live">
                <span className="status-dot" />
                Nominal
              </span>
            </div>
            <div className="status-list">
              <div className="status-row">
                <span>Build</span>
                <strong>Spring Boot APIs</strong>
              </div>
              <div className="status-row">
                <span>Surface</span>
                <strong>REST / WebSocket</strong>
              </div>
              <div className="status-row">
                <span>Basis</span>
                <strong>MongoDB / Redis</strong>
              </div>
            </div>
          </aside>
        </div>

        <div className="hero-foot">
          <div className="hero-copy">
            <span className="hero-kicker" data-hero-fade>
              {profile.role} / {profile.focus}
            </span>
            <p className="hero-tagline" data-hero-fade>
              Spring Boot systems for live traffic.
            </p>
            <p className="hero-description" data-hero-fade>
              I build real-time messaging, multi-role commerce and gateway services in Java 21,
              with auth and observability wired in from the start.
            </p>
            <div className="hero-actions" data-hero-fade>
              <a className="button button--solid" href="#work" data-magnetic>
                Read the record
                <ArrowUpRight />
              </a>
              <a
                className="button"
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="hero-aside" data-hero-fade>
            <div className="hero-aside-line">
              <span>Studying</span>
              <strong>B.E. ISE / SIT</strong>
            </div>
            <div className="hero-aside-line">
              <span>Core</span>
              <strong>Java 21 / Spring Boot</strong>
            </div>
            <div className="hero-aside-line">
              <span>Clubs</span>
              <strong>AI Brewary / Quizzing</strong>
            </div>
          </div>

          <div className="hero-scroll" data-hero-fade>
            <span>Scroll to trace the system</span>
            <span className="hero-scroll-arrow">
              <ArrowDown />
              Begin
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
