import { createServer } from "vite";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { mkdir, writeFile } from "node:fs/promises";

const server = await createServer({
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});

try {
  const app = await server.ssrLoadModule("/src/App.tsx");
  const markup = renderToString(createElement(app.default));
  await mkdir(".qa", { recursive: true });
  await writeFile(".qa/ssr.html", markup);
  console.log("SSR_OK", markup.length);
  for (const text of [
    "Yash Chaudhary",
    "Quiet infrastructure for noisy problems.",
    "ChatCom",
    "Spring Boot",
    "8.84",
    "yash01gzb@gmail.com",
  ]) {
    if (!markup.includes(text)) {
      console.error("MISSING", text);
      process.exitCode = 1;
    }
  }
} finally {
  await server.close();
}
