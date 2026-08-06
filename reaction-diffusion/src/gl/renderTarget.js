import { Texture } from "./texture.js";
import { Framebuffer } from "./framebuffer.js";

export class RenderTarget {

    constructor(gl, width, height) {

        this.gl = gl;

        this.texture = new Texture(gl, width, height);

        this.framebuffer = new Framebuffer(gl, this.texture);

        this.width = width;
        this.height = height;
    }

    bind() {

        const gl = this.gl;

        gl.bindFramebuffer(gl.FRAMEBUFFER, this.framebuffer.framebuffer);

        gl.viewport(0, 0, this.width, this.height);

    }

    unbind() {

        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);

    }

}