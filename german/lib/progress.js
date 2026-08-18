// Client-side per-lesson completion tracking using localStorage.
// This is the fallback used when Supabase isn't connected (or the user
// isn't logged in) so "Mark lesson complete" and the dashboard still work
// for a guest, single-device user. Once Supabase is connected and the user
// is logged in, MarkComplete also writes to the `progress` table, and the
// dashboard prefers that remote data — see app/dashboard/page.js.

const KEY = "bhashacheck_progress";
export const PROGRESS_EVENT = "bhashacheck:progress";

let cachedRaw = null;
let cachedProgress = {};

export function getLocalProgress() {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === cachedRaw) return cachedProgress;
    cachedRaw = raw;
    cachedProgress = raw ? JSON.parse(raw) : {};
    return cachedProgress;
  } catch {
    return {};
  }
}

export function isLessonComplete(lessonId) {
  return !!getLocalProgress()[lessonId];
}

export function markLocalComplete(lessonId) {
  if (typeof window === "undefined") return {};
  const current = getLocalProgress();
  const updated = { ...current, [lessonId]: true };
  window.localStorage.setItem(KEY, JSON.stringify(updated));
  cachedRaw = JSON.stringify(updated);
  cachedProgress = updated;
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: updated }));
  return updated;
}

// Lets progress UI update immediately after a lesson is completed in this tab.
export function onProgressChange(callback) {
  if (typeof window === "undefined") return () => {};
  const handleProgress = () => callback();
  const handleStorage = (event) => {
    if (event.key === KEY) callback();
  };

  window.addEventListener(PROGRESS_EVENT, handleProgress);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(PROGRESS_EVENT, handleProgress);
    window.removeEventListener("storage", handleStorage);
  };
}
