import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// /api ki saari requests backend (port 5000) par chali jayengi
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { "/api": "http://localhost:5001" }
  }
});
