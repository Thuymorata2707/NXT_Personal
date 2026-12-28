import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "report-share-image",
      transformIndexHtml(html) {
        const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL);
        return origin ? html.replace('content="/share.jpg"', `content="${new URL("/share.jpg", origin).href}"`) : html;
      },
    },
  ],
});
