export class Texture {

    constructor(gl, width, height) {

        this.gl = gl;
        this.width = width;
        this.height = height;

        this.texture = gl.createTexture();

        gl.bindTexture(gl.TEXTURE_2D, this.texture);

        // Check if floating-point render textures are supported
        const ext = gl.getExtension("EXT_color_buffer_float");

        if (ext) {
            console.log("Using RGBA32F texture");

            gl.texImage2D(
                gl.TEXTURE_2D,
                0,
                gl.RGBA32F,
                width,
                height,
                0,
                gl.RGBA,
                gl.FLOAT,
                null
            );

        } else {
            console.warn("EXT_color_buffer_float not supported. Using RGBA8.");

            gl.texImage2D(
                gl.TEXTURE_2D,
                0,
                gl.RGBA8,
                width,
                height,
                0,
                gl.RGBA,
                gl.UNSIGNED_BYTE,
                null
            );
        }

        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        gl.bindTexture(gl.TEXTURE_2D, null);
    }
}