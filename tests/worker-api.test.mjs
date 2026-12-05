import test from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/src/index.ts";

const origin = "https://omendi-atlan.github.io";
const env = {
  OPENAI_API_KEY: "test-key",
  ALLOWED_ORIGIN: origin,
  API_RATE_LIMITER: { limit: async () => ({ success: true }) },
};

function generatedExam() {
  return {
    title: "Sample assessment",
    subject: "Statistics",
    durationMinutes: 30,
    totalMarks: 5,
    instructions: ["Answer every question."],
    questions: [
      {
        id: "Q1",
        section: "A",
        prompt: "Which value is the mean?",
        type: "multiple_choice",
        marks: 2,
        difficulty: "foundation",
        options: ["2", "3", "4", "5"],
        answer: "3",
        explanation: "The arithmetic mean is the sum divided by the count.",
        visualDescription: "A small table of four values.",
      },
      {
        id: "Q2",
        section: "B",
        prompt: "Explain what a median represents.",
        type: "short_answer",
        marks: 3,
        difficulty: "intermediate",
        options: null,
        answer: "The middle value after ordering the data.",
        explanation: "Order the observations before locating the middle.",
        visualDescription: null,
      },
    ],
  };
}

async function callWorker(body, options = {}) {
  const request = new Request("https://worker.example/api/examinations/generate", {
    method: "POST",
    headers: { Origin: options.origin ?? origin, "Content-Type": "application/json" },
    body,
  });
  return worker.fetch(request, options.env ?? env);
}

test("health endpoint responds without exposing provider configuration", async () => {
  const response = await worker.fetch(new Request("https://worker.example/health"), {
    ALLOWED_ORIGIN: origin,
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok", service: "examgen-ai-api" });
});

test("rejects generation when the configured rate limit is exceeded", async () => {
  const limitedEnv = {
    ...env,
    API_RATE_LIMITER: { limit: async () => ({ success: false }) },
  };
  const response = await callWorker(
    JSON.stringify({
      subject: "Statistics",
      topics: ["Mean"],
      totalMarks: 5,
      durationMinutes: 30,
      mode: "practice",
      difficulty: "balanced",
    }),
    { env: limitedEnv },
  );
  assert.equal(response.status, 429);
});

test("rejects request bodies over 16 KiB even without a Content-Length header", async () => {
  const response = await callWorker("x".repeat(16_385));
  assert.equal(response.status, 413);
});

test("rejects requests from unapproved origins", async () => {
  const response = await callWorker(JSON.stringify({}), { origin: "https://attacker.example" });
  assert.equal(response.status, 403);
});

test("returns validation error before calling the AI provider for invalid marks", async () => {
  const originalFetch = globalThis.fetch;
  let providerCalled = false;
  globalThis.fetch = async () => {
    providerCalled = true;
    throw new Error("Provider must not be called");
  };
  try {
    const response = await callWorker(
      JSON.stringify({
        subject: "Statistics",
        topics: ["Mean"],
        totalMarks: 150,
        durationMinutes: 30,
        mode: "practice",
        difficulty: "balanced",
      }),
    );
    assert.equal(response.status, 400);
    assert.equal(providerCalled, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("practice mode returns marking guidance and validated visual descriptions", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        choices: [{ message: { content: JSON.stringify(generatedExam()) } }],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  try {
    const response = await callWorker(
      JSON.stringify({
        subject: "Statistics",
        topics: ["Mean"],
        totalMarks: 5,
        durationMinutes: 30,
        mode: "practice",
        difficulty: "balanced",
        visualRequirements: true,
      }),
    );
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.equal(data.exam.questions[0].answer, "3");
    assert.equal(data.exam.questions[0].visualDescription, "A small table of four values.");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("simulation mode strips answer keys and explanations before returning the paper", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        choices: [{ message: { content: JSON.stringify(generatedExam()) } }],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  try {
    const response = await callWorker(
      JSON.stringify({
        subject: "Statistics",
        topics: ["Mean"],
        totalMarks: 5,
        durationMinutes: 30,
        mode: "simulation",
        difficulty: "balanced",
      }),
    );
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.equal("answer" in data.exam.questions[0], false);
    assert.equal("explanation" in data.exam.questions[0], false);
    assert.equal("answer" in data.exam.questions[1], false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("rejects provider output whose question marks do not reconcile", async () => {
  const originalFetch = globalThis.fetch;
  const invalid = generatedExam();
  invalid.questions[1].marks = 2;
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        choices: [{ message: { content: JSON.stringify(invalid) } }],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  try {
    const response = await callWorker(
      JSON.stringify({
        subject: "Statistics",
        topics: ["Mean"],
        totalMarks: 5,
        durationMinutes: 30,
        mode: "practice",
        difficulty: "balanced",
      }),
    );
    assert.equal(response.status, 422);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
