import { View, Text, StyleSheet, Pressable } from "react-native";

import AppIcon from "../../components/ui/AppIcon";
import { Colors, Spacing, FontSize, BorderRadius } from "../../constants/theme";
import type { TrustedContact } from "./types";
import { maskPhone } from "./validation";

interface ContactCardProps {
    contact: TrustedContact;
    onEdit: () => void;
    onRemove: () => void;
}

export default function ContactCard({ contact, onEdit, onRemove }: ContactCardProps) {
    const initials = contact.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("");

    const isVerified = contact.status === "verified";

    return (
        <View style={styles.card}>
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials}</Text>
            </View>

            <View style={styles.info}>
                <Text style={styles.name}>{contact.name}</Text>
                <Text style={styles.phone}>{maskPhone(contact.phone)}</Text>
                <View style={[styles.badge, isVerified ? styles.verified : styles.pending]}>
                    <Text style={styles.badgeText}>{isVerified ? "Verified" : "Pending"}</Text>
                </View>
            </View>

            <Pressable onPress={onEdit} style={styles.iconButton} accessibilityLabel={`Edit ${contact.name}`}>
                <AppIcon name="edit-2" size={16} color={Colors.primary} />
            </Pressable>
            <Pressable onPress={onRemove} style={styles.iconButton} accessibilityLabel={`Remove ${contact.name}`}>
                <AppIcon name="trash-2" size={16} color={Colors.action} />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        alignItems: "center",
        gap: Spacing.md,
        backgroundColor: Colors.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.border,
        padding: Spacing.md,
        marginBottom: Spacing.md,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.accent,
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        color: Colors.white,
        fontWeight: "700",
        fontSize: FontSize.subtitle,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: FontSize.subtitle,
        fontWeight: "700",
        color: Colors.text,
    },
    phone: {
        fontSize: FontSize.body,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    badge: {
        alignSelf: "flex-start",
        borderRadius: 20,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 2,
        marginTop: Spacing.xs,
    },
    pending: {
        backgroundColor: Colors.highlight,
    },
    verified: {
        backgroundColor: Colors.navigation,
    },
    badgeText: {
        fontSize: FontSize.caption,
        fontWeight: "700",
        color: Colors.primary,
    },
    iconButton: {
        width: 34,
        height: 34,
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.background,
        alignItems: "center",
        justifyContent: "center",
    },
});