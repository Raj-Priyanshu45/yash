import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// TODO: Replace with the production domain before launch, or set VITE_SITE_URL.
const SITE_URL = "https://example.com";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (env.VITE_SITE_URL || SITE_URL).replace(/\/$/, "");

  return {
    appType: "spa",
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "site-url-meta",
        transformIndexHtml(html: string) {
          return html
            .replaceAll("__SITE_URL__", siteUrl)
            .replaceAll("__OG_IMAGE_URL__", `${siteUrl}/og-image.png`);
        },
      },
    ],
    optimizeDeps: {
      entries: ["index.html"],
      include: ["react", "react-dom/client", "gsap", "gsap/ScrollTrigger", "lenis"],
    },
    build: {
      target: "es2022",
      cssMinify: "lightningcss",
      rollupOptions: {
        input: "index.html",
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/gsap")) return "gsap";
            if (id.includes("node_modules/lenis")) return "lenis";
            if (id.includes("node_modules/react")) return "react";
          },
        },
      },
    },
  };
});
