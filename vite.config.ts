import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import * as path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  base: "",
  plugins: [
    react(),
  ],
  server: {
    host: true,
    port: 5199,
    cors: {
      origin: "*",
    }
  },
  build: {
    manifest: true,
    outDir: "dist", // Adjusted for repro
    emptyOutDir: true,
    minify: false,
    rolldownOptions: {
      input: './src/index.tsx',
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
