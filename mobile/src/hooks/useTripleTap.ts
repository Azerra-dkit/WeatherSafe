import { useRef } from "react";

interface TripleTapOptions {
    onActivate: () => void;
    enabled?: boolean;
    timeWindow?: number;
}

export function useTripleTap({
    onActivate,
    enabled = true,
    timeWindow = 800,
}: TripleTapOptions) {
    const tapCount = useRef(0);
    const firstTapTime = useRef(0);

    function reset() {
        tapCount.current = 0;
        firstTapTime.current = 0;
    }

    function handleTap() {
        if (!enabled) {
            reset();
            return;
        }

        const now = Date.now();

        if (
            tapCount.current === 0 ||
            now - firstTapTime.current > timeWindow
        ) {
            firstTapTime.current = now;
            tapCount.current = 1;
            return;
        }

        tapCount.current += 1;

        if (tapCount.current === 3) {
            reset();
            onActivate();
        }
    }

    return handleTap;
}