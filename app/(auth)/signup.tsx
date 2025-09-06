import { View, Text, Button } from "react-native";
import { router } from "expo-router";
const SignIn = (): React.JSX.Element => {
    return (
        <View>
            <Text>SignIn</Text>
            <Button title="Sign In" onPress={() => router.push("/sign-in")} />
        </View>
    )
}