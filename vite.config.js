import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL);

export default defineConfig({
  define: { "import.meta.env.VITE_REPORT_URL": JSON.stringify(origin ? new URL(origin).origin : "") },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "report-share-image",
      transformIndexHtml(html) {
        return origin ? html.replace('content="/share.jpg"', `content="${new URL("/share.jpg", origin).href}"`) : html;
      },
    },
  ],
});
