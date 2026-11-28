import { useEffect, useState } from "react";
import { Platform, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { ComponentProps } from "react";

type AppIconProps = ComponentProps<typeof Feather>;

export default function AppIcon(props: AppIconProps) {
    const [isMounted, setIsMounted] = useState(
        Platform.OS !== "web"
    );

    useEffect(() => {
        setIsMounted(true);
    }, []);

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