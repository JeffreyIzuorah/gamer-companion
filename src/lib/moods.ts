// Mood options, safe to import from client and server code.
export const MOODS = [
  { value: "HAPPY", label: "Happy", emoji: "😄" },
  { value: "EXCITED", label: "Excited", emoji: "🤩" },
  { value: "FOCUSED", label: "Focused", emoji: "🎯" },
  { value: "NEUTRAL", label: "Neutral", emoji: "😐" },
  { value: "FRUSTRATED", label: "Frustrated", emoji: "😤" },
  { value: "TIRED", label: "Tired", emoji: "😴" },
] as const;

export type MoodValue = (typeof MOODS)[number]["value"];

export function moodInfo(value: string | null | undefined) {
  return MOODS.find((m) => m.value === value) ?? null;
}
