import { useEffect, useState } from "react";
import { navigation, profile } from "../lib/content";
import { CloseIcon, MenuIcon } from "./Icons";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("profile");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -62% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("is-locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="page nav-inner">
          <a className="wordmark" href="#top" aria-label="Yash Chaudhary, back to top">
            <span className="wordmark-mark" aria-hidden="true">
              yc
            </span>
            <span className="wordmark-meta">
              <span>Yash Chaudhary</span>
              <span>Spring Boot backend / 001</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a
                className={`nav-link${active === item.id ? " is-active" : ""}`}
                href={`#${item.id}`}
                key={item.id}
              >
                <span className="nav-link-number">{item.number}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="nav-contact" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="inline-flex items-center gap-2">
              {open ? <CloseIcon size={14} /> : <MenuIcon size={14} />}
              {open ? "Close" : "Index"}
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a href={`#${item.id}`} key={item.id} onClick={() => setOpen(false)}>
              <span>{item.number}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </>
  );
}
