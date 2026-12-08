import { type ReactNode } from 'react';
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
export declare function RoomPanel({ title, closeLabel, onClose, children, plain, flush, }: RoomPanelProps): import("react").JSX.Element;
export {};
