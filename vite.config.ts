import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ["*.3000buy.net", "admin.3000buy.net"],
  },
  preview: {
    allowedHosts: ["*.3000buy.net", "admin.3000buy.net"],
  },
  resolve: {
    alias: {
      "~": "/src",
    },
  },
});