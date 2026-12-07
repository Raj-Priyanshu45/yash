import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

type PreloaderProps = {
  onDone: () => void;
  reducedMotion: boolean;
};

export function Preloader({ onDone, reducedMotion }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const finishedRef = useRef(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      if (!finishedRef.current) {
        finishedRef.current = true;
        onDone();
        setGone(true);
      }
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      onDone();
      setGone(true);
    };

    const counter = { value: 0 };
    let timeline: gsap.core.Timeline | undefined;

    const context = gsap.context(() => {
      timeline = gsap.timeline({ onComplete: finish });

      timeline
        .from(".preloader-brand, .preloader-skip", {
          opacity: 0,
          y: -10,
          duration: 0.4,
          stagger: 0.06,
          ease: "power2.out",
        })
        .from(
          ".preloader-label",
          { opacity: 0, y: 26, duration: 0.55, ease: "power3.out" },
          "<",
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.05,
            ease: "none",
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = String(Math.round(counter.value)).padStart(3, "0");
              }
              if (progressRef.current) {
                gsap.set(progressRef.current, { scaleX: counter.value / 100 });
              }
            },
          },
          "<0.15",
        )
        .to(
          ".preloader-top, .preloader-center, .preloader-bottom",
          { opacity: 0, duration: 0.28, ease: "power2.out" },
          ">-0.12",
        )
        .call(
          () => {
            if (!finishedRef.current) {
              finishedRef.current = true;
              onDone();
            }
          },
          undefined,
          ">-0.46",
        )
        .to(
          ".preloader-band--top",
          { yPercent: -100, duration: 0.72, ease: "expo.inOut" },
          "<",
        )
        .to(
          ".preloader-band--bottom",
          { yPercent: 100, duration: 0.72, ease: "expo.inOut" },
          "<",
        )
        .call(() => {
          finishedRef.current = true;
          setGone(true);
        });
    }, root);

    const skip = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      timeline?.kill();
      onDone();
      setGone(true);
    };

    const skipButton = root.querySelector<HTMLButtonElement>(".preloader-skip");
    skipButton?.addEventListener("click", skip);

    const fallback = window.setTimeout(skip, 2600);

    return () => {
      window.clearTimeout(fallback);
      skipButton?.removeEventListener("click", skip);
      timeline?.kill();
      context.revert();
    };
  }, [onDone, reducedMotion]);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      className="preloader"
      role="status"
      aria-live="polite"
      aria-label="Loading Yash Chaudhary portfolio"
    >
      <div className="preloader-band preloader-band--top" aria-hidden="true" />
      <div className="preloader-band preloader-band--bottom" aria-hidden="true" />
      <div className="preloader-content">
        <div className="preloader-top">
          <div className="preloader-brand">
            <strong>YC / PORTFOLIO</strong>
            Backend systems · 2026
          </div>
          <button className="preloader-skip" type="button">
            Skip intro
          </button>
        </div>
        <div className="preloader-center" aria-hidden="true">
          <p className="preloader-label">
            Establishing
            <br />
            <em>signal.</em>
          </p>
          <span ref={countRef} className="preloader-count">
            000
          </span>
        </div>
        <div className="preloader-bottom">
          <div className="preloader-track" aria-hidden="true">
            <span ref={progressRef} style={{ transform: "scaleX(0)" }} />
          </div>
          <span className="mono">Loading interface</span>
        </div>
      </div>
    </div>
  );
}
