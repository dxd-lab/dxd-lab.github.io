import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000, open: true },
  // Keep CRA's output folder so `npm run deploy` (gh-pages -d build) is unchanged.
  build: { outDir: "build" },
});
