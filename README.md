# 🧪 Gray–Scott Reaction–Diffusion Simulation

A high-performance, WebGL2-powered interactive reaction-diffusion simulation based on the **Gray-Scott model**. Built with modern Vanilla JS, GLSL fragment shaders, and a glassmorphic UI control suite.

![Gray-Scott Simulation](public/favicon.svg)

---

## ✨ Features

- **🚀 WebGL2 GPU Acceleration**: Full 60 FPS ping-pong texture computation running reaction-diffusion differential equations in GLSL shaders.
- **🎨 8 Dynamic Color Palettes**: `Ocean Deep`, `Lava Flow`, `Neon Cyber`, `Aurora Borealis`, `Sunset Blaze`, `Monochrome`, `Frozen Ice`, and `Toxic Glow`.
- **🧪 10 Pattern Presets**: Instant configuration for biological & mathematical patterns like `Maze`, `Worms`, `Spots`, `Coral`, `Solitons`, `Mitosis`, `Bacteria`, `Ripples`, `Turbulence`, and `Pulsing`.
- **🌱 8 Seed Generators**: Initialize patterns with `Center Square`, `Random Seeds`, `Ring`, `Grid`, `Cross`, `Scattered`, `Concentric`, or `Spiral`.
- **🖌️ Interactive GPU Painting**: Real-time canvas interactive brush to inject Chemical V using mouse drag with visual brush radius cursor feedback.
- **🎛️ Post-Processing & Rendering Controls**: Exposure, contrast, gamma, vignette intensity, bloom glow intensity, and color inversion toggle.
- **🔤 Modern Interface & UX**: Custom frosted glassmorphic UI panel, status indicators, live FPS meter, toast feedback notifications, and full keyboard shortcut support.

---

## 🎨 Asset Icons & Branding (`public/`)

The application contains optimized vector assets inside the `public/` directory:

### 1. `favicon.svg`
- **Purpose**: Main browser tab icon and project logo mark.
- **Design**: Vibrant glowing WebGL-inspired Turing pattern ring with central reaction nodes styled in neon cyan (`#00d4ff`), purple (`#7b2fff`), and emerald (`#00e676`).

### 2. `icons.svg`
- **Purpose**: SVG Sprite system containing re-usable icon symbols for external links and documentation interface.
- **Included Symbols**:
  - `#bluesky-icon`: Vector icon for Bluesky social platform.
  - `#discord-icon`: Community Discord symbol.
  - `#github-icon`: GitHub repository mark.
  - `#x-icon`: X / Twitter platform mark.
  - `#documentation-icon`: Project documentation paper icon.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
| --- | --- |
| <kbd>Space</kbd> | Pause / Resume simulation |
| <kbd>R</kbd> | Reset simulation buffer |
| <kbd>S</kbd> | Capture & download high-res PNG screenshot |
| <kbd>F</kbd> | Toggle Fullscreen mode |
| <kbd>H</kbd> | Collapse / Expand control panel |
| <kbd>+</kbd> / <kbd>-</kbd> | Increase / Decrease iterations per frame |
| <kbd>?</kbd> | Toggle keyboard shortcut legend |

---

## 🛠️ Tech Stack

- **Core**: HTML5, Vanilla JavaScript (ES Modules), WebGL2
- **Shaders**: GLSL 300 es (`simulation.glsl`, `render.glsl`, `initialize.glsl`, `vertex.glsl`)
- **Bundler & Dev Server**: [Vite](https://vitejs.dev/) with `vite-plugin-glsl`
- **Typography & Styling**: Google Fonts (`Inter`, `JetBrains Mono`), Glassmorphism CSS design system

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- `npm` or `pnpm`

### Installation & Local Setup

```bash
# Clone repository or navigate to directory
cd reaction-diffusion

# Install dependencies
npm install

# Run dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
```

### Deploying to Vercel

This repository keeps the app source inside `reaction-diffusion/`.  
The root-level `vercel.json` points Vercel to install and build that subproject, then publish `reaction-diffusion/dist`.

---

## 📐 The Gray-Scott Model

The simulation solves two coupled non-linear reaction-diffusion partial differential equations:

$$\frac{\partial U}{\partial t} = D_u \nabla^2 U - UV^2 + F(1 - U)$$

$$\frac{\partial V}{\partial t} = D_v \nabla^2 V + UV^2 - (F + K)V$$

Where:
- $U, V$: Concentration of Chemical U and Chemical V.
- $D_u, D_v$: Diffusion rates for chemical U and V.
- $F$: Feed rate (replenishing U).
- $K$: Kill rate (removing V).
