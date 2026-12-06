import { useSyncExternalStore } from "react";
import type { ContactInput, TrustedContact } from "./types";
import { normalisePhone } from "./validation";

// kept in memory for now - saving to the phone comes in function 5
let contacts: TrustedContact[] = [];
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

export function getContacts(): TrustedContact[] {
    return contacts;
}

export function getContact(id: string): TrustedContact | undefined {
    return contacts.find((c) => c.id === id);
}

// screens use this so they re-render when the list changes
export function useContacts(): TrustedContact[] {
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

    contacts = [...contacts, contact];
    notify();
}

export function updateContact(id: string, input: ContactInput): void {
    contacts = contacts.map((c) =>
        c.id === id
            ? { ...c, name: input.name.trim(), phone: normalisePhone(input.phone) }
            : c
    );
    notify();
}

export function removeContact(id: string): void {
    contacts = contacts.filter((c) => c.id !== id);
    notify();
}