import { View, Text, StyleSheet } from "react-native";

import {
    Colors,
    Spacing,
    FontSize,
} from "../../constants/theme";

import type {
    DailyForecast as DailyForecastData,
} from "../../types/weather";

import Card from "../ui/Card";
import WeatherIcon from "../ui/WeatherIcon";

interface DailyForecastProps {
    forecasts: DailyForecastData[];
}

export default function DailyForecast({
    forecasts,
}: DailyForecastProps) {
    if (forecasts.length === 0) {
        return null;
    }

    const minimum = Math.min(
        ...forecasts.map((forecast) => forecast.low)
    );

    const maximum = Math.max(
        ...forecasts.map((forecast) => forecast.high)
    );

    const range = maximum - minimum || 1;

    return (
        <Card>
            <Text style={styles.title}>
                5-Day Outlook
            </Text>

            {forecasts.map((forecast, index) => {
                const offset =
                    ((forecast.low - minimum) / range) * 100;

                const barWidth =
                    ((forecast.high - forecast.low) / range) * 100;

                return (
                    <View
                        key={forecast.day}
                        style={[
                            styles.forecastRow,
                            index < forecasts.length - 1 &&
                                styles.rowDivider,
                        ]}
                    >
                        <Text style={styles.day}>
                            {forecast.day}
                        </Text>

                        <WeatherIcon
                            condition={forecast.condition}
                            size={20}
                        />

                        <Text style={styles.low}>
                            {forecast.low}°
                        </Text>

                        <View style={styles.temperatureTrack}>
                            <View
                                style={[
                                    styles.temperatureBar,
                                    {
                                        left: `${offset}%`,
                                        width: `${barWidth}%`,
                                    },
                                ]}
                            />
                        </View>

                        <Text style={styles.high}>
                            {forecast.high}°
                        </Text>
                    </View>
                );
            })}
        </Card>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: FontSize.heading,
        fontFamily: "serif",
        fontWeight: "700",
        color: Colors.text,
        marginBottom: Spacing.sm,
    },
    forecastRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: Spacing.md,
        gap: Spacing.sm,
    },
    rowDivider: {
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    day: {
        flex: 1.5,
        fontSize: FontSize.body,
        color: Colors.text,
    },
    low: {
        fontSize: FontSize.body,
        color: Colors.textSecondary,
    },
    high: {
        fontSize: FontSize.body,
        fontWeight: "600",
        color: Colors.text,
    },
    temperatureTrack: {
        flex: 1,
        minWidth: 20,
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.border,
        position: "relative",
    },
    temperatureBar: {
        position: "absolute",
        height: "100%",
        borderRadius: 3,
        backgroundColor: Colors.accent,
    },
});