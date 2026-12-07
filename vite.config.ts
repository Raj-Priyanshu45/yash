import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  appType: "spa",
  plugins: [react(), tailwindcss()],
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
});
