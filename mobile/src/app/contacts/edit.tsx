import { useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";

import AppIcon from "../../components/ui/AppIcon";
import { Colors, Spacing, FontSize, BorderRadius } from "../../constants/theme";
import { addContact, getContact, getContacts, updateContact } from "../../features/contacts/contactsStore";
import { validateContact, hasErrors, MAX_NAME_LENGTH, type ContactErrors } from "../../features/contacts/validation";

export default function EditContactScreen() {
    // if an id is passed in we're editing, otherwise adding
    const { id } = useLocalSearchParams<{ id?: string }>();
    const existing = id ? getContact(id) : undefined;
    const isEditing = existing !== undefined;

    const [name, setName] = useState(existing?.name ?? "");
    const [phone, setPhone] = useState(existing?.phone ?? "");
    const [errors, setErrors] = useState<ContactErrors>({});

    function handleSave() {
        const input = { name, phone };

        // pass the id so the contact isn't flagged as a duplicate of itself
        const found = validateContact(input, getContacts(), existing?.id);
        setErrors(found);

        if (hasErrors(found)) return;

        if (existing) {
            updateContact(existing.id, input);
        } else {
            addContact(input);
        }
        router.back();
    }

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.header}>
                <Pressable onPress={() => router.back()} hitSlop={12} accessibilityLabel="Go back">
                    <AppIcon name="arrow-left" size={24} color={Colors.text} />
                </Pressable>
                <Text style={styles.title}>{isEditing ? "Edit contact" : "Add contact"}</Text>
            </View>

            <View style={styles.field}>
                <Text style={styles.label}>Name</Text>
                <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="e.g. Sarah Jenkins"
                    placeholderTextColor={Colors.textSecondary}
                    autoCapitalize="words"
                    maxLength={MAX_NAME_LENGTH}
                    style={[styles.input, errors.name ? styles.inputError : null]}
                />
                {errors.name && <Text style={styles.error}>{errors.name}</Text>}
            </View>

            <View style={styles.field}>
                <Text style={styles.label}>Mobile number</Text>
                <TextInput
                    value={phone}
                    onChangeText={setPhone}
                    placeholder="087 123 4567"
                    placeholderTextColor={Colors.textSecondary}
                    keyboardType="phone-pad"
                    style={[styles.input, errors.phone ? styles.inputError : null]}
                />
                {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}
            </View>

            {!isEditing && (
                <Text style={styles.hint}>
                    They'll get an invite and must accept it before they can receive alerts.
                </Text>
            )}

            <View style={styles.buttons}>
                <Pressable style={styles.saveButton} onPress={handleSave} accessibilityRole="button">
                    <Text style={styles.saveText}>Save contact</Text>
                </Pressable>
                <Pressable style={styles.cancelButton} onPress={() => router.back()} accessibilityRole="button">
                    <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>
            </View>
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
    field: {
        marginBottom: Spacing.lg,
    },
    label: {
        fontSize: FontSize.body,
        fontWeight: "700",
        color: Colors.text,
        marginBottom: Spacing.sm,
    },
    input: {
        backgroundColor: Colors.white,
        borderWidth: 1.5,
        borderColor: Colors.border,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        fontSize: FontSize.subtitle,
        color: Colors.text,
    },
    inputError: {
        borderColor: Colors.action,
    },
    error: {
        color: Colors.critical,
        fontSize: FontSize.caption,
        marginTop: Spacing.xs,
    },
    hint: {
        fontSize: FontSize.caption,
        color: Colors.textSecondary,
    },
    // pushed to the bottom of the screen
    buttons: {
        marginTop: "auto",
        marginBottom: Spacing.lg,
        gap: Spacing.sm,
    },
    saveButton: {
        backgroundColor: Colors.action,
        borderRadius: BorderRadius.lg,
        paddingVertical: Spacing.md,
        alignItems: "center",
    },
    saveText: {
        color: Colors.white,
        fontSize: FontSize.subtitle,
        fontWeight: "700",
    },
    cancelButton: {
        borderWidth: 1.5,
        borderColor: Colors.accent,
        borderRadius: BorderRadius.lg,
        paddingVertical: Spacing.md,
        alignItems: "center",
    },
    cancelText: {
        color: Colors.primary,
        fontSize: FontSize.subtitle,
        fontWeight: "700",
    },
});