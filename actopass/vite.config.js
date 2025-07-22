import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/gateway": {
        // target: "http://localhost:9000",
        target: "https://fast-ticket.onrender.com",
        changeOrigin: true,
        secure: false,
      },
      "/UserProfile": {
        target: "https://actopassliveapi.actopass.co.in",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
