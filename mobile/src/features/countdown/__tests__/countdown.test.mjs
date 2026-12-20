import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
    cancelCountdownSession,
    evaluateCountdownTick,
    startCountdownSession,
} from "../countdownLogic.ts";
import { sendTestAlertNotification } from "../services/alertService.ts";
import { createTripleTapTracker } from "../../../hooks/tripleTapLogic.ts";

describe("Countdown & cancellation logic", () => {
    it("starts at full duration and ticks down cleanly", () => {
        const start = startCountdownSession(5, 1000);
        assert.equal(start.deadline, 6000);
        assert.deepEqual(start.state, {
            status: "active",
            remainingSeconds: 5,
            durationSeconds: 5,
        });

        const tick1 = evaluateCountdownTick(start.deadline, 5, 2500);
        assert.ok(tick1);
        assert.equal(tick1.shouldExpire, false);
        assert.deepEqual(tick1.state, {
            status: "active",
            remainingSeconds: 4,
            durationSeconds: 5,
        });
    });

    it("cancels in time and sends zero alerts", () => {
        const start = startCountdownSession(5, 1000);
        let alertCount = 0;

        const cancelled = cancelCountdownSession(start.deadline, 3500);
        assert.ok(cancelled);
        assert.equal(cancelled.nextDeadline, null);
        assert.deepEqual(cancelled.state, { status: "cancelled" });
        assert.equal(cancelled.shouldExpire, false);

        if (cancelled.shouldExpire) {
            sendTestAlertNotification();
            alertCount += 1;
        }

        // Subsequent ticks after cancellation cannot fire an alert
        const afterCancel = evaluateCountdownTick(cancelled.nextDeadline, 5, 9000);
        assert.equal(afterCancel, null);
        assert.equal(alertCount, 0);
    });

    it("produces exactly one simulated alert outcome when the timer expires", () => {
        const start = startCountdownSession(5, 1000);
        const outcomes = [];

        const expired = evaluateCountdownTick(start.deadline, 5, 6000);
        assert.ok(expired);
        assert.equal(expired.nextDeadline, null);
        assert.deepEqual(expired.state, { status: "expired" });
        assert.equal(expired.shouldExpire, true);

        if (expired.shouldExpire) {
            outcomes.push(sendTestAlertNotification());
        }

        // Repeated ticks after expiry must not produce a second alert
        const secondTick = evaluateCountdownTick(expired.nextDeadline, 5, 7000);
        assert.equal(secondTick, null);
        assert.equal(outcomes.length, 1);
        assert.equal(outcomes[0].status, "sent");
        assert.equal(outcomes[0].channel, "test-notification");
    });

    it("treats a late cancel at or after deadline as expired", () => {
        const start = startCountdownSession(5, 1000);
        const lateCancel = cancelCountdownSession(start.deadline, 6100);

        assert.ok(lateCancel);
        assert.equal(lateCancel.nextDeadline, null);
        assert.deepEqual(lateCancel.state, { status: "expired" });
        assert.equal(lateCancel.shouldExpire, true);
    });

    it("starts a new countdown from the full duration after cancellation or expiry", () => {
        const first = startCountdownSession(5, 1000);
        const cancelled = cancelCountdownSession(first.deadline, 2500);
        assert.equal(cancelled?.nextDeadline, null);

        const second = startCountdownSession(5, 10000);
        assert.equal(second.deadline, 15000);
        assert.deepEqual(second.state, {
            status: "active",
            remainingSeconds: 5,
            durationSeconds: 5,
        });
    });

    it("handles backgrounding accurately using wall-clock deadline", () => {
        const start = startCountdownSession(5, 1000);

        // App returns to foreground 3.2s later
        const resumedActive = evaluateCountdownTick(start.deadline, 5, 4200);
        assert.ok(resumedActive);
        assert.equal(resumedActive.shouldExpire, false);
        assert.deepEqual(resumedActive.state, {
            status: "active",
            remainingSeconds: 2,
            durationSeconds: 5,
        });

        // App returns to foreground after deadline passed in background
        const resumedExpired = evaluateCountdownTick(start.deadline, 5, 8500);
        assert.ok(resumedExpired);
        assert.equal(resumedExpired.shouldExpire, true);
        assert.deepEqual(resumedExpired.state, { status: "expired" });
    });
});

describe("Discreet triple-tap activation (repeated taps & accidental triggers)", () => {
    it("ignores 1 or 2 accidental taps", () => {
        let activations = 0;
        const tracker = createTripleTapTracker({
            onActivate: () => {
                activations += 1;
            },
        });

        assert.equal(tracker.handleTap(1000), false);
        assert.equal(tracker.handleTap(1200), false);
        assert.equal(activations, 0);
    });

    it("ignores 3 slow taps outside the 800ms window", () => {
        let activations = 0;
        const tracker = createTripleTapTracker({
            onActivate: () => {
                activations += 1;
            },
            timeWindow: 800,
        });

        tracker.handleTap(1000);
        tracker.handleTap(1500);
        tracker.handleTap(1900); // 900ms after first tap -> resets window
        assert.equal(activations, 0);
    });

    it("activates on 3 rapid taps and ignores repeated taps while disabled", () => {
        let activations = 0;
        const onActivate = () => {
            activations += 1;
        };
        const tracker = createTripleTapTracker({
            onActivate,
            enabled: true,
        });

        assert.equal(tracker.handleTap(1000), false);
        assert.equal(tracker.handleTap(1200), false);
        assert.equal(tracker.handleTap(1400), true);
        assert.equal(activations, 1);

        // Simulate countdown active -> triple-tap disabled
        tracker.updateOptions({ onActivate, enabled: false });
        tracker.handleTap(1500);
        tracker.handleTap(1600);
        tracker.handleTap(1700);
        assert.equal(activations, 1);
    });
});
