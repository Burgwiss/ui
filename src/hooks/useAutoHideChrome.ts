import { useCallback, useEffect, useRef, useState, type FocusEvent } from 'react';

/** How long a phone leaves the header and dock up after the last touch, key or focus. */
export const CHROME_IDLE_MS = 3000;

type AutoHideOptions = {
    /** Only a phone hides its chrome; everywhere else it always stays. */
    enabled: boolean;
    /** Something is open (a panel, a sheet, a menu): the chrome stays until it closes. */
    held: boolean;
    /** Visitors who prefer reduced motion never get moving chrome. */
    reducedMotion: boolean;
    idleMs?: number;
};

function insideChrome(target: EventTarget | null) {
    return target instanceof Element && target.closest('[data-room-chrome]') !== null;
}

/**
 * Meet-style chrome for a phone: the header and dock fold away after a few idle seconds and return on any touch,
 * pointer move, key press or focus. They never hide while something is open, while focus sits inside them, or
 * when the visitor prefers reduced motion, and they stay in the accessibility tree while folded.
 */
export function useAutoHideChrome({
    enabled,
    held,
    reducedMotion,
    idleMs = CHROME_IDLE_MS,
}: AutoHideOptions) {
    const [hidden, setHidden] = useState(false);
    const focusInside = useRef(false);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const mayHide = enabled && !held && !reducedMotion;

    const arm = useCallback(() => {
        clearTimeout(timer.current);
        if (!mayHide || focusInside.current) return;
        timer.current = setTimeout(() => setHidden(true), idleMs);
    }, [mayHide, idleMs]);

    const reveal = useCallback(() => {
        setHidden(false);
        arm();
    }, [arm]);

    // When hiding stops being allowed the chrome comes back: adjusted while rendering, not in an effect.
    const [mayHidePrevious, setMayHidePrevious] = useState(mayHide);
    if (mayHidePrevious !== mayHide) {
        setMayHidePrevious(mayHide);
        if (!mayHide) setHidden(false);
    }

    useEffect(() => {
        arm();
        return () => clearTimeout(timer.current);
    }, [mayHide, arm]);

    const bind = {
        onPointerDownCapture: () => reveal(),
        onPointerMoveCapture: () => {
            if (hidden) reveal();
        },
        onKeyDownCapture: () => reveal(),
        onFocusCapture: (event: FocusEvent) => {
            focusInside.current = insideChrome(event.target);
            reveal();
        },
        onBlurCapture: (event: FocusEvent) => {
            if (!insideChrome(event.relatedTarget)) focusInside.current = false;
            arm();
        },
    };
    return { hidden: hidden && mayHide, bind };
}
