#version 300 es

precision highp float;

uniform sampler2D uState;
uniform vec2 uTexelSize;

// Simulation parameters
uniform float uDiffusionU;
uniform float uDiffusionV;

uniform float uFeed;
uniform float uKill;

uniform float uDt;

// Brush interaction
uniform vec2  uBrushPos;
uniform float uBrushRadius;
uniform float uBrushActive;

out vec4 outColor;

void main()
{
    vec2 uv = gl_FragCoord.xy * uTexelSize;

    vec2 dx = vec2(uTexelSize.x, 0.0);
    vec2 dy = vec2(0.0, uTexelSize.y);

    vec4 center = texture(uState, uv);

    float U = center.r;
    float V = center.g;

    float lapU =
        texture(uState, uv + dx).r +
        texture(uState, uv - dx).r +
        texture(uState, uv + dy).r +
        texture(uState, uv - dy).r -
        4.0 * U;

    float lapV =
        texture(uState, uv + dx).g +
        texture(uState, uv - dx).g +
        texture(uState, uv + dy).g +
        texture(uState, uv - dy).g -
        4.0 * V;

    float reaction = U * V * V;

    U += (
        uDiffusionU * lapU
        - reaction
        + uFeed * (1.0 - U)
    ) * uDt;

    V += (
        uDiffusionV * lapV
        + reaction
        - (uFeed + uKill) * V
    ) * uDt;

    // Brush: add chemical V when active
    if (uBrushActive > 0.5) {
        float dist = distance(uv, uBrushPos);
        float brushNorm = uBrushRadius * uTexelSize.x;
        float brushMask = smoothstep(brushNorm, brushNorm * 0.5, dist);
        V = mix(V, 1.0, brushMask * 0.8);
    }

    U = clamp(U, 0.0, 1.0);
    V = clamp(V, 0.0, 1.0);

    outColor = vec4(U, V, 0.0, 1.0);
}