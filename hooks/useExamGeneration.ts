"use client";

import { useCallback, useState } from "react";
import type { Exam, ExamGenerationConfig } from "@/types/exam";

type GenerationResponse = {
  exam?: Exam;
  error?: string;
};

export function useExamGeneration() {
  const [exam, setExam] = useState<Exam | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const generate = useCallback(async (config: ExamGenerationConfig) => {
    if (!Number.isInteger(config.totalMarks) || config.totalMarks < 1 || config.totalMarks >= 150) {
      setError("Total marks must be a whole number from 1 to 149.");
      return;
    }
    if (!Number.isInteger(config.durationMinutes) || config.durationMinutes < 10 || config.durationMinutes > 240) {
      setError("Duration must be a whole number from 10 to 240 minutes.");
      return;
    }
    if (config.subject.trim().length < 2 || config.topics.length < 1) {
      setError("Enter a subject and at least one topic.");
      return;
    }

    setBusy(true);
    setError("");
    setExam(null);

    try {
      const apiBase = process.env.NEXT_PUBLIC_EXAMGEN_API_URL;
      if (!apiBase) {
        throw new Error("The AI service is not connected. Configure NEXT_PUBLIC_EXAMGEN_API_URL in the frontend build environment.");
      }

      const response = await fetch(`${apiBase.replace(/\/$/, "")}/api/examinations/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config)
      });
      const data = await response.json() as GenerationResponse;
      if (!response.ok || !data.exam) {
        throw new Error(data.error || "Generation failed. Please retry.");
      }
      setExam(data.exam);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Generation failed.");
    } finally {
      setBusy(false);
    }
  }, []);

  return { exam, busy, error, generate };
}
