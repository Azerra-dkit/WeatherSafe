import { Platform, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { useIsHydrated } from "../../hooks/useIsHydrated";

type AppIconProps = ComponentProps<typeof Feather>;

export default function AppIcon(props: AppIconProps) {
    const isHydrated = useIsHydrated();
    const isMounted = Platform.OS !== "web" || isHydrated;

    if (!isMounted) {
        const size = props.size ?? 24;

        return (
            <View
                style={{
                    width: size,
                    height: size,
                }}
            />
        );
    }

    return <Feather {...props} />;
}