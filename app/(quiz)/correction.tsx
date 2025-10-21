import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useQuizStore } from "../../store/useQuizStore";

export default function CorrectionPage() {
  const { resetQuiz, score, quizData, failedQuestions, answers } =
    useQuizStore();
  const router = useRouter();
  const [failed, setFailed] = useState(failedQuestions);

  // Responsive sizing
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 400;
  const isMediumScreen = width >= 400 && width < 768;

  useEffect(() => {
    const loadFailed = async () => {
      const stored = await AsyncStorage.getItem("failedQuestions");
      if (stored) setFailed(JSON.parse(stored));
      console.log(answers);
    };
    loadFailed();
  }, []);

  const handleRestart = async () => {
    await resetQuiz();
    router.replace("/");
  };

  // Calculate pass percentage
  const percentage = Math.round((score / quizData.length) * 100);
  const passed = percentage >= 50;

  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingHorizontal: isSmallScreen ? 16 : 20,
        paddingVertical: isSmallScreen ? 10 : 20,
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* Header Section */}
      <View
        style={{
          backgroundColor: "#fff",
          padding: isSmallScreen ? 16 : 20,
          borderRadius: 12,
          marginBottom: isSmallScreen ? 16 : 20,
          alignItems: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: isSmallScreen ? 24 : 28,
            fontWeight: "bold",
            marginBottom: 10,
            color: "#333",
          }}
        >
          Quiz Results
        </Text>

        <View
          style={{
            backgroundColor: passed ? "#d4edda" : "#f8d7da",
            paddingVertical: isSmallScreen ? 12 : 16,
            paddingHorizontal: isSmallScreen ? 20 : 24,
            borderRadius: 8,
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontSize: isSmallScreen ? 28 : 36,
              fontWeight: "bold",
              color: passed ? "#28a745" : "#dc3545",
              textAlign: "center",
            }}
          >
            {score} / {quizData.length}
          </Text>
        </View>

        <Text
          style={{
            fontSize: isSmallScreen ? 16 : 18,
            color: passed ? "#28a745" : "#dc3545",
            fontWeight: "600",
          }}
        >
          {percentage}% - {passed ? "Passed! 🎉" : "Keep practicing! 💪"}
        </Text>
      </View>

      {/* Failed Questions List */}
      {failed.length === 0 ? (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 20,
          }}
        >
          <Text
            style={{
              textAlign: "center",
              fontSize: isSmallScreen ? 20 : 24,
              fontWeight: "600",
              color: "#28a745",
            }}
          >
            🎉 Perfect Score!
          </Text>
          <Text
            style={{
              textAlign: "center",
              fontSize: isSmallScreen ? 14 : 16,
              color: "#666",
              marginTop: 8,
            }}
          >
            You got all answers correct!
          </Text>
        </View>
      ) : (
        <>
          <Text
            style={{
              fontSize: isSmallScreen ? 16 : 18,
              fontWeight: "600",
              marginBottom: isSmallScreen ? 8 : 12,
              color: "#333",
            }}
          >
            Review Incorrect Answers ({failed.length})
          </Text>

          <FlatList
            data={failed}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
            renderItem={({ item, index }) => {
              const userAnswer = answers[item.id];

              return (
                <View
                  style={{
                    backgroundColor: "#fff",
                    padding: isSmallScreen ? 14 : 16,
                    borderRadius: 10,
                    marginBottom: isSmallScreen ? 10 : 12,
                    borderLeftWidth: 4,
                    borderLeftColor: "#dc3545",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.05,
                    shadowRadius: 2,
                    elevation: 2,
                  }}
                >
                  <Text
                    style={{
                      fontSize: isSmallScreen ? 12 : 14,
                      color: "#999",
                      marginBottom: 6,
                      fontWeight: "600",
                    }}
                  >
                    Question {index + 1}
                  </Text>

                  <Text
                    style={{
                      fontSize: isSmallScreen ? 15 : 17,
                      fontWeight: "600",
                      color: "#333",
                      marginBottom: 10,
                      lineHeight: isSmallScreen ? 20 : 24,
                    }}
                  >
                    {item.question}
                  </Text>

                  <View
                    style={{
                      backgroundColor: "#fff3cd",
                      padding: isSmallScreen ? 8 : 10,
                      borderRadius: 6,
                      marginBottom: 8,
                      borderLeftWidth: 3,
                      borderLeftColor: "#ffc107",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: isSmallScreen ? 13 : 14,
                        color: "#856404",
                      }}
                    >
                      <Text style={{ fontWeight: "600" }}>Your Answer: </Text>
                      {userAnswer || "No Answer"}
                    </Text>
                  </View>

                  <View
                    style={{
                      backgroundColor: "#d4edda",
                      padding: isSmallScreen ? 8 : 10,
                      borderRadius: 6,
                      borderLeftWidth: 3,
                      borderLeftColor: "#28a745",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: isSmallScreen ? 13 : 14,
                        color: "#155724",
                      }}
                    >
                      <Text style={{ fontWeight: "600" }}>
                        Correct Answer:{" "}
                      </Text>
                      {item.correctAnswer}
                    </Text>
                  </View>
                </View>
              );
            }}
          />
        </>
      )}

      {/* Restart Button */}
      <TouchableOpacity
        style={{
          backgroundColor: "#007bff",
          paddingVertical: isSmallScreen ? 14 : 16,
          paddingHorizontal: isSmallScreen ? 20 : 24,
          borderRadius: 10,
          marginTop: isSmallScreen ? 12 : 16,
          shadowColor: "#007bff",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 5,
        }}
        onPress={handleRestart}
      >
        <Text
          style={{
            color: "#fff",
            textAlign: "center",
            fontSize: isSmallScreen ? 15 : 17,
            fontWeight: "bold",
          }}
        >
          Restart Quiz
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
