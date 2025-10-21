import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { create } from "zustand";
import { quizData } from "../components/quizData";
import { QuizState } from "../types/types";

export const useQuizStore = create<QuizState>((set, get) => ({
  quizData,
  currentIndex: 0,
  answers: {},
  failedQuestions: [],
  score: 0,

  // actions
  selectAnswer: (questionId, option) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: option },
    })),

  nextQuestion: () =>
    set((state) => ({
      currentIndex:
        state.currentIndex < state.quizData.length - 1
          ? state.currentIndex + 1
          : state.currentIndex,
    })),

  prevQuestion: () =>
    set((state) => ({
      currentIndex: state.currentIndex > 0 ? state.currentIndex - 1 : 0,
    })),

  resetQuiz: async () => {
    await AsyncStorage.removeItem("failedQuestions");
    set({ currentIndex: 0, answers: {}, failedQuestions: [] });
  },

  submitQuiz: async () => {
    const { quizData, answers } = get();
    const failed = quizData.filter((q) => answers[q.id] !== q.correctAnswer);
    const score = quizData.length - failed.length;
    await AsyncStorage.setItem("failedQuestions", JSON.stringify(failed));
    set({ failedQuestions: failed, score });
    router.replace("/(quiz)/correction");
  },
}));
