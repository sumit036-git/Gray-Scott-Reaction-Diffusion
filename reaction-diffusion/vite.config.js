import { defineConfig } from "vite";
import glsl from "vite-plugin-glsl";

export default defineConfig({

    plugins: [

        glsl({

            include: [
                "**/*.glsl",
                "**/*.wgsl",
                "**/*.vert",
                "**/*.frag"
            ]

        })

    ],

    server: {

        open: true,

        port: 5173

    },

    build: {

        target: "esnext"

    }

});