import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import type { TrustedContact } from "./types";

const STORAGE_KEY = "trusted_contacts";

type WebStorage = {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
};

// securestore doesn't work in the browser, so web falls back to localStorage (testing only)
function getWebStorage(): WebStorage | undefined {
    return (globalThis as { localStorage?: WebStorage }).localStorage;
}

export async function loadContacts(): Promise<TrustedContact[]> {
    try {
        const raw =
            Platform.OS === "web"
                ? getWebStorage()?.getItem(STORAGE_KEY) ?? null
                : await SecureStore.getItemAsync(STORAGE_KEY);

        return raw ? (JSON.parse(raw) as TrustedContact[]) : [];
    } catch {
        return [];
    }
}

export async function saveContacts(contacts: TrustedContact[]): Promise<void> {
    const raw = JSON.stringify(contacts);

    try {
        if (Platform.OS === "web") {
            getWebStorage()?.setItem(STORAGE_KEY, raw);
        } else {
            await SecureStore.setItemAsync(STORAGE_KEY, raw);
        }
    } catch {
        // if saving fails the contacts still work until the app closes
    }
}