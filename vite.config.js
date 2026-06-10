import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// On GitHub Pages this project is served from https://<user>.github.io/Portfolio/,
// so production builds and `vite preview` use the "/Portfolio/" base. The dev server
// stays at "/" so the local preview loads without a redirect.
// If you rename the GitHub repo (or move to a custom/root domain), update this path.
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/Portfolio/" : "/",
  plugins: [react()],
}));
