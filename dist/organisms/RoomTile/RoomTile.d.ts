import type { CSSProperties, ReactNode } from 'react';
export type RoomTileReaction = {
    key: string | number;
    emoji: string;
    label: string;
};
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
export declare function RoomTile({ name, suffix, video, muted, speaking, handRaised, handPosition, reaction, badge, leading, calm, labels, style, className, }: RoomTileProps): import("react").JSX.Element;
