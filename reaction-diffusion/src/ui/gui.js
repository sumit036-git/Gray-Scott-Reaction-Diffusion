import GUI from "lil-gui";

import { Parameters } from "../simulation/parameters.js";
import { Presets, applyPreset } from "../simulation/presets.js";

export function setupGUI(renderer = null) {

    const gui = new GUI({
        title: "Gray-Scott Simulation"
    });

    // ------------------------------------
    // Simulation
    // ------------------------------------

    const simulation = gui.addFolder("Simulation");

    simulation.add(Parameters, "feed", 0.01, 0.09, 0.001)
        .name("Feed Rate");

    simulation.add(Parameters, "kill", 0.01, 0.09, 0.001)
        .name("Kill Rate");

    simulation.add(Parameters, "dt", 0.1, 2.0, 0.1)
        .name("Time Step");

    simulation.add(Parameters, "iterations", 1, 30, 1)
        .name("Iterations");

    simulation.open();

    // ------------------------------------
    // Presets
    // ------------------------------------

    const presetFolder = gui.addFolder("Presets");

    presetFolder.add(
        Parameters,
        "preset",
        Object.keys(Presets)
    )
    .name("Pattern")
    .onChange((value) => {

        applyPreset(value);

        gui.controllersRecursive().forEach(controller => {

            controller.updateDisplay();

        });

    });

    // ------------------------------------
    // Diffusion
    // ------------------------------------

    const diffusion = gui.addFolder("Diffusion");

    diffusion.add(
        Parameters,
        "diffusionU",
        0.0,
        1.0,
        0.01
    ).name("Chemical U");

    diffusion.add(
        Parameters,
        "diffusionV",
        0.0,
        1.0,
        0.01
    ).name("Chemical V");

    // ------------------------------------
    // Brush
    // ------------------------------------

    const brush = gui.addFolder("Brush");

    brush.add(
        Parameters,
        "brushRadius",
        1,
        100,
        1
    ).name("Radius");

    // ------------------------------------
    // Rendering
    // ------------------------------------

    const rendering = gui.addFolder("Rendering");

    rendering.add(
        Parameters,
        "exposure",
        0.1,
        5.0,
        0.1
    ).name("Exposure");

    // ------------------------------------
    // Actions
    // ------------------------------------

    const actions = {

        Reset() {

            if (renderer && renderer.simulation) {

                renderer.simulation.initialize(renderer.mesh);

            }

        },

        Pause() {

            if (renderer) {

                renderer.paused = !renderer.paused;

            }

        },

        Randomize() {

            Parameters.feed = 0.02 + Math.random() * 0.06;
            Parameters.kill = 0.03 + Math.random() * 0.04;

            Parameters.preset = "Custom";

            gui.controllersRecursive().forEach(controller => {

                controller.updateDisplay();

            });

        },

        Defaults() {

            applyPreset("Maze");

            gui.controllersRecursive().forEach(controller => {

                controller.updateDisplay();

            });

        }

    };

    // ------------------------------------
    // Tools
    // ------------------------------------

    const tools = gui.addFolder("Tools");

    tools.add(actions, "Reset");

    tools.add(actions, "Pause");

    tools.add(actions, "Randomize");

    tools.add(actions, "Defaults");

    tools.open();

    return gui;

}