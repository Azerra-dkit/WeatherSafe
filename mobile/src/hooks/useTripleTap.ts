import { useCallback, useEffect, useRef } from "react";

import {
    createTripleTapTracker,
    type TripleTapTrackerOptions,
} from "./tripleTapLogic";

export function useTripleTap({
    onActivate,
    enabled = true,
    timeWindow = 800,
}: TripleTapTrackerOptions) {
    const trackerRef = useRef<ReturnType<typeof createTripleTapTracker> | null>(
        null
    );

    useEffect(() => {
        if (!trackerRef.current) {
            trackerRef.current = createTripleTapTracker({
                onActivate,
                enabled,
                timeWindow,
            });
            return;
        }

        trackerRef.current.updateOptions({
            onActivate,
            enabled,
            timeWindow,
        });
    }, [onActivate, enabled, timeWindow]);

    return useCallback(() => {
        if (!enabled) {
            return;
        }
        trackerRef.current?.handleTap();
    }, [enabled]);
}
