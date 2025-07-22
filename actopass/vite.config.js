import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/gateway": {
        target:
          process.env.VITE_BACKEND_URL || "https://fast-ticket.onrender.com",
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
});
