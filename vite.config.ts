import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  server: {
    proxy: {
      "/api/v1": {
        target: "http://127.0.0.1:8080",
        // Keep the browser-facing host so Spring recognizes same-origin requests.
        changeOrigin: false,
      },
    },
  },

  plugins: [

    react(),

    tailwindcss(),

  ],

  resolve: {

    alias: {

      "@": path.resolve(__dirname, "./src"),

    },

  },

});
