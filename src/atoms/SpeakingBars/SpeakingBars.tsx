/** Three small bars that move while someone speaks; still when the visitor prefers reduced motion (see room.css). */
export function SpeakingBars() {
    return (
        <span className="speaking-bars" aria-hidden="true" data-testid="speaking-bars">
            <i />
            <i />
            <i />
        </span>
    );
}
