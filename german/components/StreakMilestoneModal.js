"use client";
import { useEffect, useRef } from "react";
import { Flame, X } from "lucide-react";
import { fireConfetti } from "@/lib/confetti";
import { playFanfare } from "@/lib/sound";

const MESSAGES = {
  3: "Three days in a row — the habit is forming.",
  7: "A full week! You're building something real.",
  14: "Two weeks straight. That's fluency in the making.",
  30: "A whole month. That's genuinely impressive.",
  50: "50 days. Most people quit long before this.",
  100: "100 days. You're not learning German anymore — you're living it.",
  200: "200 days. This is who you are now.",
  365: "A full year. Gratulation — you've earned this one.",
};

export default function StreakMilestoneModal({ count, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    fireConfetti({ originY: window.innerHeight * 0.35, big: true });
    playFanfare();
    closeBtnRef.current?.focus();

    const timer = setTimeout(onClose, 5000);
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-paper/80 backdrop-blur-sm px-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${count} day streak`}
      onClick={onClose}
    >
      <div
        className="relative bg-paper-raised border-2 border-ink rounded-2xl node-shadow px-10 py-12 text-center max-w-sm w-full animate-milestone-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-ink-soft hover:text-ink"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-20 h-20 rounded-full bg-burgundy flex items-center justify-center node-shadow mx-auto mb-6 animate-flame-pulse">
          <Flame className="w-10 h-10 text-paper" fill="currentColor" />
        </div>

        <p className="mono text-xs text-gold tracking-widest mb-2">STREAK MILESTONE</p>
        <h2 className="display text-4xl font-semibold mb-3">{count} days</h2>
        <p className="text-ink-soft text-sm">
          {MESSAGES[count] || `${count} days in a row. Keep going.`}
        </p>
      </div>
    </div>
  );
}
