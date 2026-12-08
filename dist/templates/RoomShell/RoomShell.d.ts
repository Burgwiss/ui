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
} & Pick<HTMLAttributes<HTMLDivElement>, 'onPointerDownCapture' | 'onPointerMoveCapture' | 'onKeyDownCapture' | 'onFocusCapture' | 'onBlurCapture'>;
/**
 * The room's page skeleton, from the room theme: a header, the stage with its dock underneath, and one side panel
 * that docks beside both. A sibling of the MeetingRoom template for the dark room design: the panel runs the full height beside the dock and
 * a phone folds the chrome away. Needs `@burgwiss/ui/room.css` and a `.room-dark` ancestor.
 */
export declare function RoomShell({ header, notices, stage, overlay, prompt, toolbar, panel, chromeHidden, className, ...handlers }: RoomShellProps): import("react").JSX.Element;
export {};
