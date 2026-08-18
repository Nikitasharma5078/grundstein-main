// Pronunciation uses the best German voice installed in the learner's browser.
// The preferred voices are generally higher-quality neural/online voices when
// available; a standard German voice remains a reliable offline fallback.
const PREFERRED_GERMAN_VOICES = [
  /microsoft.*(natural|online)/i,
  /google deutsch/i,
  /apple.*(anna|markus)/i,
  /(anna|katja|conrad).*deutsch/i,
];

function getBestGermanVoice() {
  const voices = window.speechSynthesis.getVoices();
  const germanVoices = voices.filter((voice) => voice.lang.toLowerCase().startsWith("de"));

  return germanVoices.sort((a, b) => {
    const score = (voice) => {
      const preferred = PREFERRED_GERMAN_VOICES.some((pattern) => pattern.test(voice.name)) ? 100 : 0;
      const locale = voice.lang.toLowerCase() === "de-de" ? 20 : 0;
      return preferred + locale + (voice.localService ? 0 : 5);
    };
    return score(b) - score(a);
  })[0];
}

export function primeGermanVoices() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.getVoices();
}

export function speakGerman(text) {
  if (typeof window === "undefined" || !window.speechSynthesis) return false;

  window.speechSynthesis.cancel(); // stop anything already playing
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "de-DE";
  utterance.rate = text.length > 45 ? 0.86 : 0.9;
  utterance.pitch = 1;

  const germanVoice = getBestGermanVoice();
  if (germanVoice) utterance.voice = germanVoice;

  window.speechSynthesis.speak(utterance);
  return true;
}

export function speechSupported() {
  return typeof window !== "undefined" && !!window.speechSynthesis;
}
