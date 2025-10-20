import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useQuizStore } from "../../store/useQuizStore";

export default function QuizScreen() {
  const { quizData, currentIndex, selectAnswer, nextQuestion, answers } =
    useQuizStore();
  const question = quizData[currentIndex];
  const [timeLeft, setTimeLeft] = useState(15); // 15 seconds for each question
  const [disabled, setDisabled] = useState(false); // disable options when time runs out

  // Timer effect
  useEffect(() => {
    setTimeLeft(15);
    setDisabled(false);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setDisabled(true); // disable options
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // cleanup when switching questions
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleSelect = (option: string) => {
    if (!disabled) {
      selectAnswer(question.id, option);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
        {question.question}
      </Text>
      <Text style={{ fontSize: 16, color: timeLeft <= 5 ? "red" : "green" }}>
        Time left: {timeLeft}s
      </Text>

      {question.options.map((option) => {
        const selected = answers[question.id] === option;
        return (
          <TouchableOpacity
            key={option}
            disabled={disabled}
            onPress={() => handleSelect(option)}
            style={{
              backgroundColor: selected ? "#007bff" : "#f1f1f1",
              padding: 12,
              borderRadius: 8,
              marginVertical: 5,
              opacity: disabled ? 0.5 : 1,
            }}
          >
            <Text style={{ color: selected ? "#fff" : "#000" }}>{option}</Text>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity
        onPress={nextQuestion}
        disabled={!disabled && !answers[question.id]} // must answer or time run out
        style={{
          marginTop: 20,
          backgroundColor: "#007bff",
          padding: 15,
          borderRadius: 8,
          opacity: !disabled && !answers[question.id] ? 0.5 : 1,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}
