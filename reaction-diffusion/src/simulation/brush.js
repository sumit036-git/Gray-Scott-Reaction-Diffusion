import { Parameters } from "./parameters.js";

export class Brush {

    constructor(canvas) {

        this.canvas = canvas;

        this.position = {
            x: 0.5,
            y: 0.5
        };

        this.isDown = false;

        this.enabled = true;

        this.radius = Parameters.brushRadius;

        this.strength = 1.0;

        this.initEvents();

    }

    initEvents() {

        // Disable browser context menu
        this.canvas.addEventListener("contextmenu", (e) => {

            e.preventDefault();

        });

        // Mouse Down
        this.canvas.addEventListener("pointerdown", (event) => {

            this.isDown = true;

            this.updatePosition(event);

        });

        // Mouse Move
        this.canvas.addEventListener("pointermove", (event) => {

            this.updatePosition(event);

        });

        // Mouse Up
        window.addEventListener("pointerup", () => {

            this.isDown = false;

        });

        // Mouse Leave
        this.canvas.addEventListener("pointerleave", () => {

            this.isDown = false;

        });

    }

    updatePosition(event) {

        const rect = this.canvas.getBoundingClientRect();

        this.position.x =
            (event.clientX - rect.left) / rect.width;

        this.position.y =
            1.0 -
            (event.clientY - rect.top) / rect.height;

        // Keep radius synced with GUI
        this.radius = Parameters.brushRadius;

    }

    get x() {

        return this.position.x;

    }

    get y() {

        return this.position.y;

    }

}