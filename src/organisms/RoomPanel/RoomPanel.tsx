import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Button } from '../../atoms/Button';
import { cn } from '../../lib/cn';

type RoomPanelProps = {
    title: string;
    closeLabel: string;
    onClose: () => void;
    children: ReactNode;
    /** The content brings its own heading and frame (the teacher card): only the screen reader hears the title. */
    plain?: boolean;
    /** No padding, for content that brings its own (a message list). */
    flush?: boolean;
};

/**
 * One side panel of the room: heading, close button, scrolling body. Escape closes it and focus moves into it on
 * open; returning focus to the dock button that opened it is the page's job.
 */
export function RoomPanel({
    title,
    closeLabel,
    onClose,
    children,
    plain = false,
    flush = false,
}: RoomPanelProps) {
    const titleId = useId();
    const section = useRef<HTMLElement>(null);
    const close = useRef(onClose);
    useEffect(() => {
        close.current = onClose;
    });
    useEffect(() => {
        const element = section.current;
        if (!element) return;
        element.focus();
        // Escape closes the panel, but not a menu or dialog opened from it: those stop the event themselves.
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && !event.defaultPrevented) {
                event.stopPropagation();
                close.current();
            }
        };
        element.addEventListener('keydown', onKey);
        return () => element.removeEventListener('keydown', onKey);
    }, []);
    return (
        <section ref={section} tabIndex={-1} aria-labelledby={titleId} className="room-panel">
            <div className={cn('room-panel-head', plain && 'room-panel-head-plain')}>
                <h2 id={titleId} className={plain ? 'sr-only' : 'room-panel-title'}>
                    {title}
                </h2>
                {!plain && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={closeLabel}
                        onClick={onClose}
                    >
                        <X aria-hidden="true" />
                    </Button>
                )}
            </div>
            <div
                className={cn(
                    'room-panel-body',
                    flush && 'room-panel-body-flush',
                    plain && 'room-panel-body-teacher',
                )}
            >
                {children}
            </div>
        </section>
    );
}
