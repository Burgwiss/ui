import type { Meta, StoryObj } from '@storybook/react-vite';

import { ROOM_TILE_LABELS, roomCamera } from '../../lib/room.fixtures';
import { RoomHeader } from '../../organisms/RoomHeader';
import { RoomPanel } from '../../organisms/RoomPanel';
import { RoomTile } from '../../organisms/RoomTile';
import { RoomShell } from './RoomShell';

/** The dark room's page skeleton: header, stage, dock and one side panel. */
const meta: Meta<typeof RoomShell> = {
    title: 'Templates/RoomShell',
    component: RoomShell,
    parameters: { layout: 'fullscreen' },
    decorators: [
        (Story) => (
            <div className="room-dark h-[32rem]">
                <Story />
            </div>
        ),
    ],
};
export default meta;
type Story = StoryObj<typeof RoomShell>;

const stage = (
    <div className="grid size-full grid-cols-2 gap-2">
        <RoomTile name="Amira H." video={roomCamera(1)} labels={ROOM_TILE_LABELS} />
        <RoomTile name="Kwame O." video={roomCamera(2)} speaking labels={ROOM_TILE_LABELS} />
    </div>
);

/** Header, stage and a dock. */
export const OhnePanel: Story = {
    args: {
        header: <RoomHeader title="Deutsch B1" end={<time>10:24</time>} />,
        stage,
        toolbar: <div className="room-dock">Dock</div>,
    },
};

/** A panel docked beside stage and dock. */
export const MitPanel: Story = {
    args: {
        header: <RoomHeader title="Deutsch B1" />,
        stage,
        toolbar: <div className="room-dock">Dock</div>,
        panel: (
            <RoomPanel title="Chat" closeLabel="Schließen" onClose={() => {}}>
                Inhalt
            </RoomPanel>
        ),
    },
};
