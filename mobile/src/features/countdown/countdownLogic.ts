import type { CountdownState } from "./types";

export interface CountdownTransition {
    nextDeadline: number | null;
    state: CountdownState;
    shouldExpire: boolean;
}

/**
 * Computes remaining whole seconds until the deadline (minimum 0).
 */
export function calculateRemainingSeconds(
    deadlineMs: number,
    nowMs: number = Date.now()
): number {
    return Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000));
}

/**
 * Starts a new countdown session from the full duration.
 */
export function startCountdownSession(
    durationSeconds: number,
    nowMs: number = Date.now()
): { deadline: number; state: CountdownState } {
    return {
        deadline: nowMs + durationSeconds * 1000,
        state: {
            status: "active",
            remainingSeconds: durationSeconds,
            durationSeconds,
        },
    };
}

/**
 * Evaluates a timer tick or foreground resume against the active deadline.
 */
export function evaluateCountdownTick(
    deadline: number | null,
    durationSeconds: number,
    nowMs: number = Date.now()
): CountdownTransition | null {
    if (deadline === null) {
        return null;
    }

    const remaining = calculateRemainingSeconds(deadline, nowMs);

    if (remaining === 0) {
        return {
            nextDeadline: null,
            state: { status: "expired" },
            shouldExpire: true,
        };
    }

    return {
        nextDeadline: deadline,
        state: {
            status: "active",
            remainingSeconds: remaining,
            durationSeconds,
        },
        shouldExpire: false,
    };
}

/**
 * Cancels an active countdown unless the deadline has already passed.
 */
export function cancelCountdownSession(
    deadline: number | null,
    nowMs: number = Date.now()
): CountdownTransition | null {
    if (deadline === null) {
        return null;
    }

    const hasExpired = nowMs >= deadline;

    return {
        nextDeadline: null,
        state: {
            status: hasExpired ? "expired" : "cancelled",
        },
        shouldExpire: hasExpired,
    };
}
