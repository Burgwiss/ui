import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { RoomHeader } from '../../organisms/RoomHeader';
import { RoomShell } from './RoomShell';

function shell(props: Partial<Parameters<typeof RoomShell>[0]> = {}) {
    return (
        <RoomShell
            header={
                <RoomHeader
                    title="Deutsch B1"
                    subtitle="ABC-DEF-GHI"
                    status="Aufnahme"
                    end="10:24"
                />
            }
            stage={<p>Bühne</p>}
            toolbar={<p>Dock</p>}
            {...props}
        />
    );
}

describe('RoomShell', () => {
    it('Given header, stage and dock, when the shell draws, then the header comes first and the dock sits inside the stage column', () => {
        render(shell());
        expect(screen.getByRole('main')).toContainElement(screen.getByText('Dock'));
        expect(screen.getByRole('main')).toContainElement(screen.getByText('Bühne'));
        expect(screen.getByRole('main')).not.toContainElement(screen.getByRole('banner'));
    });

    it('Given a side panel, when the shell draws, then the panel sits beside the stage column, not inside it', () => {
        render(shell({ panel: <p>Seitenleiste</p> }));
        expect(screen.getByRole('main')).not.toContainElement(screen.getByText('Seitenleiste'));
    });

    it('Given no panel, when the shell draws, then there is no panel slot', () => {
        const { container } = render(shell());
        expect(container.querySelector('.room-panel-slot')).toBeNull();
    });

    it('Given the chrome is visible, when the shell draws, then neither row is marked hidden', () => {
        const { container } = render(shell());
        expect(container.querySelectorAll('[data-room-chrome][data-hidden]')).toHaveLength(0);
    });

    it('Given the chrome is hidden, when the shell draws, then header and dock fold but stay in the document for assistive technology', () => {
        const { container } = render(shell({ chromeHidden: true }));
        expect(container.querySelectorAll('[data-room-chrome][data-hidden]')).toHaveLength(2);
        expect(screen.getByText('Dock')).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Deutsch B1' })).toBeInTheDocument();
    });

    it('Given a notice and an overlay, when the shell draws, then both are shown around the stage', () => {
        render(shell({ notices: <p>Hinweis</p>, overlay: <p>Gäste</p> }));
        expect(screen.getByText('Hinweis')).toBeInTheDocument();
        expect(screen.getByText('Gäste')).toBeInTheDocument();
    });

    it('Given the header, when it draws, then the room code is read by assistive technology only', () => {
        render(shell());
        expect(screen.getByText('ABC-DEF-GHI')).toHaveClass('sr-only');
    });
});
