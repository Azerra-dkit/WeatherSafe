import { useIsHydrated } from "./useIsHydrated";
import { Platform, useWindowDimensions } from "react-native";


const COMPACT_BREAKPOINT = 360;

export function useResponsive() {
    const { width } = useWindowDimensions();

    const isHydrated = useIsHydrated();
    const isMounted = Platform.OS !== "web" || isHydrated;

    const isCompact =
        isMounted && width < COMPACT_BREAKPOINT;

    return {
        isCompact,
    };
}