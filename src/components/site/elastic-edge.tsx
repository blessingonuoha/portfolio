'use client';

import { useEffect, useId, useRef } from 'react';

/**
 * Elastic seam between two sections. Place it as the first child of the LOWER section (which must be `relative`).
 * - Approaching from the section above: the lower section's colour is pulled up toward the pointer like a sheet of rubber.
 * - Crossing into the lower section: the sheet is dragged back DOWN with the pointer (a dent in the lower section).
 * - Moving further in: it is released and snaps back with a bouncy, wobbling rebound.
 *
 * The edge is a row of spring-coupled points (a plucked string): a spring to the pull target while pulled, a lightly damped
 * spring to rest after release, plus neighbour coupling so the rebound travels sideways as a wave.
 *
 * `behindColor` is the colour of the section above; it fills the dent where the edge is dragged below the seam.
 */
const POINTS = 64;
const DIP = 120; // max px the edge can be dragged / overshoot below the seam

export function ElasticEdge({
    color,
    behindColor,
    reach = 240,
    dragReach = 170,
    height = 220,
}: {
    /** Colour of the lower section (the one being pulled up). */
    color: string;
    /** Colour of the section above. */
    behindColor: string;
    /** How far above the seam (px) the pointer starts pulling up. */
    reach?: number;
    /** How far below the seam (px) the pointer keeps dragging the edge down before it is released. */
    dragReach?: number;
    /** Maximum rise (px). */
    height?: number;
}) {
    const svg = useRef<SVGSVGElement>(null);
    const curve = useRef<SVGPathElement>(null);
    const behind = useRef<SVGPathElement>(null);
    const clipId = useId();
    const clipAbove = `${clipId}-above`;

    useEffect(() => {
        const svgEl = svg.current;
        const pathEl = curve.current;
        const behindEl = behind.current;
        if (!svgEl || !pathEl || !behindEl) return;
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const h = new Float32Array(POINTS); // rise above rest, px (negative: below the seam)
        const v = new Float32Array(POINTS);
        let width = svgEl.clientWidth;
        let px = -1;
        let py = -1;
        let pointer = false;
        let raf = 0;
        let last = 0;
        let inView = false;

        const draw = () => {
            const rest = height; // the seam, in svg coordinates
            const step = width / (POINTS - 1);
            let d = `M0 ${rest - h[0]}`;
            for (let i = 1; i < POINTS; i++) {
                const x0 = (i - 1) * step;
                const x1 = i * step;
                const y0 = rest - h[i - 1];
                const y1 = rest - h[i];
                d += ` Q${x0} ${y0} ${(x0 + x1) / 2} ${(y0 + y1) / 2}`;
            }
            const end = ` L${width} ${rest - h[POINTS - 1]}`;
            pathEl.setAttribute('d', `${d}${end} L${width} ${rest + DIP + 4} L0 ${rest + DIP + 4} Z`);
            behindEl.setAttribute('d', `${d}${end} L${width} -1 L0 -1 Z`);
        };

        const frame = (now: number) => {
            raf = 0;
            const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
            last = now;
            const rect = svgEl.getBoundingClientRect();
            width = rect.width;
            const seamY = rect.top + height; // rest position of the edge
            const dy = seamY - py; // > 0: pointer above the seam; < 0: inside the lower section
            const up = pointer && dy > 0 && dy < reach;
            const down = pointer && dy <= 0 && dy > -dragReach;
            const pulling = up || down;
            // Above: the rise grows as the pointer closes in (tip aims toward, not all the way to, the pointer).
            // Below: the edge is dragged down with the pointer, up to DIP; past `dragReach` it is released.
            const peak = up ? Math.min(height, (reach - dy) * 0.85) : down ? -Math.min(DIP * 0.85, -dy * 0.9 + 6) : 0;
            const cx = px - rect.left;
            const sigma = Math.max(80, width * 0.085);
            const k = pulling ? 150 : 70; // released: softer spring, longer wobble
            const c = pulling ? 15 : 3.6; // released: underdamped (bounces)
            const kn = 260; // neighbour coupling: rebound travels along the edge
            const step = width / (POINTS - 1);
            let energy = 0;
            const sub = 2;
            for (let s = 0; s < sub; s++) {
                const sdt = dt / sub;
                for (let i = 0; i < POINTS; i++) {
                    const x = i * step;
                    const target = pulling ? peak * Math.exp(-((x - cx) ** 2) / (2 * sigma * sigma)) : 0;
                    const left = h[i === 0 ? 0 : i - 1];
                    const right = h[i === POINTS - 1 ? POINTS - 1 : i + 1];
                    const a = k * (target - h[i]) + kn * (left + right - 2 * h[i]) - c * v[i];
                    v[i] += a * sdt;
                }
                for (let i = 0; i < POINTS; i++) {
                    h[i] = Math.max(-DIP, Math.min(height, h[i] + v[i] * sdt));
                    energy += Math.abs(v[i]) + Math.abs(h[i]);
                }
            }
            draw();
            if (inView && (pulling || energy > 0.6)) raf = requestAnimationFrame(frame);
            else if (!pulling) {
                h.fill(0);
                v.fill(0);
                draw();
            }
        };
        const wake = () => {
            if (!raf && inView) {
                last = performance.now();
                raf = requestAnimationFrame(frame);
            }
        };
        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse') return;
            px = e.clientX;
            py = e.clientY;
            pointer = true;
            wake();
        };
        const onLeave = () => {
            pointer = false;
            wake();
        };

        const io = new IntersectionObserver(
            ([entry]) => {
                inView = entry.isIntersecting;
                if (inView) wake();
            },
            { rootMargin: `${reach}px 0px 0px 0px` },
        );
        io.observe(svgEl);
        draw();
        window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('scroll', wake, { passive: true });
        window.addEventListener('resize', wake);
        document.documentElement.addEventListener('pointerleave', onLeave);
        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('scroll', wake);
            window.removeEventListener('resize', wake);
            document.documentElement.removeEventListener('pointerleave', onLeave);
        };
    }, [height, reach, dragReach]);

    const rest = height;
    return (
        <svg
            ref={svg}
            aria-hidden
            className='pointer-events-none absolute left-0 z-10 w-full'
            style={{ top: -height, height: height + DIP + 4 }}
            preserveAspectRatio='none'
        >
            <defs>
                {/* Only the part below the seam: the dent is painted in the colour of the section above. */}
                <clipPath id={clipId}>
                    <rect x='0' y={rest} width='100%' height={DIP + 4} />
                </clipPath>
                {/* The lower section already has its own background, so the sheet only needs painting above the seam (it must not cover the section's content). */}
                <clipPath id={clipAbove}>
                    <rect x='0' y='0' width='100%' height={rest} />
                </clipPath>
            </defs>
            <path ref={behind} d='' fill={behindColor} clipPath={`url(#${clipId})`} />
            <path ref={curve} d='' fill={color} clipPath={`url(#${clipAbove})`} />
        </svg>
    );
}
