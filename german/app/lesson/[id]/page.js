import { COURSES } from "@/data/courses";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import MarkComplete from "@/components/MarkComplete";
import SpeakButton from "@/components/SpeakButton";
import LessonExercise from "@/components/LessonExercise";

function findLesson(id) {
  for (const key of Object.keys(COURSES)) {
    const course = COURSES[key];
    const lesson = course.lessons.find((l) => l.id === id);
    if (lesson) return { lesson, course, levelKey: key };
  }
  return null;
}

export default async function LessonPage({ params }) {
  const { id } = await params;
  const found = findLesson(id);
  if (!found) return notFound();
  const { lesson, course, levelKey } = found;
  const lessonIndex = course.lessons.findIndex((item) => item.id === lesson.id);
  const nextLesson = course.lessons[lessonIndex + 1];
  const levelKeys = Object.keys(COURSES);
  const nextLevelKey = levelKeys[levelKeys.indexOf(levelKey) + 1];
  const nextLevel = nextLevelKey ? COURSES[nextLevelKey] : null;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <a href={`/courses/${levelKey}`} className="mono text-xs text-ink-soft hover:text-gold">
        ← {course.title}
      </a>

      <p className="mono text-xs text-gold mt-6 mb-2 tracking-widest">
        {course.level} · LESSON
      </p>
      <h1 className="display text-4xl font-semibold mb-10">{lesson.title}</h1>

      <Section label="Wortschatz" title="Vocabulary">
        <div className="border-2 border-ink">
          {lesson.vocab.map(([de, en]) => (
            <div key={de} className="flex items-center border-b-2 border-ink last:border-b-0">
              <div className="w-1/2 p-3 mono text-sm border-r-2 border-ink flex items-center gap-2">
                <SpeakButton text={de} size="sm" className="text-navy" />
                {de}
              </div>
              <div className="w-1/2 p-3 text-sm text-ink-soft">{en}</div>
            </div>
          ))}
        </div>
        <a
          href={`/flashcards/${levelKey}`}
          className="inline-block mt-4 mono text-xs text-navy underline underline-offset-4 hover:text-burgundy"
        >
          Practice this level's words as flashcards →
        </a>
      </Section>

      <Section label="Grammatik" title="Grammar">
        <p className="text-sm mb-5">{lesson.grammar.rule}</p>
        <div className="border-2 border-ink mb-4">
          {lesson.grammar.examples.map(([de, en]) => (
            <div key={de} className="flex items-center border-b-2 border-ink last:border-b-0">
              <div className="w-1/2 p-3 mono text-sm border-r-2 border-ink flex items-center gap-2">
                <SpeakButton text={de} size="sm" className="text-navy" />
                {de}
              </div>
              <div className="w-1/2 p-3 text-sm text-ink-soft">{en}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-burgundy">
          <span className="font-semibold">Watch out: </span>
          {lesson.grammar.note}
        </p>
      </Section>

      <Section label="Übung" title="Exercise">
        <LessonExercise exercise={lesson.exercise} />
      </Section>

      <div className="border-t-2 border-ink pt-8">
        <MarkComplete lessonId={lesson.id} />

        {nextLesson ? (
          <Link
            href={`/lesson/${nextLesson.id}`}
            className="btn-3d mt-5 inline-flex items-center gap-2 bg-navy px-6 py-3.5 mono text-sm font-semibold text-paper hover:brightness-110"
            style={{ "--btn-shadow": "var(--ink)" }}
          >
            Next chapter: {nextLesson.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : nextLevel ? (
          <Link
            href={`/courses/${nextLevelKey}`}
            className="btn-3d mt-5 inline-flex items-center gap-2 bg-gold px-6 py-3.5 mono text-sm font-semibold text-paper hover:brightness-110"
            style={{ "--btn-shadow": "var(--ink)" }}
          >
            Continue to {nextLevel.level}: {nextLevel.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <Link
            href="/courses"
            className="btn-3d mt-5 inline-flex items-center gap-2 bg-gold px-6 py-3.5 mono text-sm font-semibold text-paper hover:brightness-110"
            style={{ "--btn-shadow": "var(--ink)" }}
          >
            Review all courses
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

function Section({ label, title, children }) {
  return (
    <div className="mb-12">
      <p className="mono text-xs text-navy mb-2 tracking-widest">{label.toUpperCase()}</p>
      <h2 className="display text-xl font-semibold mb-4">{title}</h2>
      {children}
    </div>
  );
}
