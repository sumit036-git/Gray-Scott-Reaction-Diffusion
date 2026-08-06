import { Parameters } from "./parameters.js";
import { Presets, applyPreset } from "./presets.js";

export class GrayScott {

    constructor() {

        this.update();

    }

    // Update values from Parameters
    update() {

        this.du = Parameters.diffusionU;
        this.dv = Parameters.diffusionV;

        this.feed = Parameters.feed;
        this.kill = Parameters.kill;

        this.dt = Parameters.dt;
        this.iterations = Parameters.iterations;

    }

    // Load one of the presets
    setPreset(name) {

        if (Presets[name]) {

            applyPreset(name);

            this.update();

        }

    }

    // Reset to default preset
    reset() {

        this.setPreset("Maze");

    }

    // Random Gray-Scott parameters
    randomize() {

        Parameters.feed = 0.02 + Math.random() * 0.06;
        Parameters.kill = 0.03 + Math.random() * 0.04;

        this.update();

    }

}