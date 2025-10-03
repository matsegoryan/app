import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  server: {
    host: "0.0.0.0",
    port: 5000,
    allowedHosts: ["all", "5ee35107-33ba-4aa5-95f7-03a585b8345c-00-yvlzw6t9n2sd.spock.replit.dev"]
  }
});
