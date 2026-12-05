"use client";

import { useState } from "react";
import { ExamConfigForm } from "@/components/ExamConfigForm";
import { ExamPaper } from "@/components/ExamPaper";
import { useExamGeneration } from "@/hooks/useExamGeneration";
import type { ExamDifficulty, ExamMode } from "@/types/exam";

export default function Home() {
  const [subject, setSubject] = useState("Applied Statistics 171/181");
  const [topics, setTopics] = useState(
    "SO1 Introduction to Statistics, SO2 Ungrouped Measures of Location, SO3 Ungrouped Measures of Dispersion, SO4 Grouped Measures of Location, SO5 Grouped Measures of Dispersion, SO6 Probability",
  );
  const [marks, setMarks] = useState(40);
  const [duration, setDuration] = useState(60);
  const [mode, setMode] = useState<ExamMode>("practice");
  const [difficulty, setDifficulty] = useState<ExamDifficulty>("balanced");
  const [visual, setVisual] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const { exam, busy, error, generate } = useExamGeneration();

  async function handleGenerate() {
    setSubmitted(false);
    setAnswers({});
    await generate({
      subject,
      topics: topics
        .split(",")
        .map((topic) => topic.trim())
        .filter(Boolean),
      totalMarks: marks,
      durationMinutes: duration,
      mode,
      difficulty,
      visualRequirements: visual,
    });
  }

  return (
    <main className="shell">
      <header>
        <div className="brand">
          EXAMGEN <b>AI</b>
        </div>
        <span className="pill">PERSONAL LEARNING WORKSPACE</span>
      </header>
      <section className="hero">
        <span className="eyebrow">EXAMINATION &amp; LEARNING INTELLIGENCE</span>
        <h1>Turn your study material into a smarter exam.</h1>
        <p className="muted">
          Build subject-specific assessments, practise with structured questions and review your
          performance.
        </p>
      </section>
      <section className="grid">
        <ExamConfigForm
          subject={subject}
          setSubject={setSubject}
          topics={topics}
          setTopics={setTopics}
          marks={marks}
          setMarks={setMarks}
          duration={duration}
          setDuration={setDuration}
          mode={mode}
          setMode={setMode}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          visual={visual}
          setVisual={setVisual}
          onGenerate={handleGenerate}
          busy={busy}
          error={error}
        />
        <aside className="panel">
          <span className="eyebrow">ASSESSMENT SNAPSHOT</span>
          <h2>Configuration</h2>
          <div className="stat">
            <span>Total marks</span>
            <b>{marks}</b>
          </div>
          <div className="stat">
            <span>Time allowed</span>
            <b>{duration} min</b>
          </div>
          <div className="stat">
            <span>Mode</span>
            <b>{mode}</b>
          </div>
          <div className="stat">
            <span>Difficulty</span>
            <b>{difficulty}</b>
          </div>
          <p className="muted">
            Marks are configurable from 1 to 149. Papers above 100 marks are supported; 150 or more
            is rejected. Blueprint design must align topic weighting and cognitive demand to
            verified module outcomes.
          </p>
        </aside>
      </section>
      <ExamPaper
        exam={exam}
        mode={mode}
        submitted={submitted}
        setSubmitted={setSubmitted}
        answers={answers}
        setAnswers={setAnswers}
      />
      <footer className="footer">
        EXAMGEN AI · Foundation release · Written responses require rubric-based marking.
      </footer>
    </main>
  );
}
