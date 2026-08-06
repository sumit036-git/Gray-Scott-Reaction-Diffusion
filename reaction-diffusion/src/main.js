import "./style.css";
import { Renderer } from "./gl/renderer.js";
import { Parameters, COLOR_NAMES, SEED_NAMES } from "./simulation/parameters.js";
import { Presets, applyPreset } from "./simulation/presets.js";

// ─── Create Renderer ───
const renderer = new Renderer();
renderer.start();

// ─── Toast System ───
function showToast(msg) {
    const c = document.getElementById("toast-container");
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    c.appendChild(t);
    setTimeout(() => t.remove(), 2200);
}

// ─── Brush Cursor ───
const cursor = document.getElementById("brush-cursor");
function updateCursorSize() {
    const s = Parameters.brushRadius * 2;
    cursor.style.width = s + "px";
    cursor.style.height = s + "px";
}
updateCursorSize();

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});
document.addEventListener("mousedown", () => cursor.classList.add("active"));
document.addEventListener("mouseup", () => cursor.classList.remove("active"));

// ─── Panel Toggle ───
const panel = document.getElementById("controls-panel");
document.getElementById("collapse-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    panel.classList.toggle("collapsed");
});

// ─── Pause/Status ───
const statusPill = document.getElementById("status-pill");
const statusText = document.getElementById("status-text");
const pauseText = document.getElementById("pause-text");

function updatePauseUI() {
    if (renderer.paused) {
        statusPill.classList.add("paused");
        statusText.textContent = "Paused";
        pauseText.textContent = "Play";
    } else {
        statusPill.classList.remove("paused");
        statusText.textContent = "Running";
        pauseText.textContent = "Pause";
    }
}

// ─── Build Preset Buttons ───
const presetGrid = document.getElementById("preset-grid");
Object.keys(Presets).forEach(name => {
    const btn = document.createElement("button");
    btn.className = "preset-btn" + (Parameters.preset === name ? " active" : "");
    btn.textContent = name;
    btn.addEventListener("click", () => {
        applyPreset(name);
        syncAllSliders();
        presetGrid.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        showToast(`Pattern: ${name}`);
    });
    presetGrid.appendChild(btn);
});

// ─── Build Color Palette Swatches ───
const COLOR_GRADIENTS = [
    "linear-gradient(135deg, #020108, #006ab8, #00d8f0, #d9faff)",
    "linear-gradient(135deg, #050000, #8c0000, #ff5900, #ffe64d)",
    "linear-gradient(135deg, #00000d, #a600d9, #00ffda, #fff)",
    "linear-gradient(135deg, #03030a, #008050, #26d98c, #8cffd9)",
    "linear-gradient(135deg, #0d001f, #b31a59, #ff8033, #ffeb80)",
    "linear-gradient(135deg, #000, #555, #aaa, #fff)",
    "linear-gradient(135deg, #00000d, #264099, #80bff2, #f2f9ff)",
    "linear-gradient(135deg, #000500, #004d0d, #4de61a, #d9ff33)",
];

const colorGrid = document.getElementById("color-palette-grid");
COLOR_NAMES.forEach((name, i) => {
    const swatch = document.createElement("div");
    swatch.className = "color-swatch" + (Parameters.colorMode === i ? " active" : "");
    swatch.style.background = COLOR_GRADIENTS[i];
    swatch.innerHTML = `<span class="swatch-label">${name.split(" ")[0]}</span>`;
    swatch.addEventListener("click", () => {
        Parameters.colorMode = i;
        colorGrid.querySelectorAll(".color-swatch").forEach(s => s.classList.remove("active"));
        swatch.classList.add("active");
        showToast(`Palette: ${name}`);
    });
    colorGrid.appendChild(swatch);
});

