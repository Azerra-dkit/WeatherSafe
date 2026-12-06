import { useEffect, useSyncExternalStore } from "react";
import type { ContactInput, TrustedContact } from "./types";
import { normalisePhone } from "./validation";
import { loadContacts, saveContacts } from "./storage";

let contacts: TrustedContact[] = [];
let loaded = false;
const listeners = new Set<() => void>();

function notify() {
    listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

// every change goes through here so it's saved straight away
function setContacts(next: TrustedContact[]) {
    contacts = next;
    notify();
    void saveContacts(contacts);
}

// loads saved contacts once, the first time a screen needs them
async function initContacts() {
    if (loaded) return;
    loaded = true;

    const saved = await loadContacts();
    if (contacts.length === 0) {
        contacts = saved;
        notify();
    }
}

export function getContacts(): TrustedContact[] {
    return contacts;
}

export function getContact(id: string): TrustedContact | undefined {
    return contacts.find((c) => c.id === id);
}

// screens use this so they re-render when the list changes
export function useContacts(): TrustedContact[] {
    useEffect(() => {
        void initContacts();
    }, []);

    return useSyncExternalStore(subscribe, getContacts, getContacts);
}

function createId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// new contacts are always pending until they accept the invite
export function addContact(input: ContactInput): void {
    const contact: TrustedContact = {
        id: createId(),
        name: input.name.trim(),
        phone: normalisePhone(input.phone),
        status: "pending",
        createdAt: new Date().toISOString(),
    };

    setContacts([...contacts, contact]);
}

export function updateContact(id: string, input: ContactInput): void {
    setContacts(
        contacts.map((c) =>
            c.id === id
                ? { ...c, name: input.name.trim(), phone: normalisePhone(input.phone) }
                : c
        )
    );
}

export function removeContact(id: string): void {
    setContacts(contacts.filter((c) => c.id !== id));
}