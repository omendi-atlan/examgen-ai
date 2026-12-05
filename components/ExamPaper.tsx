"use client";

import type { Dispatch, SetStateAction } from "react";
import type { Exam, ExamMode } from "@/types/exam";

type ExamPaperProps = {
  exam: Exam | null;
  mode: ExamMode;
  submitted: boolean;
  setSubmitted: (value: boolean) => void;
  answers: Record<string, string>;
  setAnswers: Dispatch<SetStateAction<Record<string, string>>>;
};

export function ExamPaper({
  exam,
  mode,
  submitted,
  setSubmitted,
  answers,
  setAnswers,
}: ExamPaperProps) {
  const objective =
    exam?.questions.filter(
      (question) => question.type === "multiple_choice" || question.type === "dropdown",
    ) ?? [];
  const score = objective
    .filter((question) => answers[question.id]?.toLowerCase() === question.answer?.toLowerCase())
    .reduce((total, question) => total + question.marks, 0);
  const objectiveTotal = objective.reduce((total, question) => total + question.marks, 0);

  return (
    <section className="panel" style={{ marginTop: 18 }}>
      <span className="eyebrow">ASSESSMENT PAPER</span>
      {!exam ? (
        <h2>Generate an examination to begin</h2>
      ) : (
        <>
          <h2>{exam.title}</h2>
          <p className="muted">
            {exam.subject} · {exam.durationMinutes} minutes · {exam.totalMarks} marks
          </p>
          {exam.instructions.map((instruction) => (
            <p className="muted" key={instruction}>
              • {instruction}
            </p>
          ))}
          {exam.questions.map((question, index) => (
            <article className="question" key={question.id}>
              <div className="stat">
                <span>
                  {question.section} · {question.id}
                </span>
                <b>{question.marks} marks</b>
              </div>
              <h3>
                {index + 1}. {question.prompt}
              </h3>
              {question.options && question.options.length > 0 ? (
                <div>
                  {question.options.map((option) => (
                    <label className="option" key={option}>
                      <input
                        type="radio"
                        name={question.id}
                        disabled={submitted}
                        checked={answers[question.id] === option}
                        onChange={() =>
                          setAnswers((current) => ({ ...current, [question.id]: option }))
                        }
                      />
                      {option}
                    </label>
                  ))}
                </div>
              ) : (
                <textarea
                  className="answer"
                  rows={question.type === "long_answer" ? 6 : 3}
                  disabled={submitted}
                  value={answers[question.id] || ""}
                  onChange={(event) =>
                    setAnswers((current) => ({ ...current, [question.id]: event.target.value }))
                  }
                  placeholder="Write your answer here…"
                />
              )}
              {question.visualDescription && (
                <p className="muted">
                  <b>Visual reference:</b> {question.visualDescription}
                </p>
              )}
              {submitted && mode === "practice" && question.explanation && (
                <p className="muted">
                  <b>Study guidance:</b> {question.explanation}
                </p>
              )}
            </article>
          ))}
          <button className="btn" onClick={() => setSubmitted(true)} disabled={submitted}>
            {submitted ? "Submitted" : "Submit examination"}
          </button>
          {submitted && mode === "practice" && (
            <div className="stat">
              <b>Provisional practice objective score</b>
              <b>
                {score} / {objectiveTotal}
              </b>
            </div>
          )}
          {submitted && mode === "simulation" && (
            <p className="muted">
              Your responses are locked for this browser session. Server-side submission and marking
              are not yet implemented.
            </p>
          )}
        </>
      )}
    </section>
  );
}
