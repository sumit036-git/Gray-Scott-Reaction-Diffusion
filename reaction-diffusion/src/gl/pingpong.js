import { Texture } from "./texture.js";
import { Framebuffer } from "./framebuffer.js";

export class PingPong {

    constructor(gl, width, height) {

        this.read = {};
        this.write = {};

        this.read.texture = new Texture(gl, width, height);
        this.write.texture = new Texture(gl, width, height);

        this.read.framebuffer = new Framebuffer(gl, this.read.texture);
        this.write.framebuffer = new Framebuffer(gl, this.write.texture);
    }

    swap() {

        const temp = this.read;
        this.read = this.write;
        this.write = temp;
    }

}