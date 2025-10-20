import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>welcome</Text>
      <TouchableOpacity onPress={() => router.replace("../(quiz)")}>
        <Text>start</Text>
      </TouchableOpacity>
    </View>
  );
}
