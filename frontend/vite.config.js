// Configuración de Vite para el proyecto React
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy: las peticiones que empiezan por /api se envían al servicio Flask (AA5-EV01).
    // Así el navegador no tiene problemas de CORS y no hay que modificar el back-end.
    proxy: {
      "/api": {
        target: "http://127.0.0.1:5000",
        changeOrigin: true,
        rewrite: (ruta) => ruta.replace(/^\/api/, ""),
      },
    },
  },
});
