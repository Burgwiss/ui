import type { Meta, StoryObj } from '@storybook/react-vite';

import { RoomHeader } from './RoomHeader';

/** The room's slim top bar on the dark stage. */
const meta: Meta<typeof RoomHeader> = {
    title: 'Organisms/RoomHeader',
    component: RoomHeader,
    parameters: { layout: 'fullscreen' },
    decorators: [
        (Story) => (
            <div className="room-dark bg-[var(--room-stage)] text-[var(--room-text)]">
                <Story />
            </div>
        ),
    ],
};
export default meta;
type Story = StoryObj<typeof RoomHeader>;

/** Title, recording state and the clock. */
export const Kopfzeile: Story = {
    args: {
        title: 'Deutsch B1 · Lektion 7',
        subtitle: 'ABC-DEF-GHI',
        status: <span data-state="recording">Aufnahme läuft</span>,
        end: <time>10:24</time>,
    },
};

/** Only a title. */
export const NurTitel: Story = { args: { title: 'Sprechstunde' } };
