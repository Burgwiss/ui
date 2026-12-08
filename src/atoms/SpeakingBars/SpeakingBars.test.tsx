import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SpeakingBars } from './SpeakingBars';

describe('SpeakingBars', () => {
    it('given a speaking tile, when rendered, then three bars show and stay hidden from assistive technology', () => {
        render(<SpeakingBars />);
        const bars = screen.getByTestId('speaking-bars');
        expect(bars.getAttribute('aria-hidden')).toBe('true');
        expect(bars.querySelectorAll('i')).toHaveLength(3);
    });
});
