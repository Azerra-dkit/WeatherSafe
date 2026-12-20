import { useCallback, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

import {
    cancelCountdownSession,
    evaluateCountdownTick,
    startCountdownSession,
} from "../countdownLogic";
import type { CountdownState } from "../types";

export interface UseCountdownOptions {
    onExpire?: () => void;
}

export function useCountdown(
    durationSeconds = 5,
    options?: UseCountdownOptions
) {
    const [state, setState] = useState<CountdownState>({
        status: "idle",
    });

    const deadline = useRef<number | null>(null);
    const hasTriggeredExpire = useRef(false);
    const onExpireRef = useRef(options?.onExpire);

    useEffect(() => {
        onExpireRef.current = options?.onExpire;
    }, [options?.onExpire]);

    const triggerExpireOnce = useCallback(() => {
        if (hasTriggeredExpire.current) {
            return;
        }
        hasTriggeredExpire.current = true;
        onExpireRef.current?.();
    }, []);

    const start = useCallback(() => {
        if (deadline.current !== null) {
            return;
        }

        hasTriggeredExpire.current = false;
        const session = startCountdownSession(durationSeconds);
        deadline.current = session.deadline;
        setState(session.state);
    }, [durationSeconds]);

    const cancel = useCallback(() => {
        const transition = cancelCountdownSession(deadline.current);
        if (!transition) {
            return;
        }

        deadline.current = transition.nextDeadline;
        setState(transition.state);

        if (transition.shouldExpire) {
            triggerExpireOnce();
        }
    }, [triggerExpireOnce]);

    useEffect(() => {
        if (state.status !== "active") {
            return;
        }

        function updateCountdown() {
            const transition = evaluateCountdownTick(
                deadline.current,
                durationSeconds
            );
            if (!transition) {
                return;
            }

            deadline.current = transition.nextDeadline;
            setState(transition.state);

            if (transition.shouldExpire) {
                triggerExpireOnce();
            }
        }

        const interval = setInterval(updateCountdown, 200);

        const subscription = AppState.addEventListener(
            "change",
            (nextState) => {
                if (nextState === "active") {
                    updateCountdown();
                }
            }
        );

        return () => {
            clearInterval(interval);
            subscription.remove();
        };
    }, [state.status, durationSeconds, triggerExpireOnce]);

    useEffect(() => {
        if (
            state.status !== "cancelled" &&
            state.status !== "expired"
        ) {
            return;
        }

        const timeout = setTimeout(() => {
            setState({ status: "idle" });
        }, 2000);

        return () => clearTimeout(timeout);
    }, [state.status]);

    return {
        state,
        start,
        cancel,
    };
}
