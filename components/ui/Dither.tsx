"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 resolution;
uniform float time;
uniform float waveSpeed;
uniform float waveFrequency;
uniform float waveAmplitude;
uniform vec3 waveColor;
uniform vec2 mousePos;
uniform int enableMouseInteraction;
uniform float mouseRadius;
uniform float colorNum;
uniform float pixelSize;

vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
vec2 fade(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }

float cnoise(vec2 P) {
  vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
  vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
  Pi = mod289(Pi);
  vec4 ix = Pi.xzxz;
  vec4 iy = Pi.yyww;
  vec4 fx = Pf.xzxz;
  vec4 fy = Pf.yyww;
  vec4 i = permute(permute(ix) + iy);
  vec4 gx = fract(i * (1.0 / 41.0)) * 2.0 - 1.0;
  vec4 gy = abs(gx) - 0.5;
  vec4 tx = floor(gx + 0.5);
  gx = gx - tx;
  vec2 g00 = vec2(gx.x, gy.x);
  vec2 g10 = vec2(gx.y, gy.y);
  vec2 g01 = vec2(gx.z, gy.z);
  vec2 g11 = vec2(gx.w, gy.w);
  vec4 norm = taylorInvSqrt(vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11)));
  g00 *= norm.x; g01 *= norm.y; g10 *= norm.z; g11 *= norm.w;
  float n00 = dot(g00, vec2(fx.x, fy.x));
  float n10 = dot(g10, vec2(fx.y, fy.y));
  float n01 = dot(g01, vec2(fx.z, fy.z));
  float n11 = dot(g11, vec2(fx.w, fy.w));
  vec2 fade_xy = fade(Pf.xy);
  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
  return 2.3 * mix(n_x.x, n_x.y, fade_xy.y);
}

const int OCTAVES = 3;
float fbm(vec2 p) {
  float value = 0.0;
  float amp = 1.0;
  float freq = waveFrequency;
  for (int i = 0; i < OCTAVES; i++) {
    value += amp * abs(cnoise(p));
    p *= freq;
    amp *= waveAmplitude;
  }
  return value;
}

float pattern(vec2 p) {
  vec2 p2 = p - time * waveSpeed;
  return fbm(p + fbm(p2));
}

float bayer2(vec2 p) {
  vec2 m = mod(floor(p), 2.0);
  return m.x * 3.0 + m.y * 2.0 - m.x * m.y * 4.0;
}

float bayer8(vec2 p) {
  return (16.0 * bayer2(p) + 4.0 * bayer2(p * 0.5) + bayer2(p * 0.25)) / 64.0;
}

vec3 dither(vec2 scaledCoord, vec3 color) {
  float threshold = bayer8(scaledCoord) - 0.25;
  float stepSize = 1.0 / (colorNum - 1.0);
  color += threshold * stepSize;
  float bias = 0.2;
  color = clamp(color - bias, 0.0, 1.0);
  return floor(color * (colorNum - 1.0) + 0.5) / (colorNum - 1.0);
}

void main() {
  vec2 scaledCoord = floor(gl_FragCoord.xy / pixelSize);
  vec2 pixelCoord = scaledCoord * pixelSize;

  vec2 uv = pixelCoord / resolution.xy;
  uv -= 0.5;
  uv.x *= resolution.x / resolution.y;

  float f = pattern(uv);
  if (enableMouseInteraction == 1) {
    vec2 mouseNDC = (mousePos / resolution - 0.5) * vec2(1.0, -1.0);
    mouseNDC.x *= resolution.x / resolution.y;
    float dist = length(uv - mouseNDC);
    float effect = 1.0 - smoothstep(0.0, mouseRadius, dist);
    f -= 0.5 * effect;
  }

  vec3 col = mix(vec3(0.0), waveColor, f);
  col = dither(scaledCoord, col);
  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
    }
    return shader;
}

interface DitherProps {
    waveSpeed?: number;
    waveFrequency?: number;
    waveAmplitude?: number;
    waveColor?: [number, number, number];
    colorNum?: number;
    pixelSize?: number;
    disableAnimation?: boolean;
    enableMouseInteraction?: boolean;
    mouseRadius?: number;
}

