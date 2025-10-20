import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useQuizStore } from "../../store/useQuizStore";

export default function CorrectionPage() {
  const { resetQuiz, score, quizData, failedQuestions, answers } =
    useQuizStore();
  const router = useRouter();
  const [failed, setFailed] = useState(failedQuestions);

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

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Score Page</Text>
      <Text style={styles.score}>
        Your Score: {score} / {quizData.length}
      </Text>
      {failed.length === 0 ? (
        <Text style={styles.empty}>🎉 You got all answers correct!</Text>
      ) : (
        <FlatList
          data={failed}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const userAnswer = answers[item.id];

            return (
              <View style={styles.card}>
                <Text style={styles.question}>{item.question}</Text>
                <Text style={styles.incorrect}>
                  {" "}
                  Your Answer: {userAnswer || "No Answer"}
                </Text>
                <Text style={styles.correct}>
                  Correct Answer: {item.correctAnswer}
                </Text>
              </View>
            );
          }}
        />
      )}

      <TouchableOpacity style={styles.button} onPress={handleRestart}>
        <Text style={styles.buttonText}>Restart Quiz</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  card: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  score: {
    fontSize: 20,
    color: "green",
    marginBottom: 20,
  },
  question: { fontSize: 18 },
  correct: { color: "green", fontSize: 14, marginTop: 5 },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  incorrect: {
    fontSize: 14,
    color: "red",
    marginTop: 4,
  },
  buttonText: { color: "#fff", textAlign: "center", fontSize: 16 },
  empty: { textAlign: "center", marginTop: 50, fontSize: 18 },
});
