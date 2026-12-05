export type QuestionType =
  | "multiple_choice"
  | "dropdown"
  | "short_answer"
  | "long_answer"
  | "numeric";

export type Question = {
  id: string;
  section: string;
  prompt: string;
  type: QuestionType;
  marks: number;
  difficulty: "foundation" | "intermediate" | "advanced";
  options?: string[] | null;
  answer?: string;
  explanation?: string;
  visualDescription?: string | null;
};

export type Exam = {
  title: string;
  subject: string;
  durationMinutes: number;
  totalMarks: number;
  instructions: string[];
  questions: Question[];
};

export type ExamMode = "practice" | "simulation";
export type ExamDifficulty = "balanced" | "foundation" | "challenging" | "advanced";

export type ExamGenerationConfig = {
  subject: string;
  topics: string[];
  totalMarks: number;
  durationMinutes: number;
  mode: ExamMode;
  difficulty: ExamDifficulty;
  visualRequirements: boolean;
};
