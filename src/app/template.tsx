/**
 * Opaque and stacked above the footer: the footer is sticky to the viewport bottom *behind* this wrapper (see site/footer.tsx),
 * so it appears to emerge from under the page as you reach the end.
 */
export default function Template({ children }: { children: React.ReactNode }) {
    return <div className='relative z-10 flex flex-1 flex-col bg-[#fbf1ea]'>{children}</div>;
}
