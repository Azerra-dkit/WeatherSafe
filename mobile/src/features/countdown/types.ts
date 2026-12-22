export type CountdownState =
| { status: "idle" }
| {
    status: "active";
    remainingSeconds: number;
    durationSeconds: number;
}
| { status: "cancelled" }
| { status: "expired" };