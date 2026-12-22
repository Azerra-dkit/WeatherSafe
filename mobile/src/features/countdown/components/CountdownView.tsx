import {
    View,
    Text,
    Pressable,
    StyleSheet,
} from "react-native";

import Card from "../../../components/ui/Card";

import {
    Colors,
    Spacing,
    BorderRadius,
    FontSize,
} from "../../../constants/theme";

import type { CountdownState } from "../types";

interface CountdownViewProps {
    state: CountdownState;
    onCancel: () => void;
}

export default function CountdownView({
    state,
    onCancel,
}: CountdownViewProps) {
    if (state.status === "idle") {
        return null;
    }

    if (state.status !== "active") {
        return (
            <Card>
                <Text
                    style={styles.message}
                    accessibilityLiveRegion="polite"
                >
                    {state.status === "cancelled"
                        ? "Update cancelled"
                        : "Update complete"}
                </Text>
            </Card>
        );
    }

    const progress = Math.max(
        0,
        Math.min(
            100,
            (state.remainingSeconds / state.durationSeconds) * 100
        )
    );

    return (
        <Card>
            <View style={styles.container}>
                <View style={styles.header}>
                    <View style={styles.details}>
                        <Text style={styles.title}>
                            Updating…
                        </Text>

                        <Text style={styles.message}>
                            Please wait
                        </Text>
                    </View>

                    <Text style={styles.countdown}>
                        {String(state.remainingSeconds).padStart(2, "0")}
                    </Text>
                </View>

                <View style={styles.progressTrack}>
                    <View
                        style={[
                            styles.progressBar,
                            { width: `${progress}%` },
                        ]}
                    />
                </View>

                <Pressable
                    onPress={onCancel}
                    accessibilityRole="button"
                    accessibilityLabel="Cancel"
                    style={({ pressed }) => [
                        styles.button,
                        pressed && styles.buttonPressed,
                    ]}
                >
                    <Text style={styles.buttonText}>
                        Cancel
                    </Text>
                </Pressable>
            </View>
        </Card>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: Spacing.md,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: Spacing.md,
    },
    details: {
        flex: 1,
        gap: Spacing.xs,
    },
    title: {
        fontSize: FontSize.subtitle,
        fontWeight: "600",
        color: Colors.text,
    },
    message: {
        fontSize: FontSize.body,
        color: Colors.textSecondary,
    },
    countdown: {
        fontSize: 32,
        fontWeight: "600",
        fontVariant: ["tabular-nums"],
        color: Colors.primary,
    },
    progressTrack: {
        height: 5,
        backgroundColor: Colors.border,
        borderRadius: BorderRadius.sm,
        overflow: "hidden",
    },
    progressBar: {
        height: "100%",
        backgroundColor: Colors.accent,
        borderRadius: BorderRadius.sm,
    },
    button: {
        backgroundColor: Colors.primary,
        borderRadius: BorderRadius.md,
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
        padding: Spacing.md,
    },
    buttonPressed: {
        opacity: 0.75,
    },
    buttonText: {
        color: Colors.white,
        fontSize: FontSize.body,
        fontWeight: "600",
    },
});