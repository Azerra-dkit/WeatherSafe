import {
    View,
    Text,
    StyleSheet,
    Pressable,
} from "react-native";

import { Colors, Spacing } from "../../constants/theme";
import type { WeatherData } from "../../types/weather";
import { useResponsive } from "../../hooks/useResponsive";
import WeatherIcon from "../ui/WeatherIcon";

interface CurrentWeatherProps {
    weather: WeatherData;
    onPress?: () => void;

}

export default function CurrentWeather({
    weather,
    onPress,

}: CurrentWeatherProps) {
    const conditionLabel = weather.condition.replace("-", " ");
    const locationName = weather.location.split(",")[0];

    const { isCompact } = useResponsive();

    return (
            <Pressable
                onPress={onPress}
                disabled={!onPress}
                accessible={false}
                style={[styles.card, isCompact && styles.compactCard]}
            >
            <View style={styles.currentWeather}>
                <View style={styles.weatherDetails}>
                    <Text style={styles.label}>
                        CURRENT CONDITIONS
                    </Text>

                    <Text style={[styles.temperature, isCompact && styles.compactTemperature]}>
                        {weather.temperature}°
                    </Text>

                    <Text style={styles.description}>
                        {conditionLabel} • {locationName}
                    </Text>
                </View>
           <View style={[styles.iconContainer, isCompact && styles.compactIconContainer]}>
                <WeatherIcon
                    condition={weather.condition}
                    size={isCompact ? 36 : 48}
                    color={Colors.highlight}
                />
                </View>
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
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.weatherCard,
        borderRadius: 28,
        padding: Spacing.lg,
    },
    compactCard: {
        padding: Spacing.md,
    },
    compactTemperature: {
        fontSize: 48,
    },
    compactIconContainer: {
        width: 48,
        height: 48,
    },
    currentWeather: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    weatherDetails: {
        flex: 1,
        flexShrink: 1,
        minWidth: 0,
    },
    iconContainer: {
        width: 64,
        height: 64,
        flexShrink: 0,
        alignItems: "center",
        justifyContent: "center",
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