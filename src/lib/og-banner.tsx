import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SITE } from '@/lib/content';

// Shared Open Graph / Twitter banner. Imported by the `opengraph-image` and `twitter-image` file conventions.
// Minimalist, type-only layout in the site's brand palette and Satoshi.

export const alt = `${SITE.name} — ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Brand palette (mirrors globals.css).
const INK = '#141414';
const CORAL = '#ff7a52';
const CREAM = '#fbf1ea';
const GRAY = '#6b6a73';
const DOMAIN = 'portfolio.blessingonuoha.dev';

const font = (file: string) => readFile(join(process.cwd(), 'src/fonts', file));

export default async function Image() {
    const [regular, medium, bold] = await Promise.all([
        font('Satoshi-Regular.ttf'),
        font('Satoshi-Medium.ttf'),
        font('Satoshi-Bold.ttf'),
    ]);

    return new ImageResponse(
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: CREAM, color: INK, fontFamily: 'Satoshi' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, fontWeight: 500, color: GRAY }}>
                <div style={{ width: 14, height: 14, borderRadius: 999, background: CORAL }} />
                Portfolio
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', fontSize: 132, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1 }}>{SITE.name}</div>
                <div style={{ display: 'flex', fontSize: 56, fontWeight: 500, letterSpacing: '-0.02em', color: CORAL, marginTop: 14 }}>{SITE.role}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', height: 2, background: 'rgba(20,20,20,0.12)' }} />
                <div style={{ display: 'flex', marginTop: 28, fontSize: 28, fontWeight: 500 }}>{DOMAIN}</div>
            </div>
        </div>,
        {
            ...size,
            fonts: [
                { name: 'Satoshi', data: regular, weight: 400, style: 'normal' },
                { name: 'Satoshi', data: medium, weight: 500, style: 'normal' },
                { name: 'Satoshi', data: bold, weight: 700, style: 'normal' },
            ],
        },
    );
}
