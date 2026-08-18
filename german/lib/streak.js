// Simple client-side daily streak tracker using localStorage.
// Once Supabase is connected, swap this for a `streaks` table keyed by user_id
// so streaks survive across devices instead of living only in the browser.

const KEY = "bhashacheck_streak";
const EVENT = "bhashacheck:streak";

// Streak lengths worth a celebration. Chosen to feel achievable early
// (day 3) and keep giving reasons to come back much further out.
export const STREAK_MILESTONES = [3, 7, 14, 30, 50, 100, 200, 365];

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a, b) {
  const d1 = new Date(a);
  const d2 = new Date(b);
  return Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
}

export function getStreak() {
  if (typeof window === "undefined") return { count: 0, lastDate: null };
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { count: 0, lastDate: null };
  } catch {
    return { count: 0, lastDate: null };
  }
}

// Call this whenever the user completes a lesson, flashcard deck, or quiz.
// Returns the updated streak state, plus:
//   - increased: true if this call actually moved the streak forward today
//     (false if today was already counted, so callers can skip celebrating twice)
//   - milestone: true if `increased` and the new count hits a milestone
export function bumpStreak() {
  if (typeof window === "undefined") return { count: 0, lastDate: null, increased: false, milestone: false };
  const today = todayISO();
  const current = getStreak();

  let count = current.count;
  let increased = false;
  if (current.lastDate === today) {
    // already counted today, no change
  } else if (current.lastDate && daysBetween(current.lastDate, today) === 1) {
    count += 1;
    increased = true;
  } else {
    count = 1;
    increased = true;
  }

  const updated = { count, lastDate: today };
  window.localStorage.setItem(KEY, JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent(EVENT, { detail: updated }));

  return { ...updated, increased, milestone: increased && STREAK_MILESTONES.includes(count) };
}

// Subscribe to live streak changes so nav badges / dashboard widgets update
// instantly in the same tab, without a page reload. Returns an unsubscribe fn.
export function onStreakChange(callback) {
  if (typeof window === "undefined") return () => {};
  function handler(e) {
    callback(e.detail);
  }
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

// True if the streak is still "alive" (activity today or yesterday).
export function isStreakActive() {
  const { lastDate } = getStreak();
  if (!lastDate) return false;
  const diff = daysBetween(lastDate, todayISO());
  return diff <= 1;
}
