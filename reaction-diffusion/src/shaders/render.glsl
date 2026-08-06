#version 300 es

precision highp float;

in vec2 vUV;

uniform sampler2D uTexture;

// Rendering uniforms
uniform float uExposure;
uniform float uContrast;
uniform float uGamma;
uniform int   uColorMode;
uniform int   uInvert;
uniform float uTime;
uniform float uVignetteStrength;
uniform float uGlowIntensity;

out vec4 outColor;

// ─────────────────── Color Palettes ───────────────────

vec3 palette_ocean(float t) {
    vec3 a = vec3(0.02, 0.01, 0.08);
    vec3 b = vec3(0.0, 0.42, 0.72);
    vec3 c = vec3(0.0, 0.85, 0.95);
    vec3 d = vec3(0.85, 0.98, 1.0);
    
    float s = clamp(t, 0.0, 1.0);
    if (s < 0.33) return mix(a, b, s / 0.33);
    if (s < 0.66) return mix(b, c, (s - 0.33) / 0.33);
    return mix(c, d, (s - 0.66) / 0.34);
}

vec3 palette_lava(float t) {
    float s = clamp(t, 0.0, 1.0);
    vec3 a = vec3(0.02, 0.0, 0.0);
    vec3 b = vec3(0.55, 0.0, 0.0);
    vec3 c = vec3(1.0, 0.35, 0.0);
    vec3 d = vec3(1.0, 0.95, 0.3);
    
    if (s < 0.33) return mix(a, b, s / 0.33);
    if (s < 0.66) return mix(b, c, (s - 0.33) / 0.33);
    return mix(c, d, (s - 0.66) / 0.34);
}

vec3 palette_neon(float t) {
    float s = clamp(t, 0.0, 1.0);
    vec3 a = vec3(0.0, 0.0, 0.05);
    vec3 b = vec3(0.65, 0.0, 0.85);
    vec3 c = vec3(0.0, 1.0, 0.85);
    vec3 d = vec3(1.0, 1.0, 1.0);
    
    if (s < 0.33) return mix(a, b, s / 0.33);
    if (s < 0.66) return mix(b, c, (s - 0.33) / 0.33);
    return mix(c, d, (s - 0.66) / 0.34);
}

vec3 palette_aurora(float t) {
    float s = clamp(t, 0.0, 1.0);
    vec3 a = vec3(0.01, 0.01, 0.04);
    vec3 b = vec3(0.0, 0.5, 0.3);
    vec3 c = vec3(0.15, 0.85, 0.55);
    vec3 d = vec3(0.55, 1.0, 0.85);
    
    if (s < 0.33) return mix(a, b, s / 0.33);
    if (s < 0.66) return mix(b, c, (s - 0.33) / 0.33);
    return mix(c, d, (s - 0.66) / 0.34);
}

vec3 palette_sunset(float t) {
    float s = clamp(t, 0.0, 1.0);
    vec3 a = vec3(0.05, 0.0, 0.12);
    vec3 b = vec3(0.7, 0.1, 0.35);
    vec3 c = vec3(1.0, 0.5, 0.2);
    vec3 d = vec3(1.0, 0.92, 0.5);
    
    if (s < 0.33) return mix(a, b, s / 0.33);
    if (s < 0.66) return mix(b, c, (s - 0.33) / 0.33);
    return mix(c, d, (s - 0.66) / 0.34);
}

vec3 palette_monochrome(float t) {
    float s = clamp(t, 0.0, 1.0);
    return vec3(s);
}

vec3 palette_ice(float t) {
    float s = clamp(t, 0.0, 1.0);
    vec3 a = vec3(0.0, 0.0, 0.05);
    vec3 b = vec3(0.15, 0.25, 0.6);
    vec3 c = vec3(0.5, 0.75, 0.95);
    vec3 d = vec3(0.95, 0.98, 1.0);
    
    if (s < 0.33) return mix(a, b, s / 0.33);
    if (s < 0.66) return mix(b, c, (s - 0.33) / 0.33);
    return mix(c, d, (s - 0.66) / 0.34);
}

vec3 palette_toxic(float t) {
    float s = clamp(t, 0.0, 1.0);
    vec3 a = vec3(0.0, 0.02, 0.0);
    vec3 b = vec3(0.0, 0.3, 0.05);
    vec3 c = vec3(0.3, 0.9, 0.1);
    vec3 d = vec3(0.85, 1.0, 0.2);
    
    if (s < 0.33) return mix(a, b, s / 0.33);
    if (s < 0.66) return mix(b, c, (s - 0.33) / 0.33);
    return mix(c, d, (s - 0.66) / 0.34);
}

// ─────────────────── Post-Processing ───────────────────

vec3 applyVignette(vec3 color, vec2 uv, float strength) {
    float dist = distance(uv, vec2(0.5));
    float vignette = 1.0 - smoothstep(0.3, 0.85, dist) * strength;
    return color * vignette;
}

void main()
{
    vec4 state = texture(uTexture, vUV);
    
    float U = state.r;
    float V = state.g;

    // Use V as the primary visualization value
    float value = V * uExposure;

    // Contrast
    value = (value - 0.5) * uContrast + 0.5;
    value = clamp(value, 0.0, 1.0);

    // Gamma correction
    value = pow(value, 1.0 / uGamma);

    // Color mapping
    vec3 color;
    
    if (uColorMode == 0)      color = palette_ocean(value);
    else if (uColorMode == 1) color = palette_lava(value);
    else if (uColorMode == 2) color = palette_neon(value);
    else if (uColorMode == 3) color = palette_aurora(value);
    else if (uColorMode == 4) color = palette_sunset(value);
    else if (uColorMode == 5) color = palette_monochrome(value);
    else if (uColorMode == 6) color = palette_ice(value);
    else if (uColorMode == 7) color = palette_toxic(value);
    else                      color = palette_ocean(value);

    // Subtle glow effect using neighbor sampling
    float glow = 0.0;
    vec2 texelSize = 1.0 / vec2(textureSize(uTexture, 0));
    for (int x = -2; x <= 2; x++) {
        for (int y = -2; y <= 2; y++) {
            if (x == 0 && y == 0) continue;
            float d = length(vec2(float(x), float(y)));
            float w = 1.0 / (1.0 + d * d);
            glow += texture(uTexture, vUV + vec2(float(x), float(y)) * texelSize * 2.0).g * w;
        }
    }
    glow /= 12.0;
    glow *= uGlowIntensity;
    
    // Blend glow
    vec3 glowColor;
    if (uColorMode == 0)      glowColor = palette_ocean(glow * uExposure);
    else if (uColorMode == 1) glowColor = palette_lava(glow * uExposure);
    else if (uColorMode == 2) glowColor = palette_neon(glow * uExposure);
    else if (uColorMode == 3) glowColor = palette_aurora(glow * uExposure);
    else if (uColorMode == 4) glowColor = palette_sunset(glow * uExposure);
    else if (uColorMode == 5) glowColor = palette_monochrome(glow * uExposure);
    else if (uColorMode == 6) glowColor = palette_ice(glow * uExposure);
    else if (uColorMode == 7) glowColor = palette_toxic(glow * uExposure);
    else                      glowColor = palette_ocean(glow * uExposure);
    
    color = color + glowColor * 0.15;

    // Invert
    if (uInvert == 1) {
        color = vec3(1.0) - color;
    }

    // Vignette
    color = applyVignette(color, vUV, uVignetteStrength);

    outColor = vec4(color, 1.0);
}