export default function Dither({
    waveSpeed = 0.05,
    waveFrequency = 3,
    waveAmplitude = 0.3,
    waveColor = [0.5, 0.5, 0.5],
    colorNum = 4,
    pixelSize = 2,
    disableAnimation = false,
    enableMouseInteraction = true,
    mouseRadius = 1,
}: DitherProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const propsRef = useRef({
        waveSpeed,
        waveFrequency,
        waveAmplitude,
        waveColor,
        colorNum,
        pixelSize,
        disableAnimation,
        enableMouseInteraction,
        mouseRadius,
    });

    useEffect(() => {
        propsRef.current = {
            waveSpeed,
            waveFrequency,
            waveAmplitude,
            waveColor,
            colorNum,
            pixelSize,
            disableAnimation,
            enableMouseInteraction,
            mouseRadius,
        };
    }, [
        waveSpeed,
        waveFrequency,
        waveAmplitude,
        waveColor,
        colorNum,
        pixelSize,
        disableAnimation,
        enableMouseInteraction,
        mouseRadius,
    ]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const gl = canvas.getContext("webgl", {
            alpha: false,
            antialias: false,
            depth: false,
            stencil: false,
            powerPreference: "low-power",
        });
        if (!gl) return;

        const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
        if (!vs || !fs) return;

        const program = gl.createProgram();
        if (!program) return;
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
            return;
        }
        gl.useProgram(program);

        // Full-screen triangle (3 vertices, no index buffer needed)
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

        const posLoc = gl.getAttribLocation(program, "position");
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        const uniforms = {
            resolution: gl.getUniformLocation(program, "resolution"),
            time: gl.getUniformLocation(program, "time"),
            waveSpeed: gl.getUniformLocation(program, "waveSpeed"),
            waveFrequency: gl.getUniformLocation(program, "waveFrequency"),
            waveAmplitude: gl.getUniformLocation(program, "waveAmplitude"),
            waveColor: gl.getUniformLocation(program, "waveColor"),
            mousePos: gl.getUniformLocation(program, "mousePos"),
            enableMouseInteraction: gl.getUniformLocation(program, "enableMouseInteraction"),
            mouseRadius: gl.getUniformLocation(program, "mouseRadius"),
            colorNum: gl.getUniformLocation(program, "colorNum"),
            pixelSize: gl.getUniformLocation(program, "pixelSize"),
        };

        const mouse = { x: 0, y: 0 };
        let rafId = 0;
        let elapsed = 0;
        let lastTs = performance.now();

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1);
            const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
            const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
                gl.viewport(0, 0, width, height);
                return true;
            }
            return false;
        };

        const renderFrame = (now: number) => {
            const p = propsRef.current;
            const dt = Math.min((now - lastTs) / 1000, 0.1);
            lastTs = now;
            if (!p.disableAnimation) {
                elapsed += dt;
            }

            gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
            gl.uniform1f(uniforms.time, elapsed);
            gl.uniform1f(uniforms.waveSpeed, p.waveSpeed);
            gl.uniform1f(uniforms.waveFrequency, p.waveFrequency);
            gl.uniform1f(uniforms.waveAmplitude, p.waveAmplitude);
            gl.uniform3f(uniforms.waveColor, p.waveColor[0], p.waveColor[1], p.waveColor[2]);
            gl.uniform2f(uniforms.mousePos, mouse.x, mouse.y);
            gl.uniform1i(uniforms.enableMouseInteraction, p.enableMouseInteraction ? 1 : 0);
            gl.uniform1f(uniforms.mouseRadius, p.mouseRadius);
            gl.uniform1f(uniforms.colorNum, p.colorNum);
            gl.uniform1f(uniforms.pixelSize, p.pixelSize);

            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };

        const tick = (now: number) => {
            rafId = 0;
            if (document.hidden) return;
            renderFrame(now);
            if (!propsRef.current.disableAnimation) {
                rafId = requestAnimationFrame(tick);
            }
        };

        const start = () => {
            if (rafId || document.hidden) return;
            lastTs = performance.now();
            rafId = requestAnimationFrame(tick);
        };

        const stop = () => {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
            }
        };

        const onVisibilityChange = () => {
            if (document.hidden) {
                stop();
            } else {
                start();
            }
        };

        const onPointerMove = (e: PointerEvent) => {
            if (!propsRef.current.enableMouseInteraction) return;
            const rect = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 1);
            mouse.x = (e.clientX - rect.left) * dpr;
            mouse.y = (e.clientY - rect.top) * dpr;
        };

        const ro = new ResizeObserver(() => {
            if (resize()) {
                renderFrame(performance.now());
            }
        });
        ro.observe(canvas);
        resize();

        document.addEventListener("visibilitychange", onVisibilityChange);
        canvas.addEventListener("pointermove", onPointerMove);

        renderFrame(performance.now());
        if (!propsRef.current.disableAnimation) {
            start();
        }

        return () => {
            stop();
            ro.disconnect();
            document.removeEventListener("visibilitychange", onVisibilityChange);
            canvas.removeEventListener("pointermove", onPointerMove);
            gl.deleteBuffer(buffer);
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
        };
    }, []);

    return <canvas ref={canvasRef} className="block w-full h-full relative" />;
}
