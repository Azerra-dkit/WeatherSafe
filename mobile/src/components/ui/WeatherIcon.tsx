import { Feather } from "@expo/vector-icons";
import type { ComponentProps } from "react";

import { Colors, Palette } from "../../constants/theme";
import type { WeatherCondition } from "../../types/weather";

interface WeatherIconProps {
    condition: WeatherCondition;
    size?: number;
    color?: string;
}

type IconName = ComponentProps<typeof Feather>["name"];

const weatherIcons: Record<WeatherCondition, IconName> = {
    sunny: "sun",
    "partly-cloudy": "cloud",
    cloudy: "cloud",
    rain: "cloud-rain",
    "clear-night": "moon",
};

const weatherColors: Record<WeatherCondition, string> = {
    sunny: Palette.cinnamonSatin,
    "partly-cloudy": Palette.cinnamonSatin,
    cloudy: Colors.textSecondary,
    rain: Palette.ube,
    "clear-night": Palette.americanBlue,
};

export default function WeatherIcon({
    condition,
    size = 24,
    color,
}: WeatherIconProps) {
    return (
        <Feather
            name={weatherIcons[condition]}
            size={size}
            color={color ?? weatherColors[condition]}
        />
    );
}