// ─── Build Seed Pattern Buttons ───
const seedGrid = document.getElementById("seed-grid");
SEED_NAMES.forEach((name, i) => {
    const btn = document.createElement("button");
    btn.className = "seed-btn" + (Parameters.seedPattern === i ? " active" : "");
    btn.textContent = name;
    btn.addEventListener("click", () => {
        Parameters.seedPattern = i;
        seedGrid.querySelectorAll(".seed-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderer.simulation.initialize(renderer.mesh);
        showToast(`Seed: ${name}`);
    });
    seedGrid.appendChild(btn);
});

// ─── Wire Sliders ───
const sliderMap = [
    { id: "slider-feed", param: "feed", valId: "val-feed", fmt: v => v.toFixed(3) },
    { id: "slider-kill", param: "kill", valId: "val-kill", fmt: v => v.toFixed(3) },
    { id: "slider-dt", param: "dt", valId: "val-dt", fmt: v => v.toFixed(1) },
    { id: "slider-iterations", param: "iterations", valId: "val-iterations", fmt: v => v.toString() },
    { id: "slider-du", param: "diffusionU", valId: "val-du", fmt: v => v.toFixed(2) },
    { id: "slider-dv", param: "diffusionV", valId: "val-dv", fmt: v => v.toFixed(2) },
    { id: "slider-exposure", param: "exposure", valId: "val-exposure", fmt: v => v.toFixed(1) },
    { id: "slider-contrast", param: "contrast", valId: "val-contrast", fmt: v => v.toFixed(1) },
    { id: "slider-glow", param: "glowIntensity", valId: "val-glow", fmt: v => v.toFixed(1) },
    { id: "slider-vignette", param: "vignetteStrength", valId: "val-vignette", fmt: v => v.toFixed(2) },
    { id: "slider-brush", param: "brushRadius", valId: "val-brush", fmt: v => v.toString() },
];

sliderMap.forEach(({ id, param, valId, fmt }) => {
    const slider = document.getElementById(id);
    const valEl = document.getElementById(valId);
    slider.addEventListener("input", () => {
        const v = parseFloat(slider.value);
        Parameters[param] = v;
        valEl.textContent = fmt(v);
        if (param === "brushRadius") updateCursorSize();
    });
});

function syncAllSliders() {
    sliderMap.forEach(({ id, param, valId, fmt }) => {
        const slider = document.getElementById(id);
        slider.value = Parameters[param];
        document.getElementById(valId).textContent = fmt(Parameters[param]);
    });
}

// ─── Toggle Invert ───
document.getElementById("toggle-invert").addEventListener("change", (e) => {
    Parameters.invert = e.target.checked;
});

// ─── Action Buttons ───
document.getElementById("btn-reset").addEventListener("click", () => {
    renderer.simulation.initialize(renderer.mesh);
    showToast("Simulation Reset");
});

document.getElementById("btn-pause").addEventListener("click", () => {
    renderer.paused = !renderer.paused;
    updatePauseUI();
    showToast(renderer.paused ? "Paused" : "Running");
});

document.getElementById("btn-randomize").addEventListener("click", () => {
    Parameters.feed = 0.02 + Math.random() * 0.06;
    Parameters.kill = 0.03 + Math.random() * 0.04;
    Parameters.preset = "Custom";
    syncAllSliders();
    presetGrid.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
    showToast("Randomized Parameters");
});

document.getElementById("btn-screenshot").addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "gray-scott-" + Date.now() + ".png";
    link.href = renderer.canvas.toDataURL("image/png");
    link.click();
    showToast("Screenshot Saved");
});

// ─── Keyboard Controls ───
const hintsEl = document.getElementById("keyboard-hints");

window.addEventListener("keydown", (e) => {
    switch (e.key.toLowerCase()) {
        case " ":
            e.preventDefault();
            renderer.paused = !renderer.paused;
            updatePauseUI();
            showToast(renderer.paused ? "Paused" : "Running");
            break;
        case "r":
            renderer.simulation.initialize(renderer.mesh);
            showToast("Simulation Reset");
            break;
        case "+": case "=":
            Parameters.iterations = Math.min(30, Parameters.iterations + 1);
            syncAllSliders();
            showToast(`Speed: ${Parameters.iterations}x`);
            break;
        case "-": case "_":
            Parameters.iterations = Math.max(1, Parameters.iterations - 1);
            syncAllSliders();
            showToast(`Speed: ${Parameters.iterations}x`);
            break;
        case "h":
            panel.classList.toggle("collapsed");
            break;
        case "f":
            if (!document.fullscreenElement) renderer.canvas.requestFullscreen();
            else document.exitFullscreen();
            break;
        case "s": {
            const link = document.createElement("a");
            link.download = "gray-scott-" + Date.now() + ".png";
            link.href = renderer.canvas.toDataURL("image/png");
            link.click();
            showToast("Screenshot Saved");
            break;
        }
        case "?":
            hintsEl.classList.toggle("hidden");
            break;
    }
});