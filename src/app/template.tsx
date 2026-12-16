import { ViewTransition } from 'react';

/**
 * Re-mounts on every route change, so each new page plays the masked-window entrance (see "page-window" in globals.css).
 * One DOM node on purpose: every top-level child of a ViewTransition would otherwise get its own transition group.
 */
export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <ViewTransition enter='page-window' exit='none' default='none'>
            <div className='page-window-root flex flex-1 flex-col'>{children}</div>
        </ViewTransition>
    );
}
