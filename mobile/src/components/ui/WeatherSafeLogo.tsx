import { View, Text, StyleSheet } from "react-native";
import Svg, { Circle, Line, Path } from "react-native-svg";

import { Colors } from "../../constants/theme";

// Brand colours taken from the Figma landing frame
export const BrandColors = {
    navy: "#2E2A5A",
    peach: "#F0A57A",
    lavender: "#8E86C9",
};

interface WeatherSafeLogoProps {
    /** Overall scale. 1 = size used on the landing screen. */
    scale?: number;
    /** Colour behind the logo, used to mask the sun behind the cloud. */
    backgroundColor?: string;
}

export default function WeatherSafeLogo({
                                            scale = 1,
                                            backgroundColor = Colors.background,
                                        }: WeatherSafeLogoProps) {
    const iconSize = 96 * scale;
    const fontSize = 40 * scale;
    const swooshWidth = 210 * scale;

    return (
        <View style={styles.container} accessibilityRole="image" accessibilityLabel="WeatherSafe">
            {/* Sun + cloud mark */}
            <Svg width={iconSize} height={iconSize * 0.9} viewBox="0 0 100 90">
                {/* Sun rays */}
                <Line x1="60" y1="12" x2="60" y2="5" stroke={BrandColors.peach} strokeWidth={5} strokeLinecap="round" />
                <Line x1="74.1" y1="17.9" x2="79.1" y2="12.9" stroke={BrandColors.peach} strokeWidth={5} strokeLinecap="round" />
                <Line x1="80" y1="32" x2="87" y2="32" stroke={BrandColors.peach} strokeWidth={5} strokeLinecap="round" />
                <Line x1="45.9" y1="17.9" x2="40.9" y2="12.9" stroke={BrandColors.peach} strokeWidth={5} strokeLinecap="round" />
                <Line x1="77.3" y1="42" x2="83.4" y2="45.5" stroke={BrandColors.peach} strokeWidth={5} strokeLinecap="round" />

                {/* Sun body */}
                <Circle cx="60" cy="32" r="14" stroke={BrandColors.peach} strokeWidth={5} fill="none" />

                {/* Cloud — filled with the background colour so it sits in front of the sun */}
                <Path
                    d="M24 76 H64 A12 12 0 0 0 64 52 A16 16 0 0 0 34 46 A16 16 0 0 0 24 76 Z"
                    fill={backgroundColor}
                    stroke={BrandColors.peach}
                    strokeWidth={5}
                    strokeLinejoin="round"
                />
            </Svg>

            {/* Wordmark */}
            <Text style={[styles.wordmark, { fontSize }]}>
                <Text style={{ color: BrandColors.navy }}>Weather</Text>
                <Text style={{ color: BrandColors.peach }}>Safe</Text>
            </Text>

            {/* Swoosh underline */}
            <Svg
                width={swooshWidth}
                height={14 * scale}
                viewBox="0 0 210 14"
                style={{ marginTop: -4 * scale }}
            >
                <Path
                    d="M6 11 Q 70 1 204 6"
                    stroke={BrandColors.lavender}
                    strokeWidth={3}
                    strokeLinecap="round"
                    fill="none"
                />
            </Svg>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
    },
    wordmark: {
        fontWeight: "700",
        letterSpacing: -0.5,
        marginTop: -8,
    },
});