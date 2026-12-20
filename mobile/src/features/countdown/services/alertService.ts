export interface AlertOutcome {
    id: string;
    status: "sent";
    channel: "test-notification";
    timestamp: number;
    message: string;
}

/**
 * Simulates dispatching a discreet test alert notification when the
 * cancellation countdown expires without being cancelled.
 */
export function sendTestAlertNotification(): AlertOutcome {
    const timestamp = Date.now();
    const outcome: AlertOutcome = {
        id: `test-alert-${timestamp}`,
        status: "sent",
        channel: "test-notification",
        timestamp,
        message: "Test alert notification triggered",
    };

    if (typeof __DEV__ !== "undefined" && __DEV__) {
        console.log("[WeatherSafe] Simulated alert sent:", outcome.id);
    }

    return outcome;
}
