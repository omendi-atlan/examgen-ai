import { z } from "zod";

/** Plain object schemas are used to produce the provider's JSON Schema. */
export const QuestionObjectSchema = z
  .object({
    id: z.string().min(1).max(80),
    section: z.string().min(1).max(100),
    prompt: z.string().min(5).max(5000),
    type: z.enum(["multiple_choice", "dropdown", "short_answer", "long_answer", "numeric"]),
    marks: z.number().int().positive().max(149),
    difficulty: z.enum(["foundation", "intermediate", "advanced"]),
    // Structured Outputs requires every property to be present; null represents absence.
    options: z.array(z.string().min(1).max(300)).min(2).max(6).nullable(),
    answer: z.string().max(5000),
    explanation: z.string().max(5000),
    visualDescription: z.string().max(1000).nullable(),
  })
  .strict();

export const QuestionSchema = QuestionObjectSchema.superRefine((question, context) => {
  const objective = question.type === "multiple_choice" || question.type === "dropdown";
  if (objective) {
    if (!question.options || new Set(question.options).size !== question.options.length) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Objective questions require 2–6 distinct options.",
        path: ["options"],
      });
    } else if (!question.options.includes(question.answer)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "The answer must match one of the objective options.",
        path: ["answer"],
      });
    }
  } else if (question.options !== null) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Written and numeric questions must use null options.",
      path: ["options"],
    });
  }
});

/** Plain object form is required by OpenAI's strict structured-output schema helper. */
export const ExamObjectSchema = z
  .object({
    title: z.string().min(3).max(180),
    subject: z.string().min(2).max(160),
    durationMinutes: z.number().int().min(10).max(240),
    totalMarks: z.number().int().min(1).max(149),
    instructions: z.array(z.string().min(1).max(500)).min(1).max(12),
    questions: z.array(QuestionObjectSchema).min(1).max(30),
  })
  .strict();

/** Runtime refinement adds academic invariants JSON Schema cannot express. */
export const ExamSchema = ExamObjectSchema.superRefine((exam, context) => {
  exam.questions.forEach((question, index) => {
    const parsed = QuestionSchema.safeParse(question);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        context.addIssue({ ...issue, path: ["questions", index, ...issue.path] });
      }
    }
  });
  const ids = exam.questions.map((question) => question.id);
  if (new Set(ids).size !== ids.length) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Question IDs must be unique.",
      path: ["questions"],
    });
  }
  const marks = exam.questions.reduce((sum, question) => sum + question.marks, 0);
  if (marks !== exam.totalMarks) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Question marks must equal the declared total.",
      path: ["questions"],
    });
  }
});

export type GeneratedQuestion = z.infer<typeof QuestionObjectSchema>;
export type GeneratedExam = z.infer<typeof ExamObjectSchema>;
