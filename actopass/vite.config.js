import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/gateway": {
        target: "https://actopass-backend.onrender.com/",
        changeOrigin: true,
        secure: true,
      },
      "/UserProfile": {
        target: "https://actopassliveapi.actopass.co.in",
        changeOrigin: true,
        secure: true,
      },
    },
  },
  build: {
    outDir: "dist",
  },
});
