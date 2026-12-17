/**
 * Page shell for every route except the home page: cream background in place of white, and the `--soft` card fill warmed
 * to match so cards blend in. Sections that set their own background (ink, #222, the CTA panel) are unaffected.
 */
export function CreamPage({ children }: { children: React.ReactNode }) {
    return <div className='flex flex-1 flex-col bg-[#fbf1ea] [--soft:#f6e6db]'>{children}</div>;
}
