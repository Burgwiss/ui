import { cameraFrame } from './meeting.fixtures';

/** Labels a RoomTile needs; stories pass them as props like an app would. */
export const ROOM_TILE_LABELS = {
    muted: 'Mikrofon aus',
    handRaised: (position?: number) =>
        position === undefined ? 'Hand gehoben' : `Meldung ${position}`,
};

/** A drawn camera picture for stories. */
export function roomCamera(seed: number) {
    return <img alt="" src={cameraFrame(250, seed)} />;
}
