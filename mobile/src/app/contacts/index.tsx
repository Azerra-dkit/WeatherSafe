import { View, Text, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import AppIcon from "../../components/ui/AppIcon";
import { Colors, Spacing, FontSize, BorderRadius } from "../../constants/theme";
import type { TrustedContact } from "../../features/contacts/types";

export default function ContactsScreen() {
    // empty for now - add contact comes next
    const contacts: TrustedContact[] = [];

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.header}>
                <Pressable onPress={() => router.back()} hitSlop={12} accessibilityLabel="Go back">
                    <AppIcon name="arrow-left" size={24} color={Colors.text} />
                </Pressable>
                <Text style={styles.title}>Trusted contacts</Text>
            </View>

            {/* shown when no contacts have been added */}
            {contacts.length === 0 && (
                <View style={styles.empty}>
                    <View style={styles.emptyIcon}>
                        <AppIcon name="users" size={40} color={Colors.accent} />
                    </View>
                    <Text style={styles.emptyTitle}>You haven't added anyone yet</Text>
                    <Text style={styles.emptyText}>
                        Add someone you trust. They'll only hear from WeatherSafe if you send an alert.
                    </Text>
                </View>
            )}

            {/* TODO: open the add contact form */}
            <Pressable style={styles.addButton} accessibilityRole="button">
                <Text style={styles.addButtonText}>+ Add contact</Text>
            </Pressable>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingHorizontal: Spacing.lg,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: Spacing.md,
        paddingVertical: Spacing.md,
    },
    title: {
        fontSize: FontSize.title,
        fontWeight: "700",
        color: Colors.text,
    },
    empty: {
        alignItems: "center",
        marginTop: Spacing.xl * 2,
        paddingHorizontal: Spacing.md,
    },
    emptyIcon: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.surface,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: Spacing.lg,
    },
    emptyTitle: {
        fontSize: FontSize.heading,
        fontWeight: "700",
        color: Colors.text,
        marginBottom: Spacing.sm,
        textAlign: "center",
    },
    emptyText: {
        fontSize: FontSize.body,
        color: Colors.textSecondary,
        textAlign: "center",
        lineHeight: 21,
    },
    // pushed to the bottom of the screen
    addButton: {
        marginTop: "auto",
        marginBottom: Spacing.lg,
        backgroundColor: Colors.action,
        borderRadius: BorderRadius.lg,
        paddingVertical: Spacing.md,
        alignItems: "center",
    },
    addButtonText: {
        color: Colors.white,
        fontSize: FontSize.subtitle,
        fontWeight: "700",
    },
});