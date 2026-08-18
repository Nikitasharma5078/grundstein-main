"use client";
import { useState } from "react";
import { Check, X } from "lucide-react";
import { playChime } from "@/lib/sound";

export default function LessonExercise({ exercise }) {
  const [selected, setSelected] = useState(null);
  const { prompt, sentence, options, correct } = exercise;
  const [before, after] = sentence.split("___");
  const isCorrect = selected === correct;

  function handleSelect(opt) {
    setSelected(opt);
    if (opt === correct) playChime();
  }

  return (
    <div className="border-2 border-ink p-6">
      <p className="text-sm mb-4">
        {prompt}{" "}
        <span className="mono">
          {before}
          <span className="inline-block min-w-[3ch] border-b-2 border-dashed border-ink-soft px-1 text-center">
            {selected ?? "___"}
          </span>
          {after}
        </span>
      </p>

      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isPicked = opt === selected;
          let style = "border-ink hover:bg-ink hover:text-paper";
          if (selected) {
            if (opt === correct) style = "border-navy bg-navy/10 text-navy";
            else if (isPicked) style = "border-burgundy bg-burgundy/10 text-burgundy";
            else style = "border-ink-soft/25 text-ink-soft";
          }
          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              disabled={!!selected}
              className={`mono text-sm border-2 px-4 py-2 transition-colors inline-flex items-center gap-1.5 ${style}`}
            >
              {opt}
              {selected && opt === correct && <Check className="w-3.5 h-3.5" />}
              {selected && isPicked && opt !== correct && <X className="w-3.5 h-3.5" />}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="mt-4">
          <p className={`mono text-xs font-semibold ${isCorrect ? "text-navy" : "text-burgundy"}`}>
            {isCorrect ? "✓ Richtig!" : `Not quite — the answer is "${correct}".`}
          </p>
          <button
            onClick={() => setSelected(null)}
            className="mono text-xs text-ink-soft underline underline-offset-4 hover:text-gold mt-2"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}
