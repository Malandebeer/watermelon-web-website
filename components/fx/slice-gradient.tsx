"use client";

import { useEffect, useRef } from "react";

/**
 * The "slice": a slow, domain-warped noise field painted in watermelon flesh
 * colours. One fragment shader, no library. It renders at reduced resolution
 * (the field is soft, so nobody can tell), pauses offscreen and in hidden tabs,
 * leans gently away from the pointer, and draws a single still frame when the
 * visitor prefers reduced motion. Without WebGL the CSS fallback underneath
 * simply stays visible. It also draws at 30fps and holds still while the page
 * is scrolling, so the GPU is free to composite the scroll itself.
 */

const LIGHT = ["#ff3358", "#ff6a5c", "#ff9a7a", "#ff4f8b", "#ffd2c2"];
const DARK = ["#b80f30", "#c81e3f", "#6e0a27", "#a8124a", "#24040d"];

const vertex = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const fragment = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_pointer;
uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;
uniform vec3 u_c4;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = u_time * 0.045;

  // Lean away from the pointer: a soft dent in the field.
  vec2 toPointer = p - vec2(u_pointer.x * aspect, u_pointer.y);
  p += toPointer * 0.22 * exp(-dot(toPointer, toPointer) * 3.5);

  vec2 q = vec2(snoise(vec3(p * 0.55, t)), snoise(vec3(p * 0.55 + 5.2, t)));
  vec2 r = vec2(
    snoise(vec3(p * 0.9 + q * 1.5 + vec2(1.7, 9.2), t * 1.4)),
    snoise(vec3(p * 0.9 + q * 1.5 + vec2(8.3, 2.8), t * 1.4))
  );
  float n = snoise(vec3(p * 0.7 + r * 1.1, t * 0.8));

  vec3 col = mix(u_c0, u_c1, smoothstep(-0.7, 0.7, q.x));
  col = mix(col, u_c2, smoothstep(-0.1, 0.9, r.y) * 0.85);
  col = mix(col, u_c3, smoothstep(0.15, 0.85, n) * 0.75);
  col = mix(col, u_c4, smoothstep(0.45, 1.15, uv.y + n * 0.25) * 0.7);

  // A few levels of noise to stop banding on wide, soft ramps.
  col += (hash(gl_FragCoord.xy + u_time) - 0.5) / 128.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

function hexToRgb(hex: string) {
  const value = parseInt(hex.slice(1), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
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

export function SliceGradient({ className, seed = 0 }: { className?: string; seed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, vertex);
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uPointer = gl.getUniformLocation(program, "u_pointer");
    const uColors = [0, 1, 2, 3, 4].map((i) => gl.getUniformLocation(program, `u_c${i}`));

    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function applyPalette() {
      const palette = darkQuery.matches ? DARK : LIGHT;
      palette.forEach((hex, i) => gl!.uniform3fv(uColors[i], hexToRgb(hex)));
    }
    applyPalette();

    // The field is blurry by nature, so under a third of the pixels is plenty.
    const scale = 0.3;
    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width * scale));
      const height = Math.max(1, Math.round(rect.height * scale));
      if (canvas!.width !== width || canvas!.height !== height) {
        canvas!.width = width;
        canvas!.height = height;
        gl!.viewport(0, 0, width, height);
      }
      gl!.uniform2f(uRes, width, height);
    }
    resize();

    const pointer = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 };
    const start = performance.now() - seed * 9000;
    let frame = 0;
    let visible = true;
    let drawn = false;
    let lastDraw = 0;
    let scrolling = false;
    let scrollTimer = 0;

    function onScroll() {
      scrolling = true;
      clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
      }, 140);
    }

    function draw(now: number) {
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      gl!.uniform1f(uTime, (now - start) / 1000);
      gl!.uniform2f(uPointer, pointer.x, pointer.y);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      if (!drawn) {
        drawn = true;
        canvas!.dataset.ready = "";
      }
    }

    function loop(now: number) {
      // The field drifts slowly, so 30fps is indistinguishable and halves the shader cost.
      if (!scrolling && now - lastDraw >= 30) {
        lastDraw = now;
        draw(now);
      }
      frame = visible && !document.hidden && !motionQuery.matches ? requestAnimationFrame(loop) : 0;
    }

    function wake() {
      if (motionQuery.matches) {
        draw(start + 4000);
        return;
      }
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(loop);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    observer.observe(canvas);

    // Resizing clears the drawing buffer, so repaint in the same tick.
    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw(motionQuery.matches ? start + 4000 : performance.now());
    });
    resizeObserver.observe(canvas);

    function onPointer(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.tx = (event.clientX - rect.left) / rect.width;
      pointer.ty = 1 - (event.clientY - rect.top) / rect.height;
    }
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });

    window.addEventListener("scroll", onScroll, { passive: true });

    function onScheme() {
      applyPalette();
      draw(performance.now());
    }
    darkQuery.addEventListener("change", onScheme);
    document.addEventListener("visibilitychange", wake);
    motionQuery.addEventListener("change", wake);
    wake();

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(scrollTimer);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      darkQuery.removeEventListener("change", onScheme);
      document.removeEventListener("visibilitychange", wake);
      motionQuery.removeEventListener("change", wake);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [seed]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
