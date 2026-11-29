import { useCallback, useState } from "react";
import { View } from "react-native";
import { Stack } from "expo-router";

import LandingScreen from "../components/landing/LandingScreen";

export default function RootLayout() {
    const [showLanding, setShowLanding] = useState(true);

    const handleLandingFinish = useCallback(() => {
        setShowLanding(false);
    }, []);

    return (
        <View style={{ flex: 1 }}>
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(tabs)" />
            </Stack>

            {/* Landing screen sits on top of the app, then fades away */}
            {showLanding && <LandingScreen onFinish={handleLandingFinish} />}
        </View>
    );
}