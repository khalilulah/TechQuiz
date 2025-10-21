import { useEffect, useRef, useState } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { useQuizStore } from "../../store/useQuizStore";

export default function QuizScreen() {
  const {
    quizData,
    currentIndex,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    submitQuiz,
    answers,
  } = useQuizStore();
  const question = quizData[currentIndex];

  // Responsive sizing
  const { width, height } = useWindowDimensions();
  const isSmallScreen = width < 400;
  const isMediumScreen = width >= 400 && width < 768;

  // Store timer states for each question
  const timerStates = useRef<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(() => {
    return timerStates.current[question.id] ?? 15;
  });
  const [disabled, setDisabled] = useState(false);

  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === quizData.length - 1;

  // Timer effect
  useEffect(() => {
    // Initialize or restore timer for this question
    const savedTime = timerStates.current[question.id];
    if (savedTime !== undefined) {
      setTimeLeft(savedTime);
      setDisabled(savedTime === 0);
    } else {
      setTimeLeft(15);
      setDisabled(false);
      timerStates.current[question.id] = 15;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev <= 1 ? 0 : prev - 1;
        timerStates.current[question.id] = newTime;

        if (newTime === 0) {
          clearInterval(timer);
          setDisabled(true);

          // Auto-advance to next question or submit on last question
          setTimeout(() => {
            if (isLastQuestion) {
              submitQuiz();
            } else {
              nextQuestion();
            }
          }, 500); // Small delay for better UX
        }

        return newTime;
      });
    }, 1000);

    // cleanup when switching questions
    return () => clearInterval(timer);
  }, [currentIndex, question.id, isLastQuestion, nextQuestion, submitQuiz]);

  const handleSelect = (option: string) => {
    if (!disabled) {
      selectAnswer(question.id, option);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        paddingHorizontal: isSmallScreen ? 16 : 20,
        paddingVertical: isSmallScreen ? 20 : 30,
      }}
    >
      <View style={{ maxWidth: 600, width: "100%", alignSelf: "center" }}>
        {/* Question Number and Timer Row */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: isSmallScreen ? 12 : 16,
          }}
        >
          <Text
            style={{
              fontSize: isSmallScreen ? 14 : 16,
              color: "#666",
              fontWeight: "600",
            }}
          >
            Question {currentIndex + 1}/{quizData.length}
          </Text>
          <Text
            style={{
              fontSize: isSmallScreen ? 14 : 16,
              color: timeLeft <= 5 ? "red" : "green",
              fontWeight: "bold",
            }}
          >
            ⏱️ {timeLeft}s
          </Text>
        </View>

        {/* Question */}
        <Text
          style={{
            fontSize: isSmallScreen ? 16 : 20,
            fontWeight: "bold",
            marginBottom: isSmallScreen ? 16 : 20,
            lineHeight: isSmallScreen ? 22 : 28,
            color: "#333",
          }}
        >
          {question.question}
        </Text>

        {/* Options */}
        {question.options.map((option) => {
          const selected = answers[question.id] === option;
          return (
            <TouchableOpacity
              key={option}
              disabled={disabled}
              onPress={() => handleSelect(option)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                padding: isSmallScreen ? 12 : 16,
                borderRadius: 8,
                marginVertical: isSmallScreen ? 4 : 6,
                backgroundColor: "#f9f9f9",
                borderWidth: selected ? 2 : 1,
                borderColor: selected ? "#007bff" : "#ddd",
                opacity: disabled ? 0.5 : 1,
              }}
            >
              <View
                style={{
                  width: isSmallScreen ? 18 : 20,
                  height: isSmallScreen ? 18 : 20,
                  borderRadius: isSmallScreen ? 9 : 10,
                  borderWidth: 2,
                  borderColor: selected ? "#007bff" : "#999",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                {selected && (
                  <View
                    style={{
                      width: isSmallScreen ? 8 : 10,
                      height: isSmallScreen ? 8 : 10,
                      borderRadius: isSmallScreen ? 4 : 5,
                      backgroundColor: "#007bff",
                    }}
                  />
                )}
              </View>
              <Text
                style={{
                  color: "#000",
                  flex: 1,
                  fontSize: isSmallScreen ? 14 : 16,
                  lineHeight: isSmallScreen ? 20 : 22,
                }}
              >
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}

        {/* Navigation Buttons */}
        <View
          style={{
            flexDirection: "row",
            marginTop: isSmallScreen ? 20 : 30,
            gap: 10,
          }}
        >
          {!isFirstQuestion && (
            <TouchableOpacity
              onPress={prevQuestion}
              style={{
                flex: 1,
                backgroundColor: "#6c757d",
                paddingVertical: isSmallScreen ? 12 : 15,
                paddingHorizontal: isSmallScreen ? 16 : 20,
                borderRadius: 8,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  textAlign: "center",
                  fontSize: isSmallScreen ? 14 : 16,
                  fontWeight: "600",
                }}
              >
                Previous
              </Text>
            </TouchableOpacity>
          )}

          {!isLastQuestion ? (
            <TouchableOpacity
              onPress={nextQuestion}
              disabled={!disabled && !answers[question.id]}
              style={{
                flex: 1,
                backgroundColor: "#007bff",
                paddingVertical: isSmallScreen ? 12 : 15,
                paddingHorizontal: isSmallScreen ? 16 : 20,
                borderRadius: 8,
                opacity: !disabled && !answers[question.id] ? 0.5 : 1,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  textAlign: "center",
                  fontSize: isSmallScreen ? 14 : 16,
                  fontWeight: "600",
                }}
              >
                Next
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={submitQuiz}
              disabled={!disabled && !answers[question.id]}
              style={{
                flex: 1,
                backgroundColor: "#28a745",
                paddingVertical: isSmallScreen ? 12 : 15,
                paddingHorizontal: isSmallScreen ? 16 : 20,
                borderRadius: 8,
                opacity: !disabled && !answers[question.id] ? 0.5 : 1,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  textAlign: "center",
                  fontSize: isSmallScreen ? 14 : 16,
                  fontWeight: "600",
                }}
              >
                Submit
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );
}
