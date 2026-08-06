export const Parameters = {

    // ---------------------------------
    // Gray-Scott Model
    // ---------------------------------

    diffusionU: 0.16,
    diffusionV: 0.08,

    feed: 0.060,
    kill: 0.062,

    dt: 1.0,

    iterations: 10,

    // ---------------------------------
    // Brush
    // ---------------------------------

    brushRadius: 20,

    brushStrength: 1.0,

    // ---------------------------------
    // Rendering
    // ---------------------------------

    exposure: 1.2,

    contrast: 1.1,

    gamma: 1.0,

    invert: false,

    colorMode: 0,  // 0=Ocean, 1=Lava, 2=Neon, 3=Aurora, 4=Sunset, 5=Mono, 6=Ice, 7=Toxic

    vignetteStrength: 0.4,

    glowIntensity: 0.6,

    // ---------------------------------
    // Seed Pattern
    // ---------------------------------

    seedPattern: 0,  // 0-7

    // ---------------------------------
    // Simulation
    // ---------------------------------

    paused: false,

    resolutionScale: 1.0,

    preset: "Maze"

};

export const COLOR_NAMES = [
    "Ocean Deep",
    "Lava Flow",
    "Neon Cyber",
    "Aurora Borealis",
    "Sunset Blaze",
    "Monochrome",
    "Frozen Ice",
    "Toxic Glow"
];

export const SEED_NAMES = [
    "Center Square",
    "Random Seeds",
    "Ring",
    "Grid",
    "Cross",
    "Scattered",
    "Concentric",
    "Spiral"
];