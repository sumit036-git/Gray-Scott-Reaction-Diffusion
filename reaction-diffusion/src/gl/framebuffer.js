export class Framebuffer {

    constructor(gl, texture) {

        this.gl = gl;

        this.framebuffer = gl.createFramebuffer();

        gl.bindFramebuffer(gl.FRAMEBUFFER, this.framebuffer);

        gl.framebufferTexture2D(
            gl.FRAMEBUFFER,
            gl.COLOR_ATTACHMENT0,
            gl.TEXTURE_2D,
            texture.texture,
            0
        );

        const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);

        if (status === gl.FRAMEBUFFER_COMPLETE) {
            console.log("Framebuffer Complete");
        } else {
            console.error("Framebuffer Error:", status);
        }

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
}
