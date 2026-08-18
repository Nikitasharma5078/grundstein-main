"use client";
import { useState, useEffect, useRef } from "react";
import { bumpStreak } from "@/lib/streak";
import { isLessonComplete, markLocalComplete } from "@/lib/progress";
import { fireConfetti } from "@/lib/confetti";
import { playChime } from "@/lib/sound";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/lib/AuthProvider";
import StreakMilestoneModal from "@/components/StreakMilestoneModal";

export default function MarkComplete({ lessonId }) {
  const { user } = useAuth();
  const [done, setDone] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [milestone, setMilestone] = useState(null);
  const btnRef = useRef(null);

  // Restore completion state — from Supabase if logged in, otherwise local.
  useEffect(() => {
    let cancelled = false;

    if (supabase && user) {
      supabase
        .from("progress")
        .select("completed")
        .eq("user_id", user.id)
        .eq("lesson_id", lessonId)
        .maybeSingle()
        .then(({ data }) => {
          if (!cancelled && data?.completed) setDone(true);
        });
    } else {
      if (isLessonComplete(lessonId)) setDone(true);
    }

    return () => {
      cancelled = true;
    };
  }, [lessonId, user]);

  async function handleClick() {
    const result = bumpStreak();
    markLocalComplete(lessonId);
    setDone(true);

    const rect = btnRef.current?.getBoundingClientRect();
    fireConfetti(rect ? { originX: rect.left + rect.width / 2, originY: rect.top } : {});
    playChime();
    if (result.milestone) setMilestone(result.count);

    if (supabase && user) {
      setSyncing(true);
      await supabase
        .from("progress")
        .upsert(
          { user_id: user.id, lesson_id: lessonId, completed: true },
          { onConflict: "user_id,lesson_id" }
        );
      setSyncing(false);
    }
  }

  return (
    <div>
      <button
        ref={btnRef}
        onClick={handleClick}
        disabled={done}
        className={`mono text-sm px-6 py-3.5 mt-6 font-semibold ${
          done
            ? "bg-paper-raised text-ink-soft border-2 border-ink rounded-2xl"
            : "btn-3d bg-gold text-paper hover:brightness-105"
        }`}
        style={!done ? { "--btn-shadow": "var(--ink)" } : undefined}
      >
        {done ? "✓ Lesson complete — streak updated" : "Mark lesson complete"}
      </button>
      {done && !user && supabase && (
        <p className="mono text-xs text-ink-soft mt-2">
          <a href="/login" className="underline">Log in</a> to save this across devices.
        </p>
      )}
      {syncing && <p className="mono text-xs text-ink-soft mt-2">Saving…</p>}
      {milestone && <StreakMilestoneModal count={milestone} onClose={() => setMilestone(null)} />}
    </div>
  );
}
