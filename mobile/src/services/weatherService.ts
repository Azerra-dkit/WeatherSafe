import { mockWeather } from "../data/mockWeather";
import type { WeatherData } from "../types/weather";

export async function fetchWeather(): Promise<WeatherData | null> {
    // Simulate the delay of a weather API request.
    await new Promise<void>((resolve) => {
        setTimeout(resolve, 1200);
    });

    return mockWeather;
}