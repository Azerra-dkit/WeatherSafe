import { ScrollView, View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppIcon from "../../components/ui/AppIcon";

import { Colors, Spacing } from "../../constants/theme";
import { useWeather } from "../../hooks/useWeather";
import WeatherStateView from "../../components/weather/WeatherStateView";

import CurrentWeather from "../../components/weather/CurrentWeather";
import HourlyForecast from "../../components/weather/HourlyForecast";
import DailyForecast from "../../components/weather/DailyForecast";

export default function Index() {
    const { state, retry } = useWeather();

    return (
        <SafeAreaView
            style={styles.container}
            edges={["top", "left", "right"]}
        >
            <ScrollView contentContainerStyle={styles.content}>

                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>
                            WeatherSafe
                        </Text>

                        {state.status === "success" && (
                            <View style={styles.locationRow}>
                                <AppIcon
                                    name="map-pin"
                                    size={14}
                                    color={Colors.primary}
                                />

                                <Text style={styles.location}>
                                    {state.data.location}
                                </Text>
                            </View>
                        )}
                    </View>
                </View>

                {state.status === "success" ? (
                    <>
                        <CurrentWeather weather={state.data} />

                        <HourlyForecast
                            forecasts={state.data.hourlyForecast}
                        />

                        <DailyForecast
                            forecasts={state.data.dailyForecast}
                        />

                        <Text style={styles.disclaimer}>
                            Sample weather data
                        </Text>
                    </>
                ) : (
                    <WeatherStateView
                        state={state}
                        onRetry={retry}
                    />
                )}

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