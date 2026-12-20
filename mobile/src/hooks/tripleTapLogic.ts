export interface TripleTapTrackerOptions {
    onActivate: () => void;
    enabled?: boolean;
    timeWindow?: number;
}

/**
 * Creates a stateful triple-tap detector that triggers only after three
 * consecutive taps within the configured time window.
 */
export function createTripleTapTracker(
    initialOptions: TripleTapTrackerOptions
) {
    let tapCount = 0;
    let firstTapTime = 0;
    let options = initialOptions;

    function reset() {
        tapCount = 0;
        firstTapTime = 0;
    }

    function updateOptions(nextOptions: TripleTapTrackerOptions) {
        options = nextOptions;
        if (options.enabled === false) {
            reset();
        }
    }

    function handleTap(now: number = Date.now()): boolean {
        const enabled = options.enabled ?? true;
        const timeWindow = options.timeWindow ?? 800;

        if (!enabled) {
            reset();
            return false;
        }

        if (tapCount === 0 || now - firstTapTime > timeWindow) {
            firstTapTime = now;
            tapCount = 1;
            return false;
        }

        tapCount += 1;

        if (tapCount === 3) {
            reset();
            options.onActivate();
            return true;
        }

        return false;
    }

    return {
        handleTap,
        reset,
        updateOptions,
    };
}
