import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import AppIcon from "../ui/AppIcon";
import {
    Colors,
    Spacing,
    BorderRadius,
    FontSize,
} from "../../constants/theme";

import type { WeatherState } from "../../types/weather";

interface Props {
    state: Exclude<WeatherState, { status: "success" }>;
    onRetry: () => void;
}

export default function WeatherStateView({
    state,
    onRetry,
}: Props) {
    const content = {
        loading: {
            title: "Updating forecast",
            message: "Retrieving weather information.",
            icon: "cloud",
        },
        offline: {
            title: "You're offline",
            message: "Check your internet connection and try again.",
            icon: "wifi-off",
        },
        empty: {
            title: "No weather data",
            message: "Weather information is currently unavailable.",
            icon: "cloud",
        },
        error: {
            title: "Forecast unavailable",
            message: state.status === "error"
                ? state.message
                : "Unable to retrieve weather information.",
            icon: "cloud-off",
        },
    } as const;

    const current = content[state.status];
    const isLoading = state.status === "loading";

    return (
        <View style={styles.container}>
            {isLoading ? (
                <ActivityIndicator
                    size="large"
                    color={Colors.primary}
                    accessibilityLabel="Loading weather"
                />
            ) : (
                <AppIcon
                    name={current.icon}
                    size={40}
                    color={Colors.primary}
                />
            )}

            <Text
                style={styles.title}
                accessibilityRole="header"
            >
                {current.title}
            </Text>

            <Text
                style={styles.message}
                accessibilityLiveRegion="polite"
            >
                {current.message}
            </Text>

            {!isLoading && (
                <Pressable
                    onPress={onRetry}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                        styles.button,
                        pressed && styles.buttonPressed,
                    ]}
                >
                    <Text style={styles.buttonText}>
                        Try again
                    </Text>
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.xl,
        borderWidth: 1,
        borderColor: Colors.border,
        padding: Spacing.xl,
        alignItems: "center",
        gap: Spacing.md,
    },
    title: {
        fontSize: FontSize.heading,
        fontWeight: "600",
        color: Colors.text,
        textAlign: "center",
    },
    message: {
        fontSize: FontSize.body,
        color: Colors.textSecondary,
        textAlign: "center",
        lineHeight: 21,
    },
    button: {
        backgroundColor: Colors.primary,
        borderRadius: BorderRadius.md,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        minHeight: 48,
        justifyContent: "center",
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