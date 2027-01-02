import { resolve } from "node:path";
import { readFileSync } from "node:fs";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [{
        name: "copy-legacy-scripts",
        generateBundle() {
            for (const file of [
                "enums.js",
                "Tags.js",
                "Libro.js",
                "funciones.js",
                "Pedido.js",
                "script_biblioteca.js",
            ]) {
                this.emitFile({
                    type: "asset",
                    fileName: `scripts/${file}`,
                    source: readFileSync(resolve(import.meta.dirname, "scripts", file)),
                });
            }
        },
    }],
    build: {
        rollupOptions: {
            input: {
                index: resolve(import.meta.dirname, "index.html"),
                formulario: resolve(import.meta.dirname, "Formulario_1.html"),
                biblioteca: resolve(import.meta.dirname, "Biblioteca.html"),
            },
        },
    },
});
