import { useEffect, useState } from "react";
import { Platform, useWindowDimensions } from "react-native";

const COMPACT_BREAKPOINT = 360;

export function useResponsive() {
    const { width } = useWindowDimensions();

    const [isMounted, setIsMounted] = useState(
        Platform.OS !== "web"
    );

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const isCompact =
        isMounted && width < COMPACT_BREAKPOINT;

    return {
        isCompact,
    };
}