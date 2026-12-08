import { GraduationCap, Hand, MicOff } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';

import { SpeakingBars } from '../../atoms/SpeakingBars';
import { cn } from '../../lib/cn';
import { getInitials } from '../../lib/initials';

export type RoomTileReaction = { key: string | number; emoji: string; label: string };

export type RoomTileLabels = {
    /** Read after the name when the microphone is off. */
    muted: string;
    /** The raised-hand badge, given the queue position when known. */
    handRaised: (position?: number) => string;
};

export type RoomTileProps = {
    name: string;
    /** Quieter text after the name: "(du)". */
    suffix?: string | undefined;
    /** The camera picture (a `<video>`); leave out while the camera is off and the initials show. */
    video?: ReactNode;
    /** Unknown (reconnecting) leaves it undefined. */
    muted?: boolean | undefined;
    speaking?: boolean;
    handRaised?: boolean;
    handPosition?: number | undefined;
    reaction?: RoomTileReaction | null | undefined;
    /** Role text after the name: "Leitung". */
    badge?: string | undefined;
    /** The person leads the lesson: a graduation cap in the name pill. */
    leading?: boolean;
    /** One big tile: no ring around it, the dot in the name pill says who speaks. */
    calm?: boolean;
    labels: RoomTileLabels;
    style?: CSSProperties | undefined;
    className?: string | undefined;
};

/**
 * One person in the room, drawn from the room theme tokens (SPEC D1): picture or initials, a scrim under the name,
 * a glass name pill, and inset rings for speaking and raised hands. Needs the room styles (`@burgwiss/ui/room.css`) and
 * a `.room-dark` ancestor.
 */
export function RoomTile({
    name,
    suffix,
    video,
    muted,
    speaking = false,
    handRaised = false,
    handPosition,
    reaction,
    badge,
    leading = false,
    calm = false,
    labels,
    style,
    className,
}: RoomTileProps) {
    const hasVideo = Boolean(video);
    return (
        <figure
            style={style}
            data-speaking={speaking || undefined}
            data-hand={handRaised || undefined}
            data-calm={calm || undefined}
            data-camera={hasVideo ? 'on' : 'off'}
            className={cn('room-tile', className)}
        >
            {hasVideo ? (
                <div className="room-tile-media">{video}</div>
            ) : (
                <div className="room-tile-off">
                    <span aria-hidden="true" className="room-tile-initials">
                        {getInitials(name.replace(/\(.*?\)/gu, ''))}
                    </span>
                </div>
            )}
            {hasVideo && <div aria-hidden="true" className="room-tile-scrim" />}
            {handRaised && (
                <span className="room-tile-hand">
                    <Hand aria-hidden="true" />
                    {handPosition !== undefined && <span aria-hidden="true">{handPosition}</span>}
                    <span className="sr-only">{labels.handRaised(handPosition)}</span>
                </span>
            )}
            {reaction && (
                <span
                    key={reaction.key}
                    role="img"
                    aria-label={reaction.label}
                    className="room-tile-reaction"
                >
                    {reaction.emoji}
                </span>
            )}
            <figcaption className="room-tile-pill">
                {speaking && <SpeakingBars />}
                {muted && <MicOff aria-hidden="true" className="room-tile-muted" />}
                {leading && <GraduationCap aria-hidden="true" />}
                <span className="room-tile-name">
                    <b>{name}</b>
                    {suffix && <span> {suffix}</span>}
                    {badge && <span> · {badge}</span>}
                </span>
                {muted && <span className="sr-only">, {labels.muted}</span>}
            </figcaption>
        </figure>
    );
}
