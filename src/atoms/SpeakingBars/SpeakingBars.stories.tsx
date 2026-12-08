import type { Meta, StoryObj } from '@storybook/react-vite';

import { SpeakingBars } from './SpeakingBars';

/** Three small bars that move while someone speaks. */
const meta: Meta<typeof SpeakingBars> = {
    title: 'Atoms/SpeakingBars',
    component: SpeakingBars,
    decorators: [
        (Story) => (
            <div className="room-dark bg-[var(--room-stage)] p-4">
                <Story />
            </div>
        ),
    ],
};
export default meta;
type Story = StoryObj<typeof SpeakingBars>;

/** Moving, unless the visitor prefers reduced motion. */
export const Standard: Story = {};
