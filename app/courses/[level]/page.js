import { COURSES } from "@/data/courses";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Check } from "lucide-react";

export default async function LevelPage({ params }) {
  const { level } = await params;
  const c = COURSES[level];
  if (!c) return notFound();

  const shapeClass =
    c.shape === "circle" ? "shape-circle" : c.shape === "triangle" ? "shape-triangle" : "";

  return (
    <div>
      {/* Hero banner */}
      <section
        className="relative overflow-hidden border-b-2 border-ink"
        style={{ background: `color-mix(in srgb, var(--${c.color.replace("bg-", "")}) 12%, var(--paper))` }}
      >
        <div
          className="absolute -right-16 -top-16 w-72 h-72 opacity-[0.08]"
          aria-hidden="true"
        >
          <div className={`w-full h-full ${c.color} ${shapeClass}`} />
        </div>
        <div className="max-w-2xl mx-auto px-6 pt-10 pb-12 relative">
          <Link href="/courses" className="mono text-xs text-ink-soft hover:text-gold">← All courses</Link>

          <div className="flex items-center gap-4 mt-6 mb-3">
            <div className={`w-12 h-12 shrink-0 ${c.color} ${shapeClass} card-round flex items-center justify-center node-shadow`}>
              <span className="mono text-paper text-sm font-bold">{c.level}</span>
            </div>
            <div>
              <p className="mono text-xs text-ink-soft">{c.band}</p>
              <h1 className="display text-3xl sm:text-4xl font-semibold">{c.title}</h1>
            </div>
          </div>
          <p className="text-ink-soft mb-8 max-w-lg">{c.desc}</p>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 mono text-xs text-ink-soft">
              <BookOpen className="w-4 h-4" />
              {c.lessons.length} lessons
            </div>
            <div className="h-4 w-px bg-ink-soft/30" />
            <div className="mono text-xs text-ink-soft">0 of {c.lessons.length} complete</div>
          </div>

          {/* Progress bar */}
          <div className="w-full max-w-xs h-2.5 rounded-full bg-paper-raised border border-ink-soft/20 overflow-hidden mb-8">
            <div className={`h-full ${c.color} rounded-full`} style={{ width: "0%" }} />
          </div>

          <Link
            href={`/lesson/${c.lessons[0].id}`}
            className="btn-3d bg-gold text-paper mono text-sm px-6 py-3.5 hover:brightness-105 inline-flex items-center gap-2 font-semibold"
            style={{ "--btn-shadow": "var(--ink)" }}
          >
            Start lesson 1
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between gap-6 mb-7">
          <div>
            <p className="mono text-xs text-gold tracking-widest mb-2">COURSE SYLLABUS</p>
            <h2 className="display text-2xl font-semibold">Your lessons</h2>
          </div>
          <p className="mono text-xs text-ink-soft shrink-0">Start anywhere. Go in order when you can.</p>
        </div>

        <div className="border-t-2 border-ink">
          {c.lessons.map((lesson, i) => (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.id}`}
              className="lesson-row group flex items-center gap-4 sm:gap-6 py-5 border-b-2 border-ink"
            >
              <span className={`lesson-number ${i === 0 ? c.color : "bg-paper-raised"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="display text-lg font-semibold group-hover:text-gold transition-colors">{lesson.title}</h3>
                <p className="text-sm text-ink-soft mt-1">{lesson.desc}</p>
              </div>
              <span className="hidden sm:flex items-center gap-1 mono text-xs text-ink-soft group-hover:text-gold transition-colors">
                {i === 0 ? "Begin" : "Open"} <ArrowRight className="w-3.5 h-3.5" />
              </span>
              {i === 0 && <Check className="sm:hidden w-4 h-4 text-gold" aria-label="Start here" />}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
