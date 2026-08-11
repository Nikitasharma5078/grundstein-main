"use client";

import { useState } from "react";

export default function LessonQuiz({ vocab }) {
  const [question, setQuestion] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [complete, setComplete] = useState(false);

  const [german, correct] = vocab[question];
  const options = vocab.map(([, english]) => english);

  function choose(option) {
    if (answer) return;
    setAnswer(option);
  }

  function next() {
    if (question === vocab.length - 1) {
      setComplete(true);
      return;
    }
    setQuestion((current) => current + 1);
    setAnswer(null);
  }

  if (complete) {
    return <p className="quiz-complete">Nice work — you have checked every word in this lesson.</p>;
  }

  return (
    <div className="border-2 border-ink p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 mb-5">
        <p className="text-sm">What does <strong className="display text-lg">{german}</strong> mean?</p>
        <span className="mono text-xs text-ink-soft shrink-0">{question + 1}/{vocab.length}</span>
      </div>
      <div className="grid sm:grid-cols-2 gap-2">
        {options.map((option) => {
          const isCorrect = option === correct;
          const isSelected = answer === option;
          const resultClass = answer && isCorrect
            ? "border-gold bg-gold text-paper"
            : isSelected
              ? "border-burgundy bg-burgundy text-paper"
              : "border-ink hover:bg-paper-raised";
          return (
            <button
              key={option}
              onClick={() => choose(option)}
              className={`quiz-option text-left border-2 p-3 text-sm transition-colors ${resultClass}`}
            >
              {option}
            </button>
          );
        })}
      </div>
      {answer && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <p className={`text-sm ${answer === correct ? "text-gold" : "text-burgundy"}`}>
            {answer === correct ? "Correct — gut gemacht." : `Not quite. The answer is “${correct}.”`}
          </p>
          <button onClick={next} className="mono text-xs text-gold underline underline-offset-4 shrink-0">
            {question === vocab.length - 1 ? "Finish" : "Next word →"}
          </button>
        </div>
      )}
    </div>
  );
}
