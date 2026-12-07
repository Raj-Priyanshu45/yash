import { useEffect, useRef, useState } from "react";
import { profile } from "../lib/content";
import { Check, Copy } from "./Icons";
import { SectionLabel } from "./SectionLabel";

type CopyState = "idle" | "copied" | "error";

function LocalClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return <span>{time ? `${time} IST` : "IST"}</span>;
}

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState("idle"), 2600);
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="page">
        <div className="contact-top mono">
          <SectionLabel index="07" label="Contact" />
          <span>Open channel / {new Date().getFullYear()}</span>
        </div>

        <h2 id="contact-title" className="contact-title">
          <span className="line-mask">
            <span className="line-mask-inner">Let’s build</span>
          </span>
          <span className="line-mask">
            <span className="line-mask-inner">something</span>
          </span>
          <span className="line-mask">
            <span className="line-mask-inner">
              that <em>holds.</em>
            </span>
          </span>
        </h2>

        <div className="contact-lower">
          <div>
            <span className="mono" style={{ color: "var(--muted)" }}>
              Start with an email
            </span>
            <div className="contact-email-wrap" style={{ marginTop: "0.8rem" }}>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <button
                className="copy-button"
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                <span className="inline-flex items-center gap-2">
                  {copyState === "copied" ? <Check size={12} /> : <Copy size={12} />}
                  {copyState === "copied" ? "Copied" : "Copy"}
                </span>
              </button>
            </div>
            <span className="copy-status" role="status" aria-live="polite">
              {copyState === "copied"
                ? "Email copied to clipboard."
                : copyState === "error"
                  ? "Clipboard unavailable — select the address instead."
                  : ""}
            </span>
          </div>

          <div className="contact-links">
            <a className="contact-link" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <span>↗</span>
            </a>
            <a className="contact-link" href={profile.links.leetcode} target="_blank" rel="noreferrer">
              <span>LeetCode</span>
              <span>↗</span>
            </a>
            <a className="contact-link" href={profile.links.github} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page footer-inner">
        <span>© {new Date().getFullYear()} Yash Chaudhary</span>
        <span>Quiet infrastructure for noisy problems.</span>
        <span>
          Tumkur, IN / <LocalClock />
        </span>
      </div>
    </footer>
  );
}
