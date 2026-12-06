//pending - added on this phone verified - accepted the invite
export type ContactStatus = "pending" | "verified";

export interface TrustedContact{
    id: string;
    name: string;
    phone: string  //stored without space
    status: ContactStatus;
    createdAt: string;
}

//what the add/edit form collects
export interface ContactInput {
    name: string;
    phone: string;
}