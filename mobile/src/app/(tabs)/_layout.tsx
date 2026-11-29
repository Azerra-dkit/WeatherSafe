import { Tabs } from "expo-router";
import AppIcon from "../../components/ui/AppIcon";
import { Colors, FontSize } from "../../constants/theme";

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,

                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.textSecondary,

                tabBarStyle: {
                    backgroundColor: Colors.navigation,
                    borderTopColor: Colors.border,
                },

                tabBarLabelStyle: {
                    fontSize: FontSize.caption,
                    fontWeight: "500",
                },

                tabBarLabelPosition: "below-icon",
                tabBarHideOnKeyboard: true,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Forecast",
                    tabBarIcon: ({ color, size }) => (
                        <AppIcon
                            name="cloud"
                            color={typeof color === "number" ? Colors.textSecondary : (color ?? Colors.textSecondary)}
                            size={size}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="radar"
                options={{
                    title: "Radar",
                    tabBarIcon: ({ color, size }) => (
                        <AppIcon
                            name="map"
                            color={typeof color === "number" ? Colors.textSecondary : (color ?? Colors.textSecondary)}
                            size={size}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="saved"
                options={{
                    title: "Saved",
                    tabBarIcon: ({ color, size }) => (
                        <AppIcon
                            name="bookmark"
                            color={typeof color === "number" ? Colors.textSecondary : (color ?? Colors.textSecondary)}
                            size={size}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="settings"
                options={{
                    title: "Settings",
                    tabBarIcon: ({ color, size }) => (
                        <AppIcon
                            name="settings"
                            color={typeof color === "number" ? Colors.textSecondary : (color ?? Colors.textSecondary)}
                            size={size}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}