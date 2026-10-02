import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Porta fixa pra facilitar os prints do protótipo (desktop e celular).
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, host: true },
});
