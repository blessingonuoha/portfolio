'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { SectionTitle } from '@/components/home/section-title';
import { ElasticEdge } from '@/components/site/elastic-edge';
import { DESKTOP, MOBILE, ROADMAP_SKILLS, fractionAtWeight, sampleRoad, weightAtFraction } from './roadmap-data';
import { Sticker } from './stickers';

function useMedia(query: string, serverValue: boolean) {
    return useSyncExternalStore(
        (notify) => {
            const mq = window.matchMedia(query);
            mq.addEventListener('change', notify);
            return () => mq.removeEventListener('change', notify);
        },
        () => window.matchMedia(query).matches,
        () => serverValue,
    );
}

const BURST = [
    { dx: -3.2, dy: -2.4, rot: -200 }, { dx: -1.6, dy: -3.4, rot: 140 }, { dx: 0.4, dy: -3.8, rot: -90 },
    { dx: 2, dy: -3.2, rot: 220 }, { dx: 3.4, dy: -1.8, rot: 60 }, { dx: -3.6, dy: 0.2, rot: 300 },
    { dx: 3.6, dy: 0.8, rot: -160 }, { dx: -2.2, dy: 2, rot: 120 }, { dx: 1.2, dy: 2.4, rot: -240 },
    { dx: 2.8, dy: 2, rot: 80 }, { dx: -0.8, dy: 2.8, rot: 180 }, { dx: 0, dy: -2.6, rot: 20 },
];

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

/**
 * Scroll-driven "road to shipping". A tall stage scrolls naturally while a thick
 * coral road draws itself down a snaking path, a marker rides the tip (kept near
 * the middle of the viewport), and each core skill pops in (label, sticker and a
 * tilted caption) as the road reaches it. All geometry is computed in JS (see
 * roadmap-data.ts), so there is no DOM measuring. Reduced motion shows the
 * finished road.
 */
