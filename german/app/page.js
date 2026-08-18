import WordOfDay from "@/components/WordOfDay";
import { Layers, BookOpen, Flame } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center min-h-[70vh]">
        <div>
          <p className="mono text-xs text-gold mb-4 tracking-widest animate-rise-in">BHASHACHECK · A1 → C1</p>
          <h1 className="display text-5xl sm:text-6xl font-semibold leading-[1.02] mb-6 animate-rise-in animation-delay-1">
            German, built<br />from the<br />ground up.
          </h1>
          <p className="text-lg text-ink-soft max-w-md mb-8 animate-rise-in animation-delay-2">
            A structured path from your first word to fluency — built for
            Indian students starting from zero, one solid lesson at a time.
          </p>
          <div className="flex items-center gap-4 animate-rise-in animation-delay-3">
            <a
              href="/signup"
              className="btn-3d bg-gold text-paper mono text-sm px-6 py-3.5 hover:brightness-105 inline-block font-semibold"
              style={{ "--btn-shadow": "var(--ink)" }}
            >
              Start with A1
            </a>
            <a href="/courses" className="mono text-sm underline underline-offset-4 hover:text-gold">
              See all levels
            </a>
          </div>
        </div>

        <div className="relative hidden md:block animate-rise-in animation-delay-2" aria-label="Example German phrases">
          <div className="hero-phrase-panel bg-paper-raised border-2 border-ink rounded-2xl p-7 node-shadow">
            <div className="flex items-center justify-between pb-5 border-b border-ink-soft/25">
              <p className="mono text-xs tracking-widest text-gold">GERMAN, EVERY DAY</p>
              <span className="mono text-xs text-ink-soft">A1</span>
            </div>
            <Phrase german="Guten Morgen" english="Good morning" delay="animation-delay-1" />
            <Phrase german="Wie geht's?" english="How are you?" delay="animation-delay-2" />
            <Phrase german="Bis morgen!" english="See you tomorrow!" delay="animation-delay-3" />
            <div className="mt-6 pt-5 border-t border-ink-soft/25 flex items-center gap-2 mono text-xs text-ink-soft">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Your next phrase is waiting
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
            <Stat icon={<BookOpen className="w-5 h-5" />} value="20+" label="lessons" delay="animation-delay-2" />
            <Stat icon={<Flame className="w-5 h-5" />} value="100%" label="free to start" delay="animation-delay-3" />
          </div>
        </div>
      </section>
    </div>
  );
}

function Phrase({ german, english, delay }) {
  return (
    <div className={`hero-phrase flex items-center justify-between py-5 border-b border-ink-soft/15 animate-rise-in ${delay}`}>
      <div>
        <p className="display text-2xl font-semibold">{german}</p>
        <p className="mono text-xs text-ink-soft mt-1">{english}</p>
      </div>
      <span className="text-gold text-xl" aria-hidden="true">→</span>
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
