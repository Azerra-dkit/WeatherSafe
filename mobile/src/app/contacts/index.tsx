import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import AppIcon from "../../components/ui/AppIcon";
import { Colors, Spacing, FontSize, BorderRadius } from "../../constants/theme";
import ContactCard from "../../features/contacts/ContactCard";
import { useContacts } from "../../features/contacts/contactsStore";

export default function ContactsScreen() {
    const contacts = useContacts();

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

                    {/* TODO: edit and remove are wired up next */}
                    {contacts.map((contact) => (
                        <ContactCard
                            key={contact.id}
                            contact={contact}
                           onEdit={() => router.push({ pathname: "/contacts/edit", params: { id: contact.id } })}
                            onRemove={() => {}}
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
});