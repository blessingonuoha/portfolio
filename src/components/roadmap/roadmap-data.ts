export type StickerName = 'compass' | 'blocks' | 'window' | 'shield' | 'bug' | 'rocket';

export type RoadmapSkill = {
    id: string;
    before: string;
    after: string;
    caption: string;
    sticker: StickerName;
    /** Where the "see it in action" link goes — always a real page on this site. */
    href: string;
    cta: string;
};

/** Core skills of a product engineer, in the order the road reaches them. */
export const ROADMAP_SKILLS: RoadmapSkill[] = [
    {
        id: 'product-thinking',
        href: '/about',
        cta: 'Read my story',
        before: 'Product',
        after: 'Thinking',
        sticker: 'compass',
        caption: 'Start from the user problem, not the framework.',
    },
    {
        id: 'system-design',
        href: '/services/fullstack-products',
        cta: 'Full-stack products',
        before: 'System',
        after: 'Design',
        sticker: 'blocks',
        caption: 'Boundaries and data flow that survive the roadmap.',
    },
    {
        id: 'frontend-craft',
        href: '/services/frontend-engineering',
        cta: 'Frontend services',
        before: 'Frontend',
        after: 'Craft',
        sticker: 'window',
        caption: 'Fast, accessible interfaces in React, Next.js and TypeScript.',
    },
    {
        id: 'web3-security',
        href: '/projects/jamit',
        cta: 'See Jamit',
        before: 'Web3',
        after: '& Security',
        sticker: 'shield',
        caption: 'Wallets, contracts and audits — 98% fewer vulnerabilities on Jamit.',
    },
    {
        id: 'testing-quality',
        href: '/projects/awujo',
        cta: 'See Awujo',
        before: 'Testing',
        after: '& Quality',
        sticker: 'bug',
        caption: 'Playwright, Jest and Vitest keep shipping boring.',
    },
    {
        id: 'ship-and-learn',
        href: '/contact',
        cta: 'Ship yours with me',
        before: 'Ship',
        after: '& Learn',
        sticker: 'rocket',
        caption: 'Release, measure with real analytics, then iterate.',
    },
];

/* ------------------------------------------------------------------
   Road geometry. Cubic segments are sampled in plain JS so positions
   (labels, marker, reveal thresholds) never depend on DOM measurement:
   it renders identically on the server and the client.
   ------------------------------------------------------------------ */

type Pt = { x: number; y: number; l: number; w: number };
export type Road = { d: string; pts: Pt[]; total: number; totalW: number };

/**
 * `w` is a scroll "weight": downward travel counts fully, sideways travel
 * counts less, so the marker keeps pace with the viewport instead of racing
 * around loops or crawling through long horizontal passes.
 */
function buildRoad(start: [number, number], segs: number[][]): Road {
    const N = 120;
    const pts: Pt[] = [{ x: start[0], y: start[1], l: 0, w: 0 }];
    let [px, py] = start;
    let L = 0;
    let W = 0;
    let d = `M${px} ${py}`;
    for (const [x1, y1, x2, y2, x3, y3] of segs) {
        d += ` C${x1} ${y1} ${x2} ${y2} ${x3} ${y3}`;
        for (let k = 1; k <= N; k++) {
            const t = k / N;
            const u = 1 - t;
            const x = u * u * u * px + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3;
            const y = u * u * u * py + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
            const prev = pts[pts.length - 1];
            L += Math.hypot(x - prev.x, y - prev.y);
            W += Math.max(y - prev.y, 0) + 0.45 * Math.abs(x - prev.x);
            pts.push({ x, y, l: L, w: W });
        }
        px = x3;
        py = y3;
    }
    return { d, pts, total: L, totalW: W };
}

function indexAt(pts: Pt[], key: 'l' | 'w', target: number) {
    let lo = 0;
    let hi = pts.length - 1;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (pts[mid][key] < target) lo = mid + 1;
        else hi = mid;
    }
    return Math.max(1, lo);
}

/** Position and heading (radians) at arc-length fraction f ∈ [0, 1]. */
export function sampleRoad(road: Road, f: number) {
    const target = Math.min(1, Math.max(0, f)) * road.total;
    const i = indexAt(road.pts, 'l', target);
    const a = road.pts[i - 1];
    const b = road.pts[i];
    const k = (target - a.l) / (b.l - a.l || 1);
    return {
        x: a.x + (b.x - a.x) * k,
        y: a.y + (b.y - a.y) * k,
        angle: Math.atan2(b.y - a.y, b.x - a.x),
    };
}

/** Scroll-weight fraction at arc-length fraction f (inverse of fractionAtWeight). */
export function weightAtFraction(road: Road, f: number) {
    const target = Math.min(1, Math.max(0, f)) * road.total;
    const i = indexAt(road.pts, 'l', target);
    const a = road.pts[i - 1];
    const b = road.pts[i];
    const k = (target - a.l) / (b.l - a.l || 1);
    return (a.w + (b.w - a.w) * k) / road.totalW;
}

/** Arc-length fraction for a scroll-weight fraction wf ∈ [0, 1]. */
export function fractionAtWeight(road: Road, wf: number) {
    const target = Math.min(1, Math.max(0, wf)) * road.totalW;
    const i = indexAt(road.pts, 'w', target);
    const a = road.pts[i - 1];
    const b = road.pts[i];
    const k = (target - a.w) / (b.w - a.w || 1);
    return (a.l + (b.l - a.l) * k) / road.total;
}

