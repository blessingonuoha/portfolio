/** Eight curved blades, drawn as one group so the 30% orange never darkens where blades overlap. */
export function Pinwheel({ className }: { className?: string }) {
    return (
        <svg viewBox='-150 -150 300 300' className={className} aria-hidden fill='none'>
            <g stroke='#ff5a1f' strokeWidth='46' strokeLinecap='butt' opacity='0.3'>
                {Array.from({ length: 8 }, (_, i) => (
                    <path key={i} transform={`rotate(${i * 45})`} d='M0 -14 C0 -62 28 -88 78 -88' />
                ))}
            </g>
        </svg>
    );
}
