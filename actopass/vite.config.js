import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import CONFIG from "./src/config";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/gateway": {
        target: `${CONFIG.BACK_URL}`,
        changeOrigin: true,
        secure: false,
      },
      "/UserProfile": {
        target: `${CONFIG.API_URL}`,
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