/** Arc-length fraction of the road point closest to (x, y). */
function nearestFraction(road: Road, x: number, y: number) {
    let best = 0;
    let bestD = Infinity;
    for (const p of road.pts) {
        const d = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (d < bestD) {
            bestD = d;
            best = p.l;
        }
    }
    return best / road.total;
}

export type NodeSpec = {
    /** label block centre, in viewBox units */
    x: number;
    y: number;
    tilt: number;
    /** arc-length fraction at which the skill reveals */
    at: number;
};

/** spec: [x, y, tilt, revealX, revealY] — reveal when the road nears (revealX, revealY). */
function nodes(road: Road, spec: [number, number, number, number, number][]): NodeSpec[] {
    return spec.map(([x, y, tilt, rx, ry]) => ({ x, y, tilt, at: nearestFraction(road, rx, ry) }));
}

/**
 * A snaking road: horizontal passes joined by U-turns, with optional lasso
 * loops on chosen turns. Pass i runs right when i is even, left when odd.
 */
function snake(o: {
    y0: number;
    gap: number;
    passes: number;
    xl: number;
    xr: number;
    bulge: number;
    loops: number[];
    loopScale: number;
}): { start: [number, number]; segs: number[][] } {
    const { y0, gap, passes, xl, xr, bulge: B, loops, loopScale: s } = o;
    const segs: number[][] = [];
    let x = xl;
    let y = y0;
    let dir = 1;
    for (let i = 0; i < passes; i++) {
        const x1 = dir > 0 ? xr : xl;
        const wv = (i % 2 ? -1 : 1) * gap * 0.07;
        segs.push([x + (x1 - x) / 3, y + wv, x + (2 * (x1 - x)) / 3, y - wv, x1, y]);
        x = x1;
        if (i === passes - 1) break;
        const out = dir; // the turn bulges the way we were heading
        if (loops.includes(i)) {
            const qx = x + out * B * 0.8;
            const qy = y + gap * 0.2;
            segs.push([x + out * B * 0.7, y, x + out * B * 0.85, y + gap * 0.08, qx, qy]);
            // lasso: heading south, bulging back toward the interior of the road
            segs.push([
                qx - out * 150 * s,
                qy + 250 * s,
                qx - out * 150 * s,
                qy - 150 * s,
                qx,
                qy + 100 * s,
            ]);
            segs.push([qx + out * B * 0.05, qy + 100 * s + gap * 0.25, x + out * B * 0.5, y + gap, x, y + gap]);
        } else {
            segs.push([x + out * B, y, x + out * B, y + gap, x, y + gap]);
        }
        y += gap;
        dir = -dir;
    }
    return { start: [xl, y0], segs };
}

export type Layout = {
    vw: number;
    vh: number;
    stroke: number;
    road: Road;
    nodes: NodeSpec[];
    /** font sizes in cqw (container query width units) */
    labelCqw: number;
    captionCqw: number;
    captionMaxCqw: number;
};

/* Desktop: six passes, 500 units apart. Each band between two passes holds one
   skill, so labels never share space with each other or with the road. */
const D = snake({ y0: 150, gap: 500, passes: 6, xl: 270, xr: 1330, bulge: 280, loops: [1, 2, 4], loopScale: 1.3 });
const desktopRoad = buildRoad(D.start, D.segs);
const bandY = (i: number) => 150 + 500 * i + 250;
const turnX = (i: number) => (i % 2 === 0 ? 1530 : 70);

export const DESKTOP: Layout = {
    vw: 1600,
    vh: 3150,
    stroke: 28,
    road: desktopRoad,
    labelCqw: 4,
    captionCqw: 1.22,
    captionMaxCqw: 26,
    nodes: nodes(desktopRoad, [
        [600, bandY(0), -3, turnX(0), bandY(0) - 200], // Product thinking
        [1000, bandY(1), 2, turnX(1), bandY(1) - 200], // System design
        [600, bandY(2), -2, turnX(2), bandY(2) - 200], // Frontend craft
        [1000, bandY(3), 3, turnX(3), bandY(3) - 200], // Web3 & security
        [600, bandY(4), -3, turnX(4), bandY(4) - 200], // Testing & quality
        [800, 2900, 2, 800, 2450], // Ship & learn
    ]),
};

const M = snake({ y0: 120, gap: 400, passes: 6, xl: 80, xr: 320, bulge: 70, loops: [], loopScale: 0.6 });
const mobileRoad = buildRoad(M.start, M.segs);
const mBand = (i: number) => 120 + 400 * i + 200;
const mTurn = (i: number) => (i % 2 === 0 ? 372 : 28);

export const MOBILE: Layout = {
    vw: 400,
    vh: 2520,
    stroke: 20,
    road: mobileRoad,
    labelCqw: 6.4,
    captionCqw: 3.4,
    captionMaxCqw: 66,
    nodes: nodes(mobileRoad, [
        [200, mBand(0), -2, mTurn(0), mBand(0) - 150],
        [200, mBand(1), 2, mTurn(1), mBand(1) - 150],
        [200, mBand(2), -2, mTurn(2), mBand(2) - 150],
        [200, mBand(3), 2, mTurn(3), mBand(3) - 150],
        [200, mBand(4), -2, mTurn(4), mBand(4) - 150],
        [200, 2330, 2, 200, 1970],
    ]),
};
