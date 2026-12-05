export type WeatherCondition =
    | "sunny"
    | "partly-cloudy"
    | "cloudy"
    | "rain"
    | "clear-night";

export interface HourlyForecast {
    time: string;
    temperature: number;
    condition: WeatherCondition;
}

export interface DailyForecast {
    day: string;
    condition: WeatherCondition;
    low: number;
    high: number;
}

export interface WeatherData {
    location: string;
    temperature: number;
    condition: WeatherCondition;
    hourlyForecast: HourlyForecast[];
    dailyForecast: DailyForecast[];
}

export type WeatherState =
| { status: "loading" }
| { status: "success"; data: WeatherData }
| { status: "offline" }
| { status: "empty" }
| { status: "error"; message: string };