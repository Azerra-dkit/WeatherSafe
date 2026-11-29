import type { WeatherData } from "../types/weather";

export const mockWeather: WeatherData = {
    location: "Dundalk, Ireland",
    temperature: 18,
    condition: "partly-cloudy",

    hourlyForecast: [
        { time: "09:00", temperature: 15, condition: "cloudy" },
        { time: "12:00", temperature: 18, condition: "partly-cloudy" },
        { time: "15:00", temperature: 17, condition: "partly-cloudy" },
        { time: "18:00", temperature: 14, condition: "clear-night" },
    ],

    dailyForecast: [
        { day: "Today", condition: "partly-cloudy", low: 12, high: 18 },
        { day: "Tomorrow", condition: "cloudy", low: 10, high: 16 },
        { day: "Monday", condition: "rain", low: 9, high: 15 },
        { day: "Tuesday", condition: "sunny", low: 11, high: 19 },
        { day: "Wednesday", condition: "partly-cloudy", low: 12, high: 17 },
    ],
};