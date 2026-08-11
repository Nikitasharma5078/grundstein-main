import { COURSES } from "@/data/courses";
import { notFound } from "next/navigation";
import MarkComplete from "@/components/MarkComplete";
import LessonQuiz from "@/components/LessonQuiz";
import SpeakButton from "@/components/SpeakButton";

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
          Practice this level&apos;s words as flashcards →
        </a>
      </Section>

      <Section label="Grammatik" title="Grammar">
        {lesson.grammar ? <GrammarExplanation grammar={lesson.grammar} /> : (
          <p className="text-ink-soft text-sm">
            A grammar explanation for this lesson is coming soon. For now, focus on
            the vocabulary and say each example aloud.
          </p>
        )}
      </Section>

      <Section label="Übung" title="Exercise">
        <LessonQuiz vocab={lesson.vocab} />
      </Section>

      {lesson.dialogue && (
        <Section label="Dialog" title={lesson.dialogue.title}>
          <div className="border-2 border-ink divide-y-2 divide-ink">
            {lesson.dialogue.lines.map(([speaker, german, english], index) => (
              <div key={`${speaker}-${index}`} className="p-4 grid grid-cols-[4.5rem_1fr] gap-3">
                <p className="mono text-xs text-gold pt-1">{speaker}</p>
                <div>
                  <p className="text-sm font-medium">{german}</p>
                  <p className="text-xs text-ink-soft mt-1">{english}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {lesson.pronunciation && (
        <Section label="Aussprache" title="Say it naturally">
          <p className="lesson-tip text-sm text-ink-soft leading-relaxed">{lesson.pronunciation}</p>
        </Section>
      )}

      {lesson.culture && (
        <Section label="Alltagswissen" title="A useful detail">
          <p className="lesson-tip text-sm text-ink-soft leading-relaxed">{lesson.culture}</p>
        </Section>
      )}

      <MarkComplete lessonId={lesson.id} />
    </div>
  );
}

function GrammarExplanation({ grammar }) {
  return (
    <div className="space-y-5">
      <p className="text-ink-soft text-sm leading-relaxed">{grammar.intro}</p>
      <div className="border-2 border-ink divide-y-2 divide-ink">
        {grammar.rules.map(([article, use, examples]) => (
          <div key={article} className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[7rem_1fr] gap-3 p-4 items-center">
            <span className="article-chip">{article}</span>
            <div>
              <p className="text-sm font-semibold">{use}</p>
              <p className="mono text-xs text-ink-soft mt-1">{examples}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="grammar-note text-sm text-ink-soft leading-relaxed">
        <strong className="text-ink">Remember:</strong> {grammar.note}
      </div>
      <p className="mono text-xs text-gold">Plural shortcut: {grammar.plural}</p>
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
