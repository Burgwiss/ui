import { cn } from '../../lib/cn';
import type { HTMLAttributes, ReactNode } from 'react';

type RoomShellProps = {
    header: ReactNode;
    notices?: ReactNode;
    stage: ReactNode;
    /** Floats over the stage's top end corner. */
    overlay?: ReactNode;
    /** A prompt just above the dock, e.g. an open poll. */
    prompt?: ReactNode;
    toolbar: ReactNode;
    /** The one open side panel: docked beside the stage on desktop, a bottom sheet below. */
    panel?: ReactNode;
    /** A phone folds the header and dock away while idle. */
    chromeHidden?: boolean;
    className?: string;
} & Pick<
    HTMLAttributes<HTMLDivElement>,
    | 'onPointerDownCapture'
    | 'onPointerMoveCapture'
    | 'onKeyDownCapture'
    | 'onFocusCapture'
    | 'onBlurCapture'
>;

// A chrome row folds to zero height: the stage grows into it instead of hiding behind it.
function Chrome({ hidden, children }: { hidden: boolean; children: ReactNode }) {
    return (
        <div data-room-chrome="" data-hidden={hidden || undefined} className="room-chrome">
            <div className="room-chrome-inner">{children}</div>
        </div>
    );
}

/**
 * The room's page skeleton, from the room theme: a header, the stage with its dock underneath, and one side panel
 * that docks beside both. A sibling of the MeetingRoom template for the dark room design: the panel runs the full height beside the dock and
 * a phone folds the chrome away. Needs `@burgwiss/ui/room.css` and a `.room-dark` ancestor.
 */
export function RoomShell({
    header,
    notices,
    stage,
    overlay,
    prompt,
    toolbar,
    panel,
    chromeHidden = false,
    className,
    ...handlers
}: RoomShellProps) {
    return (
        <div {...handlers} className={cn('room-shell', className)}>
            <Chrome hidden={chromeHidden}>{header}</Chrome>
            <div className="room-body">
                <main className="room-main">
                    {notices && <div className="room-notices">{notices}</div>}
                    <div className="room-stage">
                        {stage}
                        {overlay && <div className="room-overlay">{overlay}</div>}
                    </div>
                    {prompt && <div className="room-prompt">{prompt}</div>}
                    <Chrome hidden={chromeHidden}>{toolbar}</Chrome>
                </main>
                {panel && <div className="room-panel-slot">{panel}</div>}
            </div>
        </div>
    );
}
