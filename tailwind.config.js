/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        ink2: "var(--ink-2)",
        surface: "var(--surface)",
        surface2: "var(--surface-2)",
        bone: "var(--bone)",
        muted: "var(--muted)",
        "muted-2": "var(--muted-2)",
        line: "var(--line)",
        "line-2": "var(--line-2)",
        acid: "var(--acid)",
        "acid-2": "var(--acid-2)",
        alert: "var(--alert)",
        white: "var(--white)",
      },
      fontFamily: {
        display: ["Instrument Serif", "Iowan Old Style", "Baskerville", "serif"],
        sans: ["Geist", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Cascadia Code", "Liberation Mono", "monospace"],
      },
      letterSpacing: {
        tighter: "-0.055em",
        tight: "-0.03em",
        wide: "0.12em",
        wider: "0.18em",
      },
      maxWidth: {
        page: "1760px",
      },
      spacing: {
        gutter: "clamp(1.25rem, 4vw, 5rem)",
        section: "clamp(6rem, 12vw, 12rem)",
      },
      borderRadius: {
        none: "0",
      },
    },
  },
};
