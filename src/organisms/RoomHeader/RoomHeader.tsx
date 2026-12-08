import type { ReactNode } from 'react';

type RoomHeaderProps = {
    title: string;
    /** The room code: kept for assistive technology, the approved design does not show it. */
    subtitle?: ReactNode;
    /** Recording pill and lecture badge, beside the title. */
    status?: ReactNode;
    /** Clock, planned end and head count. */
    end?: ReactNode;
};

/** The room's top bar: title and recording state on the start side, clock and head count on the end side. */
export function RoomHeader({ title, subtitle, status, end }: RoomHeaderProps) {
    return (
        <header className="room-header">
            <h1 className="room-title">{title}</h1>
            {subtitle && <span className="sr-only">{subtitle}</span>}
            {status && <div className="room-status">{status}</div>}
            {end && <div className="room-meta">{end}</div>}
        </header>
    );
}
