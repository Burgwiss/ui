import type { Meta, StoryObj } from '@storybook/react-vite';

import { ROOM_TILE_LABELS, roomCamera } from '../../lib/room.fixtures';
import { RoomTile, type RoomTileProps } from './RoomTile';

function Stage(props: Partial<RoomTileProps>) {
    return (
        <div className="room-dark bg-[var(--room-stage)] p-4">
            <div className="w-[26rem] max-w-full" style={{ aspectRatio: '16 / 9' }}>
                <RoomTile
                    name="Amira H."
                    video={roomCamera(1)}
                    labels={ROOM_TILE_LABELS}
                    className="size-full"
                    {...props}
                />
            </div>
        </div>
    );
}

/** One person in the dark room: picture, scrim, glass name pill and inset rings. */
const meta: Meta<typeof RoomTile> = {
    title: 'Organisms/RoomTile',
    component: RoomTile,
    parameters: { layout: 'centered' },
};
export default meta;
type Story = StoryObj<typeof RoomTile>;

/** Camera on. */
export const KameraAn: Story = { render: () => <Stage /> };

/** Camera off: initials on a quiet surface, no scrim. */
export const KameraAus: Story = { render: () => <Stage video={undefined} /> };

/** Speaking: accent ring and the moving bars in the pill. */
export const Spricht: Story = { render: () => <Stage speaking /> };

/** Muted: a quiet mic-off glyph left of the name, never red. */
export const Stumm: Story = { render: () => <Stage muted /> };

/** Hand raised: amber ring and the queue number. */
export const Gemeldet: Story = { render: () => <Stage handRaised handPosition={2} /> };

/** The person leading: a graduation cap and a role text. */
export const Leitung: Story = {
    render: () => <Stage name="Frau Berger" suffix="(du)" badge="Leitung" leading muted />,
};
