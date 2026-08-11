"use client";

import WordOfDay from "@/components/WordOfDay";
import { useAuth } from "@/lib/AuthProvider";
import Link from "next/link";
import { BookOpen, Flame, Languages, Layers, Volume2 } from "lucide-react";

export default function Home() {
  const { user } = useAuth();
  const displayName = user?.user_metadata?.username?.trim() || user?.email?.split("@")[0] || "Priya";

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center min-h-[70vh]">
        <div>
          <div className="german-stripe mb-6 animate-rise-in" aria-hidden="true"><span /><span /><span /></div>
          <p className="mono text-xs text-gold mb-4 tracking-widest animate-rise-in">DEUTSCH LERNEN · A1 → C1</p>
          <h1 className="display text-5xl sm:text-6xl font-semibold leading-[1.02] mb-6 animate-rise-in animation-delay-1">
            German for your<br /><span className="italic text-gold">next chapter</span> —<br />not another chore.
          </h1>
          <p className="text-lg text-ink-soft max-w-md mb-8 animate-rise-in animation-delay-2">
            Built for second-year students juggling lectures, deadlines and plans.
            Learn enough German for an exchange semester, internship, or simply a trip you will remember.
          </p>
          <div className="flex items-center gap-4 animate-rise-in animation-delay-3">
            <a
              href="/signup"
              className="btn-3d bg-gold text-paper mono text-sm px-6 py-3.5 hover:brightness-105 inline-block font-semibold"
              style={{ "--btn-shadow": "var(--ink)" }}
            >
              Start from scratch
            </a>
            <Link href="/courses" className="mono text-sm underline underline-offset-4 hover:text-gold">
              See all levels
            </Link>
          </div>
        </div>

        <div className="relative hidden md:block animate-rise-in animation-delay-2">
          <div className="study-note node-shadow">
            <div className="study-note-tape" aria-hidden="true" />
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="mono text-[11px] tracking-[0.18em] text-[#A44B38]">WEEK 01 · DEUTSCH</p>
                <p className="study-note-title">A sentence you can use today</p>
              </div>
              <span className="study-note-time mono">05 min</span>
            </div>
            <div className="study-note-rule" aria-hidden="true" />
            <div className="py-5">
              <p className="study-note-german">Ich heiße {displayName}.</p>
              <p className="study-note-meaning">My name is {displayName}.</p>
            </div>
            <div className="study-note-dialogue">
              <span className="flex w-9 h-9 items-center justify-center bg-[#D65A52] text-[#FFF8E8] rounded-full"><Volume2 className="w-4 h-4" /></span>
              <p><strong>Say it once.</strong><br />Then say it without looking.</p>
            </div>
            <div className="study-note-task">
              <span className="study-note-checkbox" aria-hidden="true" />
              <p>{user ? "That is your first German introduction." : "Sign in to see your name here."}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive word-of-the-day + stats */}
      <section className="border-t-2 border-ink">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-rise-in"><WordOfDay /></div>

          <div className="grid grid-cols-3 gap-6">
            <Stat icon={<Layers className="w-5 h-5" />} value="5" label="levels, A1 → C1" delay="animation-delay-1" />
            <Stat icon={<BookOpen className="w-5 h-5" />} value="36" label="short, useful lessons" delay="animation-delay-2" />
            <Stat icon={<Flame className="w-5 h-5" />} value="5 min" label="is enough to begin" delay="animation-delay-3" />
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pt-16">
        <div className="border-y-2 border-ink py-12 grid md:grid-cols-[0.9fr_1.4fr] gap-10 items-center">
          <div className="animate-rise-in">
            <p className="mono text-xs text-gold tracking-widest mb-3">WHY YOU&apos;LL ACTUALLY USE IT</p>
            <h2 className="display text-3xl font-semibold">For the moments outside the classroom.</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <LearningMoment icon={<Languages className="w-5 h-5" />} german="Im Café" english="Order without pointing at the menu" delay="animation-delay-1" />
            <LearningMoment icon={<BookOpen className="w-5 h-5" />} german="An der Uni" english="Follow the first week without panicking" delay="animation-delay-2" />
            <LearningMoment icon={<Flame className="w-5 h-5" />} german="Im Praktikum" english="Handle the small talk that matters" delay="animation-delay-3" />
          </div>
        </div>
      </section>
    </div>
  );
}

function LearningMoment({ icon, german, english, delay }) {
  return (
    <div className={`learning-moment animate-rise-in ${delay}`}>
      <span className="text-gold">{icon}</span>
      <p className="display text-lg font-semibold mt-5">{german}</p>
      <p className="mono text-xs text-ink-soft mt-1">{english}</p>
    </div>
  );
}

function Stat({ icon, value, label, delay }) {
  return (
    <div className={`flex flex-col items-start gap-2 animate-rise-in ${delay}`}>
      <span className="text-gold">{icon}</span>
      <p className="display text-2xl font-semibold">{value}</p>
      <p className="text-xs text-ink-soft leading-snug">{label}</p>
    </div>
  );
}
