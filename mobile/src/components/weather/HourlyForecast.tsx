import { View, Text, StyleSheet } from "react-native";

import {
    Colors,
    Spacing,
    BorderRadius,
    FontSize,
} from "../../constants/theme";

import type {
    HourlyForecast as HourlyForecastData,
} from "../../types/weather";

import Card from "../ui/Card";
import WeatherIcon from "../ui/WeatherIcon";

interface HourlyForecastProps {
    forecasts: HourlyForecastData[];
}

export default function HourlyForecast({
    forecasts,
}: HourlyForecastProps) {
    return (
        <Card>
            <Text style={styles.title}>
                Today&apos;s Forecast
            </Text>

            <View style={styles.forecastRow}>
                {forecasts.map((forecast) => (
                    <View
                        key={forecast.time}
                        style={styles.forecastItem}
                    >
                        <Text style={styles.time}>
                            {forecast.time}
                        </Text>

                        <WeatherIcon
                            condition={forecast.condition}
                            size={24}
                        />

                        <Text style={styles.temperature}>
                            {forecast.temperature}°
                        </Text>
                    </View>
                ))}
            </View>
        </Card>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: FontSize.heading,
        fontFamily: "serif",
        fontWeight: "700",
        color: Colors.text,
        marginBottom: Spacing.md,
    },
    forecastRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: Spacing.sm,
    },
    forecastItem: {
        flexGrow: 1,
        flexBasis: 48,
        minWidth: 48,
        backgroundColor: Colors.background,
        borderRadius: BorderRadius.md,
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.xs,
        alignItems: "center",
        gap: Spacing.sm,
    },
    time: {
        fontSize: FontSize.caption,
        color: Colors.textSecondary,
    },
    temperature: {
        fontSize: FontSize.subtitle,
        fontWeight: "600",
        color: Colors.text,
    },
});