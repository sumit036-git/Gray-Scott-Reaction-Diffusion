import { Parameters } from "./parameters.js";

export const Presets = {

    Maze: {
        diffusionU: 0.16,
        diffusionV: 0.08,
        feed: 0.060,
        kill: 0.062,
        dt: 1.0,
        iterations: 10
    },

    Worms: {
        diffusionU: 0.16,
        diffusionV: 0.08,
        feed: 0.078,
        kill: 0.061,
        dt: 1.0,
        iterations: 10
    },

    Spots: {
        diffusionU: 0.16,
        diffusionV: 0.08,
        feed: 0.035,
        kill: 0.065,
        dt: 1.0,
        iterations: 10
    },

    Coral: {
        diffusionU: 0.16,
        diffusionV: 0.08,
        feed: 0.054,
        kill: 0.062,
        dt: 1.0,
        iterations: 10
    },

    Solitons: {
        diffusionU: 0.16,
        diffusionV: 0.08,
        feed: 0.030,
        kill: 0.062,
        dt: 1.0,
        iterations: 10
    },

    Mitosis: {
        diffusionU: 0.16,
        diffusionV: 0.08,
        feed: 0.028,
        kill: 0.062,
        dt: 1.0,
        iterations: 12
    },

    Bacteria: {
        diffusionU: 0.14,
        diffusionV: 0.06,
        feed: 0.035,
        kill: 0.057,
        dt: 1.0,
        iterations: 10
    },

    Ripples: {
        diffusionU: 0.18,
        diffusionV: 0.09,
        feed: 0.020,
        kill: 0.055,
        dt: 1.0,
        iterations: 10
    },

    Turbulence: {
        diffusionU: 0.12,
        diffusionV: 0.08,
        feed: 0.014,
        kill: 0.045,
        dt: 1.0,
        iterations: 14
    },

    Pulsing: {
        diffusionU: 0.16,
        diffusionV: 0.08,
        feed: 0.025,
        kill: 0.060,
        dt: 1.0,
        iterations: 10
    }

};

// --------------------------------------------
// Apply Selected Preset
// --------------------------------------------

export function applyPreset(name) {

    const preset = Presets[name];

    if (!preset) return;

    Parameters.diffusionU = preset.diffusionU;
    Parameters.diffusionV = preset.diffusionV;

    Parameters.feed = preset.feed;
    Parameters.kill = preset.kill;

    Parameters.dt = preset.dt;
    Parameters.iterations = preset.iterations;

    Parameters.preset = name;

}