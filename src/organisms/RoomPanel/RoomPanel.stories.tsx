import type { Meta, StoryObj } from '@storybook/react-vite';

import { RoomPanel } from './RoomPanel';

/** One side panel of the room: heading, close button, scrolling body. */
const meta: Meta<typeof RoomPanel> = {
    title: 'Organisms/RoomPanel',
    component: RoomPanel,
    parameters: { layout: 'centered' },
    decorators: [
        (Story) => (
            <div className="room-dark h-80 w-[22.5rem] bg-[var(--room-stage)] p-4">
                <Story />
            </div>
        ),
    ],
};
export default meta;
type Story = StoryObj<typeof RoomPanel>;

/** With a heading and a close button. */
export const Standard: Story = {
    args: {
        title: 'Chat',
        closeLabel: 'Schließen',
        onClose: () => {},
        children: <p>Noch keine Nachrichten.</p>,
    },
};

/** The content brings its own heading: only a screen reader hears the title. */
export const OhneKopf: Story = {
    args: {
        title: 'Meldungen',
        closeLabel: 'Schließen',
        onClose: () => {},
        plain: true,
        children: <p>Eigene Karte.</p>,
    },
};