export function SkillsRoadmap() {
    const wide = useMedia('(min-width: 992px)', true);
    const reduced = useMedia('(prefers-reduced-motion: reduce)', false);
    const layout = wide ? DESKTOP : MOBILE;

    const stageRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const markerRef = useRef<HTMLDivElement>(null);
    const nodeRefs = useRef<(HTMLLIElement | null)[]>([]);
    const hudRef = useRef<HTMLDivElement>(null);
    const hudTextRef = useRef<HTMLSpanElement>(null);
    const hudBarRef = useRef<HTMLSpanElement>(null);
    const hudDotRefs = useRef<(HTMLButtonElement | null)[]>([]);

    // Label blocks are centred on absolute viewBox coordinates.
    const placed = useMemo(
        () => layout.nodes.map((n) => ({ left: (n.x / layout.vw) * 100, top: (n.y / layout.vh) * 100 })),
        [layout],
    );

    const ends = useMemo(() => {
        const a = sampleRoad(layout.road, 0);
        const b = sampleRoad(layout.road, 1);
        const pct = (pt: { x: number; y: number }, dy: number) => ({
            left: (pt.x / layout.vw) * 100,
            top: ((pt.y + dy) / layout.vh) * 100,
        });
        return { start: pct(a, -layout.stroke * 2.4), finish: pct(b, -layout.stroke * 2.4) };
    }, [layout]);

    const jump = (i: number) => {
        const stage = stageRef.current;
        if (!stage) return;
        const r = stage.getBoundingClientRect();
        const top = window.scrollY + r.top;
        const labelY = top + (layout.nodes[i].y / layout.vh) * r.height - window.innerHeight * 0.4;
        // the stop only activates once the marker (at the 60% line) has reached it
        const wf = weightAtFraction(layout.road, layout.nodes[i].at);
        const activateY = top + wf * r.height - window.innerHeight * 0.6 + 4;
        const y = Math.max(labelY, activateY);
        window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    };

    useEffect(() => {
        const stage = stageRef.current;
        const path = pathRef.current;
        const marker = markerRef.current;
        if (!stage || !path || !marker) return;
        const { road, vw, vh, nodes } = layout;

        const apply = (p: number) => {
            path.style.strokeDashoffset = String(1 - p);
            const s = sampleRoad(road, p);
            marker.style.left = `${(s.x / vw) * 100}%`;
            marker.style.top = `${(s.y / vh) * 100}%`;
            marker.style.transform = `translate(-50%, -50%) rotate(${s.angle}rad)`;
            // the mascot's pupils look where the road is heading
            marker.style.setProperty('--px', String(Math.round(Math.cos(s.angle) * 28)));
            marker.style.setProperty('--py', String(Math.round(Math.sin(s.angle) * 28)));
            stage.dataset.moved = p > 0.015 ? '1' : '0';
            let active = -1;
            nodeRefs.current.forEach((el, i) => {
                const on = p >= nodes[i].at - 0.004;
                if (el) el.dataset.on = on ? '1' : '0';
                if (on) active = i;
            });
            if (hudTextRef.current) {
                hudTextRef.current.textContent =
                    active < 0
                        ? 'Start your engines'
                        : p >= 0.999 && active === nodes.length - 1
                          ? `Finish · ${ROADMAP_SKILLS[active].before} ${ROADMAP_SKILLS[active].after}`
                          : `Stop ${active + 1} of ${nodes.length} · ${ROADMAP_SKILLS[active].before} ${ROADMAP_SKILLS[active].after}`;
            }
            if (hudBarRef.current) hudBarRef.current.style.transform = `scaleX(${p})`;
            hudDotRefs.current.forEach((b, i) => {
                if (b) b.dataset.on = i <= active ? '1' : '0';
            });
            if (hudRef.current) {
                const r = stage.getBoundingClientRect();
                const inView = r.top < window.innerHeight * 0.45 && r.bottom > window.innerHeight * 0.55;
                hudRef.current.dataset.show = inView ? '1' : '0';
            }
        };

        if (reduced) {
            apply(1);
            return;
        }

        // The marker follows the scroll position: when the 60% line of the viewport
        // is wf of the way down the stage, the road is wf of the way through its
        // scroll weight (see roadmap-data.ts).
        const read = () => {
            const r = stage.getBoundingClientRect();
            const wf = clamp((window.innerHeight * 0.6 - r.top) / r.height);
            return fractionAtWeight(road, wf);
        };

        let target = read();
        let cur = target;
        let raf = 0;
        let running = false;
        apply(cur);

        const tick = () => {
            cur += (target - cur) * 0.1; // ease toward the scroll position
            if (Math.abs(target - cur) < 0.0004) cur = target;
            apply(cur);
            if (cur !== target) raf = requestAnimationFrame(tick);
            else running = false;
        };
        const onScroll = () => {
            target = read();
            if (!running) {
                running = true;
                raf = requestAnimationFrame(tick);
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [layout, reduced]);

    const stageStyle: React.CSSProperties = {
        width: `min(100%, ${layout.vw}px)`,
        aspectRatio: `${layout.vw} / ${layout.vh}`,
    };
    const markerSize = ((layout.stroke * 2.2) / layout.vw) * 100;

    return (
        <section aria-labelledby='roadmap-title' className='relative [overflow-x:clip] bg-[#fbf1ea] pt-[110px] max-lg:pt-20 max-md:pt-[60px]'>
            {/* The cream roadmap is pulled up into the dark Services section above, elastically (see ElasticEdge) */}
            <ElasticEdge color='#fbf1ea' behindColor='#141414' />
            <noscript>
                <style>{`.rm-node{opacity:1!important}.rm-pop{opacity:1!important;transform:none!important}.rm-road{stroke-dashoffset:0!important}`}</style>
            </noscript>
            <div className='container-r'>
                <SectionTitle
                    subtitle='The Roadmap'
                    title={<span id='roadmap-title'>The core skills of a product engineer</span>}
                    description='From the first question to the shipped feature — follow the road.'
                />
            </div>

            <div className='px-[10px] pb-[110px] max-lg:pb-20 max-md:pb-[60px]'>
                <div ref={stageRef} data-moved='0' className='group/stage relative mx-auto [container-type:inline-size]' style={stageStyle}>
                        <svg
                            viewBox={`0 0 ${layout.vw} ${layout.vh}`}
                            className='absolute inset-0 size-full'
                            aria-hidden
                            focusable='false'
                        >
                            {/* pale ghost of the whole route */}
                            <path
                                d={layout.road.d}
                                fill='none'
                                stroke='#f6dcd0'
                                strokeWidth={layout.stroke}
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                            {/* the road itself, drawn via dash offset */}
                            <path
                                ref={pathRef}
                                className='rm-road'
                                d={layout.road.d}
                                pathLength={1}
                                fill='none'
                                stroke='#ff5a1f'
                                strokeWidth={layout.stroke}
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeDasharray='1 2'
                                strokeDashoffset={1}
                            />
                        </svg>

                        {/* start + finish flags */}
                        <div
                            aria-hidden
                            className='absolute flex -translate-x-1/2 flex-col items-center'
                            style={{ left: `${ends.start.left}%`, top: `${ends.start.top}%`, fontSize: `${layout.captionCqw}cqw` }}
                        >
                            <span className='rounded-full bg-[#141414] px-[1em] py-[0.35em] font-black tracking-wide text-white uppercase'>Start</span>
                            <span className='h-[1.2em] w-[2px] bg-[#141414]' />
                        </div>
                        <div
                            aria-hidden
                            className='pointer-events-none absolute -translate-x-1/2 transition-opacity duration-300 group-data-[moved="1"]/stage:opacity-0'
                            style={{ left: `${ends.start.left + (wide ? 11 : 24)}%`, top: `${ends.start.top + (wide ? 0.4 : 0.2)}%`, fontSize: `${layout.captionCqw}cqw` }}
                        >
                            <span className='inline-block origin-left animate-[rm-bob_1.4s_ease-in-out_infinite] rounded-[1em] bg-white px-[1em] py-[0.5em] font-bold whitespace-nowrap text-[#ff5a1f] shadow-[0_0.4em_1em_-0.4em_rgba(255,90,31,0.6)] motion-reduce:animate-none'>
                                ← Scroll to drive ↓
                            </span>
                        </div>
                        <div
                            aria-hidden
                            className='absolute flex -translate-x-1/2 flex-col items-center'
                            style={{ left: `${ends.finish.left}%`, top: `${ends.finish.top}%`, fontSize: `${layout.captionCqw}cqw` }}
                        >
                            <span className='rounded-full bg-[#ff5a1f] px-[1em] py-[0.35em] font-black tracking-wide text-white uppercase'>Finish</span>
                            <span
                                className='mt-[0.4em] block h-[2.2em] w-[3.2em] rounded-[0.25em] border-2 border-[#141414]'
                                style={{
                                    background:
                                        'conic-gradient(#141414 25%, #fff 0 50%, #141414 0 75%, #fff 0) 0 0 / 1.1em 1.1em',
                                }}
                            />
                            <span className='h-[1.6em] w-[2px] bg-[#141414]' />
                        </div>

                        <ol className='absolute inset-0 m-0 list-none p-0'>
                            {ROADMAP_SKILLS.map((skill, i) => (
                                <li
                                    key={skill.id}
                                    ref={(el) => {
                                        nodeRefs.current[i] = el;
                                    }}
                                    data-on='0'
                                    className='rm-node group absolute focus-within:[&_.rm-pop]:scale-100 focus-within:[&_.rm-pop]:opacity-100'
                                    style={{
                                        left: `${placed[i].left}%`,
                                        top: `${placed[i].top}%`,
                                        transform: 'translate(-50%, -50%)',
                                    }}
                                >
                                    <div className='flex flex-col items-center text-center'>
                                        <span
                                            className='rm-pop mb-[0.6em] origin-center scale-75 rounded-full bg-[#141414] px-[0.9em] py-[0.3em] font-bold tracking-wide text-white uppercase opacity-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[on="1"]:scale-100 group-data-[on="1"]:opacity-100 motion-reduce:transition-none'
                                            style={{ fontSize: `${layout.captionCqw * 0.85}cqw` }}
                                        >
                                            Stop {String(i + 1).padStart(2, '0')}
                                        </span>
                                        <h3
                                            className='rm-pop group/label relative m-0 flex origin-center scale-75 cursor-default items-center gap-[0.16em] font-black tracking-[-0.02em] whitespace-nowrap text-[#ff5a1f] uppercase opacity-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[on="1"]:scale-100 group-data-[on="1"]:opacity-100 motion-reduce:transition-none'
                                            style={{ fontSize: `${layout.labelCqw}cqw`, lineHeight: 0.9 }}
                                        >
                                            <span>{skill.before}</span>
                                            <Sticker
                                                name={skill.sticker}
                                                className='h-[1.15em] w-[1.15em] shrink-0 rotate-12 transition-transform duration-700 group-data-[on="1"]:-rotate-6 group-hover/label:animate-[rm-wiggle_0.7s_ease-in-out] motion-reduce:animate-none'
                                            />
                                            <span>{skill.after}</span>
                                            {/* confetti burst when the road arrives */}
                                            <span aria-hidden className='pointer-events-none absolute top-1/2 left-1/2 motion-reduce:hidden'>
                                                {BURST.map((c, k) => (
                                                    <span
                                                        key={k}
                                                        className='absolute block opacity-0 group-data-[on="1"]:animate-[rm-burst_1s_ease-out_forwards]'
                                                        style={
                                                            {
                                                                '--dx': `${c.dx}em`,
                                                                '--dy': `${c.dy}em`,
                                                                '--rot': `${c.rot}deg`,
                                                                width: k % 3 === 0 ? '0.18em' : '0.12em',
                                                                height: k % 3 === 0 ? '0.18em' : '0.3em',
                                                                borderRadius: k % 3 === 0 ? '9999px' : '0.05em',
                                                                background: ['#ff5a1f', '#141414', '#ffb199', '#ffc933'][k % 4],
                                                            } as React.CSSProperties
                                                        }
                                                    />
                                                ))}
                                            </span>
                                        </h3>
                                        <div
                                            className='rm-pop mt-[0.7em] origin-top scale-90 opacity-0 transition-all delay-150 duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[on="1"]:scale-100 group-data-[on="1"]:opacity-100 motion-reduce:transition-none'
                                            style={{ fontSize: `${layout.captionCqw}cqw` }}
                                        >
                                            <p
                                                className='m-0 rounded-[1.6em] border border-[#ff5a1f] bg-white/85 px-[1.3em] py-[0.8em] leading-[1.25] font-medium text-[#ff5a1f] shadow-[0_0.4em_1.2em_-0.6em_rgba(255,90,31,0.5)]'
                                                style={{
                                                    maxWidth: `${layout.captionMaxCqw / layout.captionCqw}em`,
                                                    transform: `rotate(${layout.nodes[i].tilt}deg)`,
                                                }}
                                            >
                                                {skill.caption}
                                            </p>
                                            <Link
                                                href={skill.href}
                                                className='mt-[0.8em] inline-flex items-center gap-[0.5em] rounded-full bg-[#141414] px-[1.1em] py-[0.55em] font-bold text-white transition-colors hover:bg-[#ff5a1f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a1f]'
                                            >
                                                {skill.cta} <span aria-hidden>→</span>
                                            </Link>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ol>

                        {/* mascot riding the tip of the road */}
                        <div
                            ref={markerRef}
                            aria-hidden
                            className='pointer-events-none absolute rounded-full bg-[#ff5a1f] shadow-[-0.35cqw_0.35cqw_0_#141414]'
                            style={{
                                left: '0%',
                                top: '0%',
                                width: `${markerSize}cqw`,
                                height: `${markerSize}cqw`,
                                transform: 'translate(-50%, -50%)',
                            }}
                        >
                            <span className='absolute inset-0 flex items-center justify-center gap-[12%] pb-[10%]'>
                                {[0, 1].map((e) => (
                                    <span
                                        key={e}
                                        className='relative size-[28%] animate-[rm-blink_4s_infinite] rounded-full bg-white motion-reduce:animate-none'
                                    >
                                        <span
                                            className='absolute top-1/2 left-1/2 size-[55%] rounded-full bg-[#141414]'
                                            style={{ transform: 'translate(calc(-50% + var(--px, 0) * 1%), calc(-50% + var(--py, 0) * 1%))' }}
                                        />
                                    </span>
                                ))}
                            </span>
                            <span className='absolute bottom-[20%] left-1/2 h-[14%] w-[30%] -translate-x-1/2 rounded-b-full border-b-[0.25cqw] border-[#141414]' />
                        </div>

                </div>
            </div>

            {/* Progress HUD: where am I, how far to go, jump to any stop */}
            <div
                ref={hudRef}
                data-show='0'
                className='fixed bottom-5 left-1/2 z-40 flex w-[min(92vw,460px)] -translate-x-1/2 flex-col gap-2 rounded-[18px] bg-[#141414] px-4 py-3 text-white shadow-[0_14px_40px_-12px_rgba(0,0,0,0.5)] transition-all duration-300 data-[show="0"]:invisible data-[show="0"]:translate-y-4 data-[show="0"]:opacity-0 motion-reduce:transition-none'
            >
                <div className='flex items-center justify-between gap-3 text-[13px] font-bold'>
                    <span ref={hudTextRef} aria-live='off'>Start your engines</span>
                </div>
                <div className='flex items-center gap-2'>
                    <span className='relative h-[6px] flex-1 overflow-hidden rounded-full bg-white/20'>
                        <span ref={hudBarRef} className='absolute inset-0 origin-left rounded-full bg-[#ff5a1f]' style={{ transform: 'scaleX(0)' }} />
                    </span>
                    <span className='flex gap-[6px]'>
                        {ROADMAP_SKILLS.map((s, i) => (
                            <button
                                key={s.id}
                                ref={(el) => {
                                    hudDotRefs.current[i] = el;
                                }}
                                type='button'
                                data-on='0'
                                onClick={() => jump(i)}
                                aria-label={`Jump to stop ${i + 1}: ${s.before} ${s.after}`}
                                title={`${s.before} ${s.after}`}
                                className='size-[18px] rounded-full border border-white/40 text-[10px] leading-none font-bold transition-colors hover:border-[#ff5a1f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a1f] data-[on="1"]:border-[#ff5a1f] data-[on="1"]:bg-[#ff5a1f]'
                            >
                                {i + 1}
                            </button>
                        ))}
                    </span>
                </div>
            </div>
        </section>
    );
}
