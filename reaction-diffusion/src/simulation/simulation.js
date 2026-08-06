import vertexSource from "../shaders/vertex.glsl";
import initializeSource from "../shaders/initialize.glsl";
import simulationSource from "../shaders/simulation.glsl";

import { createShader, createProgram } from "../gl/shader.js";
import { PingPong } from "../gl/pingpong.js";
import { Parameters } from "./parameters.js";
import { Brush } from "./brush.js";

export class Simulation {

    constructor(gl) {

        this.gl = gl;

        this.width = gl.canvas.width;
        this.height = gl.canvas.height;

        // Ping-pong textures
        this.pingpong = new PingPong(
            gl,
            this.width,
            this.height
        );

        // ---------- Initialize Program ----------

        const initVertexShader = createShader(
            gl,
            gl.VERTEX_SHADER,
            vertexSource
        );

        const initFragmentShader = createShader(
            gl,
            gl.FRAGMENT_SHADER,
            initializeSource
        );

        this.initializeProgram = createProgram(
            gl,
            initVertexShader,
            initFragmentShader
        );

        // ---------- Simulation Program ----------

        const simVertexShader = createShader(
            gl,
            gl.VERTEX_SHADER,
            vertexSource
        );

        const simFragmentShader = createShader(
            gl,
            gl.FRAGMENT_SHADER,
            simulationSource
        );

        this.simulationProgram = createProgram(
            gl,
            simVertexShader,
            simFragmentShader
        );

        // ---------- Brush ----------

        this.brush = new Brush(gl.canvas);

        // Cache uniform locations for simulation program
        this._cacheSimUniforms();
    }

    _cacheSimUniforms() {
        const gl = this.gl;
        const prog = this.simulationProgram;

        this.simUniforms = {
            uState:      gl.getUniformLocation(prog, "uState"),
            uTexelSize:  gl.getUniformLocation(prog, "uTexelSize"),
            uDiffusionU: gl.getUniformLocation(prog, "uDiffusionU"),
            uDiffusionV: gl.getUniformLocation(prog, "uDiffusionV"),
            uFeed:       gl.getUniformLocation(prog, "uFeed"),
            uKill:       gl.getUniformLocation(prog, "uKill"),
            uDt:         gl.getUniformLocation(prog, "uDt"),
            uBrushPos:   gl.getUniformLocation(prog, "uBrushPos"),
            uBrushRadius: gl.getUniformLocation(prog, "uBrushRadius"),
            uBrushActive: gl.getUniformLocation(prog, "uBrushActive"),
        };
    }

    initialize(mesh) {

        const gl = this.gl;

        gl.bindFramebuffer(
            gl.FRAMEBUFFER,
            this.pingpong.write.framebuffer.framebuffer
        );

        gl.viewport(0, 0, this.width, this.height);

        gl.useProgram(this.initializeProgram);

        gl.uniform2f(
            gl.getUniformLocation(
                this.initializeProgram,
                "uResolution"
            ),
            this.width,
            this.height
        );

        gl.uniform1i(
            gl.getUniformLocation(
                this.initializeProgram,
                "uSeedPattern"
            ),
            Parameters.seedPattern
        );

        mesh.bind(this.initializeProgram);

        gl.drawArrays(gl.TRIANGLES, 0, 6);

        gl.bindVertexArray(null);

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);

        this.pingpong.swap();
    }

    update(mesh) {

        const gl = this.gl;
        const u = this.simUniforms;

        gl.bindFramebuffer(
            gl.FRAMEBUFFER,
            this.pingpong.write.framebuffer.framebuffer
        );

        gl.viewport(0, 0, this.width, this.height);

        gl.useProgram(this.simulationProgram);

        // Previous state texture
        gl.activeTexture(gl.TEXTURE0);

        gl.bindTexture(
            gl.TEXTURE_2D,
            this.pingpong.read.texture.texture
        );

        gl.uniform1i(u.uState, 0);

        gl.uniform2f(
            u.uTexelSize,
            1.0 / this.width,
            1.0 / this.height
        );

        // Gray-Scott Parameters
        gl.uniform1f(u.uDiffusionU, Parameters.diffusionU);
        gl.uniform1f(u.uDiffusionV, Parameters.diffusionV);
        gl.uniform1f(u.uFeed, Parameters.feed);
        gl.uniform1f(u.uKill, Parameters.kill);
        gl.uniform1f(u.uDt, Parameters.dt);

        // Brush parameters
        gl.uniform2f(u.uBrushPos, this.brush.x, this.brush.y);
        gl.uniform1f(u.uBrushRadius, this.brush.radius);
        gl.uniform1f(u.uBrushActive, this.brush.isDown ? 1.0 : 0.0);

        mesh.bind(this.simulationProgram);

        gl.drawArrays(
            gl.TRIANGLES,
            0,
            6
        );

        gl.bindTexture(gl.TEXTURE_2D, null);
        gl.bindVertexArray(null);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);

        this.pingpong.swap();
    }

    get texture() {
        return this.pingpong.read.texture.texture;
    }

}