"use client";

import { useSyncExternalStore } from "react";
import { Award, Check, Lock, Trophy } from "lucide-react";
import { getLocalProgress, onProgressChange } from "@/lib/progress";

const EMPTY_PROGRESS = {};

export default function CourseBadges({ lessons, colorClass }) {
  const progress = useSyncExternalStore(
    onProgressChange,
    getLocalProgress,
    () => EMPTY_PROGRESS
  );
  const completed = lessons.filter((lesson) => progress[lesson.id]).length;
  const halfway = Math.ceil(lessons.length / 2);
  const badges = [
    {
      name: "First step",
      description: "Finish your first lesson",
      unlocked: completed >= 1,
      Icon: Check,
    },
    {
      name: "Steady learner",
      description: `Finish ${halfway} chapters`,
      unlocked: completed >= halfway,
      Icon: Award,
    },
    {
      name: "Course finisher",
      description: "Complete every chapter",
      unlocked: completed === lessons.length,
      Icon: Trophy,
    },
  ];
  const earned = badges.filter((badge) => badge.unlocked).length;

  return (
    <section className="mt-8 max-w-xl rounded-[1.4rem] border border-ink/15 bg-paper-raised/70 p-4 sm:p-5" aria-label="Course progress and badges">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">Your course progress</p>
          <p className="mt-1 text-sm text-ink-soft">
            <span className="font-semibold text-ink">{completed}</span> of {lessons.length} chapters complete
          </p>
        </div>
        <p className="mono text-xs text-gold">{earned}/3 badges</p>
      </div>

      <div className="mt-3 h-2.5 overflow-hidden rounded-full border border-ink/15 bg-paper">
        <div
          className={`h-full rounded-full ${colorClass} transition-all duration-500`}
          style={{ width: `${(completed / lessons.length) * 100}%` }}
        />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
        {badges.map(({ name, description, unlocked, Icon }) => (
          <div
            key={name}
            className={`rounded-xl border p-2.5 text-center transition-colors sm:p-3 ${
              unlocked ? "border-gold/50 bg-gold/10" : "border-ink/10 bg-paper/35 opacity-60"
            }`}
            title={description}
          >
            <span className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full ${unlocked ? colorClass : "bg-ink-soft/20"}`}>
              {unlocked ? <Icon className="h-4 w-4 text-paper" /> : <Lock className="h-4 w-4 text-ink-soft" />}
            </span>
            <p className="mt-2 text-xs font-semibold leading-tight">{name}</p>
            <p className="mt-1 hidden text-[10px] leading-tight text-ink-soft sm:block">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
