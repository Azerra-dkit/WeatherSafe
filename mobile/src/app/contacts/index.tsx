import { useState } from "react";
import { View, Text, StyleSheet, Pressable, ScrollView, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import AppIcon from "../../components/ui/AppIcon";
import { Colors, Spacing, FontSize, BorderRadius } from "../../constants/theme";
import ContactCard from "../../features/contacts/ContactCard";
import { removeContact, useContacts } from "../../features/contacts/contactsStore";
import type { TrustedContact } from "../../features/contacts/types";

export default function ContactsScreen() {
    const contacts = useContacts();

    // the contact waiting for the user to confirm removal
    const [toRemove, setToRemove] = useState<TrustedContact | null>(null);

    function confirmRemove() {
        if (toRemove) removeContact(toRemove.id);
        setToRemove(null);
    }

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.header}>
                <Pressable onPress={() => router.back()} hitSlop={12} accessibilityLabel="Go back">
                    <AppIcon name="arrow-left" size={24} color={Colors.text} />
                </Pressable>
                <Text style={styles.title}>Trusted contacts</Text>
            </View>

            {/* shown when no contacts have been added */}
            {contacts.length === 0 ? (
                <View style={styles.empty}>
                    <View style={styles.emptyIcon}>
                        <AppIcon name="users" size={40} color={Colors.accent} />
                    </View>
                    <Text style={styles.emptyTitle}>You haven't added anyone yet</Text>
                    <Text style={styles.emptyText}>
                        Add someone you trust. They'll only hear from WeatherSafe if you send an alert.
                    </Text>
                </View>
            ) : (
                <ScrollView style={styles.list}>
                    <Text style={styles.note}>
                        These people receive your alert. Only you can see this list.
                    </Text>

                    {contacts.map((contact) => (
                        <ContactCard
                            key={contact.id}
                            contact={contact}
                            onEdit={() => router.push({ pathname: "/contacts/edit", params: { id: contact.id } })}
                            onRemove={() => setToRemove(contact)}
                        />
                    ))}

                    <View style={styles.infoBox}>
                        <AppIcon name="info" size={16} color={Colors.textSecondary} />
                        <Text style={styles.infoText}>
                            Pending contacts can't receive alerts until they accept your invite.
                        </Text>
                    </View>
                </ScrollView>
            )}

            <Pressable
                style={styles.addButton}
                onPress={() => router.push("/contacts/edit")}
                accessibilityRole="button"
            >
                <Text style={styles.addButtonText}>+ Add contact</Text>
            </Pressable>

            {/* confirm before removing */}
            <Modal
                visible={toRemove !== null}
                transparent
                animationType="fade"
                onRequestClose={() => setToRemove(null)}
            >
                <View style={styles.overlay}>
                    <View style={styles.dialog}>
                        <Text style={styles.dialogTitle}>Remove {toRemove?.name}?</Text>
                        <Text style={styles.dialogText}>
                            They won't receive your alerts any more. You can add them again later.
                        </Text>
                        <View style={styles.dialogButtons}>
                            <Pressable
                                style={[styles.dialogButton, styles.dialogCancel]}
                                onPress={() => setToRemove(null)}
                                accessibilityRole="button"
                            >
                                <Text style={styles.dialogCancelText}>Cancel</Text>
                            </Pressable>
                            <Pressable
                                style={[styles.dialogButton, styles.dialogRemove]}
                                onPress={confirmRemove}
                                accessibilityRole="button"
                            >
                                <Text style={styles.dialogRemoveText}>Remove</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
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
    list: {
        flex: 1,
    },
    note: {
        fontSize: FontSize.body,
        color: Colors.textSecondary,
        marginBottom: Spacing.md,
    },
    infoBox: {
        flexDirection: "row",
        gap: Spacing.sm,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
    },
    infoText: {
        flex: 1,
        fontSize: FontSize.caption,
        color: Colors.textSecondary,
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
    // dims the screen behind the pop-up
    overlay: {
        flex: 1,
        backgroundColor: "rgba(10, 31, 37, 0.45)",
        justifyContent: "center",
        padding: Spacing.lg,
    },
    dialog: {
        backgroundColor: Colors.white,
        borderRadius: 24,
        padding: Spacing.lg,
    },
    dialogTitle: {
        fontSize: FontSize.heading,
        fontWeight: "700",
        color: Colors.text,
        textAlign: "center",
        marginBottom: Spacing.sm,
    },
    dialogText: {
        fontSize: FontSize.body,
        color: Colors.textSecondary,
        textAlign: "center",
        lineHeight: 21,
        marginBottom: Spacing.lg,
    },
    dialogButtons: {
        flexDirection: "row",
        gap: Spacing.sm,
    },
    dialogButton: {
        flex: 1,
        borderRadius: BorderRadius.lg,
        paddingVertical: Spacing.md,
        alignItems: "center",
    },
    dialogCancel: {
        borderWidth: 1.5,
        borderColor: Colors.accent,
    },
    dialogRemove: {
        backgroundColor: Colors.action,
    },
    dialogCancelText: {
        color: Colors.primary,
        fontSize: FontSize.subtitle,
        fontWeight: "700",
    },
    dialogRemoveText: {
        color: Colors.white,
        fontSize: FontSize.subtitle,
        fontWeight: "700",
    },
});