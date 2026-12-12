'use client';

import { useEffect, useRef } from 'react';

/**
 * Footer background: a dithered grid of small coral squares. Two layers drive
 * which cells are lit —
 *   1. slow-drifting topographic contour lines, strongest along the top of the
 *      footer and fading out downward;
 *   2. a soft glow plus outward-travelling rings around the pointer (eased, so
 *      it trails the cursor).
 * Rendered by a WebGL fragment shader at half resolution and scaled up with
 * `image-rendering: pixelated`, which gives the chunky pixel look.
 *
 * Behaviour: pauses when off-screen or the tab is hidden; ignores the pointer
 * on touch devices (and runs at ~30fps there); under prefers-reduced-motion it
 * draws one still frame. If WebGL is unavailable it renders nothing.
 */

const PIXEL = 2; // canvas pixels per CSS pixel = 1/PIXEL

const VERT = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;
uniform float u_dpr;
uniform float u_time;
uniform vec2 u_mouse;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.07 + vec2(3.1, 7.4); a *= 0.5; }
  return v;
}
// 8x8 ordered-dither threshold
float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer8(vec2 a) { return bayer2(0.25 * a) * 0.0625 + bayer2(0.5 * a) * 0.25 + bayer2(a); }

void main() {
  const float C = 7.0;                      // cell pitch in CSS px
  vec2 px = gl_FragCoord.xy / u_dpr;        // CSS px, origin bottom-left
  vec2 cell = floor(px / C);
  vec2 inCell = px - cell * C;
  float square = step(inCell.x, C - 2.0) * step(inCell.y, C - 2.0);
  vec2 c = (cell + 0.5) * C;

  // Contour lines through a slowly warping noise field.
  vec2 p = c / clamp(u_res.x / u_dpr * 0.6, 300.0, 700.0);
  float t = u_time * 0.035;
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(4.3, 2.1) - t));
  float f = fbm(p + 1.5 * q + vec2(t * 0.8, -t * 0.5));
  float ridge = 1.0 - abs(fract(f * 4.5 - u_time * 0.025) - 0.5) * 2.0;
  float lines = smoothstep(0.80, 0.97, ridge) + smoothstep(0.45, 0.95, ridge) * 0.2;

  float fromTop = u_res.y / u_dpr - c.y;
  float band = 1.0 - smoothstep(100.0, 520.0, fromTop);

  // Pointer glow and rings.
  float m = length(c - u_mouse);
  float pool = exp(-m * m / 14000.0);
  float rings = pow(0.5 + 0.5 * sin(m * 0.06 - u_time * 3.2), 8.0) * exp(-m * m / 52000.0);

  float v = min(0.36, lines * band * 0.44 + pool * 0.32 + rings * 0.3);
  float lit = step(bayer8(cell) + 0.03, v) * square;

  float strength = smoothstep(0.05, 0.36, v);
  float h = hash(cell + 11.7);
  vec3 coral = vec3(1.0, 0.478, 0.322);     // #ff7a52
  vec3 warm = vec3(1.0, 0.74, 0.62);        // lighter peach accent
  vec3 col = h < 0.07 + pool * 0.25 ? warm : coral;

  gl_FragColor = vec4(col, lit * mix(0.28, 0.85, strength));
}`;

export function FooterPixels() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const gl = canvas.getContext('webgl', {
            antialias: false,
            alpha: true,
            premultipliedAlpha: false,
            powerPreference: 'low-power',
        });
        if (!gl) return;

        const compile = (type: number, src: string) => {
            const s = gl.createShader(type);
            if (!s) return null;
            gl.shaderSource(s, src);
            gl.compileShader(s);
            return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
        };
        const vs = compile(gl.VERTEX_SHADER, VERT);
        const fs = compile(gl.FRAGMENT_SHADER, FRAG);
        const prog = gl.createProgram();
        if (!vs || !fs || !prog) return;
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
        gl.useProgram(prog);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        // one oversized triangle covers the whole viewport
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, 'p');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

        const uRes = gl.getUniformLocation(prog, 'u_res');
        const uDpr = gl.getUniformLocation(prog, 'u_dpr');
        const uTime = gl.getUniformLocation(prog, 'u_time');
        const uMouse = gl.getUniformLocation(prog, 'u_mouse');

        const coarse = window.matchMedia('(pointer: coarse)').matches;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const scale = 1 / PIXEL;
        const frameGap = coarse ? 1000 / 30 : 0;
        const OFF = -1e4;

        let clientX = OFF;
        let clientY = OFF;
        let mx = OFF; // eased pointer position, canvas-local CSS px (origin bottom-left)
        let my = OFF;
        let raf = 0;
        let running = false;
        let visible = false;
        let shown = false;
        let last = 0;
        const t0 = performance.now() - Math.random() * 20000;

        const draw = (now: number) => {
            const r = canvas.getBoundingClientRect();
            if (clientX !== OFF) {
                const tx = clientX - r.left;
                const ty = r.bottom - clientY;
                if (mx === OFF) {
                    mx = tx;
                    my = ty;
                } else {
                    mx += (tx - mx) * 0.08;
                    my += (ty - my) * 0.08;
                }
            } else {
                mx = OFF;
                my = OFF;
            }
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform1f(uDpr, scale);
            gl.uniform1f(uTime, reduced ? 14 : (now - t0) / 1000);
            gl.uniform2f(uMouse, mx, my);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            if (!shown) {
                shown = true;
                canvas.style.opacity = '1';
            }
        };

        const loop = (now: number) => {
            raf = requestAnimationFrame(loop);
            if (now - last < frameGap) return;
            last = now;
            draw(now);
        };

        const sync = () => {
            const should = visible && !reduced && !document.hidden;
            if (should && !running) {
                running = true;
                raf = requestAnimationFrame(loop);
            } else if (!should && running) {
                running = false;
                cancelAnimationFrame(raf);
            }
        };

        const resize = () => {
            canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
            canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
            gl.viewport(0, 0, canvas.width, canvas.height);
            if (reduced || !running) draw(performance.now());
        };

        const onMove = (e: PointerEvent) => {
            clientX = e.clientX;
            clientY = e.clientY;
        };
        const onLeave = () => {
            clientX = OFF;
            clientY = OFF;
        };
        const onLost = (e: Event) => {
            e.preventDefault();
            running = false;
            cancelAnimationFrame(raf);
            canvas.style.opacity = '0';
        };

        const ro = new ResizeObserver(resize);
        ro.observe(canvas);
        const io = new IntersectionObserver(
            ([entry]) => {
                visible = entry.isIntersecting;
                sync();
            },
            { rootMargin: '100px' },
        );
        io.observe(canvas);
        document.addEventListener('visibilitychange', sync);
        canvas.addEventListener('webglcontextlost', onLost);
        if (!coarse && !reduced) {
            window.addEventListener('pointermove', onMove, { passive: true });
            document.documentElement.addEventListener('pointerleave', onLeave);
        }

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            document.removeEventListener('visibilitychange', sync);
            canvas.removeEventListener('webglcontextlost', onLost);
            window.removeEventListener('pointermove', onMove);
            document.documentElement.removeEventListener('pointerleave', onLeave);
            gl.deleteBuffer(buf);
            gl.deleteProgram(prog);
        };
    }, []);

    return (
        <canvas
            ref={ref}
            aria-hidden
            className='pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-700 [image-rendering:pixelated]'
        />
    );
}
