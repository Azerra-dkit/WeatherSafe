import { useEffect, useState } from "react";
import { useNetworkState } from "expo-network";

import { fetchWeather } from "../services/weatherService";
import type { WeatherState } from "../types/weather";

export function useWeather() {
    const network = useNetworkState();

    const [state, setState] = useState<WeatherState>({
        status: "loading",
    });

    const [requestId, setRequestId] = useState(0);

    const isOffline =
        network.isConnected === false ||
        network.isInternetReachable === false;

    useEffect(() => {
        let isActive = true;

        async function loadWeather() {
            if (isOffline) {
                setState({ status: "offline" });
                return;
            }

            setState({ status: "loading" });

            try {
                const data = await fetchWeather();

                if (!isActive) {
                    return;
                }

                if (data === null) {
                    setState({ status: "empty" });
                    return;
                }

                setState({
                    status: "success",
                    data,
                });
            } catch {
                if (!isActive) {
                    return;
                }

                setState({
                    status: "error",
                    message: "Unable to retrieve weather information.",
                });
            }
        }

        void loadWeather();

        return () => {
            isActive = false;
        };
    }, [isOffline, requestId]);

    function retry() {
        setRequestId((previous) => previous + 1);
    }

    return {
        state: isOffline
            ? ({ status: "offline" } as const)
            : state,
        retry,
    };
}