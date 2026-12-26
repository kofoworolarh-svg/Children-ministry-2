import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  resolve: {
    dedupe: ["react", "react-dom"],
  },
  optimizeDeps: {
    exclude: ["@fortawesome/react-fontawesome"],
  },
});
