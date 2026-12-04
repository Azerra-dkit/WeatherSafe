import "react-native-url-polyfill/auto";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { AppState, Platform } from "react-native";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
        "Missing Supabase config. Copy mobile/.env.example to mobile/.env and set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.",
    );
}

// Only the public (anon/publishable) key belongs in the app.
// Row Level Security in the database keeps each user's data private.
// Never put the service_role (secret) key here.
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        // Keep the user signed in between app launches.
        // Skipped during web server rendering, where there is no window or storage.
        ...(Platform.OS !== "web" || typeof window !== "undefined"
            ? { storage: AsyncStorage }
            : {}),
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});

// Refresh the login session only while the app is open (recommended by Supabase for React Native).
if (Platform.OS !== "web") {
    AppState.addEventListener("change", (state) => {
        if (state === "active") {
            supabase.auth.startAutoRefresh();
        } else {
            supabase.auth.stopAutoRefresh();
        }
    });
}
