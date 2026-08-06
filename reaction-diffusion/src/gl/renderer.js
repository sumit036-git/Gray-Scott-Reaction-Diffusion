import vertexSource from "../shaders/vertex.glsl";
import fragmentSource from "../shaders/render.glsl";

import { createShader, createProgram } from "./shader.js";
import { Mesh } from "./mesh.js";
import { Simulation } from "../simulation/simulation.js";
import { Parameters } from "../simulation/parameters.js";

export class Renderer {

    constructor() {

        this.canvas = document.getElementById("canvas");
        this.gl = this.canvas.getContext("webgl2", {
            preserveDrawingBuffer: true  // needed for screenshots
        });

        if (!this.gl) {
            throw new Error("WebGL2 not supported");
        }

        this.paused = false;
        this.time = 0;

        // FPS tracking
        this.frameCount = 0;
        this.lastFpsTime = performance.now();
        this.fps = 0;

        this.resize();

        window.addEventListener("resize", () => this.resize());
    }

    resize() {

        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        this.gl.viewport(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );
    }

    start() {

        const gl = this.gl;

        // ---------- Render Shader ----------

        const vertexShader = createShader(
            gl,
            gl.VERTEX_SHADER,
            vertexSource
        );

        const fragmentShader = createShader(
            gl,
            gl.FRAGMENT_SHADER,
            fragmentSource
        );

        if (!vertexShader || !fragmentShader) return;

        this.program = createProgram(
            gl,
            vertexShader,
            fragmentShader
        );

        if (!this.program) return;

        // Cache render uniform locations
        this._cacheRenderUniforms();

        // ---------- Fullscreen Mesh ----------

        this.mesh = new Mesh(gl);

        // ---------- Simulation ----------

        this.simulation = new Simulation(gl);

        this.simulation.initialize(this.mesh);

        // ---------- Start ----------

        requestAnimationFrame((t) => this.render(t));

    }

    _cacheRenderUniforms() {
        const gl = this.gl;
        const prog = this.program;

        this.renderUniforms = {
            uTexture:          gl.getUniformLocation(prog, "uTexture"),
            uExposure:         gl.getUniformLocation(prog, "uExposure"),
            uContrast:         gl.getUniformLocation(prog, "uContrast"),
            uGamma:            gl.getUniformLocation(prog, "uGamma"),
            uColorMode:        gl.getUniformLocation(prog, "uColorMode"),
            uInvert:           gl.getUniformLocation(prog, "uInvert"),
            uTime:             gl.getUniformLocation(prog, "uTime"),
            uVignetteStrength: gl.getUniformLocation(prog, "uVignetteStrength"),
            uGlowIntensity:    gl.getUniformLocation(prog, "uGlowIntensity"),
        };
    }

    render(timestamp) {

        const gl = this.gl;

        // FPS calculation
        this.frameCount++;
        const elapsed = timestamp - this.lastFpsTime;
        if (elapsed >= 1000) {
            this.fps = Math.round((this.frameCount * 1000) / elapsed);
            this.frameCount = 0;
            this.lastFpsTime = timestamp;

            // Update FPS display
            const fpsEl = document.getElementById("fps-value");
            if (fpsEl) fpsEl.textContent = this.fps;
        }

        // Run multiple simulation iterations per frame
        if (!this.paused) {

            this.time += 0.016;

            for (let i = 0; i < Parameters.iterations; i++) {

                this.simulation.update(this.mesh);

            }

        }

        // ---------- Render to Screen ----------

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);

        gl.viewport(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        gl.clearColor(0.0, 0.0, 0.0, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.useProgram(this.program);

        gl.activeTexture(gl.TEXTURE0);

        gl.bindTexture(
            gl.TEXTURE_2D,
            this.simulation.texture
        );

        const u = this.renderUniforms;

        gl.uniform1i(u.uTexture, 0);
        gl.uniform1f(u.uExposure, Parameters.exposure);
        gl.uniform1f(u.uContrast, Parameters.contrast);
        gl.uniform1f(u.uGamma, Parameters.gamma);
        gl.uniform1i(u.uColorMode, Parameters.colorMode);
        gl.uniform1i(u.uInvert, Parameters.invert ? 1 : 0);
        gl.uniform1f(u.uTime, this.time);
        gl.uniform1f(u.uVignetteStrength, Parameters.vignetteStrength);
        gl.uniform1f(u.uGlowIntensity, Parameters.glowIntensity);

        this.mesh.bind(this.program);

        gl.drawArrays(
            gl.TRIANGLES,
            0,
            6
        );

        gl.bindTexture(gl.TEXTURE_2D, null);
        gl.bindVertexArray(null);

        requestAnimationFrame((t) => this.render(t));

    }

}