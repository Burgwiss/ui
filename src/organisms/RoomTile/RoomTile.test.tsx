import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { RoomTile } from './RoomTile';

const labels = {
    muted: 'Mikrofon aus',
    handRaised: (position?: number) =>
        position === undefined ? 'Hand gehoben' : `Meldung ${position}`,
};

describe('RoomTile', () => {
    it('Given the camera is off, when the tile draws, then the initials show and there is no scrim', () => {
        const { container } = render(<RoomTile name="Günter S." labels={labels} />);
        expect(screen.getByText('GS')).toBeInTheDocument();
        expect(container.querySelector('.room-tile-scrim')).toBeNull();
        expect(screen.getByRole('figure')).toHaveAttribute('data-camera', 'off');
    });

    it('Given a camera picture, when the tile draws, then the picture sits under a scrim', () => {
        const { container } = render(
            <RoomTile
                name="Lena K."
                video={
                    <video>
                        <track kind="captions" />
                    </video>
                }
                labels={labels}
            />,
        );
        expect(container.querySelector('.room-tile-media video')).not.toBeNull();
        expect(container.querySelector('.room-tile-scrim')).not.toBeNull();
    });

    it('Given somebody speaks, when the tile draws, then the ring flag and the dot with moving bars show', () => {
        render(<RoomTile name="Kwame O." speaking labels={labels} />);
        expect(screen.getByRole('figure')).toHaveAttribute('data-speaking', 'true');
        expect(screen.getByTestId('speaking-bars')).toBeInTheDocument();
    });

    it('Given nobody speaks, when the tile draws, then there is no dot', () => {
        render(<RoomTile name="Kwame O." labels={labels} />);
        expect(screen.queryByTestId('speaking-bars')).not.toBeInTheDocument();
    });

    it('Given a raised hand at place two, when the tile draws, then the badge shows 2 and a screen reader hears the place', () => {
        render(<RoomTile name="Amira H." handRaised handPosition={2} labels={labels} />);
        expect(screen.getByRole('figure')).toHaveAttribute('data-hand', 'true');
        expect(screen.getByText('Meldung 2')).toHaveClass('sr-only');
        expect(screen.getByText('2')).toHaveAttribute('aria-hidden', 'true');
    });

    it('Given a muted microphone, when the tile draws, then a quiet glyph shows and the state is read out', () => {
        const { container } = render(<RoomTile name="Peter W." muted labels={labels} />);
        expect(container.querySelector('.room-tile-muted')).not.toBeNull();
        expect(screen.getByText(/Mikrofon aus/u)).toHaveClass('sr-only');
    });

    it('Given the microphone state is unknown, when the tile draws, then no glyph shows', () => {
        const { container } = render(<RoomTile name="Peter W." labels={labels} />);
        expect(container.querySelector('.room-tile-muted')).toBeNull();
    });

    it('Given the viewer is you and the person leads, when the tile draws, then the pill reads name, du and Leitung with a cap', () => {
        const { container } = render(
            <RoomTile name="Frau Berger" suffix="(du)" badge="Leitung" leading labels={labels} />,
        );
        expect(screen.getByText('Frau Berger').closest('figcaption')).toHaveTextContent(
            'Frau Berger (du) · Leitung',
        );
        expect(container.querySelector('figcaption > svg')).not.toBeNull();
    });

    it('Given one big tile, when it is calm, then it carries the calm flag the ring rule reads', () => {
        render(<RoomTile name="Frau Berger" speaking calm labels={labels} />);
        expect(screen.getByRole('figure')).toHaveAttribute('data-calm', 'true');
    });

    it('Given a reaction, when the tile draws, then it is announced as an image with its label', () => {
        render(
            <RoomTile
                name="Lena K."
                reaction={{ key: 1, emoji: '👏', label: 'Lena K. klatscht' }}
                labels={labels}
            />,
        );
        expect(screen.getByRole('img', { name: 'Lena K. klatscht' })).toBeInTheDocument();
    });
});
