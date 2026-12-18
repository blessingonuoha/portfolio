'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

export type HeroCard = { title: string; category: string; href: string; src: string };

/** Cards placed around the ring. Fixed so the angular step (and therefore the card gap) is constant at every viewport size. */
const SLOTS = 18;
const STEP = 360 / SLOTS;
/** Ring radius as a multiple of card width — with 18 slots this leaves a gap of ~0.12 card widths between neighbours. */
const RADIUS = 3.2;
/** Idle rotation speed, degrees per second (negative: cards travel right → left). */
const IDLE_SPEED = -3.2;
/** Entrance: the ring starts this many degrees ahead and spins in at ~INTRO_SPEED °/s extra, decaying exponentially into the idle speed
 *  (time constant INTRO_TAU) — one continuous motion, so there is no point where it appears to stop and restart. */
const INTRO_SPEED = 80;
const INTRO_TAU = 0.9;
const INTRO_DELAY = 0.45; // wait for the wrapper's fade/rise-in (see --d) so the fast part isn't spent invisible
/** Cards leave the arc gracefully: fully visible within FADE_START° of the top, gone by FADE_END°. On normal screens that is already beyond the
 *  viewport edge; on very wide ones it keeps the lower arc from ever being seen ending (or being sliced by the section below). */
const FADE_START = 50;
const FADE_END = 64;
const REST_ROT = -6; // final resting offset: a card sits just left of centre, slightly tilted

/**
 * Radial card marquee: project cards sit on a huge circle whose centre is far below the section, so only the top arc is visible.
 * The ring turns slowly on its own, can be grabbed and flung, and eases in on load. All motion is a single transform on the
 * ring element, updated from a rAF loop (no React re-renders).
 */
