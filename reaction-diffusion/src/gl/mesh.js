export class Mesh {

    constructor(gl) {

        this.gl = gl;

        // Fullscreen Quad
        this.vertices = new Float32Array([

            -1.0, -1.0,
             1.0, -1.0,
             1.0,  1.0,

            -1.0, -1.0,
             1.0,  1.0,
            -1.0,  1.0

        ]);

        // Create Vertex Array Object
        this.vao = gl.createVertexArray();

        // Create Vertex Buffer Object
        this.vertexBuffer = gl.createBuffer();

        // Bind VAO
        gl.bindVertexArray(this.vao);

        // Bind VBO
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexBuffer);

        // Upload vertex data
        gl.bufferData(
            gl.ARRAY_BUFFER,
            this.vertices,
            gl.STATIC_DRAW
        );

        // Unbind VAO
        gl.bindVertexArray(null);
    }

    bind(program) {

        const gl = this.gl;

        gl.bindVertexArray(this.vao);

        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexBuffer);

        const positionLocation = gl.getAttribLocation(program, "aPosition");

        if (positionLocation === -1) {
            console.error("Attribute aPosition not found.");
            return;
        }

        gl.enableVertexAttribArray(positionLocation);

        gl.vertexAttribPointer(
            positionLocation,
            2,
            gl.FLOAT,
            false,
            0,
            0
        );
    }

}