import { type FocusEvent } from 'react';
/** How long a phone leaves the header and dock up after the last touch, key or focus. */
export declare const CHROME_IDLE_MS = 3000;
type AutoHideOptions = {
    /** Only a phone hides its chrome; everywhere else it always stays. */
    enabled: boolean;
    /** Something is open (a panel, a sheet, a menu): the chrome stays until it closes. */
    held: boolean;
    /** Visitors who prefer reduced motion never get moving chrome. */
    reducedMotion: boolean;
    idleMs?: number;
};
/**
 * Meet-style chrome for a phone: the header and dock fold away after a few idle seconds and return on any touch,
 * pointer move, key press or focus. They never hide while something is open, while focus sits inside them, or
 * when the visitor prefers reduced motion, and they stay in the accessibility tree while folded.
 */
export declare function useAutoHideChrome({ enabled, held, reducedMotion, idleMs, }: AutoHideOptions): {
    hidden: boolean;
    bind: {
        onPointerDownCapture: () => void;
        onPointerMoveCapture: () => void;
        onKeyDownCapture: () => void;
        onFocusCapture: (event: FocusEvent) => void;
        onBlurCapture: (event: FocusEvent) => void;
    };
};
export {};
