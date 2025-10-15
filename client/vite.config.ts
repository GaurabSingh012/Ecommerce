// client/vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',

    // ✅ Allow requests from AWS Load Balancer domain
    allowedHosts: ['react-lb-702617357.ap-south-1.elb.amazonaws.com'],

    // CRITICAL: Proxy setup to forward API requests to the Node.js server
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // <-- Matches the PORT in server/.env
        changeOrigin: true,              // Required for proper hosting setup
        secure: false,                   // Set to false for local development (http)
      },
    },
  },
});
