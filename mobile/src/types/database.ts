// Row types for the tables in supabase/migrations.
// Keep these in sync when a migration changes a table.

export interface Profile {
    id: string;
    display_name: string | null;
    created_at: string;
    updated_at: string;
}

export interface SavedLocation {
    id: string;
    user_id: string;
    name: string;
    latitude: number;
    longitude: number;
    created_at: string;
}
