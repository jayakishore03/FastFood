import { View, Text } from "react-native";
import { SafeAreaView } from "react-native";
import { Slot } from "expo-router";

export default function _Layout() {
    return (
        <SafeAreaView>
            <Text>Auth Layout</Text>
            <Slot />
        </SafeAreaView>
    )
}