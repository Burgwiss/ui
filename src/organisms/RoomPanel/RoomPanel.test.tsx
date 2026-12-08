import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { RoomPanel } from './RoomPanel';

describe('RoomPanel', () => {
    it('Given a panel opens, when it mounts, then focus moves into it', () => {
        render(
            <RoomPanel title="Chat" closeLabel="Schließen" onClose={vi.fn()}>
                Inhalt
            </RoomPanel>,
        );
        expect(screen.getByRole('region', { name: 'Chat' })).toHaveFocus();
    });

    it('Given the close button, when it is pressed, then the panel asks to close', () => {
        const onClose = vi.fn();
        render(
            <RoomPanel title="Chat" closeLabel="Schließen" onClose={onClose}>
                Inhalt
            </RoomPanel>,
        );
        fireEvent.click(screen.getByRole('button', { name: 'Schließen' }));
        expect(onClose).toHaveBeenCalledOnce();
    });

    it('Given focus is in the panel, when Escape is pressed, then the panel asks to close', () => {
        const onClose = vi.fn();
        render(
            <RoomPanel title="Chat" closeLabel="Schließen" onClose={onClose}>
                Inhalt
            </RoomPanel>,
        );
        fireEvent.keyDown(screen.getByRole('region', { name: 'Chat' }), { key: 'Escape' });
        expect(onClose).toHaveBeenCalledOnce();
    });

    it('Given a menu inside the panel handled Escape, when the event arrives, then the panel stays open', () => {
        const onClose = vi.fn();
        render(
            <RoomPanel title="Chat" closeLabel="Schließen" onClose={onClose}>
                <button type="button">Menü</button>
            </RoomPanel>,
        );
        const menu = screen.getByRole('button', { name: 'Menü' });
        // Menus and dialogs listen natively and stop the event themselves.
        menu.addEventListener('keydown', (event) => event.preventDefault());
        fireEvent.keyDown(menu, { key: 'Escape' });
        expect(onClose).not.toHaveBeenCalled();
    });

    it('Given a plain panel, when it draws, then the title is for screen readers only and there is no close button', () => {
        render(
            <RoomPanel plain title="Chat" closeLabel="Schließen" onClose={vi.fn()}>
                Inhalt
            </RoomPanel>,
        );
        expect(screen.getByRole('heading', { name: 'Chat' })).toHaveClass('sr-only');
        expect(screen.queryByRole('button', { name: 'Schließen' })).not.toBeInTheDocument();
    });
});
