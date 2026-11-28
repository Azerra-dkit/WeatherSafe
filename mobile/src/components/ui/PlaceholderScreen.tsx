import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppIcon from "./AppIcon";
import type { ComponentProps } from "react";

import {
    Colors,
    Spacing,
    FontSize,
} from "../../constants/theme";
import Feather from "@expo/vector-icons/build/Feather";

interface PlaceholderScreenProps {
    title: string;
    description: string;
    icon: ComponentProps<typeof AppIcon>["name"];
}

export default function PlaceholderScreen({
    title,
    description,
    icon,
}: PlaceholderScreenProps) {
    return (
        <SafeAreaView
            style={styles.container}
            edges={["top", "left", "right"]}
        >
            <View style={styles.content}>
                <AppIcon
                    name={icon}
                    size={48}
                    color={Colors.primary}
                />

                <Text style={styles.title}>
                    {title}
                </Text>

                <Text style={styles.description}>
                    {description}
                </Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: Spacing.lg,
        gap: Spacing.md,
    },
    title: {
        fontSize: FontSize.title,
        fontFamily: "serif",
        fontWeight: "700",
        color: Colors.text,
        textAlign: "center",
    },
    description: {
        fontSize: FontSize.body,
        color: Colors.textSecondary,
        textAlign: "center",
        maxWidth: 320,
    },
});