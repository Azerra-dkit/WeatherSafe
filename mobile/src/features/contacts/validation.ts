import type { ContactInput, TrustedContact } from "./types";

export interface ContactErrors {
    name?: string;
    phone?: string;
}

export const MAX_NAME_LENGTH = 50;

// irish mobiles: 083, 085, 086, 087, 089 + 7 digits
const IRISH_MOBILE = /^08[35679]\d{7}$/;

// strips spaces/dashes and turns +353 into 0
export function normalisePhone(raw: string): string {
    let digits = raw.replace(/[\s\-()]/g, "");

    if (digits.startsWith("+353")) {
        digits = "0" + digits.slice(4);
    } else if (digits.startsWith("00353")) {
        digits = "0" + digits.slice(5);
    }

    return digits;
}

// editingId stops a contact being flagged as a duplicate of itself
export function validateContact(
    input: ContactInput,
    existing: TrustedContact[],
    editingId?: string
): ContactErrors {
    const errors: ContactErrors = {};

    const name = input.name.trim();
    if (name.length === 0) {
        errors.name = "Please enter a name.";
    } else if (name.length > MAX_NAME_LENGTH) {
        errors.name = `Names can be up to ${MAX_NAME_LENGTH} characters.`;
    }

    const phone = normalisePhone(input.phone);
    if (phone.length === 0) {
        errors.phone = "Please enter a mobile number.";
    } else if (!IRISH_MOBILE.test(phone)) {
        errors.phone = "Enter a valid Irish mobile number, e.g. 087 123 4567.";
    } else if (existing.some((c) => c.phone === phone && c.id !== editingId)) {
        errors.phone = "This number is already in your contacts.";
    }

    return errors;
}

export function hasErrors(errors: ContactErrors): boolean {
    return Boolean(errors.name || errors.phone);
}

// hides the middle of the number, e.g. 087 ••• 567
export function maskPhone(phone: string): string {
    if (phone.length < 7) return phone;
    return `${phone.slice(0, 3)} ••• ${phone.slice(-3)}`;
}