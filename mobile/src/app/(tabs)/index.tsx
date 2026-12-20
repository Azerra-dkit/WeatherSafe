import { useCallback } from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppIcon from "../../components/ui/AppIcon";

import { Colors, Spacing } from "../../constants/theme";
import { mockWeather } from "../../data/mockWeather";

import CurrentWeather from "../../components/weather/CurrentWeather";
import HourlyForecast from "../../components/weather/HourlyForecast";
import DailyForecast from "../../components/weather/DailyForecast";

import { useTripleTap } from "../../hooks/useTripleTap";
import CountdownView from "../../features/countdown/components/CountdownView";
import { useCountdown } from "../../features/countdown/hooks/useCountdown";
import { sendTestAlertNotification } from "../../features/countdown/services/alertService";

export default function Index() {
    const handleAlertExpire = useCallback(() => {
        sendTestAlertNotification();
    }, []);

    const countdown = useCountdown(5, {
        onExpire: handleAlertExpire,
    });

    const handleWeatherTap = useTripleTap({
        onActivate: countdown.start,
        enabled: countdown.state.status === "idle",
    });

    return (
        <SafeAreaView style={styles.container}
            edges={["top", "left", "right"]}> 
            <ScrollView contentContainerStyle={styles.content}>

                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>
                            WeatherSafe
                        </Text>

                        <View style={styles.locationRow}>
                            <AppIcon
                                name="map-pin"
                                size={14}
                                color={Colors.primary}
                            />

                            <Text style={styles.location}>
                                {mockWeather.location}
                            </Text>
                        </View>
                    </View>
                </View>

                <CurrentWeather
                    weather={mockWeather}
                    onPress={handleWeatherTap}
                />

                <CountdownView
                    state={countdown.state}
                    onCancel={countdown.cancel}
                />

                <HourlyForecast
                    forecasts={mockWeather.hourlyForecast}
                />

                <DailyForecast
                    forecasts={mockWeather.dailyForecast}
                />     

                <Text style={styles.disclaimer}>
                    Sample weather data
                </Text>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        padding: Spacing.md,
        paddingBottom: Spacing.xl,
        gap: Spacing.md,
        width: "100%",
        maxWidth: 600,
        alignSelf: "center",
    },
    header: {
        paddingVertical: Spacing.md,
    },
    title: {
        fontSize: 26,
        fontFamily: "serif",
        fontWeight: "700",
        color: Colors.text,
    },
    locationRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        marginTop: 4,
    },
    location: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    disclaimer: {
        fontSize: 12,
        color: Colors.textSecondary,
        textAlign: "center",
    },
});