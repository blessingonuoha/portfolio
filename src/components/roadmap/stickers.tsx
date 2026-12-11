import type { StickerName } from './roadmap-data';

const INK = '#141414';
const CORAL = '#ff7a52';
const PEACH = '#ffd8c6';
const CREAM = '#fff6f0';

/** Die-cut halo behind each sticker, slightly different per sticker. */
const HALOS: Record<StickerName, string> = {
    compass: 'M32 3C50 2 62 14 61 32C60 51 48 62 31 61C14 60 3 49 3 31C3 15 15 4 32 3Z',
    blocks: 'M8 8C20 2 46 3 57 9C63 22 62 44 56 56C44 62 20 62 8 56C2 44 2 20 8 8Z',
    window: 'M6 10C20 3 46 4 59 10C63 24 63 42 58 54C44 61 20 61 6 54C1 42 1 24 6 10Z',
    shield: 'M32 2C44 6 56 7 60 9C62 30 58 50 32 62C6 50 2 30 4 9C8 7 20 6 32 2Z',
    bug: 'M32 3C48 3 61 15 61 32C61 49 48 61 32 61C16 61 3 49 3 32C3 15 16 3 32 3Z',
    rocket: 'M34 2C50 8 58 24 56 40C54 52 44 62 30 62C16 62 6 50 8 34C10 18 20 4 34 2Z',
};

function Art({ name }: { name: StickerName }) {
    const stroke = { stroke: INK, strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
    switch (name) {
        case 'compass':
            return (
                <g {...stroke}>
                    <circle cx='32' cy='32' r='20' fill={CORAL} />
                    <circle cx='32' cy='32' r='14' fill={CREAM} strokeWidth={1.6} />
                    <path d='M32 12v4M32 48v4M12 32h4M48 32h4' />
                    <path d='M40 24L35 35L24 40L29 29Z' fill={INK} />
                    <circle cx='32' cy='32' r='2' fill={CREAM} stroke='none' />
                </g>
            );
        case 'blocks':
            return (
                <g {...stroke}>
                    <rect x='10' y='36' width='22' height='18' rx='4' fill={CORAL} />
                    <rect x='33' y='36' width='22' height='18' rx='4' fill={CREAM} />
                    <rect x='21' y='13' width='22' height='20' rx='4' fill={CORAL} />
                    <path d='M26 21h12M26 26h7' strokeWidth={1.8} />
                    <path d='M17 45h9M39 45h10' strokeWidth={1.8} />
                </g>
            );
        case 'window':
            return (
                <g {...stroke}>
                    <rect x='9' y='14' width='46' height='36' rx='6' fill={CREAM} />
                    <path d='M9 24h46' />
                    <circle cx='16' cy='19' r='1.6' fill={INK} stroke='none' />
                    <circle cx='22' cy='19' r='1.6' fill={INK} stroke='none' />
                    <rect x='15' y='29' width='14' height='15' rx='2' fill={CORAL} />
                    <path d='M34 31h14M34 36h10M34 41h12' strokeWidth={1.8} />
                    <path d='M43 38l10 12l-5 -1l-3 5Z' fill={INK} strokeWidth={1.2} />
                </g>
            );
        case 'shield':
            return (
                <g {...stroke}>
                    <path d='M32 8L52 15V31C52 43 43 52 32 57C21 52 12 43 12 31V15Z' fill={CORAL} />
                    <path d='M32 14L46 19V31C46 40 40 46 32 50C24 46 18 40 18 31V19Z' fill={CREAM} strokeWidth={1.6} />
                    <path d='M24 31L30 37L41 25' strokeWidth={3.2} />
                </g>
            );
        case 'bug':
            return (
                <g {...stroke}>
                    <path d='M26 14L22 8M38 14L42 8' />
                    <ellipse cx='32' cy='34' rx='13' ry='17' fill={CORAL} />
                    <path d='M19 22C24 14 40 14 45 22Z' fill={CREAM} strokeWidth={1.8} />
                    <path d='M32 22V51' strokeWidth={1.8} />
                    <path d='M19 30H9M19 38H8M20 46L11 52M45 30H55M45 38H56M44 46L53 52' />
                    <circle cx='26' cy='36' r='2' fill={INK} stroke='none' />
                    <circle cx='38' cy='42' r='2' fill={INK} stroke='none' />
                </g>
            );
        case 'rocket':
            return (
                <g {...stroke}>
                    <path d='M32 6C42 14 45 27 43 42H21C19 27 22 14 32 6Z' fill={CORAL} />
                    <circle cx='32' cy='26' r='6' fill={CREAM} />
                    <path d='M21 34L11 44L21 42ZM43 34L53 44L43 42Z' fill={CREAM} strokeWidth={2} />
                    <path d='M26 42C27 50 30 55 32 58C34 55 37 50 38 42' fill={PEACH} strokeWidth={2} />
                </g>
            );
    }
}

/** Die-cut sticker: peach halo + coral/cream body with ink linework. */
export function Sticker({ name, className }: { name: StickerName; className?: string }) {
    return (
        <svg viewBox='0 0 64 64' aria-hidden focusable='false' className={className}>
            <path d={HALOS[name]} fill={PEACH} />
            <Art name={name} />
        </svg>
    );
}
