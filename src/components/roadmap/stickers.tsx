import { AppWindow, Bug, Compass, RocketLaunch, ShieldCheck, TreeStructure, type Icon } from '@phosphor-icons/react';
import type { StickerName } from './roadmap-data';

const ICONS: Record<StickerName, Icon> = {
    compass: Compass,
    blocks: TreeStructure,
    window: AppWindow,
    shield: ShieldCheck,
    bug: Bug,
    rocket: RocketLaunch,
};

/** Die-cut halo behind each icon, slightly different per sticker. */
const HALOS: Record<StickerName, string> = {
    compass: 'M32 3C50 2 62 14 61 32C60 51 48 62 31 61C14 60 3 49 3 31C3 15 15 4 32 3Z',
    blocks: 'M8 8C20 2 46 3 57 9C63 22 62 44 56 56C44 62 20 62 8 56C2 44 2 20 8 8Z',
    window: 'M6 10C20 3 46 4 59 10C63 24 63 42 58 54C44 61 20 61 6 54C1 42 1 24 6 10Z',
    shield: 'M32 2C44 6 56 7 60 9C62 30 58 50 32 62C6 50 2 30 4 9C8 7 20 6 32 2Z',
    bug: 'M32 3C48 3 61 15 61 32C61 49 48 61 32 61C16 61 3 49 3 32C3 15 16 3 32 3Z',
    rocket: 'M34 2C50 8 58 24 56 40C54 52 44 62 30 62C16 62 6 50 8 34C10 18 20 4 34 2Z',
};

/** Phosphor duotone icon on a hand-cut peach halo, so each skill reads as a sticker. */
export function Sticker({ name, className }: { name: StickerName; className?: string }) {
    const Glyph = ICONS[name];
    return (
        <span aria-hidden className={`relative inline-block ${className ?? ''}`}>
            <svg viewBox='0 0 64 64' className='absolute inset-0 size-full' focusable='false'>
                <path d={HALOS[name]} fill='#ffd8c6' stroke='#141414' strokeWidth={2.2} strokeLinejoin='round' />
            </svg>
            <Glyph weight='duotone' color='#141414' className='absolute inset-[14%] size-[72%]' />
        </span>
    );
}
