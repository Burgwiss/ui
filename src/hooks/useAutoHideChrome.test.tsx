import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { CHROME_IDLE_MS, useAutoHideChrome } from './useAutoHideChrome';

type Options = Parameters<typeof useAutoHideChrome>[0];

function Probe(options: Options) {
    const { hidden, bind } = useAutoHideChrome(options);
    return (
        <div data-testid="root" data-hidden={hidden} {...bind}>
            <div data-room-chrome="">
                <button type="button">In the dock</button>
            </div>
            <button type="button">On the stage</button>
        </div>
    );
}

const phone: Options = { enabled: true, held: false, reducedMotion: false };
const isHidden = () => screen.getByTestId('root').getAttribute('data-hidden') === 'true';
const idle = (milliseconds = CHROME_IDLE_MS) =>
    act(() => void vi.advanceTimersByTime(milliseconds));

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('useAutoHideChrome', () => {
    it('Given a phone, when nobody touches it for three seconds, then the chrome hides', () => {
        render(<Probe {...phone} />);
        idle(CHROME_IDLE_MS - 1);
        expect(isHidden()).toBe(false);
        idle(1);
        expect(isHidden()).toBe(true);
    });

    it('Given the chrome is hidden, when the stage is tapped, then it comes back and hides again after the idle time', () => {
        render(<Probe {...phone} />);
        idle();
        fireEvent.pointerDown(screen.getByTestId('root'));
        expect(isHidden()).toBe(false);
        idle();
        expect(isHidden()).toBe(true);
    });

    it('Given the chrome is hidden, when the pointer moves, then it comes back', () => {
        render(<Probe {...phone} />);
        idle();
        fireEvent.pointerMove(screen.getByTestId('root'));
        expect(isHidden()).toBe(false);
    });

    it('Given the chrome is hidden, when a key is pressed, then it comes back', () => {
        render(<Probe {...phone} />);
        idle();
        fireEvent.keyDown(screen.getByTestId('root'), { key: 'Tab' });
        expect(isHidden()).toBe(false);
    });

    it('Given the chrome is hidden, when focus moves anywhere, then it comes back for keyboard and screen-reader users', () => {
        render(<Probe {...phone} />);
        idle();
        act(() => screen.getByRole('button', { name: 'On the stage' }).focus());
        expect(isHidden()).toBe(false);
    });

    it('Given focus sits inside the dock, when the idle time passes, then the chrome stays', () => {
        render(<Probe {...phone} />);
        act(() => screen.getByRole('button', { name: 'In the dock' }).focus());
        idle(CHROME_IDLE_MS * 3);
        expect(isHidden()).toBe(false);
    });

    it('Given focus left the dock, when the idle time passes, then the chrome hides again', () => {
        render(<Probe {...phone} />);
        const dockButton = screen.getByRole('button', { name: 'In the dock' });
        act(() => dockButton.focus());
        act(() => dockButton.blur());
        idle();
        expect(isHidden()).toBe(true);
    });

    it('Given a panel or sheet is open, when the idle time passes, then the chrome stays', () => {
        render(<Probe {...phone} held />);
        idle(CHROME_IDLE_MS * 3);
        expect(isHidden()).toBe(false);
    });

    it('Given the panel closes, when the idle time passes after that, then the chrome hides', () => {
        const { rerender } = render(<Probe {...phone} held />);
        idle(CHROME_IDLE_MS * 2);
        rerender(<Probe {...phone} held={false} />);
        expect(isHidden()).toBe(false);
        idle();
        expect(isHidden()).toBe(true);
    });

    it('Given a visitor who prefers reduced motion, when the idle time passes, then the chrome stays', () => {
        render(<Probe {...phone} reducedMotion />);
        idle(CHROME_IDLE_MS * 3);
        expect(isHidden()).toBe(false);
    });

    it('Given a screen that is not a phone, when the idle time passes, then the chrome stays', () => {
        render(<Probe {...phone} enabled={false} />);
        idle(CHROME_IDLE_MS * 3);
        expect(isHidden()).toBe(false);
    });

    it('Given the chrome is hidden, when the phone turns wide, then it comes back', () => {
        const { rerender } = render(<Probe {...phone} />);
        idle();
        rerender(<Probe {...phone} enabled={false} />);
        expect(isHidden()).toBe(false);
    });
});
