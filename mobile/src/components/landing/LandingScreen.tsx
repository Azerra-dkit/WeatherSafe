import { useEffect, useState } from "react";
import { Animated, Platform, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AppIcon from "../ui/AppIcon";
import WeatherSafeLogo from "../ui/WeatherSafeLogo";
import { Colors, FontSize } from "../../constants/theme";

interface LandingScreenProps {
    /** Called once the landing animation has finished and the screen has faded out. */
    onFinish: () => void;
    /** How long the logo stays on screen (ms) before fading out. */
    holdDuration?: number;
}

const useNativeDriver = Platform.OS !== "web";

export default function LandingScreen({
                                          onFinish,
                                          holdDuration = 1200,
                                      }: LandingScreenProps) {
    const insets = useSafeAreaInsets();

    // useState with an initialiser creates each Animated.Value once
    const [screenOpacity] = useState(() => new Animated.Value(1));
    const [logoOpacity] = useState(() => new Animated.Value(0));
    const [logoScale] = useState(() => new Animated.Value(0.94));

    useEffect(() => {
        const animation = Animated.sequence([
            // 1. Logo fades + scales in
            Animated.parallel([
                Animated.timing(logoOpacity, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver,
                }),
                Animated.spring(logoScale, {
                    toValue: 1,
                    friction: 6,
                    useNativeDriver,
                }),
            ]),
            // 2. Hold
            Animated.delay(holdDuration),
            // 3. Whole screen fades out to reveal the app
            Animated.timing(screenOpacity, {
                toValue: 0,
                duration: 400,
                useNativeDriver,
            }),
        ]);

        animation.start(({ finished }) => {
            if (finished) onFinish();
        });

        return () => animation.stop();
    }, [holdDuration, logoOpacity, logoScale, onFinish, screenOpacity]);

    return (
        <Animated.View
            style={[styles.container, { opacity: screenOpacity }]}
            pointerEvents="none"
        >
            <View style={styles.center}>
                <Animated.View
                    style={{
                        opacity: logoOpacity,
                        transform: [{ scale: logoScale }],
                    }}
                >
                    <WeatherSafeLogo backgroundColor={Colors.background} />
                </Animated.View>
            </View>

            <View style={[styles.footer, { paddingBottom: insets.bottom + 48 }]}>
                <AppIcon name="shield" size={12} color={Colors.textSecondary} />
                <Text style={styles.footerText}>
                    End-to-end encrypted · Zero tracking
                </Text>
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: Colors.background,
        zIndex: 100,
    },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    footer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
    },
    footerText: {
        fontSize: FontSize.body * 0.8,
        color: Colors.textSecondary,
    },
});