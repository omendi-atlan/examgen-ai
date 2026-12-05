"use client";

import type { ExamDifficulty, ExamMode } from "@/types/exam";

type ExamConfigFormProps = {
  subject: string;
  setSubject: (value: string) => void;
  topics: string;
  setTopics: (value: string) => void;
  marks: number;
  setMarks: (value: number) => void;
  duration: number;
  setDuration: (value: number) => void;
  mode: ExamMode;
  setMode: (value: ExamMode) => void;
  difficulty: ExamDifficulty;
  setDifficulty: (value: ExamDifficulty) => void;
  visual: boolean;
  setVisual: (value: boolean) => void;
  onGenerate: () => void;
  busy: boolean;
  error: string;
};

export function ExamConfigForm(props: ExamConfigFormProps) {
  const {
    subject,
    setSubject,
    topics,
    setTopics,
    marks,
    setMarks,
    duration,
    setDuration,
    mode,
    setMode,
    difficulty,
    setDifficulty,
    visual,
    setVisual,
    onGenerate,
    busy,
    error,
  } = props;

  return (
    <div className="panel">
      <span className="eyebrow">01 / EXAM CONFIGURATION</span>
      <h2>Examination setup</h2>
      <label>
        Subject or module
        <input value={subject} onChange={(event) => setSubject(event.target.value)} />
      </label>
      <label>
        Topics
        <textarea rows={3} value={topics} onChange={(event) => setTopics(event.target.value)} />
      </label>
      <div className="row">
        <label>
          Total marks
          <input
            type="number"
            min={1}
            max={149}
            value={marks}
            onChange={(event) => setMarks(Number(event.target.value))}
          />
        </label>
        <label>
          Duration (minutes)
          <input
            type="number"
            min={10}
            max={240}
            value={duration}
            onChange={(event) => setDuration(Number(event.target.value))}
          />
        </label>
      </div>
      <div className="row">
        <label>
          Mode
          <select value={mode} onChange={(event) => setMode(event.target.value as ExamMode)}>
            <option value="practice">Practice · feedback after submit</option>
            <option value="simulation">Formal simulation</option>
          </select>
        </label>
        <label>
          Difficulty
          <select
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value as ExamDifficulty)}
          >
            <option value="balanced">Balanced</option>
            <option value="foundation">Foundation</option>
            <option value="challenging">Challenging</option>
            <option value="advanced">Advanced</option>
          </select>
        </label>
      </div>
      <label>
        <span>
          <input
            type="checkbox"
            checked={visual}
            onChange={(event) => setVisual(event.target.checked)}
          />{" "}
          Consider visuals where academically necessary
        </span>
      </label>
      <button className="btn" onClick={onGenerate} disabled={busy || !subject.trim()}>
        {busy ? "Generating…" : "Generate examination →"}
      </button>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <p className="muted">
        AI requests are sent to the separately deployed API. The provider key is never placed in
        this website.
      </p>
    </div>
  );
}
