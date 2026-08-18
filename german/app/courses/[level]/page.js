import { COURSES } from "@/data/courses";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lock, ArrowRight, BookOpen } from "lucide-react";
import CourseBadges from "@/components/CourseBadges";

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
          <Link href="/courses" className="mono text-xs text-ink-soft hover:text-gold">
            ← All courses
          </Link>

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

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 mono text-xs text-ink-soft">
              <BookOpen className="w-4 h-4" />
              {c.lessons.length} lessons
            </div>
          </div>

          <CourseBadges lessons={c.lessons} colorClass={c.color} />

          <Link
            href={`/lesson/${c.lessons[0].id}`}
            className="btn-3d mt-8 bg-gold text-paper mono text-sm px-6 py-3.5 hover:brightness-105 inline-flex items-center gap-2 font-semibold"
            style={{ "--btn-shadow": "var(--ink)" }}
          >
            Start lesson 1
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Chapter path */}
      <div
        className="relative"
        style={{
          backgroundImage: "radial-gradient(var(--ink-soft) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          backgroundPosition: "-11px -11px",
          opacity: 1,
        }}
      >
        <div className="max-w-3xl mx-auto px-6 py-16 relative">
          <div className="absolute inset-0 bg-paper opacity-[0.94] pointer-events-none" aria-hidden="true" />
          <div className="relative">
            <div
              className="absolute left-6 top-10 bottom-20 w-px sm:left-1/2 sm:-translate-x-1/2"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, var(--ink-soft) 0, var(--ink-soft) 7px, transparent 7px, transparent 14px)",
                opacity: 0.45,
              }}
              aria-hidden="true"
            />

            {c.lessons.map((lesson, i) => {
              const isFirst = i === 0;
              const isLeft = i % 2 === 0;
              const chapter = String(i + 1).padStart(2, "0");

              return (
                <div
                  key={lesson.id}
                  className="relative grid min-h-36 grid-cols-[3rem_minmax(0,1fr)] py-4 sm:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)] sm:py-6 animate-rise-in"
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                  <div
                    className={`absolute left-6 top-9 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-paper ${c.color} node-shadow sm:left-1/2 sm:top-1/2 sm:-translate-y-1/2 ${
                      isFirst ? "ring-4 ring-gold/40" : ""
                    }`}
                  >
                    <span className="mono text-sm font-bold text-paper">{chapter}</span>
                  </div>

                  <Link
                    href={`/lesson/${lesson.id}`}
                    className={`group col-start-2 ml-3 flex min-h-28 flex-col justify-center rounded-[1.4rem] border border-ink/15 bg-paper-raised px-5 py-4 shadow-[0_4px_0_rgba(0,0,0,0.18)] transition-all hover:-translate-y-1 hover:border-ink/35 hover:shadow-[0_8px_0_rgba(0,0,0,0.2)] active:translate-y-1 active:shadow-none sm:row-start-1 sm:ml-0 sm:w-full ${
                      isLeft ? "sm:col-start-1 sm:mr-8 sm:text-right" : "sm:col-start-3 sm:ml-8"
                    }`}
                  >
                    <div className={`mb-1 flex items-center gap-2 mono text-[10px] uppercase tracking-[0.16em] text-ink-soft ${isLeft ? "sm:justify-end" : ""}`}>
                      {isFirst && <span className="rounded-full bg-gold px-2 py-1 font-bold text-paper">Start here</span>}
                      <span>Chapter {chapter}</span>
                    </div>
                    <div className={`flex items-center gap-3 ${isLeft ? "sm:flex-row-reverse" : ""}`}>
                      <div className="min-w-0 flex-1">
                        <h2 className="display text-lg font-semibold leading-tight">{lesson.title}</h2>
                        <p className="mt-1 text-sm leading-snug text-ink-soft">{lesson.desc}</p>
                      </div>
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 ${c.color} text-paper transition-transform group-hover:translate-x-1 ${isLeft ? "sm:group-hover:-translate-x-1" : ""}`}>
                        <ArrowRight className={`h-4 w-4 ${isLeft ? "sm:rotate-180" : ""}`} />
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}

            <div className="relative ml-6 flex min-h-28 items-center justify-center pl-9 sm:ml-0 sm:pl-0">
              <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-ink-soft/50 bg-paper-raised">
                <Lock className="h-6 w-6 text-ink-soft" strokeWidth={2} />
              </div>
              <p className="ml-3 mono text-xs text-ink-soft sm:absolute sm:top-[4.75rem] sm:ml-0">Next level</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
