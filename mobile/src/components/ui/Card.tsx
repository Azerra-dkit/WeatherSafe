import { View, StyleSheet } from "react-native";
import type { ReactNode } from "react";

import { Colors, Spacing } from "../../constants/theme";

interface CardProps {
    children: ReactNode;
}

export default function Card({ children }: CardProps) {
    return (
        <View style={styles.card}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 28,
        padding: Spacing.lg,
        borderWidth: 1,
        borderColor: Colors.border,
    },
});