// export interface Option {
//   id: string;
//   text: string;
// }

export interface QuizCorrection {
  id: string;
  question: string;
  correctAnswer: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface QuizState {
  quizData: QuizQuestion[];
  currentIndex: number;
  answers: Record<number, string>;
  failedQuestions: QuizQuestion[];
  score: number;
  selectAnswer: (questionId: number, option: string) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  resetQuiz: () => Promise<void>;
  submitQuiz: () => Promise<void>;
}
