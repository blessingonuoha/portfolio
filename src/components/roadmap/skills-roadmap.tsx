'use client';

import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { SectionTitle } from '@/components/home/section-title';
import { DESKTOP, MOBILE, ROADMAP_SKILLS, fractionAtWeight, sampleRoad } from './roadmap-data';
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
    const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

    // Label blocks are centred on absolute viewBox coordinates.
    const placed = useMemo(
        () => layout.nodes.map((n) => ({ left: (n.x / layout.vw) * 100, top: (n.y / layout.vh) * 100 })),
        [layout],
    );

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
            nodeRefs.current.forEach((el, i) => {
                if (el) el.dataset.on = p >= nodes[i].at - 0.004 ? '1' : '0';
            });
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
    const markerSize = ((layout.stroke * 1.6) / layout.vw) * 100;

    return (
        <section aria-labelledby='roadmap-title' className='overflow-clip bg-[#fbf1ea] pt-[110px] max-lg:pt-20 max-md:pt-[60px]'>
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
                <div ref={stageRef} className='relative mx-auto [container-type:inline-size]' style={stageStyle}>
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

                        {ROADMAP_SKILLS.map((skill, i) => (
                            <div
                                key={skill.id}
                                ref={(el) => {
                                    nodeRefs.current[i] = el;
                                }}
                                data-on='0'
                                aria-hidden
                                className='rm-node group absolute'
                                style={{
                                    left: `${placed[i].left}%`,
                                    top: `${placed[i].top}%`,
                                    transform: 'translate(-50%, -50%)',
                                }}
                            >
                                <div className='flex flex-col items-center text-center'>
                                    <div
                                        className='rm-pop flex origin-center scale-75 items-center gap-[0.16em] font-black tracking-[-0.02em] whitespace-nowrap text-[#ff5a1f] uppercase opacity-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[on="1"]:scale-100 group-data-[on="1"]:opacity-100 motion-reduce:transition-none'
                                        style={{ fontSize: `${layout.labelCqw}cqw`, lineHeight: 0.9 }}
                                    >
                                        <span>{skill.before}</span>
                                        <Sticker
                                            name={skill.sticker}
                                            className='h-[1.15em] w-[1.15em] shrink-0 transition-transform duration-700 rotate-12 group-data-[on="1"]:-rotate-6'
                                        />
                                        <span>{skill.after}</span>
                                    </div>
                                    <div
                                        className='rm-pop mt-[0.7em] origin-top scale-90 opacity-0 transition-all delay-150 duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[on="1"]:scale-100 group-data-[on="1"]:opacity-100 motion-reduce:transition-none'
                                        style={{ fontSize: `${layout.captionCqw}cqw` }}
                                    >
                                        <p
                                            className='rounded-[1.6em] border border-[#ff5a1f] bg-white/85 px-[1.3em] py-[0.8em] leading-[1.25] font-medium text-[#ff5a1f] shadow-[0_0.4em_1.2em_-0.6em_rgba(255,90,31,0.5)]'
                                            style={{
                                                maxWidth: `${layout.captionMaxCqw / layout.captionCqw}em`,
                                                transform: `rotate(${layout.nodes[i].tilt}deg)`,
                                            }}
                                        >
                                            {skill.caption}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* marker riding the tip of the road */}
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
                            <span className='absolute top-[18%] left-[22%] size-[22%] rounded-full bg-white/70' />
                        </div>

                </div>
            </div>

            {/* Real content for assistive tech and no-JS: the road is decorative. */}
            <ol className='sr-only'>
                {ROADMAP_SKILLS.map((s) => (
                    <li key={s.id}>
                        {s.before} {s.after}: {s.caption}
                    </li>
                ))}
            </ol>
        </section>
    );
}
