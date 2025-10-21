import { router } from "expo-router";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

export default function Index() {
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 400;
  const isMediumScreen = width >= 400 && width < 768;

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: isSmallScreen ? 16 : 20,
        paddingVertical: 30,
        backgroundColor: "#f5f5f5",
      }}
    >
      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          padding: isSmallScreen ? 20 : isMediumScreen ? 25 : 30,
          maxWidth: 500,
          width: "100%",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 5,
        }}
      >
        <Text
          style={{
            fontSize: isSmallScreen ? 24 : 32,
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: 10,
            color: "#007bff",
          }}
        >
          Welcome to the Quiz!
        </Text>

        <Text
          style={{
            fontSize: isSmallScreen ? 14 : 16,
            textAlign: "center",
            color: "#666",
            marginBottom: isSmallScreen ? 20 : 30,
          }}
        >
          Test your knowledge with our quick quiz
        </Text>

        <View
          style={{
            backgroundColor: "#f9f9f9",
            padding: isSmallScreen ? 16 : 20,
            borderRadius: 8,
            marginBottom: isSmallScreen ? 20 : 30,
            borderLeftWidth: 4,
            borderLeftColor: "#007bff",
          }}
        >
          <Text
            style={{
              fontSize: isSmallScreen ? 18 : 20,
              fontWeight: "600",
              marginBottom: 15,
              color: "#333",
            }}
          >
            Instructions:
          </Text>

          <View style={{ marginBottom: 12 }}>
            <Text
              style={{
                fontSize: isSmallScreen ? 14 : 16,
                color: "#555",
                lineHeight: isSmallScreen ? 20 : 24,
              }}
            >
              📝 <Text style={{ fontWeight: "600" }}>Total Questions:</Text> 10
            </Text>
          </View>

          <View style={{ marginBottom: 12 }}>
            <Text
              style={{
                fontSize: isSmallScreen ? 14 : 16,
                color: "#555",
                lineHeight: isSmallScreen ? 20 : 24,
              }}
            >
              ⏱️ <Text style={{ fontWeight: "600" }}>Time per Question:</Text>{" "}
              15 seconds
            </Text>
          </View>

          <View style={{ marginBottom: 12 }}>
            <Text
              style={{
                fontSize: isSmallScreen ? 14 : 16,
                color: "#555",
                lineHeight: isSmallScreen ? 20 : 24,
              }}
            >
              ⏰ <Text style={{ fontWeight: "600" }}>Total Time:</Text> 2½
              minutes
            </Text>
          </View>

          <View style={{ marginBottom: 12 }}>
            <Text
              style={{
                fontSize: isSmallScreen ? 14 : 16,
                color: "#555",
                lineHeight: isSmallScreen ? 20 : 24,
              }}
            >
              🔄 <Text style={{ fontWeight: "600" }}>Navigation:</Text> You can
              go back to previous questions
            </Text>
          </View>

          <View>
            <Text
              style={{
                fontSize: isSmallScreen ? 14 : 16,
                color: "#555",
                lineHeight: isSmallScreen ? 20 : 24,
              }}
            >
              ⚡ <Text style={{ fontWeight: "600" }}>Auto-advance:</Text> Quiz
              moves to next question when time runs out
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => router.replace("../(quiz)")}
          style={{
            backgroundColor: "#007bff",
            paddingVertical: isSmallScreen ? 14 : 16,
            paddingHorizontal: isSmallScreen ? 24 : 32,
            borderRadius: 8,
            alignItems: "center",
            shadowColor: "#007bff",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 5,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: isSmallScreen ? 16 : 18,
              fontWeight: "bold",
            }}
          >
            Start Quiz
          </Text>
        </TouchableOpacity>

        <Text
          style={{
            fontSize: isSmallScreen ? 12 : 14,
            color: "#999",
            textAlign: "center",
            marginTop: isSmallScreen ? 16 : 20,
          }}
        >
          Good luck! 🍀
        </Text>
      </View>
    </ScrollView>
  );
}
