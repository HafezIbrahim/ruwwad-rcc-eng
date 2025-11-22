export type Category = 'vocabulary' | 'phrases' | 'grammar';

export interface LessonItem {
  id: string;
  en: string;
  ar: string;
  pronunciation?: string; // Phonetic or simple guide
  subCategory?: string; // e.g., 'Animals', 'Colors'
}

export interface UserProgress {
  xp: number;
  level: number;
  completedLessons: string[]; // IDs of completed items
  stars: number;
}

export type ViewState = 'HOME' | 'LESSON_SELECT' | 'LESSON_VIEW' | 'QUIZ_SETUP' | 'QUIZ_RUNNING' | 'STATS';

export interface QuizQuestion {
  question: string;
  correctAnswer: string;
  options: string[];
  type: 'multiple-choice' | 'input';
}