import { defineConfig } from "vite";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import viteTsconfigPaths from "vite-tsconfig-paths";
import react from "@vitejs/plugin-react";
import cloudflare from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [
    TanStackRouterVite(),
    react(),
    viteTsconfigPaths(),
    cloudflare({
      platformProxy: {
        configPath: "wrangler.jsonc",
      },
    }),
  ],
});
