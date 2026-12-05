import { useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

import type { CountdownState } from "../types";

export function useCountdown(durationSeconds = 5) {
    const [state, setState] = useState<CountdownState>({
        status: "idle",
    });

    const deadline = useRef<number | null>(null);

    function start() {
        if (deadline.current !== null) {
            return;
        }

        deadline.current = Date.now() + durationSeconds * 1000;

        setState({
            status: "active",
            remainingSeconds: durationSeconds,
            durationSeconds,
        });
    }

    function cancel() {
        if (deadline.current === null) {
            return;
        }

        const hasExpired = Date.now() >= deadline.current;

        deadline.current = null;

        setState({
            status: hasExpired ? "expired" : "cancelled",
        });
    }

    useEffect(() => {
        if (state.status !== "active") {
            return;
        }

        function updateCountdown() {
            if (deadline.current === null) {
                return;
            }

            const remaining = Math.max(
                0,
                Math.ceil(
                    (deadline.current - Date.now()) / 1000
                )
            );

            if (remaining === 0) {
                deadline.current = null;
                setState({ status: "expired" });
                return;
            }

            setState({
                status: "active",
                remainingSeconds: remaining,
                durationSeconds,
            });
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
    }, [state.status, durationSeconds]);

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