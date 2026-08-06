#version 300 es

precision highp float;

uniform vec2 uResolution;
uniform int  uSeedPattern;

out vec4 outColor;

// Simple hash for randomness
float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

void main()
{
    vec2 uv = gl_FragCoord.xy / uResolution;

    float U = 1.0;
    float V = 0.0;

    vec2 center = vec2(0.5, 0.5);

    // Pattern 0: Center square (classic)
    if (uSeedPattern == 0) {
        if (
            abs(uv.x - 0.5) < 0.03 &&
            abs(uv.y - 0.5) < 0.03
        ) {
            V = 1.0;
        }
    }

    // Pattern 1: Multiple random seeds
    else if (uSeedPattern == 1) {
        for (float i = 0.0; i < 8.0; i++) {
            vec2 seedCenter = vec2(
                0.15 + hash(vec2(i, 0.0)) * 0.7,
                0.15 + hash(vec2(0.0, i)) * 0.7
            );
            float radius = 0.015 + hash(vec2(i, i)) * 0.02;
            if (distance(uv, seedCenter) < radius) {
                V = 1.0;
            }
        }
    }

    // Pattern 2: Ring
    else if (uSeedPattern == 2) {
        float dist = distance(uv, center);
        if (dist > 0.06 && dist < 0.09) {
            V = 1.0;
        }
    }

    // Pattern 3: Grid of dots
    else if (uSeedPattern == 3) {
        vec2 gridUV = fract(uv * 6.0) - 0.5;
        if (length(gridUV) < 0.12) {
            V = 1.0;
        }
    }

    // Pattern 4: Cross
    else if (uSeedPattern == 4) {
        if (
            (abs(uv.x - 0.5) < 0.008 && abs(uv.y - 0.5) < 0.15) ||
            (abs(uv.y - 0.5) < 0.008 && abs(uv.x - 0.5) < 0.15)
        ) {
            V = 1.0;
        }
    }

    // Pattern 5: Scattered noise
    else if (uSeedPattern == 5) {
        float n = hash(gl_FragCoord.xy * 0.01);
        if (n > 0.985) {
            V = 1.0;
        }
    }

    // Pattern 6: Concentric rings
    else if (uSeedPattern == 6) {
        float dist = distance(uv, center);
        float rings = sin(dist * 80.0);
        if (rings > 0.9 && dist < 0.2) {
            V = 1.0;
        }
    }

    // Pattern 7: Spiral seed
    else if (uSeedPattern == 7) {
        vec2 d = uv - center;
        float angle = atan(d.y, d.x);
        float dist = length(d);
        float spiral = sin(angle * 3.0 + dist * 40.0);
        if (spiral > 0.85 && dist < 0.18) {
            V = 1.0;
        }
    }

    outColor = vec4(U, V, 0.0, 1.0);
}