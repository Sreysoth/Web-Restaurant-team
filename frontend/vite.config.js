import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const apiTarget = env.VITE_DEV_PROXY_TARGET || "http://127.0.0.1:8000";

  const proxyConfig = {
    "/api": {
      target: apiTarget,
      changeOrigin: true,
    },
    "/storage": {
      target: apiTarget,
      changeOrigin: true,
    },
  };

  return {
    plugins: [react(), tailwindcss()],
    server: {
      host: true,
      proxy: proxyConfig,
    },
    preview: {
      host: true,
      proxy: proxyConfig,
    },
  };
});