export function HeroRadial({ cards, children }: { cards: HeroCard[]; children?: ReactNode }) {
    const stage = useRef<HTMLDivElement>(null);
    const ring = useRef<HTMLDivElement>(null);
    const moved = useRef(false);
    const pill = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const stageEl = stage.current;
        const ringEl = ring.current;
        if (!stageEl || !ringEl) return;

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let rot = reduce ? REST_ROT : REST_ROT + INTRO_SPEED * INTRO_TAU;
        let vel = reduce ? 0 : IDLE_SPEED - INTRO_SPEED;
        let clock = 0; // seconds since mount, drives the entrance
        let hovered = false;
        let dragging = false;
        let visible = true;
        let raf = 0;
        let last = 0;

        // Drag state
        let startX = 0;
        let startRot = 0;
        let radiusPx = 1;
        let lastX = 0;
        let lastT = 0;
        let pointerId = -1;

        const cardEls = Array.from(ringEl.querySelectorAll<HTMLElement>('[data-card]'));
        const paint = () => {
            ringEl.style.transform = `rotate(${rot.toFixed(3)}deg)`;
            cardEls.forEach((el, i) => {
                const a = Math.abs((((i * STEP + rot + 180) % 360) + 360) % 360 - 180);
                const o = Math.min(1, Math.max(0, (FADE_END - a) / (FADE_END - FADE_START)));
                el.style.opacity = o >= 1 ? '' : o.toFixed(3);
                el.style.visibility = o <= 0 ? 'hidden' : '';
            });
        };

        const tick = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000 || 0);
            last = now;
            clock += dt;
            if (!dragging && (reduce || clock >= INTRO_DELAY)) {
                const entering = clock < INTRO_DELAY + INTRO_TAU * 4;
                const target = reduce ? 0 : hovered ? IDLE_SPEED * 0.25 : IDLE_SPEED;
                // Exponential relaxation toward the target speed: slow rate during the entrance, snappier afterwards (hover, release).
                vel += (target - vel) * Math.min(1, dt * (entering ? 1 / INTRO_TAU : 2.2));
                rot += vel * dt;
            }
            paint();
            raf = visible ? requestAnimationFrame(tick) : 0;
        };
        const start = () => {
            if (raf) return;
            last = performance.now();
            raf = requestAnimationFrame(tick);
        };

        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) start();
        });
        io.observe(stageEl);

        // The copy block inside the stage is not part of the draggable area: no indicator, no drag.
        const inCopy = (e: PointerEvent) => (e.target as Element | null)?.closest?.('[data-copy]') != null;

        const down = (e: PointerEvent) => {
            if (inCopy(e)) return;
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            const card = ringEl.querySelector<HTMLElement>('[data-card]');
            radiusPx = (card?.offsetWidth ?? 300) * RADIUS;
            startX = lastX = e.clientX;
            startRot = rot;
            lastT = performance.now();
            pointerId = e.pointerId;
            dragging = true;
            moved.current = false;
        };
        const move = (e: PointerEvent) => {
            if (e.pointerType === 'mouse' && !dragging && inCopy(e)) {
                hovered = false;
                delete stageEl.dataset.hover;
                return;
            }
            if (e.pointerType === 'mouse') {
                hovered = true;
                stageEl.dataset.hover = 'true';
                const r = stageEl.getBoundingClientRect();
                if (pill.current) pill.current.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px) translate(-50%, -50%)`;
            }
            if (!dragging || e.pointerId !== pointerId) return;
            const dx = e.clientX - startX;
            if (!moved.current && Math.abs(dx) > 5) {
                moved.current = true;
                stageEl.setPointerCapture(e.pointerId);
                stageEl.dataset.dragging = 'true';
            }
            if (!moved.current) return;
            rot = startRot + (dx / radiusPx) * (180 / Math.PI);
            const now = performance.now();
            const dtMs = Math.max(1, now - lastT);
            const inst = (((e.clientX - lastX) / radiusPx) * (180 / Math.PI) * 1000) / dtMs;
            vel = vel * 0.6 + inst * 0.4;
            lastX = e.clientX;
            lastT = now;
        };
        const up = (e: PointerEvent) => {
            if (!dragging || e.pointerId !== pointerId) return;
            dragging = false;
            delete stageEl.dataset.dragging;
            if (performance.now() - lastT > 90) vel = 0; // held still before release: no fling
            vel = Math.max(-240, Math.min(240, vel));
        };
        const enter = (e: PointerEvent) => {
            hovered = true;
            if (e.pointerType === 'mouse') stageEl.dataset.hover = 'true';
        };
        const leave = () => {
            hovered = false;
            delete stageEl.dataset.hover;
        };

        stageEl.addEventListener('pointerdown', down);
        stageEl.addEventListener('pointermove', move);
        stageEl.addEventListener('pointerup', up);
        stageEl.addEventListener('pointercancel', up);
        stageEl.addEventListener('pointerenter', enter);
        stageEl.addEventListener('pointerleave', leave);
        paint();
        start();

        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
            stageEl.removeEventListener('pointerdown', down);
            stageEl.removeEventListener('pointermove', move);
            stageEl.removeEventListener('pointerup', up);
            stageEl.removeEventListener('pointercancel', up);
            stageEl.removeEventListener('pointerenter', enter);
            stageEl.removeEventListener('pointerleave', leave);
        };
    }, []);

    if (!cards.length) return null;

    return (
        <div className='hero-rise relative mt-24 w-full [container-type:inline-size] max-md:mt-14' style={{ '--d': '420ms' } as React.CSSProperties}>
        <div
            ref={stage}
            // Click after a drag must not navigate.
            onClickCapture={(e) => {
                if (moved.current) {
                    e.preventDefault();
                    e.stopPropagation();
                    moved.current = false;
                }
            }}
            className='group/radial relative min-h-[calc(var(--w)*2.2)] pt-[calc(var(--w)*1.6)] pb-[calc(var(--w)*3.2+2.5rem)] max-md:pb-[calc(var(--w)*3.2+1.5rem)] -mb-[calc(var(--w)*3.2)] w-full cursor-none touch-pan-y select-none overflow-hidden [--w:clamp(190px,20cqw,460px)] [--h:calc(var(--w)*0.83)] [--r:calc(var(--w)*3.2)]'
            role='group'
            aria-label='Selected projects — drag to spin'
        >
            {/* Cards fade out by angle (see FADE_START/FADE_END) so the lower arc is never seen ending. */}
            <div className='absolute inset-0'>
                {/* Ring origin = circle centre, one radius below the top-most card. */}
                <div className='absolute left-1/2 h-0 w-0' style={{ top: 'calc(var(--w) * 0.04 + var(--h) / 2 + var(--r))' }}>
                    {/* Decorative guide circle: static (symmetric, so it needn't turn) and masked to the same top arc the cards fade within */}
                    <span
                        aria-hidden
                        className='pointer-events-none absolute rounded-full border border-dashed border-white/15 [mask-image:conic-gradient(from_-64deg_at_50%_50%,transparent,#000_14deg,#000_114deg,transparent_128deg,transparent)]'
                        style={{ width: 'calc(var(--r) * 2)', height: 'calc(var(--r) * 2)', left: 'calc(var(--r) * -1)', top: 'calc(var(--r) * -1)' }}
                    />
                    <div ref={ring} className='absolute h-0 w-0 will-change-transform'>
                        {Array.from({ length: SLOTS }, (_, i) => {
                            const card = cards[i % cards.length];
                            const duplicate = i >= cards.length;
                            return (
                                <Link
                                    key={i}
                                    data-card
                                    href={card.href}
                                    draggable={false}
                                    tabIndex={duplicate ? -1 : undefined}
                                    aria-hidden={duplicate || undefined}
                                    aria-label={duplicate ? undefined : `${card.title} — ${card.category}`}
                                    className='group/card absolute flex flex-col overflow-hidden bg-[linear-gradient(165deg,#2a2a2c_0%,#161617_55%,#101011_100%)] p-[3.5%] pb-0 text-white shadow-[0_30px_60px_-28px_rgba(20,20,20,0.7),inset_0_1px_0_rgba(255,255,255,0.14)] ring-1 ring-white/10 transition-shadow duration-500 ring-inset [border-radius:clamp(10px,calc(var(--w)*0.055),24px)]'
                                    style={{
                                        width: 'var(--w)',
                                        height: 'var(--h)',
                                        left: 'calc(var(--w) / -2)',
                                        top: 'calc(var(--h) / -2)',
                                        transform: `rotate(${(i * STEP).toFixed(3)}deg) translateY(calc(var(--r) * -1))`,
                                    }}
                                >
                                    <span className='relative block aspect-[3/2] w-full flex-none overflow-hidden bg-[#161617] ring-1 ring-white/10 ring-inset [border-radius:clamp(6px,calc(var(--w)*0.035),14px)]'>
                                        <Image
                                            src={card.src}
                                            alt=''
                                            width={460}
                                            height={307}
                                            draggable={false}
                                            loading='eager'
                                            sizes='(max-width: 991px) 190px, 460px'
                                            // Taller than its frame and top-anchored: the frame clips the bottom ~13% of the crop, where full-page screenshots often show the edge of the next section.
                                            className='absolute top-0 -left-[3%] h-[115%] w-[106%] max-w-none object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-[1.06] [-webkit-user-drag:none]'
                                        />
                                    </span>
                                    <span className='flex min-h-0 flex-1 items-center justify-between gap-2 px-[1.5%]'>
                                        <span className='min-w-0'>
                                            <span className='block truncate text-[clamp(11px,calc(var(--w)*0.052),16px)] leading-[1.15] font-semibold tracking-[-0.01em]'>{card.title}</span>
                                        </span>
                                        <span className='flex size-[clamp(22px,calc(var(--w)*0.1),36px)] flex-none items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-all duration-300 ring-inset group-hover/card:bg-coral group-hover/card:text-ink'>
                                            <ArrowUpRight className='size-[45%] transition-transform duration-300 group-hover/card:rotate-45' aria-hidden />
                                        </span>
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Copy sits in the middle of the ring, below the bottom edges of the neighbouring cards (~1.6 card widths down); stage height follows it */}
            {children && <div data-copy className='relative z-10 mx-auto cursor-auto select-text max-w-[min(100%,calc(var(--w)*2.8))] px-4'>{children}</div>}

            {/* Cursor-following "Drag" indicator (mouse only): dark disc flanked by two dots, centred on the pointer */}
            <span ref={pill} aria-hidden className='pointer-events-none absolute top-0 left-0 z-10 max-md:hidden'>
                <span className='flex scale-50 items-center gap-6 text-[16px] font-medium opacity-0 transition-[opacity,transform,gap] duration-300 ease-out group-data-[hover=true]/radial:scale-100 group-data-[hover=true]/radial:opacity-100 group-data-[dragging=true]/radial:scale-90 group-data-[dragging=true]/radial:gap-9'>
                    <span className='size-2.5 rounded-full bg-white' />
                    <span className='flex size-[92px] items-center justify-center rounded-full bg-white text-ink'>Drag</span>
                    <span className='size-2.5 rounded-full bg-white' />
                </span>
            </span>
        </div>
        </div>
    );
}
