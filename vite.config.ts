import { defineConfig } from "vite";
export default defineConfig({
  build: {
    emptyOutDir: false,
    lib: {
      entry: "src/index.tsx",
      formats: ["es"],
      fileName: "index",
      cssFileName: "style",
    },
    rollupOptions: { external: ["react", "react/jsx-runtime"] },
  },
});
