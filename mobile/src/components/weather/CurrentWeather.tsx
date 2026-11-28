import { View, Text, StyleSheet } from "react-native";

import { Colors, Spacing } from "../../constants/theme";
import type { WeatherData } from "../../types/weather";
import WeatherIcon from "../ui/WeatherIcon";

interface CurrentWeatherProps {
    weather: WeatherData;
}

export default function CurrentWeather({
    weather,
}: CurrentWeatherProps) {
    const conditionLabel = weather.condition.replace("-", " ");
    const locationName = weather.location.split(",")[0];

    return (
        <View style={styles.card}>
            <View style={styles.currentWeather}>
                <View style={styles.weatherDetails}>
                    <Text style={styles.label}>
                        CURRENT CONDITIONS
                    </Text>

                    <Text style={styles.temperature}>
                        {weather.temperature}°
                    </Text>

                    <Text style={styles.description}>
                        {conditionLabel} • {locationName}
                    </Text>
                </View>

                <WeatherIcon
                    condition={weather.condition}
                    size={48}
                    color={Colors.highlight}
                />
            </View>

            <View style={styles.divider} />

            <View style={styles.forecastRow}>
                {weather.hourlyForecast.map((forecast) => (
                    <View
                        key={forecast.time}
                        style={styles.forecastItem}
                    >
                        <Text style={styles.time}>
                            {forecast.time}
                        </Text>

                        <WeatherIcon
                            condition={forecast.condition}
                            size={20}
                            color={Colors.highlight}
                        />

                        <Text style={styles.forecastTemperature}>
                            {forecast.temperature}°
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.weatherCard,
        borderRadius: 28,
        padding: Spacing.lg,
    },
    currentWeather: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    weatherDetails: {
        flex: 1,
    },
    label: {
        fontSize: 14,
        color: Colors.mutedOnDark,
        fontWeight: "500",
    },
    temperature: {
        fontSize: 64,
        fontFamily: "serif",
        color: Colors.textOnDark,
        fontWeight: "400",
    },
    description: {
        fontSize: 15,
        color: Colors.highlight,
        textTransform: "capitalize",
    },
    divider: {
        height: 1,
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        marginVertical: Spacing.md,
    },
    forecastRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    forecastItem: {
        flex: 1,
        alignItems: "center",
        gap: 6,
    },
    time: {
        fontSize: 12,
        color: Colors.mutedOnDark,
    },
    forecastTemperature: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.textOnDark,
    },
});