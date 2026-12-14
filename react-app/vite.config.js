import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        // Send API calls to the backend, so the browser sees one address
        // (this is what lets the login cookie work without CORS problems)
        proxy: {
            "/api": "http://localhost:5000",
        },
    },
});
