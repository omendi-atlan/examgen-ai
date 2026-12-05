import test from "node:test";
import assert from "node:assert/strict";
import { ExamSchema } from "../worker/src/schemas.ts";

function exam(totalMarks = 5) {
  return {
    title: "Statistics assessment",
    subject: "Statistics",
    durationMinutes: 30,
    totalMarks,
    instructions: ["Answer all questions."],
    questions: [
      {
        id: "Q1",
        section: "A",
        prompt: "Select the arithmetic mean.",
        type: "multiple_choice",
        marks: 2,
        difficulty: "foundation",
        options: ["2", "3", "4", "5"],
        answer: "3",
        explanation: "Sum the values and divide by the count.",
        visualDescription: null,
      },
      {
        id: "Q2",
        section: "B",
        prompt: "Explain the median.",
        type: "short_answer",
        marks: 3,
        difficulty: "intermediate",
        options: null,
        answer: "The middle ordered value.",
        explanation: "Order observations first.",
        visualDescription: null,
      },
    ],
  };
}

test("schema accepts valid examination totals from 1 through 149", () => {
  for (const total of [1, 99, 100, 101, 120, 149]) {
    const value = exam(total);
    value.questions = [{ ...value.questions[0], marks: total }];
    assert.equal(ExamSchema.safeParse(value).success, true, String(total));
  }
});

test("schema rejects total 150 and invalid mark totals", () => {
  for (const total of [0, 150, -1, 1.5, NaN, Infinity]) {
    const value = exam(total);
    assert.equal(ExamSchema.safeParse(value).success, false, String(total));
  }
});

test("schema rejects mismatched question mark totals", () => {
  assert.equal(ExamSchema.safeParse(exam(6)).success, false);
});

test("schema rejects duplicate question IDs", () => {
  const value = exam();
  value.questions[1].id = "Q1";
  assert.equal(ExamSchema.safeParse(value).success, false);
});

test("schema rejects objective answers that are not one of the options", () => {
  const value = exam();
  value.questions[0].answer = "not an option";
  assert.equal(ExamSchema.safeParse(value).success, false);
});

test("schema rejects options on written questions", () => {
  const value = exam();
  value.questions[1].options = ["A", "B"];
  assert.equal(ExamSchema.safeParse(value).success, false);
});
