import { useCallback, useEffect, useState } from "react";
import { About } from "./components/About";
import { Contact, Footer } from "./components/Contact";
import { Cursor } from "./components/Cursor";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Grain } from "./components/Grain";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Nav } from "./components/Nav";
import { Preloader } from "./components/Preloader";
import { Projects } from "./components/Projects";
import { Signals } from "./components/Signals";
import { Skills } from "./components/Skills";
import { useLenis } from "./hooks/useLenis";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useSiteMotion } from "./lib/motion";

export default function App() {
  const reducedMotion = useReducedMotion();
  const [introReady, setIntroReady] = useState(false);

  const onIntroDone = useCallback(() => setIntroReady(true), []);

  useEffect(() => {
    const fallback = window.setTimeout(() => setIntroReady(true), 3200);
    return () => window.clearTimeout(fallback);
  }, []);

  useLenis(introReady, reducedMotion);
  useSiteMotion(introReady, reducedMotion);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Grain />
      <Cursor reducedMotion={reducedMotion} />
      <Preloader onDone={onIntroDone} reducedMotion={reducedMotion} />
      <div className="scroll-progress" aria-hidden="true" />
      <Nav />

      <main id="main" tabIndex={-1}>
        <Hero introReady={introReady} reducedMotion={reducedMotion} />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Signals />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
